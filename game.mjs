import { profileFor } from './content/profile.mjs'
import { revealWork } from './content/experience.mjs'
import { nameMatcher } from './content/names.mjs'
import finance from './content/finance.mjs'
import investors from './content/investors.mjs'
import { gameDay, offset, edition, STAGES, value } from './public/rules.mjs'

const people = [...finance, ...investors].sort((a, b) => a.name.localeCompare(b.name))
export const roster = people.map(({ id, name, aliases }) => ({ id, name, aliases }))
// Never turn pasted job or employer words into a correct surname. Use the
// whole roster to keep spelling correction independent of the hidden identity.
const vocabulary = people.flatMap(p => [...p.education, ...p.experience.flat()])
  .flatMap(r => [r.title, r.org, r.detail].join(' ').match(/\p{L}+/gu) ?? [])
const match = nameMatcher(roster, vocabulary)

// Editorial rotation. All players get the same profile. Keep past slots stable.
const rotation = [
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
export const archive = (today) => rotation.map((_, i) => offset(today, -i))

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
  ['sallie-krawcheck','jane-fraser','abigail-johnson','cathie-wood'],
  ['david-solomon','jamie-dimon','michael-bloomberg','larry-fink'],
  ['david-rubenstein','warren-buffett','ray-dalio'],
  ['marc-andreessen','peter-thiel','reid-hoffman']
]
function finalists(person, moves, seed) {
  const related = (seed>=17?peers:fields).find((field) => field.includes(person.id))
  const sector = fields.find(field=>field.includes(person.id))
  const modern = seed >= 17
  const ranked = roster.slice()
  // Keep the original edition shuffle so existing saves still get the same three.
  for (let i = ranked.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const j = Math.floor((seed / 2 ** 32) * (i + 1))
    ;[ranked[i], ranked[j]] = [ranked[j], ranked[i]]
  }
  const priority = ({ id }) => id===person.id ? 4 : 2*Number(related.includes(id))+Number(modern && sector.includes(id))
  return ranked
    .filter(({ name }) => !moves.includes(name))
    .sort((a, b) => priority(b) - priority(a))
    .slice(0, 3)
    .sort((a, b) => a.name.localeCompare(b.name))
}

// The client keeps its own move list. Only reveal earned milestones.
export function play(day, guesses, today = gameDay()) {
  if (!archive(today).includes(day)) throw new RangeError('This puzzle is outside the two-week archive.')
  if (!Array.isArray(guesses) || guesses.length > STAGES) throw new RangeError('Invalid round.')
  const n = edition(day) - 1
  const person = rotation[((n % rotation.length) + rotation.length) % rotation.length]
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
      !finalists(person, moves, n + 1).some(({ id, name }) => guess === id || guess === name)
    )
      throw new RangeError('Choose one of the three finalists.')
    const result = match(guess)
    if (seen.has(result.key)) throw new RangeError('You already guessed that person. Try another name.')
    seen.add(result.key)
    moves.push(result.name)
    corrected = result.corrected
    won = result.name === person.name
  }
  const done = won || moves.length === STAGES
  const choices =
    !done && moves.length === STAGES - 1 ? finalists(person, moves, n + 1).map(({ name }) => name) : []
  const points = won ? value(moves.length - 1) : value(moves.length)
  // All schools share one turn. The most recent school anchors the profile header.
  const { jobs, groups } = revealWork(person.experience, done ? STAGES - 1 : moves.length, day, done)
  const clues = [person.education[0], ...jobs]
  const { name, role, note } = person
  const answer = done ? { name, role, note } : undefined
  return {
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
  }
}
