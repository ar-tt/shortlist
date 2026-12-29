import assert from 'node:assert/strict'
import test from 'node:test'
import { archive, play } from '../game.mjs'
import { board, dialogBody } from '../public/view.mjs'
import { gameLink, shareText, offset, recordKey, issue, stats } from '../public/rules.mjs'
import { guide, primary, fieldGuide } from '../content/guide.mjs'
import portraits from '../content/portraits.mjs'
import finance from '../content/finance.mjs'
import investors from '../content/investors.mjs'
import moreFinance from '../content/finance-next.mjs'
import famous from '../content/famous.mjs'
import { checkRoundData } from './support.mjs'

// A full archive using the expanded candidate pools, including returning players.
const today = '2027-01-26'
const skips = (length) => Array(length).fill(null)
const editions = { finance: [...finance, ...investors, ...moreFinance], famous }

test('the original finance histories retain the full set of jobs and estimated dates', () => {
  const jobs = [...finance, ...investors].flatMap((p) => p.experience.flat())
  assert.equal(jobs.length, 361)
  assert.equal(jobs.filter((r) => r.estimated).length, 26)
})

test('the last saved puzzles before the expansion keep their answers and final choices', () => {
  const day = '2026-12-27'
  for (const [mode, slug, name, choices] of [
    ['finance', 'ray-dalio', 'Ray Dalio', ['David Rubenstein', 'Ray Dalio', 'Warren Buffett']],
    ['famous', 'john-kennedy', 'John F. Kennedy', ['John F. Kennedy', 'Oprah Winfrey', 'Taylor Swift']],
  ]) {
    const round = (moves) => play(day, moves, '2027-01-01', mode)
    assert.deepEqual(round(skips(4)).choices, choices)
    assert.ok(round([...skips(4), name]).won)
    const previous = round([slug])
    assert.deepEqual(previous.moves, [name])
    assert.deepEqual(previous, round(previous.moves))
    assert.ok(previous.won)
  }
})

function checkHistory({ profile, clues, done }, person) {
  assert.deepEqual([clues[0], ...profile.earlierEducation], person.education)
  const visible = person.experience
    .slice(0, clues.length - 1)
    .flat()
    .reverse()
  const rows = profile.experience.flatMap(({ org, roles }) => roles.map((role) => ({ org, ...role })))
  assert.equal(rows.length, visible.length, person.id)
  for (const [index, role] of visible.entries()) {
    const row = rows[index]
    assert.equal(row.org, (done && role.revealedOrg) || role.org)
    assert.equal(row.title, role.title)
    assert.ok(row.detail?.trim(), person.id)
    assert.equal(row.detail, role.detail)
    assert.match(row.period, /(?:19|20)\d{2}/, person.id)
    if (role.period) assert.ok(row.period.includes(role.period))
    else assert.ok(row.period.includes(role.start.slice(0, 4)))
  }
}

