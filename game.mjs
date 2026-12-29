import previews from './content/next-issue.mjs'
import dispatches from './content/dispatches.mjs'
import { profileFor } from './content/profile.mjs'
import { revealWork } from './content/experience.mjs'
import { nameMatcher } from './content/names.mjs'
import finance from './content/finance.mjs'
import investors from './content/investors.mjs'
import moreFinance from './content/finance-next.mjs'
import famous from './content/famous.mjs'
import { guide, primary, fieldGuide } from './content/guide.mjs'
import { gameDay, offset, edition, STAGES, value } from './public/rules.mjs'

const original = [...finance, ...investors].sort((a, b) => a.name.localeCompare(b.name))
const people = [...original, ...moreFinance].sort((a, b) => a.name.localeCompare(b.name))
export const roster = people.map(({ id, name, aliases }) => ({ id, name, aliases }))

// Compare against all possible names for an edition. Don't turn a clue
// pasted from a school, job or headline into an accidental winning guess.
function matcher(pool) {
  const vocabulary = pool
    .flatMap((p) => [
      ...p.education,
      ...p.experience.flat(),
      ...(p.bio?.notes ?? dispatches[p.id] ?? []).map((detail) => ({ detail })),
    ])
    .flatMap((r) => [r.title, r.org, r.detail].join(' ').match(/\p{L}+/gu) ?? [])
  return nameMatcher(pool, vocabulary)
}

const originalOrder = [
  'jane-fraser',
  'peter-thiel',
  'sallie-krawcheck',
  'ray-dalio',
  'david-rubenstein',
  'marc-andreessen',
  'abigail-johnson',
  'larry-fink',
  'reid-hoffman',
  'cathie-wood',
  'michael-bloomberg',
  'david-solomon',
  'warren-buffett',
  'jamie-dimon',
].map((id) => people.find((p) => p.id === id))
// Launch with new faces on December 28. The previous 14 and 7 slots, in
// chronological order, stay at the end of their decks. This also fills the
// extended archive with a different playable person on every date.
function collection(pool, oldPool, additions, previous) {
  const deck = [...additions, ...previous.slice(4), ...previous.slice(0, 4)]
  return { deck, pool, oldPool, match: matcher(pool), replay: matcher(oldPool) }
}
const editions = {
  finance: collection(
    people,
    original,
    [
      'janet-yellen',
      'ken-griffin',
      'christine-lagarde',
      'charlie-munger',
      'jack-dorsey',
      'jerome-powell',
      'mary-meeker',
      'steve-schwarzman',
      'timothy-geithner',
      'george-soros',
      'melinda-gates',
      'carl-icahn',
      'ben-bernanke',
      'masayoshi-son',
      'bill-ackman',
      'henry-paulson',
    ].map((id) => moreFinance.find((p) => p.id === id)),
    originalOrder,
  ),
  famous: collection(famous, famous.slice(0, 7), famous.slice(7), famous.slice(0, 7)),
}
export const archive = (today, mode = 'finance') => editions[mode].deck.map((_, i) => offset(today, -i))

