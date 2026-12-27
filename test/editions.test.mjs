import assert from 'node:assert/strict'
import test from 'node:test'
import { archive, play } from '../game.mjs'
import { board, dialogBody } from '../public/view.mjs'
import { gameLink, shareText, offset } from '../public/rules.mjs'
import { primary } from '../content/guide.mjs'
import finance from '../content/finance.mjs'
import investors from '../content/investors.mjs'
import famous from '../content/famous.mjs'

const today = '2027-01-15'
const skips = (length) => Array(length).fill(null)

test('the expanded finance profiles have full descriptions and the correct main employer', () => {
  const people = [...finance, ...investors]
  assert.equal(people.flatMap((p) => p.experience.flat()).length, 361)
  assert.equal(people.flatMap((p) => p.experience.flat()).filter((r) => r.estimated).length, 26)
  for (const day of archive(today)) {
    const state = play(day, skips(4), today)
    const result = play(day, skips(5), today)
    const person = people.find((p) => p.name === result.answer.name)
    assert.equal(state.clues.at(-1).org, primary[person.id])
    assert.ok(state.profile.about.length > 170)
    assert.ok(state.profile.caption)
    assert.ok(state.profile.experience.every((group) => group.roles.every((row) => row.detail?.trim())))
    const roles = state.profile.experience.find((group) => group.roles.some((row) => row.step === 4))
    assert.equal(roles.org, primary[person.id])
  }
})

for (const mode of ['finance', 'famous']) {
  test(mode + ' has opt-in, stable hints with no penalty and no automatic guess', () => {
    const days = archive(today, mode)
    assert.equal(days.length, mode === 'finance' ? 14 : 7)
    const played = new Set()
    for (const day of days) {
      const round = (moves, help) => play(day, moves, today, mode, help)
      const solved = round(skips(5)).answer.name
      played.add(solved)
      const pool = round([], true).candidates.map((item) => item.name)
      assert.equal(new Set(pool).size, 5)
      assert.ok(pool.includes(solved))
      assert.deepEqual(
        pool,
        [...pool].sort((a, b) => a.localeCompare(b)),
      )
      const history = []
      for (let i = 0; i < 4; i++) {
        const state = round(history)
        const { candidates, ...rest } = round(history, true)
        assert.deepEqual(rest, state)
        assert.equal(state.candidates, undefined)
        assert.deepEqual(state.choices, [])
        assert.ok(!JSON.stringify(state).includes(solved))
        assert.ok(candidates.every((item) => item.hint))
        assert.deepEqual(
          candidates.map((item) => item.name),
          pool.filter((name) => !history.includes(name)),
        )
        const win = round([...history, solved])
        assert.ok(win.won)
        assert.equal(win.points, 100 - 20 * i)
        assert.equal(win.candidates, undefined)
        history.push(candidates.find((item) => item.name !== solved).name)
      }
      const final = round(history, true)
      assert.equal(final.candidates, undefined)
      assert.equal(final.choices.length, 3)
      assert.ok(final.choices.every((name) => !history.includes(name)))
      assert.ok(final.choices.includes(solved))
      assert.ok(round([...history, solved]).won)
    }
    assert.equal(played.size, days.length)
  })

  test(mode + ' renders scorecards for every score and shares no answer', () => {
    for (const day of archive(today, mode)) {
      const round = (moves) => play(day, moves, today, mode)
      const answer = round(skips(5)).answer
      for (let stage = 0; stage <= 5; stage++) {
        const result = round(stage === 5 ? skips(5) : [...skips(stage), answer.name])
        result.guided = true
        const html = dialogBody('fact', [], {}, {}, day, result)
        assert.ok(html.includes('data-score="' + (100 - stage * 20) + '"'))
        assert.ok(html.includes('class="souvenir"'))
        assert.ok(html.includes(answer.note))
        assert.doesNotMatch(html, /undefined|NaN/)
        const text = shareText(result, 'https://example.org')
        assert.ok(text.endsWith(gameLink(mode, day)))
        assert.ok(text.includes('Name hints'))
        assert.ok(!text.includes(answer.name))
      }
    }
  })
}

test('Famous is independent of finance, supports aliases and repeats weekly', () => {
  assert.throws(() => play(today, [], today, 'other'), RangeError)
  assert.throws(() => play(offset(today, -7), [], today, 'famous'), RangeError)
  assert.equal(gameLink('famous'), '/famous')
  assert.equal(gameLink('famous', today, true), '/famous?day=' + today + '&practice=1')
  for (const day of archive(today, 'famous')) {
    const round = (moves) => play(day, moves, today, 'famous')
    const result = round(skips(5))
    const person = famous.find((p) => p.name === result.answer.name)
    const final = round(skips(4))
    assert.ok(!JSON.stringify(final.profile).includes(person.name))
    for (const alias of person.aliases) assert.ok(round([alias]).won, alias)
    const next = offset(day, 7)
    assert.ok(play(next, [person.name], next, 'famous').won)
    assert.ok(!play(day, [person.name], today, 'finance').won)
    assert.ok(final.profile.badge)
    const html = board(result, today, 0)
    assert.equal((html.match(/data-stop="/g) || []).length, 5)
    assert.doesNotMatch(html, /undefined|NaN|linkedin\.com|assets\/portraits|Portrait credit/)
  }
})
