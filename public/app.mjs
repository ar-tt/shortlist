import { board, guessHint, dialogBody, markNotices } from './view.mjs'
import { icon } from './icons.mjs'
import { gameDay, gameLink, recordKey, nextReset, stats, weekOfPlay, shareText, STAGES } from './rules.mjs'

const $ = (selector) => document.querySelector(selector)
const { initial, dates, today, practice } = JSON.parse($('#initial').textContent)
const { day, mode } = initial
const slot = recordKey(day, mode)
const main = $('#main')
const modal = $('dialog')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const financeKey = 'shortlist:v2'
const famousKey = 'shortlist:famous:v1'
const key = mode === 'famous' ? famousKey : financeKey
const otherKey = mode === 'famous' ? financeKey : famousKey
const live = (message) => {
  $('#live').textContent = message
}
const animate = () => !reduce.matches && window.gsap
let records = readRecords()
let round = initial
round.guided = !practice && !!records[slot]?.guided
let busy = false
let coinUp = false
function coinHint() {
  return (round.profile.fieldHint || round.profile.industry) + (round.profile.initial ? '. Name starts with ' + round.profile.initial : '')
}
function setCoin(show) {
  const flip = $('#flip')
  if (!flip) return
  coinUp = show
  flip.setAttribute('aria-pressed', String(show))
  const field = $('.coin-label strong')
  field.hidden = !show
  $('.coin-label span').hidden = show
  flip.setAttribute('aria-label', show ? coinHint() + '. Flip back' : 'Flip for a free hint about their field' + (round.profile.initial ? ' and first initial' : ''))
}
let hardwareInput = false
document.addEventListener('keydown', () => { hardwareInput = true }, true)
document.addEventListener('pointerdown', () => { hardwareInput = false }, true)
let saved = true
// A new puzzle or practice round loads a new page. Keep pencil marks on this page only.
const crossed = new Set()

function readRecords(storageKey = key) {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '{}')
    return Object.fromEntries(
      Object.entries(data).filter(
        ([d, r]) =>
          /^(?:bonus:)?\d{4}-\d{2}-\d{2}$/.test(d) &&
          Array.isArray(r?.moves) &&
          r.moves.length <= STAGES &&
          Number.isInteger(r.points) &&
          r.points >= 0 &&
          r.points <= 100,
      ),
    )
  } catch {
    return {}
  }
}
function currentPass() {
  const other = readRecords(otherKey)
  return mode === 'famous' ? weekOfPlay(other, records, today) : weekOfPlay(records, other, today)
}
function save() {
  const { moves, won, done, points, guided } = round
  records = { ...records, ...readRecords(), [slot]: { moves, won, done, points, guided, daily: day === today } }
  try {
    localStorage.setItem(key, JSON.stringify(records))
  } catch {
    saved = false
  }
}

function updateTimer() {
  const now = Date.now()
  if (!saved) {
    $('#timer').textContent = 'Browser storage unavailable. Progress lasts until you leave.'
  } else if (day !== gameDay(now)) {
    if (!$('#timer a')) $('#timer').innerHTML = `<a href="${gameLink(mode)}">Play today’s puzzle</a>`
  } else {
    const seconds = Math.max(0, Math.ceil((nextReset(now) - now) / 1000))
    const text = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':')
    if (!$('#timer b')) $('#timer').innerHTML = icon('clock', 16) + ' Next puzzle in <b></b>'
    $('#timer b').textContent = text
  }
}