// Keep people from similar fields in contention to the last clue.
// The public order is always alphabetical, independent of how close the match is.
const fields = [
  ['jamie-dimon', 'jane-fraser', 'david-solomon', 'sallie-krawcheck', 'michael-bloomberg'],
  ['abigail-johnson', 'larry-fink', 'ray-dalio', 'cathie-wood', 'warren-buffett'],
  ['reid-hoffman', 'peter-thiel', 'marc-andreessen', 'david-rubenstein'],
]
// Keep the historic lineups through #16 so their saved results still replay.
// From #17, use smaller peer groups to avoid a single obvious portrait match.
const peers = [
  ['sallie-krawcheck', 'jane-fraser', 'abigail-johnson', 'cathie-wood'],
  ['david-solomon', 'jamie-dimon', 'michael-bloomberg', 'larry-fink'],
  ['david-rubenstein', 'warren-buffett', 'ray-dalio'],
  ['marc-andreessen', 'peter-thiel', 'reid-hoffman'],
]
const groups = [
  ['jamie-dimon', 'david-solomon', 'michael-bloomberg', 'larry-fink', 'henry-paulson', 'steve-schwarzman'],
  ['jane-fraser', 'sallie-krawcheck', 'abigail-johnson', 'cathie-wood', 'mary-meeker', 'melinda-gates'],
  ['janet-yellen', 'jerome-powell', 'christine-lagarde', 'ben-bernanke', 'timothy-geithner', 'henry-paulson'],
  ['warren-buffett', 'charlie-munger', 'george-soros', 'carl-icahn', 'ray-dalio', 'david-rubenstein'],
  ['ken-griffin', 'bill-ackman', 'david-rubenstein', 'larry-fink', 'steve-schwarzman'],
  ['marc-andreessen', 'peter-thiel', 'reid-hoffman', 'masayoshi-son', 'jack-dorsey'],
  ['john-kennedy', 'barack-obama', 'ronald-reagan', 'bill-clinton', 'jimmy-carter', 'nelson-mandela'],
  ['michelle-obama', 'oprah-winfrey', 'malala-yousafzai', 'emma-watson', 'serena-williams'],
  ['michael-jordan', 'lebron-james', 'usain-bolt', 'dwayne-johnson', 'lionel-messi', 'cristiano-ronaldo'],
  ['simone-biles', 'serena-williams', 'michael-jordan', 'lebron-james', 'usain-bolt'],
  ['beyonce', 'adele', 'rihanna', 'ariana-grande', 'taylor-swift', 'lady-gaga', 'dolly-parton'],
  ['tom-hanks', 'leonardo-dicaprio', 'steven-spielberg', 'dwayne-johnson', 'elvis-presley'],
  ['zendaya', 'emma-watson', 'ariana-grande', 'lady-gaga', 'rihanna'],
]

// A hint can be opened on any date, including an archive issued before
// the larger roster. Select from the whole edition so there are always peers.
// Shorter lists take priority over broad categories, e.g. two footballers
// before the wider group of athletes. The shuffle breaks ties within a tier.
const circles = [
  ['lebron-james', 'michael-jordan'],
  ['cristiano-ronaldo', 'lionel-messi'],
  ['simone-biles', 'serena-williams', 'usain-bolt'],
  ['tom-hanks', 'leonardo-dicaprio', 'steven-spielberg', 'dwayne-johnson', 'zendaya', 'emma-watson'],
  ['barack-obama', 'john-kennedy', 'ronald-reagan', 'jimmy-carter', 'bill-clinton', 'nelson-mandela'],
  ['michelle-obama', 'malala-yousafzai', 'oprah-winfrey', 'nelson-mandela', 'emma-watson'],
  ['lebron-james', 'michael-jordan', 'simone-biles', 'serena-williams', 'usain-bolt', 'lionel-messi', 'cristiano-ronaldo'],
  ['taylor-swift', 'beyonce', 'dolly-parton', 'adele', 'rihanna', 'elvis-presley', 'ariana-grande', 'lady-gaga'],
  ['jamie-dimon', 'jane-fraser', 'david-solomon', 'henry-paulson', 'sallie-krawcheck'],
  ['janet-yellen', 'jerome-powell', 'christine-lagarde', 'ben-bernanke', 'timothy-geithner', 'henry-paulson'],
  ['warren-buffett', 'charlie-munger', 'george-soros', 'ray-dalio', 'bill-ackman', 'ken-griffin', 'carl-icahn'],
  ['reid-hoffman', 'peter-thiel', 'jack-dorsey', 'marc-andreessen', 'michael-bloomberg', 'melinda-gates', 'masayoshi-son'],
  ['abigail-johnson', 'mary-meeker', 'cathie-wood', 'larry-fink', 'sallie-krawcheck', 'melinda-gates'],
  ['david-rubenstein', 'steve-schwarzman', 'ken-griffin', 'larry-fink', 'carl-icahn', 'bill-ackman'],
]

