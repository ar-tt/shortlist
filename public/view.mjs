import { icon, orgMark, engraving } from './icons.mjs'
import { associated, artwork } from './organization-art.mjs'
import { markFile } from './marks.mjs'
import { STAGES, issue, recordKey, isBonus, COST, gameLink } from './rules.mjs'

const formatDay = (day) =>
  new Date(day + 'T12:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
const escapeText = (str) =>
  str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
function copyName() {
  return `<button class="secondary" data-copy-name>${icon('copy', 16)}<span>Copy name</span></button>`
}
function lookup(inProfile = false, mode) {
  if (!inProfile || mode === 'famous') return `<div class="lookup" ${inProfile ? 'id="search-links"' : ''}><input hidden readonly data-name-field aria-label="Copy name"></div>`
  return `<div class="lookup"${inProfile ? ' id="search-links"' : ''}>
    <input hidden readonly data-name-field aria-label="Copy the executive’s name">
    <a class="destination" href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">Open LinkedIn® homepage ${icon('ext', 15)}</a>
  </div>`
}

function photoNotice(round) {
  if (!round.profile.photo) return ''
  if (!round.done) return `<button class="photo-credit" data-modal="credit" aria-haspopup="dialog">${icon('lock',14)} Portrait credit</button>`
  return `<a class="photo-credit" href="/credits/${round.profile.photo}" target="_blank" rel="noopener noreferrer">Portrait credit ${icon('ext', 14)}</a>`
}

function ticket(round, popup = false) {
  const label = round.mode === 'famous' ? 'Famous' : 'Finance'
  const number = issue(round.day, round.mode)
  const score = round.points
  const bursts = popup && score >= 80 ? Array.from({ length: score === 100 ? 18 : 8 },
    (_, i) => `<i style="--angle:${(i % 9 - 4) * 21}deg;--delay:${(i * 31) % 105}ms;--side:${i % 2 ? 1 : -1}"></i>`).join('') : ''
  return `<div class="ticket-stage" data-score="${score}">
      <canvas width="1200" height="780" class="souvenir" role="img" aria-label="Shortlist ${label} scorecard, puzzle ${number}, ${score} out of 100 points${round.guided ? ', with name hints' : ''}"></canvas>
      ${bursts ? `<div class="paper-burst" aria-hidden="true">${bursts}</div>` : ''}
    </div>
    <div class="ticket-tools">
      ${popup ? `<div class="fact-score">${score} / 100 points${round.guided ? ' · Name hints' : ''}</div>` : ''}
      <p class="ticket-caption${popup ? ' sr' : ''}" role="status">${popup ? 'Printing scorecard…' : 'Share your score without giving away the answer.'}</p>
      <a class="${popup ? 'link' : 'ts-button'} save-ticket" download="Shortlist-${round.mode === 'famous' ? 'Famous-' : ''}${number}.png" hidden>Save PNG ${icon('down',18)}</a>
    </div>`
}

function fact(round, pass) {
  const { answer, corrected, profile } = round
  return `<div class="fact">
  ${ticket(round, true)}
  <div class="fact-person"><span class="portrait${profile.frame ? ' ' + profile.frame : ''}"><img width="76" height="76" alt="" src="/assets/portraits/${profile.photo}"></span><div><h3>${answer.name}</h3><p>${profile.headline}</p></div></div>
  ${corrected ? '<p class="fixed-name">Spelling corrected automatically.</p>' : ''}
  <section class="fact-note">
    <svg class="seal" aria-hidden="true" viewBox="0 0 90 90">
      <circle cx="45" cy="45" r="41"/><circle cx="45" cy="45" r="37" stroke-dasharray="1 3"/>
      <path d="M21 47a24 24 0 1 1 48 0" id="seal-curve" stroke="none"/>
      <text><textPath href="#seal-curve" startOffset="50%">SHORTLIST</textPath></text>
      <path d="M29 63h32M16 48h5M69 48h5"/>
      <text x="45" y="56" class="seal-issue">#${issue(round.day, round.mode)}</text>
    </svg>
    <h3>Fun fact</h3><p>${answer.note}</p></section>
  <div class="fact-actions"><button data-close class="ts-button">View full career</button>${copyName()}</div>
  <div class="fact-details">${lookup(false, round.mode)}${photoNotice(round)}</div>
  ${pass ? doubleAction(round, pass) : ''}
 </div>`
}

export function header(daily = true, mode) {
  const nav = [
    ['archive', 'Archive'],
    ['stats', 'My stats'],
    ['help', 'Rules'],
  ]
  return `<header><div class="mast">
   <a href="/" class="brand" aria-label="Shortlist home"><img src="/assets/mark.svg" alt="" width="34" height="34"><span>Shortlist</span></a><span class="tagline">${mode === 'famous' ? 'Famous' : 'Finance'}</span>
   <nav aria-label="Game">
    <a href="${gameLink(mode)}" ${daily ? 'aria-current="page"' : ''}>${icon('calendar', 19)}<span>Today</span></a>
    ${nav.map(([id, label]) => `<button data-modal="${id}" aria-label="${label}" ${!daily && id === 'archive' ? 'aria-current="page"' : ''} aria-haspopup="dialog">${icon(id, 19)}<span>${id==='stats'?'<span class="my">My stats</span><span class="abridged">Stats</span>':label}</span></button>`).join('')}
   </nav></div></header>`
}

function schoolsFor({ clues, profile }) {
  return [clues[0], ...profile.earlierEducation]
}
const schoolAnchor = (index) => (index === 0 ? 'step-0' : 'school-' + index)

// The date is attached to the clue that is actually visible, never a later entry.
function yearOf(stop) {
  const year = stop.year || stop.period?.match(/\b(?:19|20)\d\d\b/)?.[0]
  return year ? (stop.period?.includes('Estimated') ? '≈' : '') + year : ''
}
function harbor(round) {
  const { mode, profile, done } = round
  const clues = done ? careerStops(round) : round.clues
  const selected = done ? 0 : clues.length - 1
  const title = profile.caption
  const image = '/assets/' + (mode === 'famous' ? 'famous' : 'finance') + '-harbor'
  return `<div class="banner harbor${title ? ' personal' : ''}" data-stop-index="${selected}" aria-hidden="true">
    <picture>
      <source media="(max-width:540px)" srcset="${image}-phone.webp">
      <img class="cover" src="${image}.webp" alt="" width="1608" height="335" draggable="false" fetchpriority="high">
    </picture>
    <div class="almanac">${clues.map((clue,i) => `<span ${i === selected ? '' : 'hidden'}>${yearOf(clue)}</span>`).join('')}</div>
    <div class="sun-path">${[1,2,3,4,5].map(()=>'<i></i>').join('')}</div>
    <div class="channel" style="--stop:${selected}" data-stops="${clues.length}">
      ${Array.from({length:STAGES}, (_,i) => `<i class="${i<clues.length?'visited':''}"></i>`).join('')}
      <div class="crossing-boat"><img alt="" src="/assets/ferry.svg" width="160" height="56" draggable="false"></div>
    </div>
  </div>`
}

function fieldCoin(field, initial) {
  return `<button id="flip" type="button" aria-label="Flip for a free hint about their field${initial?' and first initial':''}" aria-pressed="false">
    <span class="coin-face" aria-hidden="true"><span class="mystery-stamp">?</span>
      <span class="mystery-stamp reverse">${engraving(field)}</span></span>
  </button>`
}

function profileHeader(round) {
  const { profile: p, clues, answer, done } = round
  const final = clues.length === STAGES
  const recent = clues.length - 1
  const affiliation = (id, org, school = false) =>
    `<a href="#${id}">${orgMark(org, school, true)}<span>${org}</span></a>`
  const other = clues.findIndex(entry => entry.org !== clues[recent].org)
  const affiliations = recent ? affiliation('step-' + recent, clues[recent].org) +
    (other < 0 ? '' : affiliation('step-' + other, clues[other].org, other===0)) : ''
  const counts = !p.roleCount ? ''
    : round.mode === 'famous'
    ? `<a class="career-counts" href="#experience">${p.roleCount} career milestones</a>`
    : `<a class="career-counts" href="#experience">${p.roleCount} ${p.roleCount === 1 ? 'entry' : 'entries'} · ${p.employerCount} ${p.employerCount === 1 ? 'organization' : 'organizations'}</a>`
  const avatar = p.photo
    ? `<img src="/assets/portraits/${p.photo}" width="152" height="152" alt="${round.mode === 'famous' ? 'Portrait' : 'Executive portrait'}">`
    : fieldCoin(p.fieldHint || p.industry,p.initial)
  return `<section aria-labelledby="who" class="sheet profile ${final ? 'final' : ''}">
  ${harbor(round)}
  <div class="avatar${p.frame ? ' ' + p.frame : ''}">${avatar}</div>
  <div class="profile-tools">
    ${done && p.caption ? `<p class="inscription">${escapeText(p.caption)}</p>` : ''}
    ${!final ? `<label class="coin-label" for="flip">
      <svg aria-hidden="true" width="40" height="21" viewBox="0 0 40 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M38 5C27 19 12 18 3 5M2 13 2 4 12 5"/>
      </svg>
      <span>Flip for a hint</span><strong hidden>${escapeText(p.fieldHint || p.industry)}${p.initial ? `<small>Starts with ${escapeText(p.initial)}</small>` : ''}</strong></label>` : ''}
    ${done ? photoNotice(round) : final ? `<div class="logbook">${clues.map((clue,i) => `<a href="#step-${i}" ${i===recent?'':'hidden'}>
      <time>${yearOf(clue)}</time> <span>${escapeText(clue.title)}</span>${icon('right',15)}</a>`).join('')}</div>` : ''}
    <button class="profile-info" data-modal="info" aria-haspopup="dialog">${icon('help', 17)} Profile info</button>
  </div>
  <div class="identity">
    <div class="intro">
      <h1 tabindex="-1" id="who">${done ? answer.name : final ? '<span class="hidden-name">Who is it?</span>' : 'Whose career is this?'}</h1>
      ${p.headline || p.industry ? `<p class="headline">${p.headline || p.industry}</p>` : ''}
      <p class="geo">${p.earlyCareerPlace ? 'Early career in ' + p.earlyCareerPlace : 'Guess before the portrait appears on clue 5.'}</p>
      ${recent && !done ? '<p class="revisit">Drag the ferry or tap a stop to review clues.</p>' : ''}
      ${counts}
    </div>
    <div class="affiliations${recent ? '' : ' enrollment'}">${affiliations}</div>
  </div>
  ${!done && recent && !final ? `<div class="phone-stop"><a href="#step-${recent}">${icon('job',16)} ${escapeText(clues[recent].org)} ${icon('right',14)}</a></div>` : ''}
  ${done ? '' : clueFile(round)}
  ${done ? `<button class="more-links" aria-expanded="false" aria-controls="copy-options search-links copy">${round.mode === 'famous' ? 'Copy or share' : 'Copy or look up'} ${icon('down',16)}</button><div class="profile-actions" id="copy-options"><button class="ts-button" id="share">${icon('share',17)}<span>Copy result</span></button>${copyName()}</div>` : ''}
  ${done ? lookup(true, round.mode) + '<textarea id="copy" aria-label="Copy this result" rows="3" readonly hidden></textarea>' : ''}
 </section>`
}

// Make a studio, district, federation or parent mark understandable without
// recognizing the image. Do not imply that the artist worked for a distributor.
function relationship(org) {
  if (!Object.hasOwn(associated, org)) return ''
  const label = associated[org]
  return `<span class="sr">Logo of ${escapeText(label)}</span>`
}

const degreeNames = {
  MBA: 'Master of Business Administration', PhD: 'Doctor of Philosophy',
  AB: 'Bachelor of Arts', BA: 'Bachelor of Arts', BS: 'Bachelor of Science',
  MA: 'Master of Arts', MS: 'Master of Science', MSc: 'Master of Science',
  JD: 'Juris Doctor', DESS: 'Postgraduate specialist diploma',
}
function qualification(school) {
  const short = school.title.match(/^([A-Za-z]+)\b/)?.[1]
  if (!Object.hasOwn(degreeNames, short) || school.detail?.includes(degreeNames[short])) return school.title
  const long = degreeNames[short] + school.title.slice(short.length)
  return `<abbr title="${long}" aria-label="${long}">${school.title}</abbr>`
}

// One local return beside the record targeted by a clue or an affiliation.
// Keep the rest of the timeline in date order, including later appointments.
function backToGuess(clues, done) {
  if (done) return ''
  const final = clues.length === STAGES
  return `<a class="back-to-guess" href="#${final?'guess':'name'}">${icon('right',15)} ${final?'Back to choices':'Back to guess'}</a>`
}

// A cancellation mark identifies the section at the edge of each printed record.
function postmark(school) {
  const art = school
    ? '<path d="M65 21 82 14 99 21 82 28ZM71 24V32Q82 40 93 32V24M98 22V33M96 36 98 33 100 36"/>'
    : '<rect x="68" y="18" width="28" height="19" rx="3"/><path d="M76 18V14H88V18M68 24Q82 32 96 24M80 27V30H84V27"/>'
  return `<svg aria-hidden="true" class="postmark" viewBox="0 0 110 54" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
    <g transform="rotate(-10 82 27)">
      <circle cx="82" cy="27" r="25"/><circle cx="82" cy="27" r="21" stroke-dasharray=".5 3"/>${art}
    </g>
    <path d="M2 19q10 -5 20 0t20 0q6 -3 11 -2M2 27q10 -5 20 0t20 0q6 -3 11 -2M2 35q10 -5 20 0t20 0q6 -3 11 -2"/>
  </svg>`
}
function education(round) {
  const schools = schoolsFor(round)
  const first = round.clues.length === 1 ? 'milestone newest' : 'milestone'
  return `<section class="sheet resume education">${postmark(true)}<h2>${round.mode === 'famous' ? 'Education &amp; training' : 'Education'}</h2>
    <ul>${schools
      .map(
        (school, i) => `<li class="position">${orgMark(school.org, true)}
      <div id="${schoolAnchor(i)}" tabindex="-1" class="jobs ${i === 0 ? first : ''}">
        <h3>${school.org}</h3>${relationship(school.org)}
        <div class="qualification"><p class="org">${qualification(school)}</p>
        <p class="period">${school.period || school.year}</p></div>
        ${school.detail ? `<p class="description">${school.detail}</p>` : ''}
        ${i === 0 ? backToGuess(round.clues,round.done) : ''}
      </div>
    </li>`,
      )
      .join('')}</ul></section>`
}

function experience({ clues, profile, mode, done }) {
  if (!profile.experience.length) return ''
  function company({ org, duration, roles }) {
    const grouped = roles.length > 1
    const heading = grouped
      ? `<h3 class="employer">${org}</h3>${relationship(org)}<p class="tenure">${duration || roles.length + (mode === 'famous' ? ' milestones' : ' entries')}</p>`
      : ''
    function position({ title, period, detail, step, noteStep }) {
      const anchor = step ? `id="step-${step}" tabindex="-1"` : noteStep ? `id="note-${noteStep}" tabindex="-1"` : ''
      const classes = [
        'job',
        grouped && 'grouped',
        step && 'milestone',
        step === clues.length - 1 && 'newest',
      ]
      return `<li ${anchor} class="${classes.filter(Boolean).join(' ')}">
        ${grouped ? `<h4>${title}</h4>` : `<h3>${title}</h3><p class="org">${org}</p>${relationship(org)}`}
        <p class="period">${period}</p>
        ${detail ? `<p class="description">${detail}</p>` : ''}
        ${anchor ? backToGuess(clues,done) : ''}
      </li>`
    }
    return `<li class="position">${orgMark(org)}<div class="jobs">${heading}
      <ol class="positions">${roles.map(position).join('')}</ol></div></li>`
  }
  return `<section class="sheet resume experience">${postmark(false)}<h2 id="experience" tabindex="-1">${done ? 'Career history' : mode === 'famous' ? 'Career milestones' : 'Experience'}</h2>
    <ul>${profile.experience.map(company).join('')}</ul></section>`
}
// Only show a proprietor or image credit once the corresponding employer is visible.
export function markNotices(round) {
  const entries = [...schoolsFor(round), ...round.profile.experience]
  const files = new Set(entries.map(({ org }) => markFile(org)))
  const notices = []
  if (files.has('citigroup.png'))
    notices.push(
      'Citi and the Arc Design are service marks of Citigroup Inc. or its affiliates. © 2005–2026 Citigroup Inc. All rights reserved.',
    )
  if (files.has('jpmorgan-chase.png'))
    notices.push(
      'JPMorgan Chase marks belong to JPMorgan Chase Bank, N.A. © JPMorgan Chase &amp; Co. or its subsidiaries.',
    )
  if (files.has('fidelity-investments.png'))
    notices.push(
      '<a href="https://commons.wikimedia.org/wiki/File:Fidelity_Logo.jpg" target="_blank" rel="noopener noreferrer">Fidelity Logo</a> by Prodbot, cropped and converted to PNG. Original and crop licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Fidelity marks belong to FMR LLC or its affiliates.',
    )
  const credits = new Map()
  for (const { org } of entries) {
    const file = markFile(org)
    if (file && Object.hasOwn(artwork, file) && !credits.has(file))
      credits.set(file, Object.hasOwn(associated, org) ? associated[org] : org)
  }
  if (credits.size) {
    const links = [...credits].map(([file, name]) =>
      `<a href="/artwork/${file}" target="_blank" rel="noopener noreferrer">${escapeText(name)}</a>`)
    notices.push(`<details><summary>Logo credits (${links.length})</summary>${links.join(' · ')}</details>`)
  }
  return notices.join(' ')
}

// Reuse exactly the five clue records. A job can start before graduation,
// so keep the source link when putting the recap in chronological order.
function careerStops(round) {
  const steps = round.clues.map((entry, i) => {
    const year = i ? entry.period.match(/\b(?:19|20)\d\d\b/)?.[0] : entry.year
    const estimated = entry.period?.includes('Estimated')
    return { ...entry, year, estimated, target: 'step-' + i, school: !i }
  })
  return steps.sort((a, b) => Number(a.year) - Number(b.year))
}
// Keep the full organizations in the accessible names and in the selected record.
const shortStopNames = {
  'Los Angeles law practice': 'LA law',
  'Donaldson, Lufkin & Jenrette': 'DLJ',
  'American Express': 'Amex',
  'Buffett-Falk & Co.': 'Buffett',
  'First Boston': 'Bonds',
  'University of Illinois Urbana-Champaign': 'Illinois',
  'Enterprise Integration Technologies': 'EIT',
  'The Art Institute of Fort Lauderdale': 'Fashion',
  'US Open': 'US Open',
}
function stopCaption(step, steps) {
  const peers = steps.filter(s => s.year === step.year)
  if (peers.length === 1) return ''
  const shortName = ({ org }) => shortStopNames[org] || org.split(' ')[0]
  const name = shortName(step)
  if (name.length <= 8 && peers.every(s => s === step || shortName(s) !== name)) return name
  return step.school ? 'School' : 'Role ' + (peers.filter(s => !s.school).indexOf(step) + 1)
}
function highlights(round) {
  const steps = careerStops(round)
  if (steps.length !== STAGES || steps.some(s => !s.year)) return ''
  const captions = steps.map(step => stopCaption(step, steps))
  return `<section class="sheet crossing" aria-labelledby="highlights">
    <h2 id="highlights" tabindex="-1">Career highlights</h2>
    <p>Five clues in date order. Tap a year or drag the ferry.</p>
    <div class="route" role="group" aria-label="Career highlights by year">
      <img class="route-boat" src="/assets/ferry.svg" width="160" height="56" alt="" draggable="false">
      ${steps.map(({ year, org, estimated }, i) =>
        `<button type="button" data-stop="${i}" aria-pressed="${i === 0}" aria-label="${estimated ? '≈' : ''}${year}${captions[i]?' '+escapeText(captions[i]):''}, ${escapeText(org)}${estimated?', estimated year':''}"><time datetime="${year}">${estimated ? '≈' : ''}${year}</time>${captions[i] ? ' <small>' + escapeText(captions[i]) + '</small>' : ''}</button>`
      ).join('')}
    </div>
    <div class="landings" aria-live="polite">${steps.map(({ target, org, title, school, estimated, detail, year, period }, i) =>
      `<a href="#${target}" ${i > 0 ? 'hidden' : ''}><strong>${escapeText(org)}</strong>
        <span>${escapeText(title)}</span>
        <small>${escapeText(period || year)}</small>${detail ? `<p>${escapeText(detail)}</p>` : ''}
        <b>View ${estimated ? 'estimated ' : ''}${year} ${school ? 'school record' : round.mode === 'famous' ? 'milestone' : 'position'} ${icon('right', 16)}</b></a>`
    ).join('')}</div>
  </section>`
}

export function pathway(round) {
  return `<div class="history">${experience(round)}${education(round)}</div>`
}
export function guessHint(round) {
  const guess = round.moves.at(-1)
  if (round.moves.length) return (guess ? 'Incorrect' : 'Skipped') + ' · −20 pts · ' + round.points + ' left'
  return 'A miss costs 20 pts. Your ticket notes name hints.'
}
function controls(round, ready) {
  const final = round.clues.length === STAGES
  return `<form id="guess" autocomplete="off" class="${final ? 'last' : ''}">
   ${
     final
       ? `<fieldset aria-describedby="clue-4"><legend><span>Final shortlist</span><span class="picked" aria-live="polite"></span></legend>
    <div class="finalists">${round.choices.map((name,i) => `<label><input type="radio" name="finalist" value="${escapeText(name)}" required><b aria-hidden="true">${'ABC'[i]}</b><span>${escapeText(name)}</span>${icon('check',18)}</label>`).join('')}</div>
   </fieldset>`
       : '<label for="name">Your guess</label>'
   }
   <div class="actions">
    ${
      final
        ? ''
        : `<div class="field">
     <input id="name" placeholder="Full name or surname" aria-describedby="clue-${round.clues.length - 1} guess-hint error" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="80" enterkeyhint="go" ${ready ? '' : 'disabled'}>
    </div>`
    }
    <button type="submit" class="ts-button" ${ready && !final ? '' : 'disabled'}><span class="guess-text">${final ? 'Choose a name first' : 'Guess'}</span></button>
   </div>
   <div class="ways">
   ${final ? '' : `<button type="button" id="hints" aria-haspopup="dialog" ${ready ? '' : 'disabled'}>${icon('search',16)} Free name hints</button>`}
   <button type="button" id="pass" class="skip-clue" ${ready ? '' : 'disabled'}>${final ? 'Give up' : 'Skip clue · −' + COST + ' pts ' + icon('next',16)}</button></div>
   <p id="error" class="warning" role="alert" hidden></p>
   ${final ? '' : `<p id="guess-hint" data-last="${round.moves.length ? round.moves.at(-1) ? 'miss':'skip' : ''}">${guessHint(round)}</p>`}
 </form>`
}
function clueFile(round) {
  const famous = round.mode === 'famous'
  const labels = ['Early years','Early career','Milestone','Breakthrough','Final clue']
  const n=round.clues.length
  const evidence=new Set(round.profile.experience.flatMap(group=>group.roles.map(job=>job.noteStep)))
  const target = i => (evidence.has(i)?'note-':'step-')+i
  const notes=round.profile.notes
  function punchedStop(title,i) {
    const visible = i < n
    const year = visible ? yearOf(round.clues[i]) : ''
    const current = i === n-1
    const state = !visible ? 'locked' : current ? 'latest' : round.moves[i] ? 'missed' : 'skipped'
    const symbol = visible ? current ? i+1 : icon(state === 'missed' ? 'close' : 'next',18) : icon('lock',14)
    const label = 'Clue ' + (i+1) + ' of ' + STAGES + (visible ? ', ' + title + ', ' + year : '') + ', ' + state
    return `<button type="button" data-leaf="${i}" data-state="${state}" aria-label="${label}" aria-pressed="${current}" ${visible ? '' : 'disabled'}>${symbol}</button>`
  }
  return `<section class="file" aria-label="Unlocked clues">
    <div class="path-head"><span>Clue ${n} of ${STAGES}</span>
      <div class="punches" role="group" aria-label="Review unlocked clues">${labels.map(punchedStop).join('')}</div>
    </div>
    <div class="leaves">${notes.map((text,i)=>`<div class="leaf" ${i===n-1?'':'hidden'}>
      <div class="kicker"><b>${labels[i]}</b><time>${yearOf(round.clues[i])}</time></div>
      <p id="clue-${i}">${escapeText(text)}</p>
      <a href="#${target(i)}">View record ${icon('right',16)}</a>
    </div>`).join('')}</div>
  </section>`
}
function movesList(round) {
  if (!round.moves.length) return ''
  return `<ol class="attempts" aria-label="Your guesses">${round.moves
    .map((name, i) => {
      const win = round.won && i === round.moves.length - 1
      const corrected = round.corrected && i === round.moves.length - 1
      return `<li class="${name ? (win ? 'win' : 'miss') : 'skip-row'}">${icon(name ? (win ? 'check' : 'close') : 'next', 16)}<span class="sr">Clue ${i + 1}.</span>
  <span class="move-name">${corrected ? '<small>Spelling corrected to </small>' : ''}<bdi>${name ? escapeText(name) : 'Skipped'}</bdi></span><span class="change">${win ? 'Solved' : '−20'}</span></li>`
    })
    .join('')}</ol>`
}

function scoreStrip(record, compact=false) {
  if (!record?.moves?.length) return ''
  const steps=Array.from({length:STAGES},(_,i)=>{
    const state=i>=record.moves.length?'empty':record.won&&i===record.moves.length-1?'hit':record.moves[i]?'wrong':'pass'
    return `<i class="${state}">${state==='empty'?i+1:icon(state==='hit'?'check':state==='pass'?'next':'close',16)}</i>`
  }).join('')
  return `<div class="round-strip ${compact?'mini':''}" aria-hidden="true">${steps}</div>`
}

function result(round) {
  const { won, moves } = round
  return `<div class="result ${won ? 'solved' : 'lost'}">
    <h2 class="verdict">${won ? `Solved in ${moves.length} clue${moves.length === 1 ? '' : 's'}!` : 'Better luck next time'}</h2>
    <div class="result-actions">
      <button class="ticket-button" data-modal="ticket" aria-haspopup="dialog"><canvas class="preview-ticket" width="1200" height="780" aria-hidden="true"></canvas><span>${icon('share',17)} Get my scorecard</span></button>
    </div>
    <div class="result-links">
      <a class="journey" href="#highlights">Career highlights ${icon('down',15)}</a>
      <button type="button" class="link reopen-fact" data-modal="fact">Fun fact ${icon('right', 15)}</button>
    </div>
   </div>`
}
function roundDetails(round, today, practice) {
  return `<details class="round-details"><summary>Guesses and replay ${icon('down',16)}</summary>
    ${round.guided ? '<p>Played with name hints</p>' : ''}${movesList(round)}
    <div class="again">
      ${today === round.day ? '<button class="link" data-modal="archive">Open archive</button>' : `<a class="link" href="${gameLink(round.mode)}">Play today’s puzzle</a>`}
      <a class="link" href="${escapeText(gameLink(round.mode,round.day,true))}">Replay for practice</a>
    </div>
    ${practice ? '<p>Practice leaves your daily result unchanged.</p>' : ''}
  </details>`
}
function doubleAction(round, pass, onBoard = false) {
  const last = pass.stamps.at(-1)
  if (last.count === 2) return `<div class="double-complete">${icon('check', 19)} Daily double · ${last.points}/200</div>`
  const next = round.mode === 'famous' ? 'Finance' : 'Famous'
  return `<a class="double-link${onBoard ? ' edition-switch' : ''}" href="${gameLink(next.toLowerCase())}">Play ${next} for a daily double ${icon('right', 17)}</a>`
}

function weekTicket(pass) {
  if (!pass) return ''
  const status = ['No puzzle completed', 'One puzzle completed', 'Daily double']
  return `<section class="week-ticket" aria-label="Last seven days">
    <div class="week-top"><h3>Last 7 days</h3><span>${pass.days} of 7 played</span></div>
    <ol class="stamps">${pass.stamps.map(({ day, count }, i) =>
      `<li data-punch="${count}"><span class="sr">${formatDay(day)}. ${status[count]}.</span>
        <b aria-hidden="true">${count === 2 ? '2' : count === 1 ? icon('check', 17) : '·'}</b>
        <span aria-hidden="true">${i === 6 ? 'Today' : ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(day).getUTCDay()]}</span></li>`
    ).join('')}</ol>
    <p>${pass.days === 0 ? 'Finish either daily puzzle to stamp a day. Play both to earn a double.' :
      `${pass.early} solved before the portrait · ${pass.doubles} daily double${pass.doubles === 1 ? '' : 's'}`}</p>
  </section>`
}

