import test from 'node:test'
import assert from 'node:assert/strict'
import finance from '../content/finance.mjs'
import moreFinance from '../content/finance-next.mjs'
import famous from '../content/famous.mjs'
import investors from '../content/investors.mjs'
import { nameMatcher } from '../content/names.mjs'
import { profileFor } from '../content/profile.mjs'
import portraits from '../content/portraits.mjs'
import { duration, revealWork } from '../content/experience.mjs'
import { pathway } from '../public/view.mjs'
import { archive, play, roster } from '../game.mjs'
import { STAGES, edition, gameDay, nextReset, offset, shareText, stats } from '../public/rules.mjs'
import { checkRoundData } from './support.mjs'

const people = [...finance, ...investors, ...moreFinance]
const allProfiles = [...people, ...famous]
const today = '2026-12-23'
const round = (moves) => play(today, moves, today)
const right = 'jamie-dimon'
const wrong = 'jane-fraser'
const match = nameMatcher(roster)

test('career words never autocorrect to an answer, while a misspelled full name still works', () => {
  assert.equal(play('2026-12-21', [null, 'Salomon'], today).won, false)
  assert.equal(play('2026-12-10', ['trader'], today).won, false)
  assert.equal(play('2026-12-21', ['David Salomon'], today).won, true)
})

test('narrative clues unlock in order and archive tenures stay fixed through New Year', () => {
  const later = '2027-01-01'
  for (const day of archive(today)) {
    const full = play(day, Array(STAGES).fill(null), today).profile.notes
    assert.equal(full.length, STAGES)
    for (let i = 0; i < STAGES; i++) {
      const { profile } = play(day, Array(i).fill(null), today)
      assert.deepEqual(profile.notes, full.slice(0, i + 1))
      assert.equal(Boolean(profile.industry), i >= 2)
      assert.equal(Boolean(profile.photo), i === 4)
    }
  }
  for (const day of archive(later).slice(1)) {
    const moves = Array(STAGES).fill(null)
    assert.deepEqual(play(day, moves, later), play(day, moves, '2026-12-31'))
  }
})

test('each profile has one education clue, four career reveals, unambiguous aliases and linked sources', () => {
  assert.equal(new Set(people.map((p) => p.id)).size, people.length)
  for (const p of people) {
    assert.ok(p.name && p.role && p.note && p.sources.length && p.aliases.length, p.id)
    for (const { label, url } of p.sources) {
      assert.ok(label.trim() && new URL(url).protocol === 'https:', p.id)
      assert.doesNotMatch(new URL(url).hostname, /(?:^|\.)(?:linkedin|licdn)\.com$/i, p.id)
    }
    for (const name of [p.id, p.name, ...p.aliases]) {
      assert.equal(match(name).name, p.name, name)
    }
    assert.ok(p.education.length >= 1, p.id)
    assert.equal(1 + p.experience.length, STAGES, p.id)
    let latest = Infinity
    for (const { year, org, title, detail } of p.education) {
      assert.ok(org && title, p.id)
      assert.ok(![org, title, detail].join(' ').includes(p.name), p.id)
      assert.match(year, /^\d{4}$/)
      assert.ok(Number(year) <= latest, p.id)
      latest = Number(year)
    }
    for (const roles of p.experience) {
      assert.ok(roles.length, p.id)
      for (const { org, title, detail, start, end, period } of roles) {
        assert.ok(org && title, p.id)
        assert.ok(![org, title, detail].join(' ').includes(p.name.split(' ').at(-1)), p.id)
        if (period) continue
        assert.match(start, /^\d{4}(-(?:0[1-9]|1[0-2]))?$/)
        assert.match(end, /^(?:present|\d{4}(-(?:0[1-9]|1[0-2]))?)$/)
        assert.ok(start <= (end.length === 4 ? end + '-12' : end), p.id)
      }
    }
  }
})

test('every degree stays visible from the opening clue through both early and late results', () => {
  let schools = 0
  let graduateProfiles = 0
  for (const day of archive(today)) {
    const finish = play(day, Array(STAGES).fill(null), today)
    const person = people.find((p) => p.name === finish.answer.name)
    schools += person.education.length
    if (person.education.some((e) => /MBA|MS |MA |Master|Juris Doctor|PhD/.test(e.title))) graduateProfiles++
    const states = [
      play(day, [], today),
      play(day, [null, null], today),
      play(day, [person.name], today),
      finish,
    ]
    for (const { clues, profile } of states) {
      assert.deepEqual([clues[0], ...profile.earlierEducation], person.education)
    }
    assert.equal(states[0].clues.length, 1)
    assert.ok(!pathway(states[0]).includes('Experience'))
    assert.equal(states[2].points, 100)
  }
  assert.equal(schools, 63)
  assert.ok(graduateProfiles >= 20)
})

