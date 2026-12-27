// Offline comparison with a manually prepared reference. No network or writes.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { revealWork } from '../content/experience.mjs'
import { STAGES } from '../public/rules.mjs'

const date = /^\d{4}(-(0[1-9]|1[0-2]))?$/
const text = (s) => typeof s === 'string' && s.trim().length > 0
const fields = (obj, keys, at) => {
  for (const key of keys) assert(text(obj?.[key]), `${at} needs ${key}`)
}

function checkSources(sources, media) {
  assert(sources && Object.keys(sources).length, 'List the sources used for this timeline')
  for (const [key, source] of Object.entries(sources)) {
    fields(source, ['type', 'label', 'checked'], key)
    const day = new Date(source.checked)
    assert(
      Number.isFinite(+day) && day.toISOString().slice(0, 10) === source.checked,
      `${key} needs a valid review date`,
    )
    if (source.type === 'supplied') fields(source, ['permission'], key)
    else {
      assert.equal(source.type, 'public', `${key} must be public or supplied`)
      assert(
        URL.canParse(source.url) && new URL(source.url).protocol === 'https:',
        `${key} needs an HTTPS source URL`,
      )
    }
  }
  assert(Array.isArray(media), 'List planned media or use []')
  for (const item of media) fields(item, ['file', 'source', 'credit', 'permission', 'changes'], 'Media')
}

function checkDates({ start, end }, at) {
  assert(date.test(start) && (end === 'present' || date.test(end)), `${at} needs YYYY or YYYY-MM dates`)
  assert(start <= (end.length === 4 ? end + '-12' : end), `${at} ends before it starts`)
}

// Build only game fields. Education rows are sent directly to the player.
export function prepareProfile({ id, name, expected, sources, media, education, experience }) {
  fields({ id, name }, ['id', 'name'], 'Profile')
  checkSources(sources, media)
  assert(Array.isArray(education) && education.length, 'Include at least one school')
  assert(Array.isArray(experience) && experience.length === STAGES - 1, 'Use four work batches')
  assert(
    experience.every((batch) => Array.isArray(batch) && batch.length),
    'Each work batch needs a role',
  )
  assert.equal(education.length, expected?.schools, 'Check school count against reference')
  assert.equal(experience.flat().length, expected?.roles, 'Check role count against reference')

  function row(entry, at, keys) {
    fields(entry, ['org', 'title'], at)
    assert(
      Array.isArray(entry.sources) &&
        entry.sources.length &&
        entry.sources.every((key) => text(key) && Object.hasOwn(sources, key)),
      `${at} needs matching sources`,
    )
    if ('estimated' in entry)
      assert.equal(typeof entry.estimated, 'boolean', `${at} needs a boolean estimated flag`)
    if (entry.estimated || 'basis' in entry)
      assert(entry.estimated && text(entry.basis), `${at} needs both estimated: true and a basis`)
    const displayFields = ['org', 'title', 'detail', 'period', ...keys]
    const editorial = ['sources', 'basis', 'estimated']
    if (keys.includes('start')) editorial.push('transition', 'evidence', 'clueOrg')
    for (const key of Object.keys(entry))
      assert(displayFields.includes(key) || editorial.includes(key), `${at} has an unsupported field: ${key}`)
    const result = {}
    for (const key of displayFields) {
      if (!(key in entry)) continue
      assert(text(entry[key]) && !/[<>]/.test(entry[key]), `${at} needs plain text for ${key}`)
      result[key] = entry[key]
    }
    return result
  }

  const schools = education.map((school, i) => {
    const at = `School ${i + 1}`
    const result = row(school, at, ['year'])
    assert(
      /^\d{4}$/.test(result.year) && (!i || result.year <= education[i - 1].year),
      `${at} needs a year in newest-first order`,
    )
    if (result.period)
      assert(result.period.includes(result.year), `${at} needs a period including the listed year`)
    if (school.estimated) result.period = 'Estimated · ' + (result.period || result.year)
    return result
  })
  const batches = experience.map((batch, i) =>
    batch.map((role, j) => {
      const at = `Work batch ${i + 1}, role ${j + 1}`
      const result = row(role, at, ['start', 'end', 'companyStart', 'companyEnd'])
      if (result.period) {
        assert(
          !result.start && !result.end && /\b(?:19|20)\d(?:\d|0s)\b/.test(result.period),
          `${at} needs a dated period or a range`,
        )
      } else checkDates(result, at)
      if (result.companyStart || result.companyEnd)
        checkDates(
          { start: result.companyStart || '0000', end: result.companyEnd || 'present' },
          at + ' employer',
        )
      if ('clueOrg' in role) {
        assert(text(role.clueOrg) && !/[<>]/.test(role.clueOrg), `${at} needs a plain text clueOrg`)
        result.revealedOrg = result.org
        result.org = role.clueOrg
      }
      if (role.estimated) result.estimated = true
      if (role.evidence === true) result.evidence = true
      return result
    }),
  )

  // Check the actual employer boundaries, including across clue breaks.
  const roles = experience.flat()
  const reviewDay = Object.values(sources)
    .map((source) => source.checked)
    .sort()
    .at(-1)
  const { groups } = revealWork(batches, batches.length, reviewDay, true)
  const employer = groups.flatMap((group) => group.roles.map(() => group)).reverse()
  roles.forEach(({ org, transition }, i) => {
    if (!transition) return
    const at = `Role ${i + 1} at ${org}`
    if (transition === 'promotion') assert(employer[i] === employer[i - 1], `${at} splits a promotion`)
    else {
      assert.equal(transition, 'return', `${at} has an unknown transition`)
      assert(
        roles.slice(0, i).some((role) => role.org === org) && employer[i] !== employer[i - 1],
        `${at} needs a separate return after a documented gap`,
      )
    }
  })
  return { id, name, education: schools, experience: batches }
}

export function compareProfile(reference, imported) {
  assert(imported, `No matching roster entry for ${reference.id}`)
  const { id, name, education, experience } = imported
  assert.deepEqual({ id, name, education, experience }, reference)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const [file, mode, ...rest] = process.argv.slice(2)
    assert(
      file && !rest.length && [undefined, '--preview', '--compare'].includes(mode),
      'Usage: node scripts/check-profile.mjs path/to/profile.json [--preview | --compare]',
    )
    const input = JSON.parse(await readFile(file, 'utf8'))
    const profile = prepareProfile(input)
    if (mode === '--compare') {
      const { default: finance } = await import('../content/finance.mjs')
      const { default: investors } = await import('../content/investors.mjs')
      const { default: moreFinance } = await import('../content/finance-next.mjs')
      const { default: famous } = await import('../content/famous.mjs')
      const { default: portraits } = await import('../content/portraits.mjs')
      compareProfile(
        profile,
        [...finance, ...investors, ...moreFinance, ...famous].find((person) => person.id === profile.id),
      )
      const photo = portraits[profile.id]?.file
      if (photo)
        assert(
          input.media.some((item) => item.file === photo),
          'Record the roster portrait in media',
        )
    }
    console.log(
      mode === '--preview'
        ? JSON.stringify(profile, null, 2)
        : `${profile.id} · ${profile.education.length} schools · ${profile.experience.flat().length} roles · ${mode ? 'matches roster' : 'intake checked'}`,
    )
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