export function board(round, today, streak, practice = false, ready = true, pass) {
  const { day, points, done, clues } = round
  const daily = today === day
  const n = clues.length
  const ticketPanel = `  <aside aria-label="Puzzle">
    <section class="sheet game">
      <div class="datebar"><h2>${practice ? 'Practice' : round.mode === 'famous' ? (daily ? 'Famous' : 'Famous archive') : daily ? 'Finance' : 'Archive'} #${issue(day, round.mode)}</h2><strong class="points">${points} pts</strong></div>
      <div class="date"><time datetime="${day}">${formatDay(day)}</time>
       ${practice ? '<a href="' + gameLink(round.mode,day) + '">Exit practice</a>' : daily ? `<span class="streak">${icon('flame', 16)} ${streak} day streak</span>` : `<a href="${gameLink(round.mode)}">Today’s puzzle</a>`}</div>
      ${done ? result(round) : controls(round, ready)}
      ${done ? '' : movesList(round)}
      ${done && daily && !practice && pass ? `<div class="after-play">${doubleAction(round, pass, true)}
        <div class="next-issue"><b>Tomorrow in ${round.mode === 'famous' ? 'Famous' : 'Finance'}</b>
          <p>${escapeText(round.nextPreview)}</p></div>${weekTicket(pass)}</div>` : ''}
      ${done && daily && !practice && pass?.stamps.at(-1).count === 1 ? '' : `<a class="edition-switch" href="${round.mode === 'famous' ? '/play' : '/famous'}">${round.mode === 'famous' ? 'Try the finance puzzle' : 'Easier game · Famous people'} ${icon('right',16)}</a>`}
      ${done ? roundDetails(round, today, practice) : ''}
    </section>
  </aside>`
  const documents = `    ${!done && n > 1 && n < STAGES ? `<div class="phone-brief sheet">
      <strong>${escapeText(clues[n-1].title)}</strong>
      <span>${escapeText(clues[n-1].period || '')}</span>
      <span>Early career in ${escapeText(round.profile.earlyCareerPlace || '')}</span>
      <a href="#experience">${round.profile.roleCount ? round.profile.roleCount + (round.mode==='famous' ? ' career milestones' : ' entries at ' + round.profile.employerCount + ' organizations') : 'Career record'} ${icon('down',14)}</a>
    </div>` : ''}
    ${round.profile.about ? `<section class="sheet resume about"><h2>About</h2><p>${round.profile.about}</p></section>` : ''}
    ${done ? highlights(round) : ''}
    ${pathway(round)}
    ${n > 1 ? `<a class="sheet return-puzzle" href="#${done ? 'who' : n === STAGES ? 'guess' : 'name'}"><span aria-hidden="true">↑</span> ${done ? 'Back to profile' : n === STAGES ? 'Back to the three choices' : 'Back to your guess'}</a>` : ''}
`
  const edition = round.mode === 'famous' ? 'famous' : 'finance'
  if (done) return `<div class="layout" data-edition="${edition}">
    <article class="feed">${profileHeader(round)}${documents}</article>${ticketPanel}
  </div>`
  return `<div class="layout live-round" data-edition="${edition}">
    <div class="boarding">${profileHeader(round)}${ticketPanel}</div>
    <article class="feed">${documents}</article>
  </div>`
}