test('a PhD and two earlier degrees at the same university keep separate rows on the first turn', () => {
  const person = {
    ...people[0],
    education: ['PhD in Economics', 'MS in Economics', 'BA in Economics'].map((title, i) => ({
      title,
      org: 'Stanford University',
      year: String(2015 - i * 3),
    })),
  }
  const clues = [person.education[0]]
  const profile = profileFor(person, clues)
  const html = pathway({ clues, profile })
  assert.equal(html.match(/<li class="position">/g).length, 3)
  assert.equal(html.match(/id="step-0"/g).length, 1)
  assert.match(html, /PhD in Economics[\s\S]*MS in Economics[\s\S]*BA in Economics/)
  assert.ok(!html.includes('undefined'))
  assert.equal(profile.photo, undefined)
})

test('the thirty-day archive includes each profile once before repeating', () => {
  const days = archive(today)
  assert.equal(days.length, 30)
  assert.equal(days[0], today)
  assert.equal(days.at(-1), offset(today, -29))
  assert.equal(edition('2026-12-10'), 1)
  const names = days.map((day) => play(day, Array(STAGES).fill(null), today).answer.name)
  assert.deepEqual(names.sort(), people.map((p) => p.name).sort())
  for (const day of [offset(today, -30), offset(today, 30)]) {
    assert.equal(play(day, [right], day).won, true)
    assert.throws(() => play(day, [], today), RangeError)
  }
})

test('each miss or skip reveals one clue and costs 20 points, a win reveals the profile', () => {
  const profile = people.find((p) => p.id === right)
  const allClues = round(Array(5).fill(null)).clues
  const moves = [wrong, null, null, 'david-solomon']
  for (let i = 0; i < STAGES; i++) {
    const prior = moves.slice(0, i)
    const open = round(prior)
    assert.deepEqual(open.clues, allClues.slice(0, i + 1))
    assert.equal(
      open.profile.experience.flatMap((c) => c.roles).length,
      profile.experience.slice(0, i).flat().length,
    )
    assert.equal(open.answer, undefined)
    assert.equal(open.done, false)
    assert.equal(open.points, 100 - i * 20)
    const win = round([...prior, right])
    assert.ok(win.done && win.won)
    assert.equal(win.points, open.points)
    assert.deepEqual(win.clues, allClues)
    assert.equal(win.answer.name, profile.name)
    assert.equal(win.answer.note, profile.note)
    assert.ok(!('sources' in win.answer))
  }
})

test('a fifth miss or skip scores zero and reveals the answer', () => {
  for (const last of [wrong, null]) {
    const lost = round([null, null, null, null, last])
    assert.ok(lost.done && !lost.won)
    assert.equal(lost.points, 0)
    assert.equal(lost.answer.name, 'Jamie Dimon')
  }
})

test('invalid input, repeated guesses and moves after a win cannot spend a turn', () => {
  for (const moves of [
    null,
    {},
    Array(6).fill(null),
    [''],
    ['  '],
    ['...'],
    ['1234'],
    ['A'.repeat(81)],
    ['<img src=x>'],
    ['Joe\u202eDoe'],
    [{}],
    [[]],
    [42],
    [wrong, null, wrong],
    ['Fraser', 'Jane Frsaer'],
    ['Jane Frasser', wrong],
    ['Léa D’Alva', null, "lea d'alva"],
    [right, null],
    ['Jaime Dimon', wrong],
  ]) {
    assert.throws(() => round(moves), RangeError)
  }
})

test('reset is New York midnight on both 23-hour and 25-hour days', () => {
  for (const [day, hours, duration] of [
    ['2026-03-08', '05', 23],
    ['2026-11-01', '04', 25],
  ]) {
    const start = Date.parse(day + 'T' + hours + ':00Z')
    const end = start + duration * 3600000
    assert.equal(nextReset(start), end)
    assert.equal(nextReset(end - 1), end)
    assert.equal(gameDay(end - 1), day)
    assert.equal(gameDay(end), offset(day, 1))
  }
})

