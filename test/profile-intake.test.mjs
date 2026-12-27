import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import additional from '../content/finance-next.mjs'
import famous from '../content/famous.mjs'
import finance from '../content/finance.mjs'
import investors from '../content/investors.mjs'
import { revealWork } from '../content/experience.mjs'
import { compareProfile, prepareProfile } from '../scripts/check-profile.mjs'

const sample = () =>
  JSON.parse(readFileSync(new URL('../content/profile-template.json', import.meta.url), 'utf8'))

test('manual entries retain factual text, promotions, gaps and labels without exporting private notes', () => {
  const input = sample()
  input.education[1].estimated = true
  input.education[1].basis = 'Test inference'
  input.experience[0][0].org = 'LinkedIn'
  const profile = prepareProfile(input)
  const { groups } = revealWork(profile.experience, 4, '2026-12-01', true)
  const company = groups.filter((g) => g.org === 'Paper Harbor')
  assert.deepEqual(
    company.map((g) => g.roles.map((r) => r.title)),
    [['Director'], ['Senior Analyst', 'Analyst']],
  )
  assert.equal(groups.at(-1).org, 'LinkedIn')
  assert.equal(groups[0].org, 'Example Partners')
  assert.equal(profile.experience[3][0].org, 'Private investment firm')
  assert.equal(profile.education[1].period, 'Estimated · 2007')
  assert.match(groups[1].roles[0].period, /^Estimated · 2019 – 2022/)
  assert.doesNotMatch(JSON.stringify(profile), /sources|permission|basis|media|transition|Test inference/)
})

test('incomplete transcription, bad dates, lost promotions and missing evidence fail checks', () => {
  for (const [change, issue] of [
    [(p) => p.education.pop(), /school count/],
    [(p) => p.experience[1].pop(), /role count/],
    [(p) => p.education.reverse(), /newest-first/],
    [(p) => (p.education[0].sources = ['missing']), /matching sources/],
    [(p) => (p.education[0].degree = 'BA'), /unsupported field/],
    [(p) => delete p.sources.cv.permission, /permission/],
    [(p) => delete p.media[0].permission, /permission/],
    [(p) => (p.sources.bio.checked = '2026-02-30'), /review date/],
    [(p) => delete p.experience[2][1].estimated, /estimated/],
    [(p) => delete p.experience[2][1].basis, /basis/],
    [(p) => (p.experience[1][0].start = '2011-13'), /YYYY-MM/],
    [(p) => (p.experience[1][0].end = '2010'), /ends before/],
    [(p) => (p.experience[1][1].start = '2014-01'), /splits a promotion/],
    [(p) => (p.experience[2][0].start = '2015-07'), /separate return/],
  ]) {
    const input = sample()
    change(input)
    assert.throws(() => prepareProfile(input), issue)
  }
})

test('roster comparison detects changes to name, school, title, date precision or estimate flag', () => {
  const reference = prepareProfile(sample())
  for (const change of [
    (p) => (p.name = 'Different name'),
    (p) => (p.education[1].org = 'Different school'),
    (p) => (p.experience[1][1].title = 'Analyst'),
    (p) => (p.experience[1][1].start = '2013'),
    (p) => delete p.experience[2][1].estimated,
  ]) {
    const imported = structuredClone(reference)
    change(imported)
    assert.throws(() => compareProfile(reference, imported), assert.AssertionError)
  }
})

test('all Finance and Famous timelines round-trip without changing school, title or date fields', () => {
  // Exercise field compatibility only. These references are fixtures, not a fresh source audit.
  for (const person of [...finance, ...investors, ...additional, ...famous]) {
    const withSource = ({ revealedOrg, ...row }) => ({
      ...row,
      ...(revealedOrg ? { org: revealedOrg, clueOrg: row.org } : {}),
      ...(row.estimated ? { basis: 'Fixture from content/estimates.md' } : {}),
      sources: ['bio'],
    })
    const reference = prepareProfile({
      ...person,
      sources: { bio: { ...person.sources[0], type: 'public', checked: '2026-12-01' } },
      media: [],
      expected: { schools: person.education.length, roles: person.experience.flat().length },
      education: person.education.map(withSource),
      experience: person.experience.map((batch) => batch.map(withSource)),
    })
    compareProfile(reference, person)
  }
})
