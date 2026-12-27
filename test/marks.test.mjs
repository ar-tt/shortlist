import assert from 'node:assert/strict'
import test from 'node:test'
import finance from '../content/finance.mjs'
import investors from '../content/investors.mjs'
import { archive, play } from '../game.mjs'
import { orgMark } from '../public/icons.mjs'
import { markFile, marks } from '../public/marks.mjs'
import { gameDay } from '../public/rules.mjs'
import { board, markNotices } from '../public/view.mjs'

test('only exact organization names qualify for reviewed artwork', () => {
  for (const name of [
    'Harvard Business School',
    'LinkedIn',
    'ARK ETF Trust',
    'Citi Latin America',
    'Financial data company',
    'Goldman',
    '../marks/citigroup.png',
    'constructor',
    '__proto__',
  ]) {
    assert.equal(markFile(name), null)
    assert.match(orgMark(name), /^<svg /)
  }
  assert.equal(markFile('Goldman Sachs'), 'goldman-sachs.png')
  assert.equal(markFile('Citigroup'), 'citigroup.png')
  for (const org of ['NCSA', 'University of Illinois Urbana-Champaign']) {
    assert.ok(markFile(org))
    assert.equal(markFile(org, true), null)
  }
})

test('logos and notices track the visible résumé in every turn and early win', () => {
  const original = new Set([...finance, ...investors].map(p => p.name))
  const reached = new Set()
  for (const day of archive(gameDay())) {
    const { answer } = play(day, Array(5).fill(null))
    for (let turn = 0; turn < 5; turn++) {
      const skips = Array(turn).fill(null)
      for (const moves of [skips, [...skips, answer.name]]) {
        const round = play(day, moves)
        const html = board(round, day, 0) + markNotices(round.profile.experience)
        const orgs = [...round.profile.experience, round.clues[0], ...round.profile.earlierEducation]
        const expected = new Set(orgs.map(({ org }) => marks[org]).filter(Boolean))
        const files = new Set([...html.matchAll(/src="\/assets\/marks\/([^"]+)"/g)].map((match) => match[1]))
        assert.deepEqual(files, expected, day)
        assert.equal(html.includes('Prodbot'), files.has('fidelity-investments.png'))
        assert.equal(html.includes('Citigroup Inc.'), files.has('citigroup.png'))
        assert.equal(html.includes('JPMorgan Chase Bank, N.A.'), files.has('jpmorgan-chase.png'))
        if (round.done && original.has(round.answer.name)) assert.ok(files.size, day)
        for (const file of files) reached.add(file)
      }
    }
  }
  assert.deepEqual(reached, new Set(Object.values(marks)))
})