test('only finished daily rounds count, and a loss today breaks yesterday’s streak', () => {
  const win = { ...round([right]), daily: true }
  const records = {
    '2026-12-19': win,
    '2026-12-20': { ...win, daily: false },
    '2026-12-21': win,
    '2026-12-22': { ...round([wrong, null, right]), daily: true },
    [today]: { ...round([wrong]), daily: true },
    '2026-12-24': win,
  }
  const score = { played: 3, won: 3, score: 260, streak: 2, distribution: [2, 0, 1, 0, 0] }
  assert.deepEqual(stats(records, today), score)
  records[today] = { ...round(Array(5).fill(null)), daily: true }
  assert.deepEqual(stats(records, today), { ...score, played: 4, streak: 0 })
  records[today] = win
  assert.equal(stats(records, today).streak, 3)
})

test('a free guess accepts names outside the game, including single names and non-Latin scripts', () => {
  const attempts = [' 李 ', 'Anne-Marie   O’Neill', "D’Arcy O'Leary Jr.", '山田 太郎']
  const state = round(attempts)
  assert.deepEqual(state.moves, ['李', 'Anne-Marie O’Neill', "D’Arcy O'Leary Jr.", '山田 太郎'])
  assert.equal(state.points, 20)
  assert.equal(state.won, false)
  assert.deepEqual(round(state.moves), state)
  assert.deepEqual(round(['Elon Musk']).moves, ['Elon Musk'])
})

test('one or two typos, missing letters and transpositions resolve before scoring', () => {
  for (const guess of ['Jamie Dmon', 'Jamie Dimonn', 'Jami Dimin', 'Jaime Dmion', 'Dimno', 'iDmon']) {
    const result = round([guess])
    assert.equal(result.won, true, guess)
    assert.equal(result.corrected, true)
    assert.equal(result.points, 100)
    assert.deepEqual(result.moves, ['Jamie Dimon'])
    assert.equal(round(result.moves).won, true)
  }
  for (const actual of people) {
    const typo = 'Z' + actual.name.slice(1, -1) + 'z'
    assert.equal(match(typo).name, actual.name, typo)
  }
  assert.equal(round([' James L. DÍMON ']).won, true)
  assert.equal(round(['dimón']).corrected, false)
  assert.equal(match('Warren Buffet').corrected, true)
  assert.equal(match('Wod').name, 'Cathie Wood')
  assert.equal(match('Rubenstian').name, 'David Rubenstein')
})

test('autocorrection is answer-independent and conservatively handles partial or ambiguous guesses', () => {
  assert.deepEqual(round(['Jane Frasser']).moves, ['Jane Fraser'])
  assert.equal(round(['Jane Frasser']).won, false)
  assert.equal(round(['Jane Frasser']).corrected, true)
  assert.equal(round(['Jane Frasser', null]).corrected, false)
  for (const raw of ['Simon', 'David', 'Jane', 'J', 'D', 'Ja', 'Di', 'Jamie', 'Jamie Smith', 'Joe Wood']) {
    assert.deepEqual(round([raw]).moves, [raw])
  }
  const similar = nameMatcher([
    { name: 'Sam Brown', aliases: [] },
    { name: 'Sam Crown', aliases: [] },
  ])
  assert.equal(similar('Sam Brown').name, 'Sam Brown')
  assert.equal(similar('Sam Drown').name, 'Sam Drown')
})

test('sharing includes only edition, score, move marks and the dated link', () => {
  assert.equal(
    shareText(round([wrong, null, right]), 'https://example.org'),
    'Shortlist #14 · 60/100\n🟥⏭️🟩⬜⬜\nhttps://example.org/?day=2026-12-23',
  )
})

test('names stay hidden until the final choice and that choice excludes prior guesses', () => {
  for (const day of archive(today)) {
    const solve = (moves) => play(day, moves, today)
    const answer = solve(Array(5).fill(null)).answer.name
    const names = roster.map((p) => p.name).filter((name) => name !== answer)
    for (const moves of [Array(4).fill(null), names.slice(0, 4), names.slice(-4)]) {
      for (let stage = 0; stage < 4; stage++) {
        const early = solve(moves.slice(0, stage))
        assert.deepEqual(early.choices, [])
        assert.equal(early.answer, undefined)
        assert(!JSON.stringify(early).includes(answer))
      }
      const { choices } = solve(moves)
      assert.equal(new Set(choices).size, 3)
      assert.ok(choices.includes(answer))
      assert.ok(choices.every((name) => !moves.includes(name)))
      for (const choice of choices) {
        const result = solve([...moves, choice])
        assert.equal(result.won, choice === answer)
        assert.equal(result.points, choice === answer ? 20 : 0)
        assert.deepEqual(result.choices, [])
      }
      assert.throws(() => solve([...moves, 'Unlisted Person']), /three finalists/)
      assert.throws(() => solve([...moves, answer + 'e']), /three finalists/)
      assert.throws(() => solve([...moves, names.find((n) => !choices.includes(n))]), /three finalists/)
    }
  }
})