function display() {
  main.innerHTML = board(round, today, stats(records, today).streak, practice, true, round.done ? currentPass() : undefined)
  $('.mark-notices').innerHTML = markNotices(round)
  if(round.done) {
    const ticket = main.querySelector('.preview-ticket')
    paintTicket(ticket, round).then(()=>{
      ticket.classList.add('printed')
    }).catch(()=>ticket.hidden=true)
  }
  if (round.done) {
    const first = $('.landings a')
    for (const row of main.querySelectorAll('.history .newest')) row.classList.remove('newest')
    if (first) document.getElementById(first.hash.slice(1))?.classList.add('newest')
  }
  if (coinUp) setCoin(true)
  trackForm()
  updateTimer()
}
function updateShortcut(){
  const link=main.querySelector('.return-puzzle')
  if (!link) return
  const target=document.getElementById(link.hash.slice(1))
  link.classList.toggle('shown',!!target && target.getBoundingClientRect().bottom < $('header').offsetHeight)
}
// No layout reads on scroll. The return link appears when the form leaves view.
const returnObserver = new IntersectionObserver(() => updateShortcut(), {
  rootMargin: '-' + $('header').offsetHeight + 'px 0px 0px',
})
// On a phone keep the record clear while reading forward. Bring the
// shortcut back when the reader reverses direction, or tabs to it.
let previousScroll = 0
addEventListener('scroll', () => {
  const delta = scrollY - previousScroll
  if (Math.abs(delta) < 6) return
  previousScroll = scrollY
  main.querySelector('.return-puzzle')?.classList.toggle('reading', delta > 0)
}, {passive:true})
function trackForm() {
  returnObserver.disconnect()
  previousScroll = scrollY
  const link = main.querySelector('.return-puzzle')
  if (link) returnObserver.observe(document.getElementById(link.hash.slice(1)))
  updateShortcut()
}
addEventListener('resize',updateShortcut)
function clueText() {
  return `Clue ${round.clues.length} of ${STAGES}. ${round.profile.notes.at(-1)}`
}
function sailTo(index, previous) {
  const scene = $('.harbor')
  const ship = scene.querySelector('.channel')
  const dates = [...scene.querySelectorAll('.almanac span')]
  const mark = dates[index]
  if (!mark) return
  const last = previous ?? Number(scene.dataset.stopIndex)
  scene.dataset.stopIndex = index
  dates.forEach((el,i) => { el.hidden = i !== index })
  main.querySelectorAll('.logbook a').forEach((el,i) => { el.hidden = i !== index })
  ship.style.setProperty('--stop',index)
  if (last === index || !animate()) return
  const boat = ship.querySelector('.crossing-boat')
  const from = (last - index) * ship.clientWidth / STAGES
  gsap.fromTo(boat, {x:from, rotation:Math.sign(from)*3}, {
    x:0, rotation:0, duration:.52, ease:'power3.out', overwrite:true, clearProps:'transform',
  })
  gsap.fromTo(mark, {yPercent:last < index ? 60 : -60, opacity:.15}, {
    yPercent:0, opacity:1, duration:.32, ease:'power3.out', overwrite:true, clearProps:'transform,opacity',
  })
}
function playReveal(previous) {
  if (!animate()) return
  if(round.done) return
  const punched = document.querySelector('.punches [data-leaf="' + (round.clues.length - 2) + '"]')
  if (punched) gsap.from(punched, {scale:1.24, rotation:-12, duration:.26, ease:'power3.out', clearProps:'transform'})
  sailTo(round.clues.length - 1, previous)
  gsap.from('.leaf:not([hidden])',{x:26,rotation:1.5,opacity:0,duration:.37,ease:'power3.out',clearProps:'transform,opacity'})
  gsap.from('.newest',{x:-8,opacity:.25,duration:.45,clearProps:'transform,opacity',ease:'power3.out'})
  gsap.from('.punches [aria-pressed=true]',{scale:.65,duration:.27,clearProps:'transform',ease:'back.out(1.5)'})
}
function warning(text) {
  if (!$('#error')) return
  $('#error').hidden = !text
  $('#error').textContent = text
}

