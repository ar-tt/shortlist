import assert from 'node:assert/strict'
import test from 'node:test'
import credits from '../content/mark-credits.mjs'
import { artwork, associated } from '../public/organization-art.mjs'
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
    assert.match(orgMark(name), /data-short=/)
  }
  assert.equal(markFile('Goldman Sachs'), 'goldman-sachs.png')
  assert.equal(markFile('Citigroup'), 'citigroup.png')
  for (const org of ['NCSA', 'University of Illinois Urbana-Champaign']) {
    assert.ok(markFile(org))
    assert.equal(markFile(org, true), null)
  }
})

test('logos and notices track the visible résumé in every turn and early win', () => {
  const reached = new Set()
  for (const mode of ['finance','famous']) for (const day of archive(gameDay(),mode)) {
    const { answer } = play(day, Array(5).fill(null), gameDay(), mode)
    for (let turn = 0; turn < 5; turn++) {
      const skips = Array(turn).fill(null)
      for (const moves of [skips, [...skips, answer.name]]) {
        const round = play(day, moves, gameDay(), mode)
        const html = board(round, day, 0) + markNotices(round)
        const orgs = [...round.profile.experience, round.clues[0], ...round.profile.earlierEducation]
        const expected = new Set(orgs.map(({ org }) => marks[org]).filter(Boolean))
        const files = new Set([...html.matchAll(/src="\/assets\/marks\/([^"]+)"/g)].map((match) => match[1]))
        assert.deepEqual(files, expected, day)
        assert.equal(html.includes('Prodbot'), files.has('fidelity-investments.png'))
        assert.equal(html.includes('Citigroup Inc.'), files.has('citigroup.png'))
        assert.equal(html.includes('JPMorgan Chase Bank, N.A.'), files.has('jpmorgan-chase.png'))
        if (round.done) {
          const direct = orgs.some(({ org }) => marks[org] && !associated[org] && !credits[marks[org]]?.flag)
          assert.ok(direct, answer.name + ' needs a direct organization or title mark')
        }
        for (const file of files) reached.add(file)
      }
    }
  }
  assert.deepEqual(reached, new Set(Object.values(marks)))
})

test('every added image has exact labels, provenance and applicable license links', () => {
  assert.deepEqual(Object.keys(credits).sort(), Object.keys(artwork).sort())
  for (const [file, labels] of Object.entries(artwork)) {
    assert.match(file, /^[a-z0-9-]+\.png$/)
    const { source, author, terms, licenseUrl, note } = credits[file]
    assert.equal(new URL(source).protocol, 'https:')
    assert.ok(labels.length && author.trim() && terms.trim() && note.trim(), file)
    if (terms.startsWith('CC BY')) assert.match(licenseUrl, /^https:\/\/creativecommons\.org\/licenses\//)
    for (const label of labels) {
      assert.equal(markFile(label), file, label)
      assert.match(orgMark(label), /alt=""/)
    }
  }
  for (const [org, related] of Object.entries(associated)) {
    assert.ok(related && related !== org && markFile(org), org)
  }
})