test('original saved slugs still select the same people and restore as display names', () => {
  const skips = Array(4).fill(null)
  assert.deepEqual(round(skips).choices, ['Jamie Dimon', 'Jane Fraser', 'Michael Bloomberg'])
  const slugged = round([wrong, null, 'abigail-johnson', null, right])
  assert.deepEqual(slugged.moves, ['Jane Fraser', null, 'Abigail Johnson', null, 'Jamie Dimon'])
  assert.deepEqual(round(slugged.moves), slugged)
  assert.equal(slugged.points, 20)
})

test('profile hints use only visible roles and retain no platform fields or credit metadata', () => {
  for (const day of archive(today)) {
    const finish = play(day, Array(STAGES).fill(null), today)
    const person = people.find((p) => p.name === finish.answer.name)
    checkRoundData(finish)
    assert.equal(finish.profile.photo, portraits[person.id].file)
    for (let i = 0; i < STAGES; i++) {
      const state = play(day, Array(i).fill(null), today)
      checkRoundData(state)
      assert.ok(!JSON.stringify(state.profile).includes(person.name))
      if (i === STAGES - 1) assert.equal(state.profile.photo, finish.profile.photo)
      const win = play(day, [...state.moves, person.name], today)
      checkRoundData(win)
      assert.deepEqual(win.profile, finish.profile)
    }
  }
})

test('each portrait has a unique opaque filename and independent source, credit and usage terms', () => {
  assert.deepEqual(Object.keys(portraits).sort(), allProfiles.map((person) => person.id).sort())
  const files = new Set()
  for (const [id, photo] of Object.entries(portraits)) {
    assert.match(photo.file, /^[0-9a-f]+\.webp$/, id)
    files.add(photo.file)
    for (const field of ['title', 'author', 'license', 'changes']) {
      assert.ok(photo[field]?.trim(), id + ' missing ' + field)
    }
    const license = photo.license.match(/^CC (BY(?:-SA)?) ([234]\.0)$/)
    if (license) {
      const slug = license[1].toLowerCase()
      assert.equal(photo.licenseUrl, `https://creativecommons.org/licenses/${slug}/${license[2]}/`, id)
      if (slug === 'by-sa') assert.ok(photo.changes.includes(photo.license), id + ' crop terms')
    } else if (id === 'carl-icahn') {
      assert.equal(photo.license, 'CC0 1.0')
      assert.equal(photo.licenseUrl, 'https://creativecommons.org/publicdomain/zero/1.0/')
    } else if (id === 'melinda-gates') {
      assert.equal(photo.license, 'Government Open Data License – India')
      assert.equal(new URL(photo.licenseUrl).hostname, 'data.gov.in')
    } else if (id === 'christine-lagarde') {
      assert.equal(photo.license, 'European Commission attribution terms')
      assert.equal(photo.licenseUrl, photo.url + '#Licensing')
    } else {
      assert.equal(photo.license, 'Public domain (U.S.)', id)
      assert.equal(photo.licenseUrl, 'https://creativecommons.org/publicdomain/mark/1.0/', id)
    }
    for (const link of [photo.url, photo.licenseUrl, ...(photo.originalUrl ? [photo.originalUrl] : [])]) {
      const source = new URL(link)
      assert.equal(source.protocol, 'https:', id)
      assert.doesNotMatch(source.hostname, /(?:^|\.)(?:linkedin|licdn)\.com$/i, id)
    }
  }
  assert.equal(files.size, allProfiles.length)
})

test('inclusive dates and approximate year spans work across year and month boundaries', () => {
  assert.equal(duration('2024-12', '2024-12', today), '1 mo')
  assert.equal(duration('2024-12', '2025-11', today), '1 yr')
  assert.equal(duration('2024-12', '2025-12', today), '1 yr 1 mo')
  assert.equal(duration('2018-10', 'present', today), '8 yrs 3 mos')
  assert.equal(duration('1999-09', 'present', today), '27 yrs 4 mos')
  assert.equal(duration('1999', '2003-08', today), 'about 4 yrs')
  assert.equal(duration('1999', '1999', today), '')
  assert.equal(duration('1999', undefined, today), '')
})