async function submit(moves, restoring = false, help = false) {
  if (busy || (round.done && !restoring)) return
  if (!restoring && gameDay() !== today) {
    location.assign(gameLink(mode, day, practice))
    return
  }
  busy = true
  if (!help) import('./ticket.mjs').then(m => m.prepareTicket(mode)).catch(() => {})
  const keyboard = !restoring && hardwareInput
  const buttons = main.querySelectorAll('#guess button:enabled, #guess input[type=radio]:enabled')
  buttons.forEach(button => button.disabled = true)
  main.setAttribute('aria-busy', 'true')
  try {
    const response = await fetch('/round', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ day, moves, mode, help }),
      signal: AbortSignal.timeout(8000),
    })
    if (!restoring && response.status === 400) {
      warning(await response.text())
      $('#name')?.select()
      return
    }
    if (!response.ok) throw new Error('Move rejected')
    const next = await response.json()
    if (help) {
      round.candidates = next.candidates
      round.guided = true
      if (!practice && (readRecords()[slot]?.moves.length ?? 0) <= round.moves.length) save()
      // Native dialogs restore focus to the opener. The request disabled it.
      const opener = $('#hints')
      opener.disabled = false
      opener.focus({ preventScroll: true })
      showModal('hints')
      return
    }
    const previous = Number($('.harbor').dataset.stopIndex)
    round = { ...next, guided: round.guided || (!practice && !!records[slot]?.guided) }
    if (!restoring && !practice) save()
    display()
    if (restoring) return
    playReveal(previous)
    if (round.done) {
      $('h1').focus({ preventScroll: true })
      main.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'instant' : 'smooth' })
      showModal('fact')
      live(`${round.won ? 'Correct!' : 'Out of guesses.'} ${round.answer.name}, ${round.points} points.`)
    } else {
      const guess = round.moves.at(-1)
      const feedback = guess
        ? round.corrected
          ? 'Spelling corrected to ' + guess + '. Incorrect.'
          : guess + ' is incorrect.'
        : 'Skipped.'
      live(feedback + ' ' + round.points + ' points left. ' + clueText())
      if (keyboard)
        ($('#name') || $('.finalists input')).focus({ preventScroll: true })
      // Line up the portrait and the confirmation button on the same
      // screen. Native scrollIntoView also reserves the footer gap, which
      // needlessly scrolls the face out from under the masthead.
      if (round.clues.length === STAGES && matchMedia('(max-width:660px)').matches) {
        const top = $('.profile').getBoundingClientRect().top - $('header').offsetHeight - 4
        const bottom = $('#guess button[type=submit]').getBoundingClientRect().bottom - innerHeight + 9
        scrollBy({top:Math.max(top,bottom),behavior:reduce.matches?'instant':'smooth'})
        return
      }
      const ticket = $('.boarding')
      if (Math.abs(ticket.getBoundingClientRect().top - $('header').offsetHeight) > 32)
        ticket.scrollIntoView({block:'start',behavior:reduce.matches ? 'instant' : 'smooth'})
    }
  } catch {
    warning(
      restoring
        ? 'Could not restore your round. Reload to try again.'
        : help ? 'Could not load name hints. Try again.' : 'Could not save your guess. Check the connection and try again.',
    )
    if (restoring && $('#guess')) $('#guess').inert = true
  } finally {
    busy = false
    buttons.forEach(button => button.disabled = false)
    main.removeAttribute('aria-busy')
  }
}

function guess() {
  const input = $('#name')
  const name = input ? input.value.trim() : new FormData($('#guess')).get('finalist')
  if (!name) {
    warning(input ? 'Enter a name or skip to the next clue.' : 'Choose a finalist.')
    input?.focus()
    return
  }
  if (
    input &&
    round.moves.some(
      (past) =>
        past && past.localeCompare(name, 'en-US', { sensitivity: 'base', ignorePunctuation: true }) === 0,
    )
  ) {
    warning('You already guessed that person. Try another name.')
    input.select()
    return
  }
  submit([...round.moves, name])
}
main.addEventListener('input', (e) => {
  if (e.target.id === 'name') warning('')
  if (e.target.name === 'finalist') {
    const pick = $('.picked')
    pick.textContent = e.target.value
    if(animate()) gsap.fromTo(pick,{opacity:0,y:6,rotate:-3},{opacity:1,y:0,rotate:-1,duration:.32,ease:'back.out(1.6)',overwrite:true})
    const confirm = $('#guess button[type=submit]')
    confirm.disabled = false
    confirm.querySelector('.guess-text').textContent = 'Confirm ' + e.target.value
    if(matchMedia('(max-width:660px)').matches && confirm.getBoundingClientRect().bottom > innerHeight-10)
      scrollBy({top:confirm.getBoundingClientRect().bottom-innerHeight+10,behavior:reduce.matches?'instant':'smooth'})
  }
})
main.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!busy) guess()
})

