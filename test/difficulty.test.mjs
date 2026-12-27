import { test } from 'node:test'
import assert from 'node:assert/strict'
import { play, archive, roster } from '../game.mjs'
import famous from '../content/famous.mjs'
import { board } from '../public/view.mjs'

// The first complete rotation after the December 28 expansion.
const today = '2027-01-26'
function* attempts(names, chosen = [], start = 0) {
  yield chosen.concat(Array(4 - chosen.length).fill(null))
  if (chosen.length === 4) return
  for (let i = start; i < names.length; i++) yield* attempts(names, [...chosen, names[i]], i + 1)
}

for (const [mode, people] of Object.entries({ finance: roster, famous })) {
  test(mode + ' keeps a fair final three after exhausting the closest alternatives', () => {
    const names = new Set(people.map((p) => p.name))
    for (const day of archive(today, mode)) {
      const round = (moves) => play(day, moves, today, mode)
      const { answer } = round(Array(5).fill(null))
      const wrong = [...names].filter((name) => name !== answer.name)

      // Discover the top six distractors through the public game. Even if all
      // four guesses remove leading picks, two of these six must still be left.
      const closest = []
      for (let i = 0; i < 3; i++) {
        const moves = closest.concat(Array(4 - closest.length).fill(null))
        closest.push(...round(moves).choices.filter((name) => name !== answer.name))
      }
      assert.equal(new Set(closest).size, 6, day)
      const check = (moves) => {
        const { choices } = round(moves)
        assert.equal(choices.length, 3)
        assert.equal(new Set(choices).size, 3)
        assert.ok(choices.includes(answer.name))
        assert.ok(choices.every((name) => names.has(name) && !moves.includes(name)))
        assert.deepEqual(
          choices,
          [...choices].sort((a, b) => a.localeCompare(b)),
        )
        return choices
      }
      for (const moves of attempts(closest)) check(moves)
      const baseline = round(Array(4).fill(null)).choices
      for (const name of wrong) {
        if (!closest.includes(name)) assert.deepEqual(check([name, null, null, null]), baseline)
      }
    }
  })
}

test('clue notes link to the relevant job even when a later one anchors the header', () => {
  let overrides = 0
  for (const mode of ['finance', 'famous']) {
    for (const day of archive(today, mode)) {
      const round = play(day, Array(4).fill(null), today, mode)
      const html = board(round, today, 0)
      const roles = round.profile.experience.flatMap((row) => row.roles)
      for (const step of [1, 2, 3]) {
        const evidence = roles.filter((role) => role.noteStep === step)
        assert.ok(evidence.length <= 1)
        overrides += evidence.length
        const id = (evidence.length ? 'note-' : 'step-') + step
        assert.ok(html.includes('href="#' + id + '"'))
        assert.ok(html.includes('id="' + id + '"'))
      }
    }
  }
  assert.equal(overrides, 12)
})
