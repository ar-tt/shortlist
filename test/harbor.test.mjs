import { test } from 'node:test'
import assert from 'node:assert/strict'
import { play, archive } from '../game.mjs'
import { board, dialogBody } from '../public/view.mjs'
import { staticPaths } from '../server.mjs'

const today = '2027-01-31'
const skip = n => Array(n).fill(null)
const datesInCover = html => [...html.matchAll(/<div class="almanac">(.*?)<\/div>/g)]
  .flatMap(m => [...m[1].matchAll(/<span[^>]*>([^<]*)<\/span>/g)].map(hit => hit[1]))
const dateOf = clue => (clue.period?.includes('Estimated') ? '≈' : '') +
  (clue.year || clue.period.match(/(?:19|20)\d\d/)[0])

for (const mode of ['finance', 'famous']) {
  test(mode + ' only prints the years of unlocked career stops', () => {
    const image = '/assets/' + mode + '-harbor.webp'
    const phone = '/assets/' + mode + '-harbor-phone.webp'
    assert.ok(staticPaths.has(phone))
    assert.ok(staticPaths.has(image))
    const days = archive(today, mode)
    assert.equal(days.length, 30)
    for (const day of days) {
      for (let index = 0; index < 5; index++) {
        const round = play(day, skip(index), today, mode)
        const html = board(round, today, 0)
        assert.ok(html.includes(image) && html.includes(phone))
        assert.equal((html.match(/data-leaf="/g) || []).length,5)
        assert.ok(html.indexOf('id="guess"') < html.indexOf('class="history"'))
        assert.ok(html.indexOf('class="profile-tools"') < html.indexOf('id="guess"'))
        assert.equal((html.match(/class="crossing-boat"/g) || []).length,1)
        assert.equal(html.includes('id="flip"'), index < 4)
        if (index < 4) {
          const later = play(day, skip(4), today, mode)
          assert.equal(round.profile.fieldHint || round.profile.industry, later.profile.industry)
          assert.equal('initial' in round.profile, index === 3)
          assert.ok(html.includes('<strong hidden>' + later.profile.industry + (index === 3 ? '<small>Starts with ' + round.profile.initial + '</small>' : '') + '</strong>'))
        }
        assert.ok(html.includes('data-stop-index="' + index + '"'))
        assert.deepEqual(datesInCover(html), round.clues.map(dateOf), day)
        assert.ok(!html.includes('undefined'), day)
        const info = dialogBody('info', days, {}, {}, day, round)
        assert.ok(info.includes(round.clues[0].org))
        if (round.profile.headline) assert.ok(info.includes(round.profile.headline))
      }
    }
  })

  test(mode + ' printable and interactive career records show the same five stops', () => {
    for (const day of archive(today, mode)) {
      const round = play(day, skip(5), today, mode)
      const html = board(round, today, 0)
      const stops = [...html.matchAll(/<button type="button" data-stop="\d"[^>]*><time[^>]*>([^<]*)<\/time>(?: <small>([^<]+)<\/small>)?<\/button>/g)]
      const labels = stops.map(m => m[1])
      assert.equal(labels.length, 5)
      assert.deepEqual(datesInCover(html), labels)
      const years = labels.map(label => label.replace('≈', ''))
      for (const year of new Set(years)) {
        const captions = stops.filter((_, i) => years[i] === year).map(m => m[2])
        if (captions.length === 1) assert.equal(captions[0], undefined)
        else {
          assert.ok(captions.every(Boolean), day + ' labels every repeated year')
          assert.equal(new Set(captions).size, captions.length, day + ' distinguishes same-year records')
        }
      }
      if (round.answer.name === 'Ken Griffin') assert.deepEqual(stops.slice(0, 2).map(m => m[2]), ['Harvard', 'Glenwood'])
      assert.ok(html.includes('data-stop-index="0"'))
      assert.ok(html.includes('View ' + (labels[0].startsWith('≈') ? 'estimated ' : '') + labels[0].replace('≈','')))
    }
  })
}
