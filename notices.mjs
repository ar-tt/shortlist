// The same notice appears on every page. Opening it during a round must
// preserve in-progress practice games and unsubmitted text.
export function footer({ playing = false, marks = '' } = {}) {
  const target = playing ? ' target="_blank" rel="noopener noreferrer"' : ''
  const link = (hash, text) => `<a href="/legal${hash}"${target}>${text}</a>`
  return `<footer class="notices">
    ${playing ? `<div class="game-notes"><span id="timer"></span><div class="mark-notices">${marks}</div></div>` : ''}
    <div class="notice-row">
      <p>Shortlist is independent. Our profiles are reconstructions, so details may differ from LinkedIn®.</p>
      <div class="notice-links" role="group" aria-label="Legal information${playing ? ' (opens in a new tab)' : ''}">
        ${link('', 'Profile disclosure')}${link('#privacy','Privacy')}${link('#credits','Legal &amp; credits')}
      </div>
    </div>
  </footer>`
}