function markCandidate(button, marked) {
  const name = button.dataset.cross
  if (marked) crossed.add(name)
  else crossed.delete(name)
  button.setAttribute('aria-pressed', String(marked))
  button.title = (marked ? 'Restore ' : 'Cross out ') + name
  button.setAttribute('aria-label', button.title)
}

function showModal(kind) {
  modal.dataset.kind = kind
  const includePass = kind === 'stats' || (kind === 'fact' && !practice && day === today)
  modal.innerHTML = dialogBody(kind, dates, records, stats(records, today), day, round, includePass ? currentPass() : undefined)
  if (kind === 'hints') {
    for (const button of modal.querySelectorAll('[data-cross]'))
      markCandidate(button, crossed.has(button.dataset.cross))
  }
  if (!modal.open) modal.showModal()
  else modal.querySelector('[data-close]').focus()
  if (kind === 'ticket' || (kind === 'fact' && round.done)) fillTicket()
  if (kind === 'archive') {
    const body = $('.dialog-body')
    const next = $('.oldest')
    const items = Array.from(body.querySelectorAll('.dates li'))
    next.hidden = body.scrollHeight <= body.clientHeight
    const boundary = body.getBoundingClientRect().bottom
    const last = items.filter(node => node.getBoundingClientRect().bottom <= boundary).at(-1)
    if (!next.hidden && last && last!==items.at(-1)) body.style.maxHeight = Math.ceil(last.getBoundingClientRect().bottom - body.getBoundingClientRect().top)+'px'
    const update = () => {
      const count = items.filter(item => item.getBoundingClientRect().bottom > body.getBoundingClientRect().bottom+1).length
      next.textContent = count
        ? count + (count === 1 ? ' older puzzle ↓' : ' older puzzles ↓')
        : 'Back to newest ↑'
    }
    next.onclick = () => {
      const toStart = next.textContent.includes('newest')
      body.scrollTo({ top: toStart ? 0 : body.scrollHeight, behavior: reduce.matches ? 'instant' : 'smooth' })
    }
    update()
    body.onscroll = update
  }
  if (kind !== 'fact' && animate())
    gsap.fromTo(
      modal,
      { y: 14, opacity: 0.4 },
      { y: 0, opacity: 1, duration: 0.21, ease: 'power3.out', overwrite: true },
    )
}
// The preview and dialog share one drawing. Convert to PNG off the input path.
let printed
async function paintTicket(canvas, finished) {
  if (printed?.round !== finished) {
    const source = document.createElement('canvas')
    const ready = import('./ticket.mjs').then(m => m.drawTicket(source, finished)).then(() => source)
    printed = { round: finished, ready }
    ready.catch(() => { if (printed?.ready === ready) printed = null })
  }
  const image = await printed.ready
  if (canvas.isConnected) canvas.getContext('2d').drawImage(image, 0, 0)
}
function png(canvas) {
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (!blob) return reject(new Error('PNG unavailable'))
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  }))
}
async function fillTicket(){
  const canvas=$('.souvenir')
  const save=$('.save-ticket')
  const caption=$('.ticket-caption')
  try{
    await paintTicket(canvas,round)
    if (!canvas.isConnected) return
    canvas.parentElement.classList.add('printed')
    if (modal.dataset.kind === 'fact') caption.textContent = 'Spoiler-free scorecard'
    save.href=await png(canvas)
    save.hidden=false
  }catch{
    if (!canvas.parentElement.classList.contains('printed')) canvas.parentElement.hidden=true
    caption.classList.remove('sr')
    caption.textContent='The image could not load. Use Copy result to share your score.'
  }
}
async function copy(btn) {
  const nameOnly = btn.hasAttribute('data-copy-name')
  const field = nameOnly ? btn.closest('.fact, .profile').querySelector('[data-name-field]') : $('#copy')
  const text = nameOnly
    ? round.answer.name
    : (practice ? 'Practice · ' : '') + shareText(round, location.origin)
  const label = btn.querySelector('span')
  try {
    await navigator.clipboard.writeText(text)
    field.hidden = true
    label.textContent = 'Copied!'
    live(nameOnly ? 'Name copied.' : 'Spoiler-free result copied.')
    setTimeout(() => (label.textContent = nameOnly ? 'Copy name' : 'Copy result'), 2100)
  } catch {
    field.hidden = false
    field.value = text
    field.focus()
    field.select()
    live(nameOnly ? 'Copy the selected name.' : 'Copy the selected result.')
  }
}
function showStop(route, index) {
  const stops = [...route.querySelectorAll('[data-stop]')]
  const active = stops[index]
  if (!active || active.getAttribute('aria-pressed') === 'true') return
  stops.forEach((stop, i) => stop.setAttribute('aria-pressed', String(i === index)))
  sailTo(index)
  const entries = route.nextElementSibling.children
  const target = document.getElementById(entries[index].hash.slice(1))
  for (const row of main.querySelectorAll('.history .newest')) row.classList.remove('newest')
  target?.classList.add('newest')
  for (const entry of entries) entry.hidden = entry !== entries[index]
  const boat = route.querySelector('.route-boat')
  boat.style.left = (index + .5) * 100 / stops.length + '%'
  if (animate()) {
    gsap.fromTo(boat,{rotation:-4},{rotation:0,duration:.52,ease:'elastic.out(1,.42)',overwrite:true})
    gsap.fromTo(entries[index],{opacity:.45,y:5},{opacity:1,y:0,duration:.21,clearProps:'transform,opacity',overwrite:true})
  }
}