for (const [mode, people] of Object.entries(editions)) {
  const profiles = new Map(people.map((p) => [p.name, p]))
  test(mode + ' has 30 distinct answers in every rolling window across launch and New Year', () => {
    const names = [...profiles.keys()].sort()
    assert.equal(names.length, 30)
    // Slide the archive one day at a time through the whole first rotation.
    for (let i = 0; i <= 30; i++) {
      const now = offset('2026-12-27', i)
      const days = archive(now, mode)
      assert.deepEqual(
        days,
        Array.from({ length: 30 }, (_, j) => offset(now, -j)),
      )
      const answers = days.map((day) => play(day, skips(5), now, mode).answer.name)
      assert.deepEqual(answers.slice().sort(), names, now)
      assert.throws(() => play(offset(now, -30), [], now, mode), RangeError)
      assert.throws(() => play(offset(now, 1), [], now, mode), RangeError)
      const next = offset(now, 30)
      assert.ok(play(next, [answers[0]], next, mode).won)
    }
  })

  test(mode + ' replays each profile, accepts aliases and reveals only earned career batches', () => {
    for (const day of archive(today, mode)) {
      const round = (moves) => play(day, moves, today, mode)
      const result = round(skips(5))
      const person = profiles.get(result.answer.name)
      assert.deepEqual(result.answer, { name: person.name, role: person.role, note: person.note })
      assert.equal(person.experience.length, 4)
      assert.ok(person.experience.every((batch) => batch.length > 0))
      assert.ok(person.experience.flat().length >= 12, person.id)
      assert.equal(result.profile.notes.length, 5)
      assert.ok(result.profile.about.length > 170)
      assert.ok(result.profile.caption)
      checkHistory(result, person)
      const other = mode === 'finance' ? 'famous' : 'finance'
      assert.ok(!play(day, [person.name], today, other).won)
      for (const alias of [person.id, ...person.aliases]) {
        if (people.filter((p) => p.name.endsWith(' ' + alias)).length > 1)
          assert.throws(() => round([alias]), /full name/)
        else assert.ok(round([alias]).won, alias)
      }
      for (let step = 0; step < 5; step++) {
        const state = round(skips(step))
        const { profile, clues } = state
        assert.equal(clues.length, step + 1)
        checkHistory(state, person)
        assert.deepEqual(profile.notes, result.profile.notes.slice(0, step + 1))
        assert.equal(state.answer, undefined)
        assert.ok(!JSON.stringify({ profile, clues }).includes(person.name.split(' ').at(-1)), person.id)
        assert.ok(!JSON.stringify(state).includes('revealedOrg'))
        if (step < 4) {
          assert.ok(!JSON.stringify(state).includes(person.name))
          assert.equal(profile.photo, undefined)
        } else {
          const employer = person.bio?.primary ?? primary[person.id]
          assert.equal(clues.at(-1).org, employer)
          assert.equal(profile.experience.find((g) => g.roles.some((r) => r.step === 4)).org, employer)
        }
        const win = round([...state.moves, person.name])
        assert.ok(win.won)
        assert.deepEqual(win.profile, result.profile)
        assert.deepEqual(round(win.moves), win)
      }
    }
  })

  test(mode + ' reveals the photo at clue five and keeps identifying credits out of the round', () => {
    for (const day of archive(today, mode)) {
      const round = (moves) => play(day, moves, today, mode)
      const done = round(skips(5))
      const person = profiles.get(done.answer.name)
      const photo = portraits[person.id]
      assert.ok(photo?.author && photo.license && photo.url, person.id)
      checkRoundData(done)
      assert.equal(done.profile.photo, photo.file)
      const src = 'src="/assets/portraits/' + photo.file + '"'
      const href = 'href="/credits/' + photo.file + '"'
      for (let step = 0; step < 5; step++) {
        const state = round(skips(step))
        checkRoundData(state)
        const html = board(state, today, 0)
        assert.doesNotMatch(html, /undefined|NaN|href="\/credits\//)
        if (step < 4) {
          assert.doesNotMatch(html, /assets\/portraits|Portrait credit/)
          continue
        }
        assert.equal(state.profile.photo, photo.file)
        assert.ok(html.includes(src))
        assert.match(dialogBody('info', [], {}, {}, day, state), /data-modal="credit"/)
        const warning = dialogBody('credit', [], {}, {}, day, state)
        assert.ok(warning.includes(href))
        assert.ok(!warning.includes(person.name))
      }
      const html = board(done, today, 0)
      assert.ok(html.includes(src) && html.includes(href))
      assert.equal((html.match(/data-stop="/g) || []).length, 5)
      assert.doesNotMatch(html, /undefined|NaN/)
      if (mode === 'famous') {
        assert.doesNotMatch(html, /linkedin\.com| roles · /)
        assert.ok(html.includes(done.profile.roleCount + ' career milestones</a>'))
      }
    }
  })

  test(mode + ' has opt-in, stable hints with no penalty and no automatic guess', () => {
    const days = archive(today, mode)
    assert.equal(days.length, 30)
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
        for (const { name, hint } of candidates) {
          const candidate = profiles.get(name)
          assert.ok(hint?.trim())
          assert.equal(hint, i ? (candidate.bio?.hint ?? guide[candidate.id]) : fieldGuide[candidate.id])
        }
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
        assert.equal(result.points, 100 - stage * 20)
        assert.equal(result.won, stage < 5)
        assert.ok(!shareText(result, 'https://example.org').includes('Name hints'))
        result.guided = true
        const html = dialogBody('fact', [], {}, {}, day, result)
        assert.ok(html.includes('data-score="' + (100 - stage * 20) + '"'))
        assert.ok(html.includes('class="souvenir"'))
        assert.ok(html.includes(answer.note))
        assert.ok(html.includes('/assets/portraits/' + result.profile.photo))
        assert.ok(html.includes('/credits/' + result.profile.photo))
        assert.doesNotMatch(html, /undefined|NaN/)
        const text = shareText(result, 'https://example.org')
        assert.ok(text.endsWith(gameLink(mode, day)))
        assert.ok(text.includes('Name hints'))
        assert.ok(!text.includes(answer.name))
      }
    }
  })
}

test('the two editions have distinct share and practice links', () => {
  assert.throws(() => play(today, [], today, 'other'), RangeError)
  assert.equal(gameLink('famous'), '/famous')
  assert.equal(gameLink('finance'), '/play')
  assert.equal(gameLink('famous', today, true), '/famous?day=' + today + '&practice=1')
  assert.equal(gameLink('finance', today, true), '/?day=' + today + '&practice=1')
})

test('expanded Famous asks for a full name on a shared surname and preserves earlier answers', () => {
  const first = '2026-12-24'
  assert.ok(play(first, ['Obama'], '2026-12-27', 'famous').won)
  for (const day of archive(today, 'famous'))
    assert.throws(() => play(day, ['OBÁMA'], today, 'famous'), /full name/)
})

test('bonus archive slots cannot replace a previously expired daily score or break its streak', () => {
  for (const [mode, start] of [
    ['finance', '2026-12-14'],
    ['famous', '2026-12-21'],
  ]) {
    const old = offset(start, -1)
    assert.equal(recordKey(start, mode), start)
    assert.notEqual(recordKey(old, mode), old)
    assert.match(issue(old, mode), /^B[1-9]\d*$/)
    const records = { [old]: { won: true, done: true, daily: true, moves: ['x'], points: 100 } }
    const before = stats(records, start)
    records[recordKey(old, mode)] = { ...records[old], daily: false, won: false, points: 0 }
    assert.deepEqual(stats(records, start), before)
    assert.equal(before.streak, 1)
  }
})