test('Goldman promotions merge across turns without leaking future titles, months or total tenure', () => {
  const roles = people.find((p) => p.id === 'david-solomon').experience
  const third = revealWork(roles, 2, today, false)
  assert.ok(!JSON.stringify(third).includes('Goldman Sachs'))
  const fourth = revealWork(roles, 3, today, false)
  assert.equal(fourth.groups[0].org, 'Goldman Sachs')
  assert.equal(fourth.groups[0].duration, '17 yrs 4 mos')
  assert.ok(!JSON.stringify(fourth).includes('2019-01'))
  assert.ok(!JSON.stringify(fourth).includes('Chief executive officer'))
  const last = revealWork(roles, 4, today, false)
  assert.equal(last.groups.filter((g) => g.org === 'Goldman Sachs').length, 1)
  const goldman = last.groups.find(g => g.org === 'Goldman Sachs')
  assert.equal(goldman.duration, '27 yrs 4 mos')
  assert.equal(goldman.roles.length, 11)
  assert.equal(goldman.roles[0].period, 'Jan 2019 – Present · 8 yrs')
  assert.equal(goldman.roles[1].period, 'Oct 2018 – Present · 8 yrs 3 mos')
  assert.equal(goldman.roles[2].title, 'Board director')
})

test('separate stints, shared months and estimated dates distinguish total tenure from position tenure', () => {
  const groupsFor = (id) => revealWork(people.find((p) => p.id === id).experience, 4, today, true).groups
  const un = groupsFor('michael-bloomberg').filter((g) => g.org === 'United Nations')
  assert.deepEqual(
    un.map((g) => g.roles.length),
    [1, 2],
  )
  assert.equal(un[1].duration, '5 yrs 11 mos')
  const firm = groupsFor('cathie-wood').find((g) => g.org === 'Jennison Associates')
  assert.equal(firm.duration, 'about 18 yrs')
  assert.equal(firm.roles.length, 4)
  assert.ok(firm.roles.every((r) => r.period.startsWith('Estimated · ')))
  assert.equal(groupsFor('ray-dalio').filter((g) => g.org === 'Bridgewater Associates').length, 1)
  assert.equal(groupsFor('abigail-johnson').filter((g) => g.org === 'Fidelity Investments').length, 2)
})

test('all work entries have a year and every inferred date is marked in the visible timeline', () => {
  for (const person of people) {
    for (let step = 1; step <= 4; step++) {
      const roles = person.experience.slice(0, step).flat().reverse()
      const { groups } = revealWork(person.experience, step, today, step === 4)
      const visible = groups.flatMap((g) => g.roles)
      assert.equal(visible.length, roles.length)
      for (const [i, role] of roles.entries()) {
        assert.match(visible[i].period, /(?:19|20)\d{2}/, role.title)
        assert.equal(visible[i].period.startsWith('Estimated · '), !!role.estimated, role.title)
      }
    }
  }
})

test('all roles appear exactly once and answer-bearing company names are revealed only after finishing', () => {
  for (const day of archive(today)) {
    const finish = play(day, Array(5).fill(null), today)
    const person = people.find((p) => p.name === finish.answer.name)
    for (let i = 0; i <= 4; i++) {
      const stage = play(day, Array(i).fill(null), today)
      const rows = stage.profile.experience.flatMap((g) => g.roles.map((r) => [g.org, r.title]))
      assert.deepEqual(
        rows,
        person.experience
          .slice(0, i)
          .flat()
          .reverse()
          .map((r) => [r.org, r.title]),
      )
      assert.ok(!JSON.stringify(stage.profile).includes(person.name.split(' ').at(-1)))
      assert.ok(!JSON.stringify(stage).includes('revealedOrg'))
    }
    const full = finish.profile.experience.flatMap((g) => g.roles.map((r) => [g.org, r.title]))
    assert.deepEqual(
      full,
      person.experience
        .flat()
        .reverse()
        .map((r) => [r.revealedOrg || r.org, r.title]),
    )
    assert.deepEqual(play(day, [person.name], today).profile.experience, finish.profile.experience)
  }
})
