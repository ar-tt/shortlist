import { test } from 'node:test'
import assert from 'node:assert/strict'
import { play, archive, roster } from '../game.mjs'
import { board } from '../public/view.mjs'

const today = '2027-01-08'
function* attempts(names, chosen = [], start = 0) {
  yield chosen.concat(Array(4 - chosen.length).fill(null))
  if (chosen.length === 4) return
  for (let i = start; i < names.length; i++) yield* attempts(names, [...chosen, names[i]], i + 1)
}

test('every distinct set of up to four wrong names still leaves a fair final three', () => {
  let combinations = 0
  for (const day of archive(today)) {
    const { answer } = play(day, Array(5).fill(null), today)
    const wrong = roster.map(p => p.name).filter(name => name !== answer.name)
    for (const moves of attempts(wrong)) {
      const { choices } = play(day, moves, today)
      assert.equal(new Set(choices).size, 3)
      assert.ok(choices.includes(answer.name))
      assert.ok(choices.every(name => !moves.includes(name)))
      combinations++
    }
  }
  assert.equal(combinations, 15302)
})

test('clue notes point directly to an earlier job even when a later one anchors the header', () => {
  let overrides = 0
  for (const day of archive(today)) {
    const round = play(day, Array(4).fill(null), today)
    const html = board(round, today, 0)
    const roles = round.profile.experience.flatMap(row => row.roles)
    for (const step of [1,2,3]) {
      const evidence = roles.filter(role => role.noteStep === step)
      assert.ok(evidence.length <= 1)
      overrides += evidence.length
      const id = (evidence.length ? 'note-' : 'step-') + step
      assert.ok(html.includes('href="#' + id + '"'))
      assert.ok(html.includes('id="' + id + '"'))
    }
  }
  assert.equal(overrides, 12)
})
