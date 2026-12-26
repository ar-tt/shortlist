import assert from 'node:assert/strict'

export const origin = new URL(process.env.TEST_URL || 'http://127.0.0.1:4407').origin

// Exercise navigation, credits and sharing without contacting any outside site.
export async function localOnly(page, errors) {
  await page.context().route('**/*', (route) => {
    const request = new URL(route.request().url())
    if (request.origin === origin) return route.continue()
    errors.push('Unexpected external request to ' + request.origin)
    return route.abort()
  })
}

export function checkRoundData(state) {
  const { profile, clues, done, answer } = state
  const turn = clues.length
  const data = JSON.stringify(state)
  assert.doesNotMatch(
    data,
    /"(?:logos?|marks?|covers?|location|network|followers|connections|asOf|linkedin|credits?|photoCredit|url|author|license|licenseUrl|originalUrl|sources)"\s*:/i,
  )
  assert.doesNotMatch(data, /https?:\/\/|\/(?:marks|covers|credits)\//i)
  if (done) assert.deepEqual(Object.keys(answer).sort(), ['name', 'note', 'role'])
  else assert.equal(answer, undefined)
  if (turn >= 2 || done) assert.ok(profile.earlyCareerPlace?.trim())
  else assert.ok(!('earlyCareerPlace' in profile))
  if (turn >= 3 || done) {
    const roles = profile.experience.flatMap((group) => group.roles)
    const employers = new Set(profile.experience.map((group) => group.org))
    assert.equal(profile.roleCount, roles.length)
    assert.equal(profile.employerCount, employers.size)
  } else {
    assert.ok(!('roleCount' in profile))
    assert.ok(!('employerCount' in profile))
  }
  if (turn === 5 || done) {
    assert.match(profile.photo, /^[0-9a-f]+\.webp$/)
    assert.ok(profile.headline && profile.about)
  } else {
    for (const key of ['photo', 'headline', 'about']) assert.ok(!(key in profile))
  }
}
