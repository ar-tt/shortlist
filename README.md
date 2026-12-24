# Shortlist V6

A daily game about real careers in finance, investing and technology. Start with the executive’s education and try to name the executive in five clues or fewer.

## Play locally

The pilot runs as an independent Node application. From this directory with Node 22 or newer, run

```sh
npm ci
npm start
```

Open [Shortlist](http://127.0.0.1:4400/) and choose **Play today’s puzzle**, or go [straight to the game](http://127.0.0.1:4400/play). The opening recognizes a saved game or a finished daily result. The Three.js animation is optional. Reduced motion and browsers without WebGL use a still frame. No build, account, LinkedIn connection or database is needed. The initial HTML, the local assets and the round API come from the same server. The [practice replay](http://127.0.0.1:4400/?practice=1) starts fresh and never saves over a daily score. A reload starts practice over.

## Game rules

* One New York calendar day means one shared executive. The pilot has 14 handpicked profiles on a repeating two-week schedule. The archive always includes today and the 13 previous days.
* Clue one shows all documented degrees in the pilot, newest first. Tap a school in the opening profile to jump to its degree. Separate entries show undergraduate, graduate and law schools, even when the degrees came from the same university. Each of the next four clues reveals one or more positions. Promotions share an employer heading and a vertical timeline, most recent first.
* Start with 100 points. On clues one through four, type any name and press Enter or Guess. Wrong names and skips cost 20 points each. Empty, invalid or repeated guesses leave the score alone. The game offers no suggestions.
* Matching happens on submission. Case, accents, spaces and common punctuation are ignored. Full names can differ from a known name by up to two insertions, deletions, substitutions or adjacent transpositions. Short surnames use a stricter rule. The game leaves ties alone. Unrecognized names count as misses.
* Clue five reveals a portrait, the complete career puzzle and three possible names. Pick one and confirm. The last turn is worth 20 points. Giving up or missing on the last clue scores zero.
* A fun fact pops up on wins, losses and surrender. Reopen it with **Read the fun fact**. The 11 verified links open the actual LinkedIn profile in a new tab. Three unconfirmed profiles offer a clearly labeled people search. LinkedIn may require sign-in and controls which descriptions and photos are visible. Shortlist cannot promise a complete or identical live copy.
* The results screen omits the old source list. Photo license notices for the four Commons images are available under Profile info after the answer. Editorial and rights records remain with the project.
* The daily streak counts consecutive days solved. Archive practice cannot repair a streak or add daily points. Reloading restores progress on the same browser. The clipboard result shares a dated puzzle link, points and symbols without revealing any names. Localhost links only work on the computer hosting this pilot.

## Editorial approach

Each profile has an education list ordered newest first and four groups of work history ordered from early jobs to later positions. Keep roles at the same employer together and put earlier appointments first in each group. Add a verified PhD or other degree as another school entry with its own year, title and school. Transfer attendance is identified separately. Honorary awards are excluded.

The public biographies, interviews and filings are summarized in [finance sources](content/finance-sources.md) and [investor sources](content/investors-sources.md). Both files contain spoilers. Years refer to events such as graduation, a promotion or a public offering. Role descriptions help identify the person and may be historical. The illustrated skyline and mystery avatar give way to a portrait at the final clue. Education and Experience use local organization marks or a neutral building when an image is unavailable or could give away the answer.

## Work histories

The 14 puzzles include 209 entries for jobs, promotions, internships and selected leadership and board roles. They are editorial reconstructions from public records. All 209 positions include a start year. The 25 periods marked **Estimated** include inferred starts, handovers or durations. See the [estimation notes](content/estimates.md) for their basis and limitations. Some assignments and exact dates remain unknown. The editorial records contain spoilers.

* [Banking](content/bank-roles.md)
* [Investment management](content/investment-roles.md)
* [Investment banking, asset management and private equity](content/leadership-roles.md)
* [Venture capital and financial technology](content/venture-roles.md)

Each entry uses a title and organization with either dated endpoints or a descriptive period. Dates can be years, months or an ongoing appointment. Use a separate revealed organization name for an employer that includes the answer. The server withholds it until completion.

Mark an inferred period with `estimated: true`. Keep known employer bounds in `companyStart` and `companyEnd` when the internal dates are less certain. The server counts both endpoint months. It uses the current game month for open positions and labels durations based on whole years as approximate. A documented duration can also appear independently. When only an appointment or transition is known, the text reports that fact. Tenure covers the span of the visible positions at each employer. Explicit employer dates can supply the overall span when the internal dates are incomplete. Concurrent positions do not inflate tenure. A return after a documented gap gets a separate entry.

## Profile data

The 14 portraits include 10 photos matched to public LinkedIn references and four credited Wikimedia Commons alternatives. Five banner images come from profile captures. The other nine use neutral artwork. Eleven profiles have follower snapshots and nine have documented connection counts. Counts are approximate. There is no account connection, background refresh or profile scraper.

The files below contain spoilers.

* [Portrait references](content/portrait-sources.md)
* [Banner references](content/cover-sources.md)
* [Organization logos](content/mark-sources.md)
* [Public network snapshots](content/network-sources.md)

**V6 is a prototype.** Read the [legal review](LEGAL.md) before hosting or reusing this build. Public distribution rights for third-party photography, covers and marks have not been verified. The planned V7 rights review is separate.

## Implementation and checks

* `game.mjs` owns the rotation, peer groups and validated moves. `GET /` opens the landing page. `GET /play` includes the first clue without the name directory. Only the final unsolved turn supplies three names. `POST /round` takes the ISO day and previous selections, using null for a skip. Responses only include earned clues until the round ends.
* `public/rules.mjs` shares date, statistics and sharing logic. The server checks submitted names in `content/names.mjs`. `public/view.mjs` renders the same profile on server and client. The server module `content/profile.mjs` limits the image and network data to earned clues. `public/app.mjs` handles interactions, browser storage and GSAP motion.
* Browser storage uses `shortlist:v2`. It contains dates, moves and results. The browser sends submitted guesses to the game server. Name history remains in this browser, including names that are outside the answer set. Practice rounds do not write guesses to storage. The server evaluates submissions without saving a player record. There is no cross-device sync, central leaderboard or protection against deliberate replay.
* Run `npm test` for deterministic checks. With the local server running, `npm run test:http` checks all dated pages and the API. `npm run test:browser` runs isolated keyboard and touch scenarios plus axe checks. `npm run test:archive` plays every profile through all five clues at 320px and checks the final profile at ten widths. Both browser suites use installed Chrome by default. Set `BROWSER_CHANNEL` for another Playwright channel or `TEST_URL` to change the local test origin.

See [design notes](DESIGN.md) for the alternative game concepts, artwork and interaction choices, and [review](REVIEW.md) for local testing results.