export function dialogBody(kind, dates, records, stats, day, round, pass) {
  const famous = round.mode === 'famous'
  const titles = {
    hints: 'Name hints',
    fact: round.done ? ['Round complete', 'On the last clue!', 'Got it in four!', 'Got it in three!', 'Second try!', 'First try!'][round.points / COST] : '',
    info: 'About this profile',
    archive: famous ? 'Famous archive' : 'Puzzle archive',
    stats: famous ? 'Famous stats' : 'Daily stats',
    help: 'How to play',
    surrender: 'Reveal the answer?',
    credit: 'See the photo credit?',
    ticket: 'Your scorecard',
  }
  const privacy = `<p class="fine"><b>Your guesses.</b> Enter public figures’ names only. The server checks your guesses when you submit, ask for hints or resume a round. It doesn’t keep a player history. This browser stores guesses, hint use and scores until you clear site data. Practice guesses go to the server but aren’t saved.</p>`
  let body
  if (kind === 'hints') {
    body = `<p>Pick a name or cross it off with the pencil. Hints are free and marked on your ticket.</p>
      <blockquote class="hint-recap">${escapeText(round.profile.notes.at(-1))}</blockquote>
      <div class="hint-list">${round.candidates.map(({name,hint}, i) =>
        `<div class="hint-row">
          <button type="button" data-candidate="${escapeText(name)}">
            <b aria-hidden="true">${"ABCDE"[i]}</b>
            <strong>${escapeText(name)}<svg class="pencil-stroke" aria-hidden="true" viewBox="0 0 150 16" preserveAspectRatio="none">
              <path d="M2 12Q33 7 65 8T148 4Q111 5 82 9T16 13" />
              <path opacity=".5" d="M5 11Q58 10 146 3" />
            </svg></strong><span>${escapeText(hint)}</span>${icon('right',18)}
          </button>
          <button type="button" data-cross="${escapeText(name)}" aria-label="Cross out ${escapeText(name)}" aria-pressed="false">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 21l1.3-5.8L16.2 3.3q1.4-1.4 2.8 0L20.7 5q1.4 1.4 0 2.8L8.8 19.7ZM14 5.5l4.5 4.5M4.3 15.2l4.5 4.5"/>
              <path d="M3 10h12a6 6 0 0 1 0 12h-5M9 4l-6 6 6 6"/>
            </svg>
          </button>
        </div>`
      ).join('')}</div>`
  } else if (kind === 'fact' && round.done) body = fact(round, pass)
  else if(kind==='credit' && !round.done && round.profile.photo){
    body=`<p>The photo title gives away the answer. Opening it ends this round with zero points.</p>
      <div class="result-actions"><button class="ts-button" data-close>Keep playing</button>
      <a class="photo-credit" id="credit-end" href="/credits/${round.profile.photo}" target="_blank" rel="noopener noreferrer">End round and open credit ${icon('ext',16)}</a></div>`
  }
  else if(kind==='ticket' && round.done){
    body=ticket(round)
  }
  else if (kind === 'info') {
    const p=round.profile
    const school=round.clues[0]
    const brief = round.done ? '' : `<div class="file-brief">
        ${p.caption ? `<h3>${escapeText(p.caption)}</h3>` : ''}
        ${p.headline || p.industry ? `<p>${p.headline || p.industry}</p>` : ''}
        ${p.earlyCareerPlace ? `<p>Early career in ${p.earlyCareerPlace}</p>` : ''}
        <p>${school.org} · ${yearOf(school)}</p>
        ${p.roleCount ? `<p>${p.roleCount} ${famous?'career milestones':'entries at '+p.employerCount+' organizations'} revealed</p>` : ''}
      </div>`
    body = `${brief}<p>${famous ? 'Famous draws on public biographies, interviews and career records. The first clue can be a school, training or childhood milestone. Single dates may mark releases, performances or events.' : 'Shortlist builds each career from public biographies, filings and interviews. This reconstruction may differ from the executive’s LinkedIn® page. Roles may be missing or have changed since our review.'}</p>
      <p>“Estimated” marks dates inferred from known events. Year-only durations are approximate. Overlapping roles count once toward the time at each organization.</p>
      <p>The location identifies an early career setting. The counts cover only the entries you’ve uncovered so far.</p>
      <p>Logos identify schools, employers, teams or related organizations. Some are historical designs. Colored initials are abbreviations. The year in the harbor follows the selected career record. The scenery is an illustration for each edition. All marks belong to their respective owners.</p>
      ${round.profile.photo ? photoNotice(round) : '<p>The last clue adds a portrait and three possible names.</p>'}
      <p class="fine">Read the <a href="/legal" target="_blank" rel="noopener noreferrer">profile disclosure</a> for what we leave out and why.</p>`
    if (round.done) body += `<a href="${escapeText(gameLink(round.mode,day,true))}">Replay for practice</a>`
  } else if (kind === 'archive') {
    body = `<p>${dates.length} ${famous ? 'Famous' : 'Finance'} puzzles, each with a different person. Only today’s puzzle counts toward this streak.</p>
      <ul class="dates">${dates
        .map((date, i) => {
          const r = records[recordKey(date, round.mode)]
          const status = r?.done
            ? r.won
              ? `${r.points} pts`
              : 'Missed'
            : r?.moves.length
              ? 'Resume'
              : 'Play'
          return `<li><a href="${gameLink(round.mode, i ? date : undefined)}" ${day === date ? 'aria-current="page"' : ''}>
          <b>#${issue(date, round.mode)}</b><span>${i ? formatDay(date) : 'Today'}</span>
          ${scoreStrip(r,true)}
          <span>${day === date ? 'Open' : status === 'Play' && isBonus(date, round.mode) ? 'Bonus' : status} ${icon(day === date ? 'check' : 'right', 16)}</span>
        </a></li>`
        })
        .join('')}</ul>`
  } else if (kind === 'stats') {
    body = `<dl class="numbers">${[
      ['Played', stats.played],
      ['Solved', stats.won],
      ['Streak', stats.streak],
      ['Points', stats.score],
    ]
      .map(([label, n]) => `<div><dt>${label}</dt><dd>${n}</dd></div>`)
      .join('')}</dl>
      ${weekTicket(pass)}
      <h3>Clues needed to solve</h3>
      <ol class="bars">${stats.distribution.map((count, i) => `<li><span>${i + 1}</span><div><div style="width:${(count * 100) / Math.max(1, ...stats.distribution)}%"></div></div><b>${count}</b></li>`).join('')}</ol>
      <p>${stats.played ? 'Stats track daily results for this edition on this browser.' : 'Finish today’s puzzle to see your first result here.'} The ticket combines both editions. Finish both on the same day for a double. Streaks stay separate.</p>${privacy}`
  } else if (kind === 'surrender') {
    body =
      '<p>This ends the puzzle with zero points. You still have one guess left.</p><div class="result-actions"><button class="ts-button" data-close>Keep playing</button><button id="reveal">Reveal answer</button></div>'
  } else {
    body = `<p>Name the ${famous ? 'famous person' : 'finance leader'} in five clues or fewer. Tap <b>Free name hints</b> for a free list of candidates and what they’re known for.</p>
      <ol class="rules">
        <li>${icon('cap', 25)}<span><b>Start with the first clue.</b> Flip the coin for their field. On clue 4 it adds the first initial. The coin is free and leaves no mark on the ticket. The next four clues reveal career milestones. Select a punch to reread it. ${famous ? 'The newest milestone appears' : 'Each employer’s newest position appears'} first.</span></li>
        <li>${icon('search', 24)}<span><b>Make a guess.</b> Enter a full name or surname. Press Guess to submit. We check for up to two typos after you submit. Each miss or skip reveals more of the career. The last clue gives you a written achievement, a portrait and three choices.</span></li>
        <li>${icon('coin', 25)}<span><b>Keep your points.</b> Start at 100. Each miss or skip costs 20. Solve before you run out.</span></li>
      </ol><p>New puzzle at midnight in New York. Finish either puzzle to stamp your seven-day ticket. Finish both for a daily double. Each edition keeps its own winning streak.</p>
      <button data-close class="ts-button">Got it</button>
      ${privacy}
      <p class="fine">Based on public biographies and interviews. Dates mark career milestones. Shortlist is an independent game.</p>`
  }
  return `<div class="dialog-head"><h2 id="dialog-title">${titles[kind]}</h2><button data-close aria-label="Close">${icon('close', 22)}</button></div><div class="dialog-body"${kind === 'stats' ? ' tabindex="0" role="region" aria-label="Game statistics"' : ''}>${body}</div>${kind === 'archive' ? '<button class="oldest" hidden>Older puzzles ↓</button>' : ''}`
}
