import assert from 'node:assert/strict'
import test from 'node:test'
import { makeP2PRound } from '../assets/match.js'
import { P2PSession } from '../assets/session.js'

test('P2P round shares seeded teams and reserves both selected Pilots', () => {
  const host = { id: 'sola', position: 'mid', theme: 'aster', difficulty: 'normal' }
  const guest = { id: 'vesk', position: 'support', theme: 'palma', difficulty: 'hard' }
  const sessionId = '12345678-1234-1234-1234-123456789abc'
  const round = makeP2PRound(host, guest, 1731, sessionId)

  assert.deepEqual(makeP2PRound(host, guest, 1731, sessionId), round)
  assert.equal(round.lineups.tide.length, 5)
  assert.equal(round.lineups.ember.length, 5)
  assert.equal(new Set([...round.lineups.tide, ...round.lineups.ember]).size, 10)
  assert.deepEqual(round.players, [
    {
      seat: round.lineups.tide.indexOf(host.id),
      pilot: host.id,
      guest: false,
      team: 'tide',
      slot: host.position,
    },
    {
      seat: 5 + round.lineups.ember.indexOf(guest.id),
      pilot: guest.id,
      guest: true,
      team: 'ember',
      slot: guest.position,
    },
  ])

  const alreadyDrawn = round.lineups.tide.find((pilot) => pilot !== host.id)
  const collision = makeP2PRound(
    host,
    { ...guest, id: alreadyDrawn, position: 'jungle' },
    1731,
    sessionId,
  )
  assert.equal(new Set([...collision.lineups.tide, ...collision.lineups.ember]).size, 10)
  assert.equal(collision.slots[alreadyDrawn].team, 'ember')
  assert.equal(collision.slots[alreadyDrawn].slot, 'jungle')
})

test('P2P session waits for both peers and applies remote state and skills', () => {
  const round = {
    sessionId: '12345678-1234-1234-1234-123456789abc',
    localTeam: 'tide',
    players: [
      { pilot: 'sola', team: 'tide' },
      { pilot: 'vesk', team: 'ember' },
    ],
  }
  const pilot = (id, team) => ({
    id,
    champId: id === 1 ? 'sola' : 'vesk',
    team,
    x: 10,
    y: 20,
    prevX: 10,
    prevY: 20,
    facing: 0,
    hp: 100,
    mana: 100,
    dead: false,
    moving: false,
    respawnT: 0,
    stunT: 0,
    rootT: 0,
    level: 1,
    ranks: { Q: 1, W: 0, E: 0, R: 0 },
    cd: { Q: 0, W: 0, E: 0, R: 0 },
    stats: { hpMax: 100, manaMax: 100 },
  })
  const local = pilot(1, 'tide')
  const remote = pilot(2, 'ember')
  const sim = {
    champions: [local, remote],
    coaches: new Map([[remote.id, true]]),
    field: { worldW: 1000, worldH: 1000 },
    dt: 1 / 60,
    tick: 0,
    winner: null,
    events: [],
    gameEvents: [],
    begin() {
      this.begun = true
    },
    step() {
      this.tick++
    },
    drainEvents() {
      return this.events.splice(0)
    },
    drainGameEvents() {
      return this.gameEvents.splice(0)
    },
    cost() {
      return 5
    },
    tryCast(actor, action) {
      this.cast = { actor, action }
      return true
    },
  }
  const packets = []
  const game = {
    sim,
    a: 0,
    notes: [],
    sounds: [],
    controls: { releaseAll() {} },
  }
  const session = new P2PSession(round, (packet) => (packets.push(packet), true))
  session.bind(game)
  session.lastSend = -Infinity

  assert.equal(session.ready, false)
  assert.equal(sim.begun, undefined)
  assert.equal(session.receive({
    kind: 'battle-ready',
    sessionId: round.sessionId,
    pilot: 'vesk',
  }), true)
  assert.equal(session.ready, true)
  assert.equal(sim.begun, true)

  assert.equal(session.receive({
    kind: 'battle-state',
    sessionId: round.sessionId,
    pilot: 'vesk',
    sequence: 1,
    state: {
      x: 42,
      y: 52,
      facing: 1.25,
      hp: 37,
      mana: 24,
      dead: false,
      level: 1,
      ranks: { Q: 1 },
      skills: [{ sequence: 1, key: 'Q', x: 100, y: 120, rank: 1 }],
    },
  }), true)

  session.advance(game, sim.dt)
  assert.equal(remote.x, 42)
  assert.equal(remote.y, 52)
  assert.equal(remote.facing, 1.25)
  assert.equal(remote.hp, 37)
  assert.equal(sim.cast.actor, remote)
  assert.deepEqual(sim.cast.action, { key: 'Q', x: 100, y: 120 })
  assert.ok(packets.some((packet) => packet.kind === 'battle-state'))
})
