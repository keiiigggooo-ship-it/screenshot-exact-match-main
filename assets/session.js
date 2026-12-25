import { applyInput, signature, restore } from './replica.js'

// Buffer a few ticks of ordered input. Even when the connection is jittery,
// rendering can still interpolate at the display rate. An online client never
// advances beyond a frame the server committed or stalls the other players.
export class Session {
  constructor(round, seat, send, notify) {
    this.round = round
    this.seat = seat
    this.send = send
    this.notify = notify
    this.pending = new Map()
    this.checks = new Map()
    this.high = 0
    this.ready = false
    this.lastCorrection = -Infinity
    this.lastMove = 0
  }
  bind(game) {
    this.game = game
    const sim = game.sim
    sim.push = (action) => this.input(action)
    sim.manage = (action) => this.input(action)
    sim.guests = new Map(this.round.players.map((p) => [p.pilot, p.guest]))
    this.sim = sim
  }
  input(action) {
    if (!this.ready || this.sim.winner) return false
    // Coalesce high-frequency drag updates. Preserve the final destination.
    const moving = action.t === 'move' || action.t === 'attackMove'
    clearTimeout(this.moveTimer)
    if (moving) {
      const delay = 46 - (performance.now() - this.lastMove)
      if (delay > 0) {
        this.moveTimer = setTimeout(() => this.input(action), delay + 1)
        return true
      }
      this.lastMove = performance.now()
    }
    return this.send({ type: 'input', action })
  }
  disconnect() {
    clearTimeout(this.moveTimer)
    this.ready = false
    this.game?.controls.releaseAll()
  }
  begin() {
    this.sim.begin()
    this.ready = true
    this.notify('')
  }
  recover(data) {
    const m = this.sim,
      game = this.game
    const skipped = Math.abs(data.state.tick - m.tick)
    restore(m, data)
    this.high = m.tick
    this.pending.clear()
    this.checks.clear()
    game.a = 0
    game.renderAlpha = 1
    game.notes.length = game.sounds.length = 0
    game.dirty = true
    if (skipped > 45) {
      game.arena.reset(m)
      game.match.reset()
      game.camera(0, true)
    }
    this.begin()
  }
  requestRefresh() {
    const now = performance.now()
    if (now - this.lastCorrection < 2200) return
    this.lastCorrection = now
    this.send({ type: 'resync' })
  }
  frame([tick, inputs, hash, winner]) {
    if (!this.ready || tick <= this.high) return
    if (tick - this.sim.tick > 180) {
      this.requestRefresh()
      return
    }
    this.high = tick
    for (const [at, seat, cmd] of inputs) {
      if (at < this.sim.tick) continue
      if (!this.pending.has(at)) this.pending.set(at, [])
      this.pending.get(at).push([seat, cmd])
    }
    if (hash !== null) this.checks.set(tick, hash)
    if (winner) this.end = tick
  }
  advance(game, dt) {
    const m = this.sim
    game.notes.length = game.sounds.length = 0
    if (!this.ready) return
    const behind = this.high - m.tick
    // Correct small buffer errors gradually. On returning from a background tab
    // fast-forward short gaps without playing every missed sound.
    const scale = behind > 7 ? 1.08 : behind < 2 ? 0.975 : 1
    game.a = Math.min(game.a + dt * scale, Math.max(1, behind + 1) * m.dt)
    if (behind > 12) game.a = Math.max(game.a, (behind - 3) * m.dt)
    if (this.end) game.a = Math.max(game.a, behind * m.dt)
    while (m.tick < this.high && !m.winner && game.a + 1e-8 >= m.dt) {
      const at = m.tick
      for (const [seat, cmd] of this.pending.get(at) || []) applyInput(m, seat, cmd)
      this.pending.delete(at)
      m.step()
      game.a -= m.dt
      const events = m.drainEvents(),
        sounds = m.drainGameEvents()
      if (this.high - m.tick < 9) {
        game.notes.push(...events)
        game.sounds.push(...sounds)
      }
      if (this.checks.has(m.tick)) {
        if (this.checks.get(m.tick) !== signature(m)) this.requestRefresh()
        this.checks.delete(m.tick)
      }
    }

    if ((m.winner && m.tick !== this.end) || (this.end && m.tick === this.end && !m.winner)) {
      m.winner = null
      this.requestRefresh()
    }
    if (m.tick === this.high) game.a = Math.min(game.a, m.dt)
  }
}

