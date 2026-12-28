import { test } from 'node:test'
import assert from 'node:assert/strict'
import { archive, play } from '../game.mjs'
import { offset, weekOfPlay } from '../public/rules.mjs'
import { board, dialogBody } from '../public/view.mjs'
import previews from '../content/next-issue.mjs'
import famous from '../content/famous.mjs'
import finance from '../content/finance.mjs'
import investors from '../content/investors.mjs'
import newer from '../content/finance-next.mjs'

const pools = { finance: [...finance, ...investors, ...newer], famous }
const today = '2027-01-28'
const skips = n => Array(n).fill(null)

test('300 distinct clues, six formerly sparse schools and a written final clue for every profile', () => {
  const notes = new Set()
  for (const mode of Object.keys(pools)) {
    for (const day of archive(today, mode)) {
      const end = play(day, skips(5), today, mode)
      const answer = end.answer.name
      assert.ok(end.clues[0].detail, answer)
      for (let step = 0; step < 5; step++) {
        const turn = play(day, skips(step), today, mode)
        const text = turn.profile.notes.at(-1)
        assert.equal(turn.profile.notes.length, step + 1)
        assert.ok(text.length >= 35 && text.length <= 115, text)
        assert.ok(!text.includes(answer.split(' ').at(-1)), answer)
        assert.ok(!notes.has(text), text)
        notes.add(text)
        const html = board(turn, today, 0)
        assert.equal(html.includes('class="mystery-stamp"'), step < 4)
        assert.ok(!html.includes('mystery.svg'))
        assert.equal((html.match(/class="leaf"/g) || []).length, step + 1)
        assert.ok(html.includes('id="clue-' + step + '"'))
        assert.ok(html.includes('aria-describedby="clue-' + step))
        assert.equal(turn.nextPreview, undefined)
        for (const hidden of end.profile.notes.slice(step + 1)) assert.ok(!JSON.stringify(turn).includes(hidden))
      }
    }
  }
  assert.equal(notes.size, 300)
})

test('unsigned previews follow the next day across both deck boundaries and never expose a name', () => {
  assert.equal(new Set(Object.values(previews)).size, 60)
  for (const [mode, people] of Object.entries(pools)) {
    for (const day of archive(today, mode)) {
      const tomorrow = offset(day, 1)
      const answer = play(tomorrow, skips(5), tomorrow, mode).answer.name
      const preview = play(day, skips(5), today, mode).nextPreview
      assert.equal(preview, previews[people.find(p => p.name === answer).id])
      assert.ok(preview && !preview.includes(answer.split(' ').at(-1)), answer)
    }
  }
})

// Each list must include at least two other plausible people. A team sport
// with two players in the deck should always include the other player.
const families = [
  'simone-biles michael-jordan serena-williams lebron-james usain-bolt lionel-messi cristiano-ronaldo',
  'barack-obama john-kennedy jimmy-carter bill-clinton ronald-reagan nelson-mandela',
  'malala-yousafzai michelle-obama oprah-winfrey emma-watson nelson-mandela',
  'tom-hanks leonardo-dicaprio steven-spielberg zendaya emma-watson dwayne-johnson',
  'beyonce ariana-grande elvis-presley adele dolly-parton taylor-swift lady-gaga rihanna',
  'jamie-dimon jane-fraser henry-paulson sallie-krawcheck david-solomon',
  'jerome-powell janet-yellen ben-bernanke christine-lagarde timothy-geithner henry-paulson',
  'steve-schwarzman david-rubenstein larry-fink carl-icahn ken-griffin bill-ackman',
  'melinda-gates reid-hoffman jack-dorsey michael-bloomberg marc-andreessen peter-thiel masayoshi-son',
  'sallie-krawcheck abigail-johnson mary-meeker cathie-wood melinda-gates larry-fink',
  'charlie-munger warren-buffett george-soros ray-dalio ken-griffin carl-icahn bill-ackman',
].map(names => names.split(' '))

test('hint lists mix peers in all 60 rounds, including bonus and earlier saved editions', () => {
  for (const [mode, people] of Object.entries(pools)) {
    const id = name => people.find(p => p.name === name).id
    for (const now of ['2026-12-28', today]) for (const day of archive(now, mode)) {
      const answer = id(play(day, skips(5), now, mode).answer.name)
      const hints = play(day, [], now, mode, true)
      const names = hints.candidates.map(c => id(c.name))
      assert.equal(new Set(names).size, 5)
      assert.ok(names.includes(answer))
      assert.ok(families.some(f => f.includes(answer) && names.filter(n => f.includes(n)).length >= 3), answer)
      for (const pair of [['michael-jordan','lebron-james'],['lionel-messi','cristiano-ronaldo']]) {
        if (pair.includes(answer)) assert.ok(pair.every(n => names.includes(n)))
      }
      if (day >= '2026-12-29') {
        const final = play(day, skips(4), now, mode)
        assert.ok(final.choices.every(n => names.includes(id(n))))
      }
    }
  }
})

test('a rolling pass counts played days across gaps, doubles and early wins, excluding practice and archives', () => {
  const win = { daily:true, done:true, won:true, moves:['a'], points:100 }
  const last = { ...win, moves:[...skips(4),'b'], points:20 }
  const loss = { ...win, moves:skips(5), won:false, points:0 }
  const day = '2027-01-02'
  const a = { [day]: win, '2026-12-30':loss, '2026-12-29':{ ...win, daily:false }, '2026-12-26':win }
  const b = { [day]: last, '2026-12-31':{ ...win, done:false }, '2026-12-27':win }
  const pass = weekOfPlay(a,b,day)
  assert.deepEqual(pass.stamps.map(s => s.count), [1,0,0,1,0,0,2])
  assert.deepEqual([pass.days, pass.doubles, pass.early, pass.stamps.at(-1).points], [3,1,2,120])
  assert.equal(weekOfPlay(a,b,offset(day,1)).days,2)
  const result = play(day, skips(5), day)
  const complete = board(result, day, 0, false, true, pass)
  assert.match(complete,/Daily double · 120\/200/)
  assert.ok(complete.includes(result.nextPreview))
  const firstPass = weekOfPlay(a,{},day)
  assert.match(dialogBody('fact',[],{}, {},day,result,firstPass),/href="\/famous">Play Famous/)
  for (const screen of [board(result, day, 0, true, true, pass),board(result,today,0,false,true,pass)])
    assert.doesNotMatch(screen,/after-play|double-complete|next-issue/)
})