// Scrub horizontally while leaving vertical page scrolling native.
main.addEventListener('pointerdown', e => {
  const route = e.target.closest('.route, .punches, .channel')
  if (!route || !e.isPrimary || e.button !== 0) return
  const {left, width} = route.getBoundingClientRect()
  const rail = route.matches('.channel') ? ($('.punches') || $('.route')) : route
  if (!rail) return
  const clues = rail.matches('.punches')
  const buttons = rail.querySelectorAll('button')
  const stops = buttons.length
  const move = event => {
    if (event.pointerId !== e.pointerId) return
    const fraction = Math.min(.999, Math.max(0, (event.clientX - left) / width))
    const i = Math.floor(fraction * stops)
    if (clues) {
      if (buttons[i].getAttribute('aria-pressed') !== 'true') buttons[i].click()
    } else showStop(rail,i)
  }
  route.setPointerCapture(e.pointerId)
  route.addEventListener('pointermove',move)
  route.addEventListener('lostpointercapture',()=>route.removeEventListener('pointermove',move),{once:true})
  move(e)
})
main.addEventListener('keydown', e => {
  if (!e.target.matches('[data-stop],[data-leaf]')) return
  const stops = [...e.target.parentElement.querySelectorAll('button:enabled')]
  const i = stops.indexOf(e.target)
  const index = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:stops.length-1}[e.key]
  if (index == null) return
  e.preventDefault()
  stops[index]?.focus()
  stops[index]?.click()
})