export class P2PSession {
  constructor(round, send) {
    this.round = round
    this.p2p = true
    this.send = send
    this.localPlayer = round.players.find(
      (player) => player.pilot === round.localPilot && player.team === round.localTeam,
    )
    this.remotePlayer = round.players.find((player) => player.pilot !== round.localPilot)
    if (!this.localPlayer || !this.remotePlayer)
      throw new TypeError('P2P round must identify two distinct players')
    this.ready = false
    this.bound = false
    this.remoteReady = false
    this.sequence = 0
    this.remoteSequence = 0
    this.skillSequence = 0
    this.remoteSkillSequence = 0
    this.lastSend = 0
    this.remoteState = null
    this.pendingSkills = []
  }

  bind(game) {
    this.game = game
    this.sim = game.sim
    this.local = this.sim.champions.find(
      (pilot) =>
        pilot.champId === this.localPlayer.pilot && pilot.team === this.localPlayer.team,
    )
    this.remote = this.sim.champions.find(
      (pilot) =>
        pilot.champId === this.remotePlayer.pilot && pilot.team === this.remotePlayer.team,
    )
    if (!this.local || !this.remote) throw new Error('P2P pilots could not be loaded')
    this.sim.coaches.delete(this.remote.id)
    this.bound = true
    this.send({
      kind: 'battle-ready',
      sessionId: this.round.sessionId,
      pilot: this.localPlayer.pilot,
    })
    if (this.remoteReady) this.begin()
  }

  begin() {
    this.sim?.begin()
    this.ready = !!this.sim
  }

  disconnect() {
    this.ready = false
    this.game?.controls.releaseAll()
  }

  receive(message) {
    if (message?.sessionId !== this.round.sessionId) return false
    if (message.kind === 'battle-ready') {
      if (message.pilot !== this.remotePlayer.pilot) return false
      this.remoteReady = true
      if (this.bound) this.begin()
      return true
    }
    const state = message?.state
    if (
      !this.ready ||
      message.pilot !== this.remotePlayer.pilot ||
      !Number.isSafeInteger(message.sequence) ||
      message.sequence <= this.remoteSequence ||
      !state ||
      !Number.isFinite(state.x) ||
      !Number.isFinite(state.y) ||
      Math.abs(state.x) > 10000 ||
      Math.abs(state.y) > 10000 ||
      !Number.isFinite(state.facing) ||
      !Number.isFinite(state.hp) ||
      typeof state.dead !== 'boolean'
    )
      return false

    this.remoteSequence = message.sequence
    this.remoteState = state
    for (const skill of Array.isArray(state.skills) ? state.skills.slice(0, 8) : []) {
      if (
        !Number.isSafeInteger(skill.sequence) ||
        skill.sequence <= this.remoteSkillSequence ||
        !['Q', 'W', 'E', 'R'].includes(skill.key) ||
        !Number.isFinite(skill.x) ||
        !Number.isFinite(skill.y) ||
        !Number.isInteger(skill.rank)
      )
        continue
      this.remoteSkillSequence = skill.sequence
      this.pendingSkills.push(skill)
    }
    return true
  }

