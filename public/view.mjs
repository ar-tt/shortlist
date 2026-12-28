import { icon, orgMark } from './icons.mjs'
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
  if (mode === 'famous') return `<div class="lookup" ${inProfile ? 'id="search-links"' : ''}><input hidden readonly data-name-field aria-label="Copy name"></div>`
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
  <div class="fact-actions"><button data-close class="ts-button">See result</button>${copyName()}</div>
  ${lookup(false, round.mode)}
  ${photoNotice(round)}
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
   <a href="/" class="brand" aria-label="Shortlist home"><img src="/assets/mark.svg" alt="" width="34" height="34"><span>Shortlist</span></a><span class="tagline">${mode === 'famous' ? 'Famous' : 'Daily career puzzle'}</span>
   <nav aria-label="Game">
    <a href="${gameLink(mode)}" ${daily ? 'aria-current="page"' : ''}>${icon('calendar', 19)}<span>Today</span></a>
    ${nav.map(([id, label]) => `<button data-modal="${id}" aria-label="${label}" ${!daily && id === 'archive' ? 'aria-current="page"' : ''} aria-haspopup="dialog">${icon(id, 19)}<span>${label}</span></button>`).join('')}
   </nav></div></header>`
}

function schoolsFor({ clues, profile }) {
  return [clues[0], ...profile.earlierEducation]
}
const schoolAnchor = (index) => (index === 0 ? 'step-0' : 'school-' + index)

function profileHeader(round) {
  const { profile: p, clues, answer, done } = round
  const final = clues.length === STAGES
  const recent = clues.length - 1
  const affiliation = (id, org, school = false) =>
    `<a href="#${id}">${orgMark(org, school, true)}<span>${org}</span></a>`
  const affiliations = recent
    ? affiliation('step-' + recent, clues[recent].org) + affiliation(schoolAnchor(0), clues[0].org, true)
    : schoolsFor(round)
        .map((school, i) => affiliation(schoolAnchor(i), school.org, true))
        .join('')
  const counts = !p.roleCount ? ''
    : round.mode === 'famous'
    ? `<a class="career-counts" href="#experience">${p.roleCount} career milestones</a>`
    : `<a class="career-counts" href="#experience">${p.roleCount} ${p.roleCount === 1 ? 'role' : 'roles'} · ${p.employerCount} ${p.employerCount === 1 ? 'organization' : 'organizations'}</a>`
  const avatar = p.photo
    ? `<img src="/assets/portraits/${p.photo}" width="152" height="152" alt="${round.mode === 'famous' ? 'Portrait' : 'Executive portrait'}">`
    : '<span class="mystery-stamp" aria-hidden="true">?</span>'
  return `<section aria-labelledby="who" class="sheet profile ${final ? 'final' : ''}">
  <div class="banner${p.caption ? ' personal' : ''}">
    <img class="cover" src="/assets/skyline-1540.webp" srcset="/assets/skyline-880.webp 880w, /assets/skyline-1540.webp 1540w" sizes="(max-width: 850px) 100vw, 792px" alt="" width="792" height="198" fetchpriority="high">
    ${p.caption ? `<span class="cover-caption">${escapeText(p.caption)}</span>` : ''}
  </div>
  <div class="avatar${p.frame ? ' ' + p.frame : ''}">${avatar}</div>
  <div class="profile-tools">
    ${photoNotice(round)}
    <button class="options" data-modal="more" aria-label="More profile and puzzle options" aria-haspopup="dialog">•••</button>
    <button class="profile-info" data-modal="info" aria-haspopup="dialog">${icon('help', 17)} Profile info</button>
  </div>
  <div class="identity">
    <div class="intro">
      <h1 tabindex="-1" id="who">${done ? answer.name : final ? '<span class="sr">Name hidden</span><span class="hidden-name" aria-hidden="true"></span>' : round.mode === 'famous' ? 'Mystery figure' : 'Mystery executive'}</h1>
      ${p.headline || p.industry ? `<p class="headline">${p.headline || p.industry}</p>` : ''}
      <p class="geo">${p.earlyCareerPlace ? 'Early career in ' + p.earlyCareerPlace : 'Can you name them before the portrait?'}</p>
      ${counts}
    </div>
    <div class="affiliations">${affiliations}</div>
  </div>
  ${done ? `<button class="more-links" aria-expanded="false" aria-controls="copy-options search-links copy">${round.mode === 'famous' ? 'Copy or share' : 'Copy or look up'} ${icon('down',16)}</button><div class="profile-actions" id="copy-options"><button class="ts-button" id="share">${icon('share',17)}<span>Copy result</span></button>${copyName()}</div>` : ''}
  ${done ? lookup(true, round.mode) + '<textarea id="copy" aria-label="Copy this result" rows="3" readonly hidden></textarea>' : ''}
 </section>`
}

// Make a studio, district, federation or parent mark understandable without
// recognizing the image. Do not imply that the artist worked for a distributor.
function relationship(org) {
  if (!Object.hasOwn(associated, org)) return ''
  const label = associated[org]
  const prefix = /School District$/.test(label) ? '' : 'Logo of '
  return `<p class="art-label">${prefix}${escapeText(label)}</p>`
}

const degreeNames = {
  MBA: 'Master of Business Administration', PhD: 'Doctor of Philosophy',
  AB: 'Bachelor of Arts', BA: 'Bachelor of Arts', BS: 'Bachelor of Science',
  MA: 'Master of Arts', MS: 'Master of Science', MSc: 'Master of Science',
  JD: 'Juris Doctor', DESS: 'Postgraduate specialist diploma',
}
function degreeName(school) {
  const short = school.title.match(/^([A-Za-z]+)\b/)?.[1]
  if (!Object.hasOwn(degreeNames, short) || school.detail?.includes(degreeNames[short])) return ''
  return `<p class="degree-name">${degreeNames[short]}</p>`
}

function education(round) {
  const schools = schoolsFor(round)
  const first = round.clues.length === 1 ? 'milestone newest' : 'milestone'
  return `<section class="sheet resume education"><h2>${round.mode === 'famous' ? 'Education &amp; training' : 'Education'}</h2>
    <ul>${schools
      .map(
        (school, i) => `<li class="position">${orgMark(school.org, true)}
      <div id="${schoolAnchor(i)}" tabindex="-1" class="jobs ${i === 0 ? first : ''}">
        <h3>${school.org}</h3>${relationship(school.org)}
        <p class="org">${school.title}</p>${degreeName(school)}
        <p class="period">${school.period || school.year}</p>
        ${school.detail ? `<p class="description">${school.detail}</p>` : ''}
      </div>
    </li>`,
      )
      .join('')}</ul></section>`
}

function experience({ clues, profile, mode }) {
  if (!profile.experience.length) return ''
  function company({ org, duration, roles }) {
    const grouped = roles.length > 1
    const heading = grouped
      ? `<h3 class="employer">${org}</h3>${relationship(org)}<p class="tenure">${duration || roles.length + (mode === 'famous' ? ' milestones' : ' positions')}</p>`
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
      </li>`
    }
    return `<li class="position">${orgMark(org)}<div class="jobs">${heading}
      <ol class="positions">${roles.map(position).join('')}</ol></div></li>`
  }
  return `<section class="sheet resume experience"><h2 id="experience" tabindex="-1">${mode === 'famous' ? 'Career milestones' : 'Experience'}</h2>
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

// A career can start before graduate school. Order the stops by year and keep
// each original anchor, including the earliest school on the résumé.
function highlights(round) {
  const schools = schoolsFor(round)
  const start = schools.length - 1
  const steps = [schools[start], ...round.clues.slice(1)].map((entry, i) => {
    const year = i ? entry.period.match(/\b(?:19|20)\d\d\b/)?.[0] : entry.year
    const estimated = entry.period?.includes('Estimated')
    return { ...entry, year, estimated, target: i ? 'step-' + i : schoolAnchor(start), school: !i }
  })
  if (steps.length !== STAGES || steps.some(s => !s.year)) return ''
  steps.sort((a, b) => Number(a.year) - Number(b.year))
  return `<section class="sheet crossing" aria-labelledby="highlights">
    <h2 id="highlights" tabindex="-1">Career highlights</h2>
    <p>Tap a year or drag the ferry.</p>
    <div class="route" role="group" aria-label="Career highlights by year">
      <img class="route-boat" src="/assets/ferry.svg" width="160" height="56" alt="" draggable="false">
      ${steps.map(({ year, org, estimated }, i) =>
        `<button type="button" data-stop="${i}" aria-pressed="${i === 0}" aria-label="${estimated ? 'Estimated ' : ''}${year}, ${escapeText(org)}">${estimated ? '≈' : ''}${year}</button>`
      ).join('')}
    </div>
    <div class="landings" aria-live="polite">${steps.map(({ target, org, title, school, estimated }, i) =>
      `<a href="#${target}" ${i > 0 ? 'hidden' : ''}><strong>${escapeText(org)}</strong>
        <span>${escapeText(title)}</span><b>${estimated ? 'Estimated year · ' : ''}See ${school ? 'education' : 'position'} ${icon('right', 16)}</b></a>`
    ).join('')}</div>
  </section>`
}

export function pathway(round) {
  return `<div class="history">${experience(round)}${education(round)}</div>`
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
   ${final ? '' : '<p id="guess-hint">See five names for free. Each miss or skip costs 20 pts.</p>'}
 </form>`
}
function clueFile(round) {
  const famous = round.mode === 'famous'
  const labels = ['Early years','Early career','Career move','Breakthrough','Final clue']
  const n=round.clues.length
  const evidence=new Set(round.profile.experience.flatMap(group=>group.roles.map(job=>job.noteStep)))
  const target = i => i===4 ? 'who' : (evidence.has(i)?'note-':'step-')+i
  const notes=round.profile.notes
  return `<section class="file" aria-label="Unlocked clues">
    <div class="path-head"><span>Clue ${n} of ${STAGES}</span>
      <div class="punches" role="group" aria-label="Review unlocked clues"><img class="clue-boat" src="/assets/ferry.svg" alt="" width="160" height="56" draggable="false">${labels.map((title,i)=>`<button type="button" data-leaf="${i}" aria-label="${i+1}. ${i<n?title:'Locked'}" aria-pressed="${n===i+1}" ${i>=n?'disabled':''}>${i<n?i+1:icon('lock',14)}</button>`).join('')}</div>
    </div>
    <div class="leaves">${notes.map((text,i)=>`<div class="leaf" ${i===n-1?'':'hidden'}>
      <div class="kicker">${icon(i===0?'cap':i===4?'search':'job',18)} ${labels[i]}</div>
      <p id="clue-${i}">${escapeText(text)}</p>
      <a href="#${target(i)}">${i===0 ? (famous ? 'View school record' : 'View education') : i===4 ? 'See portrait' : (famous ? 'See milestone' : 'See position')} ${icon('right',16)}</a>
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

function result(round, today) {
  const { won, moves } = round
  return `<div class="result ${won ? 'solved' : 'lost'}">
    ${scoreStrip(round)}
    <h2 class="verdict">${won ? `Solved in ${moves.length} clue${moves.length === 1 ? '' : 's'}!` : 'Better luck next time'}</h2>
    <p>${round.answer.name} · ${round.answer.role}</p>${round.guided ? '<p class="guided">Played with name hints</p>' : ''}<button type="button" class="link reopen-fact" data-modal="fact">Read the fun fact ${icon('right', 16)}</button>
    <a class="journey" href="#highlights"><img src="/assets/ferry.svg" alt="" width="160" height="56">Explore career highlights ${icon('down',16)}</a>
    <div class="result-actions">
    <button class="ticket-button" data-modal="ticket" aria-haspopup="dialog"><canvas class="preview-ticket" width="1200" height="780" aria-hidden="true"></canvas><span>${icon('share',17)} Get my scorecard</span></button>
    ${today === round.day ? '<button class="ts-button" data-modal="archive">Play another puzzle</button>' : `<a class="ts-button" href="${gameLink(round.mode)}">Play today’s puzzle</a>`}
    <a class="link" href="${escapeText(gameLink(round.mode,round.day,true))}">Replay for practice</a></div>
   </div>`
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
  return `<div class="layout">
  <article class="feed">
    ${profileHeader(round)}
    ${round.profile.about ? `<section class="sheet resume about"><h2>About</h2><p>${round.profile.about}</p></section>` : ''}
    ${done ? highlights(round) : ''}
    ${pathway(round)}
    ${n > 1 ? `<a class="sheet return-puzzle" href="#${done ? 'who' : n === STAGES ? 'guess' : 'name'}"><span aria-hidden="true">↑</span> ${done ? 'Back to profile' : n === STAGES ? 'Back to the three choices' : 'Back to your guess'}</a>` : ''}
  </article>
  <aside aria-label="Puzzle">
    <section class="sheet game">
      <div class="datebar"><h2>${practice ? 'Practice' : round.mode === 'famous' ? (daily ? 'Famous' : 'Famous archive') : daily ? 'Daily' : 'Archive'} #${issue(day, round.mode)}</h2><strong class="points">${points} pts</strong></div>
      <div class="date"><time datetime="${day}">${formatDay(day)}</time>
       ${practice ? '<a href="' + gameLink(round.mode,day) + '">Exit practice</a>' : daily ? `<span class="streak">${icon('flame', 16)} ${streak} day streak</span>` : `<a href="${gameLink(round.mode)}">Today’s puzzle</a>`}</div>
      ${done ? '' : clueFile(round)}
      ${done ? result(round, today) : controls(round, ready)}
      ${movesList(round)}
      ${done && daily && !practice && pass ? `<div class="after-play">${doubleAction(round, pass, true)}
        <div class="next-issue"><b>Tomorrow in ${round.mode === 'famous' ? 'Famous' : 'Finance'}</b>
          <p>${escapeText(round.nextPreview)}</p></div>${weekTicket(pass)}</div>` : ''}
      ${done && daily && !practice && pass?.stamps.at(-1).count === 1 ? '' : `<a class="edition-switch" href="${round.mode === 'famous' ? '/play' : '/famous'}">${round.mode === 'famous' ? 'Try the finance puzzle' : 'Easier game · Famous people'} ${icon('right',16)}</a>`}
    </section>
    ${done ? `<section class="sheet explainer"><h2>Next up</h2><p>${practice ? 'Practice leaves your daily result unchanged.' : 'A new profile arrives at midnight in New York.'}</p><button class="link" data-modal="stats">See daily stats ${icon('right', 16)}</button></section>` : ''}
  </aside>
 </div>`
}

export function dialogBody(kind, dates, records, stats, day, round, pass) {
  const famous = round.mode === 'famous'
  const titles = {
    hints: 'Name hints',
    fact: round.done ? ['Round complete', 'On the last clue!', 'Got it in four!', 'Got it in three!', 'Second try!', 'First try!'][round.points / COST] : '',
    more: 'More options',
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
    body = `<p>One of these people fits the clues. Pick a name, then press Guess when you’re ready.</p>
      <blockquote class="hint-recap">${escapeText(round.profile.notes.at(-1))}</blockquote>
      <div class="hint-list">${round.candidates.map(({name,hint}) =>
        `<button type="button" data-candidate="${escapeText(name)}"><strong>${escapeText(name)}</strong><span>${escapeText(hint)}</span>${icon('right',18)}</button>`
      ).join('')}</div>
      <p class="fine">${round.moves.length ? '' : 'Clue two adds more about each person. '}Hints cost no points. Your scorecard will show you used them.</p>`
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
    body = `<p>${famous ? 'Famous draws on public biographies, interviews and career records. The first clue can be a school, training or childhood milestone. Single dates may mark releases, performances or events.' : 'Shortlist builds each career from public biographies, filings and interviews. This reconstruction may differ from the executive’s LinkedIn® page. Roles may be missing or have changed since our review.'}</p>
      <p>“Estimated” marks dates inferred from known events. Year-only durations are approximate. Overlapping roles count once toward the time at each organization.</p>
      <p>The location identifies an early career setting. The counts cover only the entries you’ve uncovered so far.</p>
      <p>Logos identify schools, employers, teams or related organizations. Some are historical designs. Colored initials are abbreviations. The skyline is the same for every puzzle. All marks belong to their respective owners.</p>
      ${round.profile.photo ? photoNotice(round) : '<p>The last clue adds a portrait and three possible names.</p>'}
      <p class="fine">Read the <a href="/legal" target="_blank" rel="noopener noreferrer">profile disclosure</a> for what we leave out and why.</p>`
  } else if (kind === 'more') {
    body =
      '<div class="menu"><button data-modal="help">How to play</button><button data-modal="archive">Puzzle archive</button><button data-modal="stats">Daily stats</button><button data-modal="info">About this profile</button>' +
      (round.done ? '<a href="' + escapeText(gameLink(round.mode,day,true)) + '">Replay for practice</a>' : '') +
      '</div>'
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
        <li>${icon('cap', 25)}<span><b>Start with the first clue.</b> The next four clues reveal career milestones. Select a numbered clue to reread it. ${famous ? 'The newest milestone appears' : 'Each employer’s newest position appears'} first.</span></li>
        <li>${icon('search', 24)}<span><b>Make a guess.</b> Enter a full name or surname. Press Guess to submit. We check for up to two typos after you submit. Each miss or skip reveals more of the career. The last clue gives you a written achievement, a portrait and three choices.</span></li>
        <li>${icon('coin', 25)}<span><b>Keep your points.</b> Start at 100. Each miss or skip costs 20. Solve before you run out.</span></li>
      </ol><p>New puzzle at midnight in New York. Finish either puzzle to stamp your seven-day ticket. Finish both for a daily double. Each edition keeps its own winning streak.</p>
      <button data-close class="ts-button">Got it</button>
      ${privacy}
      <p class="fine">Based on public biographies and interviews. Dates mark career milestones. Shortlist is an independent game.</p>`
  }
  return `<div class="dialog-head"><h2 id="dialog-title">${titles[kind]}</h2><button data-close aria-label="Close">${icon('close', 22)}</button></div><div class="dialog-body"${kind === 'stats' ? ' tabindex="0" role="region" aria-label="Game statistics"' : ''}>${body}</div>${kind === 'archive' ? '<button class="oldest" hidden>Older puzzles ↓</button>' : ''}`
}