document.addEventListener('click', (e) => {
  const target = e.target
  if (target === modal) {
    const bounds = modal.getBoundingClientRect()
    if (
      e.clientX < bounds.left ||
      e.clientX > bounds.right ||
      e.clientY < bounds.top ||
      e.clientY > bounds.bottom
    )
      modal.close()
    return
  }
  if (target.closest('[data-close]')) return modal.close()
  // Leave room for the section title when the full record fits below it.
  // Native fragment navigation still handles focus, history and :target.
  const recordLink = target.closest('a[href^="#"]')
  const entry = recordLink && document.getElementById(recordLink.hash.slice(1))
  const section = entry?.closest('.history .resume')
  if (section) {
    const row = entry.getBoundingClientRect()
    const space = innerHeight - $('header').offsetHeight - row.height - 90
    const context = [section, entry.closest('.position')].filter(Boolean)
      .map(el => row.top - el.getBoundingClientRect().top)
      .find(gap => gap >= 0 && gap <= space)
    entry.style.scrollMarginTop = (context ?? 0) + 'px'
  }
  if (target.closest('.back-to-guess')) {
    e.preventDefault()
    const answer = $('#name') || $('.finalists input:checked') || $('.finalists input')
    answer?.focus({preventScroll:true})
    const top = $(innerWidth >= 900 ? '.boarding' : '.file').getBoundingClientRect().top - $('header').offsetHeight - 8
    scrollBy({top,behavior:reduce.matches?'instant':'smooth'})
    return
  }
  if (busy) return
  if(target.closest('#credit-end')){
    modal.close()
    return submit([...round.moves,null])
  }
  const btn = target.closest('button')
  if (!btn) return
  if (btn.id === 'flip') {
    setCoin(!coinUp)
    live(coinUp ? coinHint() : 'Career field hidden.')
    return
  }
  if (btn.id === 'hints') {
    warning('')
    if (round.candidates) return showModal('hints')
    return submit(round.moves, false, true)
  }
  if (btn.dataset.cross) return markCandidate(btn, !crossed.has(btn.dataset.cross))
  if (btn.dataset.candidate) {
    modal.close()
    $('#name').value = btn.dataset.candidate
    $('#name').focus()
    live('Name filled in. Press Guess to submit.')
    return
  }
  if (btn.matches('[data-stop]')) return showStop(btn.closest('.route'),Number(btn.dataset.stop))
  if (btn.matches('.more-links')) {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded')!=='true'))
    return
  }
  if (btn.dataset.modal) return showModal(btn.dataset.modal)
  if(btn.hasAttribute('data-leaf')){
    const index=Number(btn.dataset.leaf)
    const leaves=main.querySelectorAll('.leaf')
    const old=Array.from(leaves).findIndex(el=>!el.hidden)
    if(index===old || !leaves[index])return
    main.querySelectorAll('[data-leaf]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
    leaves.forEach((el,i)=>el.hidden=i!==index)
    sailTo(index)
    for (const row of main.querySelectorAll('.history .newest')) row.classList.remove('newest')
    document.getElementById('step-' + index)?.classList.add('newest')
    const unlocked = round.clues.length
    const response = $('#name') || $('#guess fieldset')
    response?.setAttribute('aria-describedby', 'clue-' + index + ($('#name') ? ' guess-hint error' : ''))
    live('Clue ' + (index + 1) + '. ' + round.profile.notes[index])
    $('.path-head span').textContent=index+1===unlocked ? 'Clue '+(index+1)+' of '+STAGES : 'Review '+(index+1)+' of '+unlocked
    if ($('#guess-hint')) $('#guess-hint').textContent = index+1===unlocked
      ? guessHint(round)
      : 'You’re reviewing clue '+(index+1)+'. A miss or skip opens clue '+(unlocked+1)+'.'
    if(animate())gsap.from(leaves[index],{x:index>old?23:-23,opacity:0,duration:.25,clearProps:'transform,opacity',ease:'power3.out'})
    return
  }
  if (btn.id === 'pass') {
    if (round.clues.length === STAGES) return showModal('surrender')
    submit([...round.moves, null])
  }
  if (btn.id === 'reveal') {
    modal.close()
    submit([...round.moves, null])
  }
  if (round.done && btn.matches('#share, [data-copy-name]')) copy(btn)
})

window.addEventListener('storage', (e) => {
  if (e.key === otherKey) {
    if (!practice && round.done && day === today) display()
    if (modal.open && ['stats','fact'].includes(modal.dataset.kind)) showModal(modal.dataset.kind)
    return
  }
  if (e.key !== key || practice) return
  records = readRecords()
  if (records[slot]?.guided) round.guided = true
  if (records[slot]?.moves.length > round.moves.length) submit(records[slot].moves, true)
  if (modal.open && modal.dataset.kind === 'stats') showModal('stats')
})
window.addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload()
})
setInterval(updateTimer, 1000)
updateTimer()
if (!practice && records[slot]?.moves.length) await submit(records[slot].moves, true)
else if (!practice && day === today && stats(records, today).streak) display()
// Before these handlers exist, a native GET submission would discard the archive date.
main.querySelectorAll('#guess:not(.last) button, #guess #name').forEach(control => control.disabled = false)

if (location.hash === '#daily') history.replaceState(null, '', gameLink(mode))
if(['#archive','#stats'].includes(location.hash)){
  const kind=location.hash.slice(1)
  history.replaceState(null,'',location.pathname+location.search)
  showModal(kind)
}
