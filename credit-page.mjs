import { footer } from './notices.mjs'

// A separate document keeps names out of the fifth-clue payload. Each source
// and license comes from the server-side portrait register, never the request.
const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

export function creditPage({ file, frame = '', title, author, url, license, licenseUrl, originalUrl, changes }, isMark = false) {
  const heading = isMark ? 'Organization artwork' : 'Portrait credit'
  const link = (href, label) =>
    `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>${heading} | Shortlist</title>
  <link rel="icon" href="/assets/mark.svg">
  <link rel="stylesheet" href="/assets/font.css">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/paper.css">
  <link rel="stylesheet" href="/notices.css">
</head>
<body>
  <main class="credit-page">
    <a class="brand" href="/"><img src="/assets/mark.svg" alt="" width="34" height="34">Shortlist</a>
    <section class="sheet">
      ${isMark ? `<img class="credit-mark" src="/assets/marks/${file}" alt="" width="136" height="88">` :
      `<span class="portrait portrait-credit ${frame}"><img class="credit-portrait" src="/assets/portraits/${file}" alt="" width="108" height="108"></span>`}
      <h1>${heading}</h1>
      <h2>${link(url, title)}</h2>
      <p>${escape(author)}${originalUrl ? ' · ' + link(originalUrl, 'Original source') : ''}</p>
      <p>${escape(changes)}</p>
      <p>${license.startsWith('CC BY') ? 'This version is available under ' : ''}${licenseUrl ? link(licenseUrl, license) : escape(license)}</p>
      <p class="fine">The credit applies to this image. It does not imply endorsement by the creator, subject or organization.</p>
    </section>
    <p>Close this tab to return to the puzzle.</p>
  </main>
  ${footer()}
</body>
</html>`
}
