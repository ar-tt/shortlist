# Shortlist V12

Two daily games about real careers. Name an executive in Finance or try Famous for a more familiar mix of presidents, athletes and entertainers.

[Play Shortlist](https://shortlist-nine-gray.vercel.app/) · [Finance](https://shortlist-nine-gray.vercel.app/play) · [Famous](https://shortlist-nine-gray.vercel.app/famous) · [Profile audit](content/audit.md) · [Read the review](COUNCIL.md) · [Profile disclosure, privacy and credits](https://shortlist-nine-gray.vercel.app/legal)

A Three.js card deck opens over an illustrated New York harbor. Flip the cards for the rules, then follow a trail of printed clues through the résumé. Review unlocked clues by tapping the numbers, dragging the ferry or using the arrow keys. Follow the link to the exact position that explains a clue. The game uses independent portraits, a library of 264 marks and eight flags, and original illustrations. The [rights review](LEGAL.md) records unresolved questions about the name, marks and uses of personal identities. This is a playable pilot.

## GitHub and Vercel

The [Vercel project](https://vercel.com/ar-tts-projects/shortlist) tracks the main branch of [ar-tt/shortlist](https://github.com/ar-tt/shortlist). Push to main to update production. Run `npm run build` to bundle Three.js with esbuild and generate the allowlisted static files in `dist`. Vercel routes the game pages, move validation, licensed images and credit pages through `api/index.mjs`. The static output alone cannot run the game. Vercel supplies the production hostname for sharing. Set `SITE_URL` to override it on another host.

## Play locally

The pilot runs as an independent Node application. From this directory with Node 22 or newer, run

```sh
npm ci
npm start
```

Open [Shortlist](http://127.0.0.1:4407/) and choose **Play today’s finance puzzle**, or go [straight to the game](http://127.0.0.1:4407/play). The opening recognizes a saved game or a finished daily result. The Three.js animation is optional. Reduced motion and browsers without WebGL use a still frame. The start command bundles the scene automatically. Players can start without an account, LinkedIn connection or database. The initial HTML, the local assets and the round API come from the same server. The [practice replay](http://127.0.0.1:4407/?practice=1) starts fresh and never saves over a daily score. A reload starts practice over.

Port 4407 leaves V6 on 4400 available for comparison. The save format and rotation are unchanged. Browser storage belongs to an origin, so the new preview starts with separate progress. To use an existing save, run the game on that same host and port when it is available, for example with `PORT=4400 npm start`.

## V12 · Five stops

Each edition has an illustrated harbor. Finance uses a trading hall and a morning sky. Famous uses a concert shell at sunset. The scene identifies the edition only. The large date marks the school or job linked to the current clue. The five stops sit on the waterline of the same ticket that holds the guess form. Use a punched stop to review a clue, or drag the ferry. View record jumps to the matching entry. The coin flips over to show the field for free. Clue 4 adds the first initial. On a phone, Back to guess returns focus to the input. The pencil in Name hints lets you cross out and restore names during your round. Pencil marks clear on reload. Opening Name hints marks your ticket without spending points. The last clue shows the portrait and three names together. On a phone, Profile info holds the rest of the details.

The completed profile has five chronological highlights. Repeated years get a second label to distinguish their records. Selecting one changes its detail and lets you jump to the matching role. The ticket shows the edition's artwork and the number of attempts without a name or a portrait. The visual transition between home and the profile is optional and respects reduced motion. Play and both home links always use browser navigation.

The committed art files are generated from original paths with `node scripts/harbor.mjs`. Each edition has a 960-pixel cover for phones and a 1608-pixel illustration for desktop, the timeline and the saved ticket. The first free list gives each candidate a brief field description. Later lists add biographical details to help new players. Archive checks visit the mobile info dialog, validate the year and credit, and check the full résumé at ten widths. The existing local storage keys, daily rotation and scoring remain compatible with V11.

## V11 · Earlier solves and a reason to return

Each of the 60 profiles has five original clues. The opening pairs an early detail with a recognizable field, work or accomplishment. Each subsequent clue adds another connection. Select Free name hints to compare people alongside the current clue without spending points. Hints start with five candidates and at least two relevant peers, even in the original archive. The December 28 and earlier three-name lineups are retained for saved results. From December 29 the final three use the new peer groups and exclude prior guesses.

Finish either daily puzzle to stamp the seven-day ticket. Finish both, win or lose, for a daily double scored out of 200. The ticket in My stats shows the last seven New York dates, counts solves before the portrait and uses both existing browser saves. A missed day leaves a gap. Archive and practice games earn no stamps. Completed daily results give a one-sentence preview of the next puzzle. No account, notifications or new tracking are involved.

The [player review](PLAYERS.md) records the V10 findings. V11 adds earlier clues, context for six sparse education entries, fairer hints, a nonvisual fifth clue, a keyboard-scrollable stats panel and faster access to the guess field. Real-world return rates and difficulty still need human testing.

## Game rules

* New York midnight changes both editions. Finance and Famous each have 30 profiles. Every rolling 30-day archive contains 30 different people. The December 28 expansion keeps the previous 14 Finance and seven Famous daily answers in place. Earlier slots added to the archive are labeled Bonus and saved separately so they never replace expired daily results. Each edition keeps its own scores, progress and streak.
* In Famous, 529 milestones and 67 school or training entries span public service, music, film, television and athletics. A release or competition can carry a single date. In Finance, clue one shows the educational credentials in the pilot, newest first. Tap a school in the opening profile to jump to its degree. Separate entries show undergraduate, graduate and law schools, even when the degrees came from the same university. Each of the next four clues reveals one or more positions. The field of work first appears on clue three. Time in a position is calculated for the edition date. Promotions share an employer heading and a vertical timeline, most recent first.
* Start with 100 points. On clues one through four, type any name and press Enter or Guess. Wrong names and skips cost 20 points each. Empty, invalid or repeated guesses leave the score alone. Open **Free name hints** to get five candidates with short credentials. From clue two, each gets a fuller career connection. Wrong guesses drop out. Selecting a name fills the field for editing. Using help costs no points and is recorded on the scorecard.
* Matching happens on submission. Case, accents, spaces and common punctuation are ignored. Full names can differ from a known name by up to two insertions, deletions, substitutions or adjacent transpositions. Short surnames use a stricter rule. The game leaves ties alone and keeps words from job descriptions and company names out of fuzzy surname matching. Shared surnames prompt for a full name without costing a guess. Unrecognized names count as misses.
* Clue five gives a written achievement alongside the portrait and three possible names. Both editions show a real portrait and the full career timeline. An earlier win also unlocks the portrait. Select a name to see **Your pick** above the choices, then confirm. The profile stays redacted until the round ends. From edition 17, the three names come from a smaller peer group when possible. The last turn is worth 20 points. Giving up or missing on the last clue scores zero.
* A scorecard and fun fact pop up together on wins, losses and surrender. Choose **Save PNG** for a spoiler-free ticket. The six possible scores each have a different entrance. Reduced motion suppresses them. Reopen it with **Read the fun fact**. **Copy name** copies just the revealed name. In Finance, **Open LinkedIn® homepage** opens the public front page without a query or referral. Paste the name into the search box there. No automatic lookups occur.
* **Portrait credit** opens local attribution in a separate tab from the fifth clue, the solved profile, Profile info and the fact dialog. During play, an explicit confirmation explains that showing the identifying source title ends the puzzle with zero points. Choose **Keep playing** to return without spending a guess. Once the round ends, credit links open directly.
* Choose **Get my scorecard** on a completed game to save a 1200 × 780 PNG with the edition, points and five result symbols. The browser draws the ticket locally and keeps the answer and guesses off the image. On phones, the result shows a preview. Tap **Copy or look up** below the profile for copying and search options.
* On a finished profile, **Career highlights** connects the earliest listed school and four career milestones in chronological order. Drag the ferry, tap a year or use the arrow keys to choose a stop. Follow the link to see the original entry. An ≈ marks an estimated year.
* The daily streak counts consecutive days solved. Archive practice cannot repair a streak or add daily points. Reloading restores progress on the same browser. The clipboard result shares a dated puzzle link, points and symbols without revealing any names. Localhost links only work on the computer hosting this pilot.

## Editorial approach

Each profile has an education list ordered newest first and four groups of work history ordered from early jobs to later positions. Keep roles at the same employer together and put earlier appointments first in each group. Add a verified PhD or other degree as another school entry with its own year, title and school. Transfer attendance is identified separately. Honorary awards are excluded.

The original research notes are in [finance sources](content/finance-sources.md) and [investor sources](content/investors-sources.md). The [expanded roster](content/rotation.md) links to the public biographies, interviews and filings for each added profile. These records contain spoilers. Years refer to events such as graduation, a promotion or a public offering. Role descriptions help identify the person and may be historical. The mystery avatar gives way to a portrait at the final clue. An original skyline carries a subject-specific caption on the last clue. Exact names select local artwork. Where an entry uses an associated organization’s mark, the timeline labels it. Unmatched entries show game initials.

### Adding an executive

Use the most complete authorized reference available. Count every school, degree and role before transcription, including internships, returns, board appointments, overlapping roles and promotions. Preserve exact factual wording, month precision, locations and employment types wherever documented. Matching an independently confirmed title or phrase on a LinkedIn profile is fine. Record the basis for any estimate. Do not invent a job to fill a gap.

1. Copy [the fictional example](content/profile-template.json) outside the working tree. Replace its entries with facts from independent records or a supplied reference authorized for this use. Keep permission records and review notes private. If a profile or export is authorized for comparison, check it line by line and resolve differences before import. Avoid using search snippets of service content as independent evidence.
2. Preserve the facts and use original descriptions, or record the rights for any reused expressive text or media. Keep each confirmed promotion under its employer and each return after a gap separate. Divide the timeline among the four work clues without dropping intermediate roles.
3. Run `node scripts/check-profile.mjs /path/to/profile.json --preview`. The output excludes the private source and permission fields. Incorporate the timeline into the appropriate roster file and complete the puzzle, editorial notes, credit register and name matching data. Add a hint to the profile’s `bio` and identify the final primary employer so a secondary directorship does not replace the main affiliation.
4. Run `node scripts/check-profile.mjs /path/to/profile.json --compare` to compare the imported timeline with that reviewed reference. Then run the ordinary gameplay and archive checks. The checker validates the transcription and grouping. Editors still need to verify sources and rights.

### Opening and disclosures

Play, Archive and My stats use ordinary links. There is no animation delay before navigation or full-screen overlay afterward. When supported, the landing page requests low-priority prefetches for the generic first clue and its small dependencies. It skips these hints when a browser reports Data Saver or a 2G connection. The first clue may stay in a private browser cache for up to 90 seconds, bounded by the New York reset. Dated pages, practice rounds and move responses use `no-store`.

The shared footer opens [the disclosure](public/legal.html) in a new tab during play, preserving the current guess and practice progress. Specific employer attributions depend on the roles already visible. Portrait credits remain beside the photo.

## Work histories

The 30 Finance profiles include 599 entries covering jobs, promotions, internships, concurrent assignments and board service. Each has an original description. Some dates identify a documented appearance in a filing or an appointment announcement. The 26 periods marked **Estimated** include inferred starts, handovers or durations. See the [estimation notes](content/estimates.md) for their basis and limitations. Some assignments and exact dates remain unknown. The editorial records contain spoilers.

* [Changes, unresolved gaps and comparison games](content/audit.md)
* [Expanded Finance and Famous rosters](content/rotation.md)
* [Original Famous milestones](content/famous-sources.md)
* [Banking](content/bank-roles.md)
* [Investment management](content/investment-roles.md)
* [Investment banking, asset management and private equity](content/leadership-roles.md)
* [Venture capital and financial technology](content/venture-roles.md)

Each entry uses a title and organization with either dated endpoints or a descriptive period. Dates can be years, months or an ongoing appointment. Use a separate revealed organization name for an employer that includes the answer. The server withholds it until completion.

Mark an inferred period with `estimated: true`. Keep known employer bounds in `companyStart` and `companyEnd` when the internal dates are less certain. The server counts both endpoint months. It uses the current game month for open positions and labels durations based on whole years as approximate. A documented duration can also appear independently. When only an appointment or transition is known, the text reports that fact. Tenure covers the span of the visible positions at each employer. Explicit employer dates can supply the overall span when the internal dates are incomplete. Concurrent positions do not inflate tenure. A return after a documented gap gets a separate entry.

## Profile data

Each [early-career place](content/career-places.md) refers to a workplace in the second clue. Beginning with the third clue, the profile counts revealed positions and distinct organization names. Returning to an organization creates a new timeline entry and still counts as one organization.

The [logo register](LOGOS.md) covers the original 99 V6 files and the V10 additions. See [coverage by person](content/logo-coverage.md), [pending school marks](content/logo-holds.md) and the [player accessibility review](PLAYERS.md). These documents contain spoilers. The renderer and server share [one allowlist](public/marks.mjs). Keep image credits with the corresponding visible organizations. Only the 272 listed images belong under `public/assets/marks/`.

The [portrait register](content/portrait-sources.md) records all 60 credited photographs. Each photo has a credit document at `/credits/{file}`. Follow the source, license and modification notices when reusing images. The records contain spoilers. Editorial role labels and dates are not live updates.

Keep the server, manifest files, public assets, editorial notes, licenses and source code together. Install dependencies from the lockfile. Do not serve the working directory as a static site. The server allowlist excludes private notes, test captures and retired art. The V12 source ZIP and the Git repository both include the full source tree.

## Implementation and checks

* `game.mjs` owns the rotation, peer groups and validated moves. `GET /` opens the landing page. `GET /play` and `GET /famous` deliver the first clue without a name directory. `POST /round` accepts `mode` (defaults to `finance`), the ISO day and moves with null for a skip. The optional `help: true` flag requests candidate hints before turn five.
* `public/rules.mjs` shares date, statistics and sharing logic. The server checks submitted names in `content/names.mjs`. `public/view.mjs` renders the same profile on server and client. The server module `content/profile.mjs` limits the photo, workplace and career counts to earned clues. The credit document is separate so the photographer, title and source URL never enter the round payload. `public/app.mjs` handles interactions, browser storage and GSAP motion.
* Browser storage uses `shortlist:v2` for Finance and `shortlist:famous:v1` for Famous. It contains dates, moves, hint use and results. The browser sends the move list when guessing, requesting hints and restoring a round. Clear site data to remove local history, including scores. Name history remains in this browser, including names that are outside the answer set. Practice rounds do not write guesses to storage. The server evaluates submissions without saving a player record. There is no cross-device sync, central leaderboard or protection against deliberate replay.
* Run `npm test` for deterministic checks. With the local server running, `npm run test:http` checks all dated pages and the API. `npm run test:browser` runs isolated keyboard and touch scenarios plus axe checks. Run `npm run test:access` to finish by keyboard with images blocked and verify a mobile daily double after reload. `npm run test:editions` checks separate streaks, modal hints, animations and reduced motion. `npm run test:archive` plays every finance profile through all five clues at 320px and checks the final profile at ten widths. Use `EDITION=famous npm run test:archive` for the same Famous checks. Use `npm run test:compact` to check the portrait, choices and confirmation for all 60 puzzles at 320 × 640 before and after each selection. Run `node test/mobile.mjs` to select all three finalists for every round at 320, 375, 390 and 430 pixels. The browser suites use installed Chrome by default. Set `BROWSER_CHANNEL` for another Playwright channel or `TEST_URL` to change the local test origin.

See [the difficulty and design review](COUNCIL.md) for the independent scores, [design notes](DESIGN.md) for the alternative game concepts, artwork and interaction choices, and [review](REVIEW.md) for local testing results.