  applyRemoteState() {
    const state = this.remoteState
    const pilot = this.remote
    if (!state || !pilot) return
    const { field } = this.sim
    if (state.x < 0 || state.y < 0 || state.x > field.worldW || state.y > field.worldH) return

    pilot.prevX = pilot.x
    pilot.prevY = pilot.y
    pilot.x = state.x
    pilot.y = state.y
    pilot.facing = state.facing
    pilot.hp = Math.max(0, Math.min(pilot.stats.hpMax, state.hp))
    pilot.dead = state.dead
    pilot.respawnT = Math.max(0, Math.min(120, Number(state.respawnT) || 0))
    pilot.mana = Math.max(0, Math.min(pilot.stats.manaMax, Number(state.mana) || 0))
    pilot.moving = !!state.moving
    pilot.stunT = Math.max(0, Math.min(30, Number(state.stunT) || 0))
    pilot.rootT = Math.max(0, Math.min(30, Number(state.rootT) || 0))

    if (Number.isInteger(state.level) && state.level >= 1 && state.level <= 30) {
      if (state.level !== pilot.level) {
        pilot.level = state.level
        this.sim.refreshStats(pilot)
        pilot.hp = Math.max(0, Math.min(pilot.stats.hpMax, state.hp))
        pilot.mana = Math.max(0, Math.min(pilot.stats.manaMax, Number(state.mana) || 0))
      }
    }
    for (const key of ['Q', 'W', 'E', 'R']) {
      const rank = state.ranks?.[key]
      if (Number.isInteger(rank) && rank >= 0 && rank <= 5) pilot.ranks[key] = rank
      const cooldown = state.cooldowns?.[key]
      if (Number.isFinite(cooldown) && cooldown >= 0) pilot.cd[key] = Math.min(180, cooldown)
    }
    if (
      ['idle', 'walk', 'run', 'attack', 'stunned', 'recall', 'blinkD', 'hasteF'].includes(
        state.anim,
      ) ||
      /^dash[QWER]$/.test(state.anim)
    )
      pilot.anim = state.anim
  }

  applyRemoteSkills() {
    for (const skill of this.pendingSkills.splice(0)) {
      if (this.remote.dead) continue
      this.remote.ranks[skill.key] = Math.max(1, Math.min(5, skill.rank))
      this.remote.cd[skill.key] = 0
      this.remote.mana = Math.max(this.remote.mana, this.sim.cost(skill.key, this.remote))
      this.sim.tryCast(this.remote, { key: skill.key, x: skill.x, y: skill.y })
      if (Number.isFinite(skill.mana))
        this.remote.mana = Math.max(0, Math.min(this.remote.stats.manaMax, skill.mana))
    }
  }

  collectSkills(events) {
    for (const event of events) {
      if (
        event.owner !== this.local.id ||
        !['castStart', 'eStart', 'shieldUp'].includes(event.type) ||
        !['Q', 'W', 'E', 'R'].includes(event.key)
      )
        continue
      this.pendingSkills.push({
        sequence: ++this.skillSequence,
        key: event.key,
        x: Number.isFinite(event.x2) ? event.x2 : this.local.x + Math.cos(this.local.facing),
        y: Number.isFinite(event.y2) ? event.y2 : this.local.y + Math.sin(this.local.facing),
        rank: this.local.ranks[event.key] || 1,
        mana: this.local.mana,
      })
    }
  }

  sendState(now) {
    if (now - this.lastSend < 75 || !this.local) return
    const pilot = this.local
    const state = {
      x: pilot.x,
      y: pilot.y,
      facing: pilot.facing,
      hp: pilot.hp,
      dead: pilot.dead,
      respawnT: pilot.respawnT,
      mana: pilot.mana,
      level: pilot.level,
      ranks: { ...pilot.ranks },
      cooldowns: { Q: pilot.cd.Q, W: pilot.cd.W, E: pilot.cd.E, R: pilot.cd.R },
      stunT: pilot.stunT,
      rootT: pilot.rootT,
      moving: pilot.moving,
      anim: pilot.anim,
      skills: this.pendingSkills.filter((skill) => skill.sequence).slice(-8),
    }
    if (
      this.send({
        kind: 'battle-state',
        sessionId: this.round.sessionId,
        pilot: this.localPlayer.pilot,
        sequence: ++this.sequence,
        state,
      })
    ) {
      this.pendingSkills = this.pendingSkills.filter((skill) => !skill.sequence)
      this.lastSend = now
    }
  }

  advance(game, dt) {
    const sim = this.sim
    game.notes.length = game.sounds.length = 0
    if (!this.ready || !sim) return
    game.a += Math.min(0.21, dt)
    this.applyRemoteState()
    this.applyRemoteSkills()
    while (game.a + 1e-8 >= sim.dt && !sim.winner) {
      sim.step()
      game.a -= sim.dt
      const events = sim.drainEvents()
      game.notes.push(...events)
      game.sounds.push(...sim.drainGameEvents())
      this.collectSkills(events)
      this.applyRemoteState()
      this.applyRemoteSkills()
    }
    game.renderAlpha = sim.winner ? 1 : Math.max(0, Math.min(1, game.a / sim.dt))
    this.sendState(performance.now())
  }
}
