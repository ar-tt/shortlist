# V8 navigation and disclosure update

* Play uses browser navigation directly. A regression test verifies that a keyboard click reaches the browser without interception. The puzzle starts without an overlay, with a small cover-only effect for visitors who allow motion.
* The shared footer leads to profile disclosure, privacy and credits. The player can open the notice without losing a typed name. The landing page and legal links were checked at 320, 390, 820 and 1440 CSS pixels. The archive check verifies conditional mark notices and all 14 portrait credits.
* The editorial import checks exercise missing degrees, dates, promotion groups, returns, private notes and comparisons. The 14 original timelines round-trip through the checker. This is a consistency test, not independent verification of a LinkedIn page.

The earlier design scores relate to the builds under review at the time.

---

# V8 release checks

The [playable V8 release](https://shortlist-nine-gray.vercel.app/) runs from the main branch of [ar-tt/shortlist](https://github.com/ar-tt/shortlist). The [council report](COUNCIL.md) records separate desktop and phone judgments, the difficulty analysis and remaining limits. Work took place December 25–26, 2026.

| Area | Checks |
| --- | --- |
| Deterministic tests | 30 passing. This includes all 15,302 distinct sets of up to four wrong roster guesses, Vercel request replay, Unicode input, score tiers, saved games, estimate labels and tenure at calendar boundaries. |
| Archive | 14 playthroughs and 70 clue states at 320 CSS pixels. Checked all 14 credits, all 35 reviewed marks, one visible mark per row, anchor destinations, 26 education entries, 209 positions and the finalist layout at ten widths. The completed profiles link to 70 dated career milestones. The archive suite checks chronological order, the date and the linked title for each one. A separate check selected each of the three finalists for each round at four phone widths. The confirm button stayed in view and retained its layout position in all 168 selections. |
| Accessibility | Automated axe checks on 24 states plus keyboard, reduced motion, 320px score and credit geometry, and no-WebGL scenarios. Emulation cannot replace physical devices, assistive technology or human contrast review. |
| Hosting | A fresh browser tested the production domain without a Vercel login. A delayed-script test follows a daily win into an archive round and restores the correct result. The server owns hidden career data and move validation. The browser suite checks a 1200 × 780 PNG export, the fifth-clue credit warning, selection preview and final keyboard confirmation. It also tests dragging the ferry, keyboard shortcuts and the milestone link. |
| Limits | Scores come from software reviewers. Human solve rates, name clearance and owner permissions remain open. The [V7 rights register](LEGAL.md) still applies to the inherited assets and working title. |

The older entries below describe the state of each version when tested.

---

# V7 release checks

Checked locally in Chrome on December 23–24, 2026. The [legal review](LEGAL.md) documents the decision to preserve the puzzle, the rights concerns and the checks still needed before public release. Earlier reviews below are historical and describe features and assets that have since changed.

| Area | Result |
| --- | --- |
| Game | 24 unit tests passed. All 14 careers, 26 education entries and 209 positions remain. The 25 inferred periods still carry estimate labels. The tests cover score tiers, spelling, aliases, old saves, archive rotation, streaks and daylight saving transitions. |
| Data | Every turn and early solution was checked for permitted fields, timing of the workplace and counts, and absence of platform URLs, metrics and credit metadata. A player may deliberately follow the spoiler-marked credit link on the last turn. |
| Serving | All dated pages, landing, play, share art, vendor notices, credits and photos passed HTTP checks. All ten retired portrait paths, five covers and 64 excluded marks returned 404. The 35 marks in the [review](LOGOS.md) loaded as local PNGs. The server explicitly lists allowed assets. |
| Browser | Desktop and touch playthroughs covered navigation, keyboard entry, spelling correction, resumes, practice, surrender, score and name copying, denied clipboard access, the credit page and WebGL fallback. No external requests were observed during those tests. The homepage URL was inspected without navigating to it. |
| Archive | All 70 clue states at 320px, all 14 credit pages and every finalist view at ten widths passed. All 35 images were exercised with the correct labels and timed credits. The test also checks school jumps, job rows and tenure against the server, then solves every round and follows an expired link back to the saved game. |
| Accessibility | Axe found no violations in 19 tested states. Isolated Chrome sessions used emulated phone viewports. Native devices, screen readers and a complete manual accessibility audit remain untested. |

These checks verify application behavior. They do not establish legal clearance, source ownership, continued accuracy of every appointment or agreement with a live social profile. No public deployment was performed.

---

# V6 opening and career dates

Checked locally on December 23, 2026.

* 21 unit tests passed. Every one of the 209 positions has a start year. The game marks 25 periods as estimated. The [date notes](content/estimates.md) explain the assumptions, including uncertain promotions at Jennison. Employer groups and totals match V5.
* The HTTP checks covered the landing page, game, all 14 dated puzzles, the local Three.js modules and round API. The archive suite played 70 clue states at 320px and checked completed profiles at ten widths.
* Desktop and phone playthroughs covered opening, resuming and returning to a result, as well as reduced motion and a simulated lack of WebGL. Axe reported no violations across 17 states. These are automated Chrome checks. Native phone testing and rights clearance remain outstanding.

---

# Work history update

Local Chrome checks on December 23, 2026.

* 20 unit tests passed. They check month boundaries, overlapping positions, company totals, separate stints and hidden future positions.
* HTTP checks passed on all 14 pages. The phone suite compared titles, dates and company totals against each of the 70 clue states, then checked the final view at ten widths and verified the number of positions after solving. Images loaded on both the final clue and the result.
* Desktop and touch playthroughs passed, including keyboard control and saved games. Axe reported zero violations in 15 states. Automated checks do not establish full accessibility.
* The 209 positions include 28 groups of multiple roles at one employer. Some are concurrent jobs or appointments. Public sources leave gaps in individual dates and titles. This review does not establish agreement with live, signed-in LinkedIn profiles.

---

# Education update

Checked in local Chrome on December 23, 2026.

* All 16 unit tests passed. They cover school order, a three-degree example with a PhD, early and late results, saved guesses and scoring.
* All 14 opening profiles have working links to each school. The 320px touch suite checked each school, degree, year or period, and every image across all 70 turns. It also checked the final profiles at ten widths.
* The HTTP checks and desktop, phone and keyboard playthroughs passed. The automated accessibility scan reported zero violations in 15 tested states. This does not establish full accessibility.
* The pilot shows 25 supported degree entries and one transfer entry. Eleven profiles have graduate or professional degrees. The editorial records document the sources and discrepancies.

---

# Free-text pilot

Checked in local Chrome on December 23, 2026. Earlier assessments below describe earlier versions.

* All 14 unit tests passed, including Unicode names, free guesses, duplicate handling, typo correction, short-name safeguards, final choices, prior slugs and score preservation.
* HTTP checks passed across 14 dated pages. Initial responses omit the directory and aliases. The round API accepts arbitrary names, withholds choices until the fifth guess and omits source lists.
* The phone suite played through 70 clues in 14 rounds, checked the final layout at ten widths and verified each popup's fact and LinkedIn address. The tests inspected the outgoing URLs without navigating to LinkedIn. Live content and permissions can vary.
* Desktop and touch playthroughs covered a two-letter mistake, clipboard sharing, restoring saved results, practice replay, giving up and reopening the fact. Axe reported no violations in 15 tested states. This does not establish full accessibility.

[Read the legal review](LEGAL.md) for the limitations of this local pilot.

---

# Shortlist profile update

Local Chrome verification on December 23, 2026. The first pilot's design score below applies to the earlier layout only.

| Check | Updated result |
|---|---|
| Game rules and disclosure | 11 passing tests. The last guess has a portrait and no answer object, identity link or named photo filename. |
| HTTP | All 14 dated pages had unique metadata and a single first clue. Invalid moves, expired puzzles, the share preview and round completion were checked. |
| Full archive | 14 rounds played through all 70 clues at 320px. All pictures loaded. The profile preserved every prior job and degree and hid the name until the result. |
| Layout | All 14 final profiles checked for horizontal overflow at 320, 375, 390, 550, 640, 661, 768, 900, 1024 and 1366px. |
| Interaction | Checked keyboard search, shortlist selection, a duplicate guess, help, profile information, archive, saved results, clipboard, practice replay, surrender and both final confirmation buttons. |
| Accessibility | No axe violations in 13 tested states. An automated scan cannot establish full accessibility. |
| Sources | 14 headshots, 11 public follower snapshots, nine connection counts, five profile banners and 55 distinct marks for 65 of the 70 entries. These figures describe the earlier build. |

The game uses a local reconstruction based on public records and historical examples. It has its own game navigation and controls. No signed-in LinkedIn account was accessed. Public reuse rights remain unverified. Tests used emulated phone layouts in Chrome.

---


# Earlier pilot review

**7.8/10** in the third independent AI design review, up from 7.1 and 7.6 in earlier passes. These are local estimates. Shortlist has no affiliation with Awwwards. The reviews looked at desktop and phone captures, the entire round, motion frames, keyboard navigation, the expired puzzle page and browser reports.

The strongest moment is the final shortlist. Even a player who started with no idea can compare three plausible names against five pieces of evidence. The main unanswered question is whether players recognize anyone from the middle clues. Test this with people who follow investment banking, private equity and venture capital before expanding the calendar.

## Scorecard

| Criterion | First | Second | Third | Evidence from the final review |
|---|---:|---:|---:|---|
| Design | 7 | 7.4 | 7.5 | The illustrated skyline and profile give a strong first impression. Multiple days use the same banner and silhouette. |
| Usability | 7 | 7.8 | 8 | The first decision fits on a phone. The picker keeps the full clue in view. Landscape showed part of the next name. |
| Creativity | 7 | 7.5 | 8 | The shrinking list makes the title part of the game. A stack of ID cards replaces the mystery portrait at the reveal. |
| Content | 8 | 8 | 8 | The recap pairs each choice with a dated role, then offers an anecdote and links to sources. Help explains scores and the reset. |
| Semantics and search | 8 | 7 | 8 | A single main heading and distinct metadata on 14 dated pages. The expired edition returns a real 404. |
| Motion | 7 | 7 | 7 | All six sampled controls responded to hover. The navigation captures largely show the destination, limiting evaluation of the transition. |
| Accessibility | 6 | 8 | 8 | Skip link, visible focus and reduced motion passed. The page audit left eight contrast checks for manual review. |
| Performance | 7 | 9 | 9 | The mobile test improved from 2.70 seconds to 1.58 seconds for the largest paint. No layout shift was measured. |
| Responsive layout | 8 | 8 | 8 | The three finalists stack on phones. The timeline remained legible at 320px. |
| Markup and metadata | 8 | 8 | 8 | The icon and 1200 × 630 social preview loaded. The audit had no failed checks. |

The weighted grade uses 40% design, 30% usability, 20% creativity and 10% content. The six technical scores are separate. The jury rubric also proposes adding 1.1 based on two comparison sites, which would give 8.9. That sample is too small to predict an award.

## Changes after the third review

* Short landscape screens now show two full names above the remaining count. Consecutive milestones in the same year use an icon for the earlier stop so players can tell them apart.
* The eight inconclusive contrast checks involved dotted backgrounds, a separator and gradient buttons. Checking the CSS colors against the darkest dot and the lightest blue gave at least 4.75 to 1 for each. Darkening the input placeholder raised it from 4.49 to 4.97 to 1 on white.
* The automated suites passed again after these changes. The grade reflects the reviewed version. The common skyline remains a deliberate visual cue. Future artwork could vary by edition without giving away the person's location.


## Verification

Everything below was checked against the local Node server on December 23, 2026. The standalone package has no build step. The test browsers used isolated sessions with synthetic decisions. These results establish functional behavior in Chrome. They do not measure how difficult the puzzles are for humans.

| Check | Result |
|---|---|
| Unit tests | 10 passed. All point tiers, rejected moves, the shrinking candidate pool, DST, archive behavior, streaks, aliases and sharing were covered. |
| HTTP | All 14 dated routes returned 200 with distinct titles, descriptions and dated canonicals. The initial page contained a single milestone. The preview returned a 1200 × 630 PNG. An expired link returned 404. |
| Mobile archive | 14 complete 320px touch rounds. All 70 clues fit horizontally. Every last-round choice set included the correct executive. The expired link led back to the saved daily result. |
| Keyboard and touch | Tested unknown text, a duplicate, option selection, skipped and wrong guesses, revisiting clues, a saved round, archive play, a three-clue solve, a final-choice win, surrender, clipboard sharing and dialog focus return. |
| Accessibility | Axe reported zero violations across the 11 audited interactive states. Both pages passed the focus, target size, overflow and reduced motion checks. Automated results cannot establish full accessibility. |
| Mobile performance | In the full page pass, the game reached largest contentful paint in 1.58 seconds, with no layout shift. The recovery page took 1.06 seconds. A slow 4G connection and 4× CPU slowdown were simulated. Both pages measured around 60 frames per second. |
| Assets | The 880px skyline is approximately 79 KB. The 1540px image is approximately 217 KB. The final page audit estimated 286 KB and reported zero failures and warnings. |
| Scope | The pilot is local. No public deployment, native phone testing or external user study took place. The art is illustrative. The 44 in-game source links are editorial references and their future availability can change. |