function finalists({ person, pool, legacy, mode }, moves, seed, limit = 3) {
  const balanced = limit === 5 || seed >= edition('2026-12-29')
  const matching = balanced ? circles.filter(c => c.includes(person.id)) : []
  const related = legacy ? (seed >= 17 ? peers : fields) : groups
  const closest = related.find((group) => group.includes(person.id)) ?? []
  const sector = fields.find((group) => group.includes(person.id)) ?? []
  const modern = legacy && seed >= 17
  const ranked = (balanced ? editions[mode].pool : pool).slice()
  // Keep the original edition shuffle so existing saves still get the same three.
  for (let i = ranked.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const j = Math.floor((seed / 2 ** 32) * (i + 1))
    ;[ranked[i], ranked[j]] = [ranked[j], ranked[i]]
  }
  const priority = ({ id }) => {
    if (id === person.id) return Infinity
    if (balanced) {
      const tier = matching.findIndex(c => c.includes(id))
      return tier === -1 ? 0 : matching.length - tier
    }
    if (legacy && mode === 'famous') return 0
    return 2 * Number(closest.includes(id)) + Number(modern && sector.includes(id))
  }
  return ranked
    .filter(({ name }) => !moves.includes(name))
    .sort((a, b) => priority(b) - priority(a))
    .slice(0, limit)
    .sort((a, b) => a.name.localeCompare(b.name))
}

// The client keeps its own move list. Only reveal earned milestones.
export function play(day, guesses, today = gameDay(), mode = 'finance', help = false) {
  if (mode !== 'finance' && mode !== 'famous') throw new RangeError('Invalid edition.')
  if (!archive(today, mode).includes(day)) throw new RangeError('This puzzle is outside the archive.')
  if (!Array.isArray(guesses) || guesses.length > STAGES) throw new RangeError('Invalid round.')
  const seed = edition(day)
  const { deck, pool, oldPool, match, replay } = editions[mode]
  const fromLaunch = seed - edition('2026-12-28')
  const person = deck[((fromLaunch % deck.length) + deck.length) % deck.length]
  const legacy = fromLaunch < 0 && fromLaunch >= -oldPool.length
  const context = { person, mode, legacy, pool: legacy ? oldPool : pool }
  const moves = []
  const seen = new Set()
  let won = false
  let corrected = false
  for (const guess of guesses) {
    if (won) throw new RangeError('This round is already complete.')
    corrected = false
    if (guess === null) {
      moves.push(null)
      continue
    }
    // A previous version saved slugs. On the last turn only a displayed name
    // or its original slug is valid. No fuzzy matching for a radio selection.
    if (
      moves.length === STAGES - 1 &&
      !finalists(context, moves, seed).some(({ id, name }) => guess === id || guess === name)
    )
      throw new RangeError('Choose one of the three finalists.')
    const result = (legacy ? replay : match)(guess)
    if (seen.has(result.key)) throw new RangeError('You already guessed that person. Try another name.')
    seen.add(result.key)
    moves.push(result.name)
    corrected = result.corrected
    won = result.name === person.name
  }
  const done = won || moves.length === STAGES
  const choices =
    !done && moves.length === STAGES - 1 ? finalists(context, moves, seed).map(({ name }) => name) : []
  const points = won ? value(moves.length - 1) : value(moves.length)
  // All schools share one turn. The most recent school anchors the profile header.
  const { jobs, groups } = revealWork(
    person.experience,
    done ? STAGES - 1 : moves.length,
    day,
    done,
    person.bio?.primary ?? primary[person.id],
  )
  const clues = [person.education[0], ...jobs]
  const { name, role, note } = person
  const answer = done ? { name, role, note } : undefined
  return {
    ...(mode === 'famous' ? { mode } : {}),
    ...(help === true && !done && !choices.length
      ? {
          candidates: finalists(context, [], seed, 5)
            .filter((candidate) => !moves.includes(candidate.name))
            .map(({ id, name, bio }) => ({
              name,
              hint: moves.length ? (bio?.hint ?? guide[id]) : fieldGuide[id],
            })),
        }
      : {}),
    day,
    moves,
    corrected,
    won,
    done,
    points,
    clues,
    choices,
    profile: profileFor(person, clues, groups),
    answer,
    ...(done ? { nextPreview: previews[deck[(deck.indexOf(person) + 1) % deck.length].id] } : {}),
  }
}
