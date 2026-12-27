// Keep matching server-side. Suggestions during typing would expose the list.
const key = (name) =>
  name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]/gu, '')

// Count adjacent swaps as a single typo alongside inserts, deletes and substitutions.
// The inputs here are normalized ASCII, both close in length to a known name.
function distance(a, b) {
  let prior
  let row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + Number(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        next[j] = Math.min(next[j], prior[j - 2] + 1)
    }
    prior = row
    row = next
  }
  return row[b.length]
}

export function nameMatcher(roster, vocabulary = []) {
  const clueWords = new Set(vocabulary.map(key))
  // These common misspellings were accepted as aliases in the original game.
  // Match them through the typo rule so they don't get *another* two free edits.
  const misspellings = new Set(['buffet', 'warrenbuffet', 'andreesen', 'marcandreesen', 'markandreessen'])
  // A surname can be unique in an older edition and shared in the expanded
  // one. Ask for a full name before scoring, regardless of the hidden answer.
  const surnames = roster.map(({ name }) => key(name.split(' ').at(-1)))
  const shared = new Set(surnames.filter((name, i) => surnames.indexOf(name) !== i))
  const spellings = roster.flatMap(({ name, aliases }) =>
    [name, ...aliases]
      .map((alias) => ({ name, text: key(alias), single: !alias.includes(' ') }))
      .filter(({ text }) => !misspellings.has(text) && !shared.has(text)),
  )
  const exact = new Map(spellings.map(({ text, name }) => [text, name]))
  const given = new Set(roster.map(({ name }) => key(name.split(' ')[0])))

  return function match(input) {
    if (
      typeof input !== 'string' ||
      input.length > 80 ||
      !/\p{L}/u.test(input) ||
      /[^\p{L}\p{M}\p{N}\p{Zs}\p{Pd}'’‘.,·・]/u.test(input)
    )
      throw new RangeError('Enter a name using letters and name punctuation.')
    const display = input.trim().replace(/\p{Zs}+/gu, ' ')
    const query = key(display)
    if (shared.has(query)) throw new RangeError('More than one person has this surname. Enter a full name.')
    let name = exact.get(query)

    // Compare with the entire roster, independent of today's identity. An exact
    // wrong person must never be "corrected" to the solution. Leave ties alone.
    if (!name && !given.has(query) && !clueWords.has(query) && /^[a-z]{3,}$/.test(query)) {
      let best = 3
      for (const { text, single, name: candidate } of spellings) {
        if (single && display.includes(' ')) continue
        const limit = single && Math.min(text.length, query.length) <= 5 ? 1 : 2
        // "Simon" should not unexpectedly solve "Dimon". Short surnames
        // need the first letter or a transposed first pair as an anchor.
        if (limit === 1 && query[0] !== text[0] && !(query[0] === text[1] && query[1] === text[0])) continue
        if (Math.abs(query.length - text.length) > limit) continue
        const score = distance(query, text)
        if (score > limit || score > best) continue
        if (score < best) {
          best = score
          name = candidate
        } else if (name !== candidate) name = undefined
      }
    }
    return { name: name ?? display, key: key(name ?? display), corrected: !!name && !exact.has(query) }
  }
}
