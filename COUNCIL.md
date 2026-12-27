# Shortlist V8 review

[Play the game](https://shortlist-nine-gray.vercel.app/) · [Release checks](REVIEW.md) · [Rights review](LEGAL.md)

Identify a finance leader through a sequence of career clues. The New York harbor and the physical profile cards explain the game before the first guess. A new card appears after each miss or skip. Each numbered tab returns to a clue already earned.

## Independent scores

Each pass used fresh AI reviewers with screenshots, hover pairs, keyboard and reduced-motion captures, throttled Chrome measurements and crawl output. Reviewers saw the rubric without implementation notes, the target or earlier scores. These estimates have no affiliation with Awwwards. They measure the design of this pilot. Different reviewers can reasonably disagree.

| Build | Desktop raw | Phone raw | Phone opening LCP | Phone game LCP |
| --- | ---: | ---: | ---: | ---: |
| V7 baseline | 7.47 | 7.36 | 1.56 s | 1.68 s |
| Harbor redesign | 8.00 | 7.30 | 2.88 s | 2.04 s |
| Mobile navigation and rollover | 8.00 | 7.65 | 1.71 s | 1.89 s |
| Score and credit layout | 7.70 | 8.00 | 1.66 s | 1.90 s |
| Ticket and name preview | 8.34 | 8.14 | 1.60 s | 1.90 s |
| Phone layout retest | — | 7.70 | 1.60 s | 1.88 s |
| Scorecard preview | — | 8.00 | 1.73 s | 1.96 s |
| Interactive career timeline | 8.00 | 8.00 | 1.58 s | 1.89 s |
| Ferry and clue review | 8.42 | 8.26 | 1.58 s | 1.95 s |

The target is 8.15 on each device using 40% design, 30% usability, 20% creativity and 10% content. The totals above use the category weights directly. The final reviewer scored to one decimal place per category. Earlier reviews include both whole numbers and decimals. The opening review’s desktop arithmetic gives 7.47 from the four displayed numbers. The reviewer initially reported 7.46.

## Difficulty council

Three specialist reviews covered the rules, player experience and post-change clues. They included programmatic replay of all 70 clue states. No observed human solve rates are available.

* **New players** face a difficult recall game until the final portrait. The 56 short clues explain a distinctive educational or career move without requiring the player to read every position. Each links to the relevant evidence. Twelve clues point to an earlier role in the visible batch.
* **Finance followers** can use the first four guesses to earn 100, 80, 60 or 40 points. The pilot used to reveal industry on the first clue. Matching that industry against the roster and guessing alphabetically averaged 81.4 points in a simulated rotation. We moved the sector to clue three, removed two accidental surname matches from career vocabulary and moved one especially revealing education detail later.
* **On the fifth clue**, a correct match earns 20 points. Skipping four times and picking uniformly gives a one-third chance and 6.7 expected points. A player who knows the roster and guesses four different names uniformly before the final pick has a 52.4% chance of a solve and 24.8 expected points. Both are mathematical baselines.
* **Repeat players** can memorize the rotation. All 14 opening school combinations are unique in this sample. The 14-day repeat remains the largest difficulty limitation. A bigger roster with overlapping schools and employers would make the biggest difference.
* **Finalists** now draw from closer peers starting with edition 17. Every set of up to four distinct wrong roster guesses was checked across one new rotation. All 15,302 sets left three unique choices including the answer and excluding earlier guesses.

The next meaningful difficulty measurement is a blind playtest with first-time players and finance followers. Record unaided solves by clue separately from final-choice recognition and blind picks. The current pilot stores the player’s progress in their own browser.

## Changes by pass

1. The baseline had redundant controls, weak evidence for unlocked clues, an abrupt opening and limited keyboard feedback. The redesign introduced the Three.js deck, pen underline, moving ferry, profile handoff, paper clues and linked evidence.
2. The next review found an interruption at midnight, slow phone artwork and missing mobile shortcuts. The page now updates the date in place. The phone still weighs 41 KB, down from 144 KB for the full deck. Archive and stats appear on both versions.
3. The third review found an overlapping stamp and a cut-off credit at 320px. The result now keeps the stamp in the note, with an automated score and credit check. The review label explains the next skip, the banner holds its proportions, and a bottom bar takes phone users from job history back to the choices.
4. The fourth build added a visual record of guesses on completed tickets, compact archive histories, legible symbols for two especially wide wordmarks on small displays, and consistent styling for portrait attribution.

5. This build previewed the chosen name in the redacted slot. Pass nine moved it to the choices to avoid pairing a wrong name with the photo. The photo credit requires explicit confirmation before ending an active round. The desktop opener reduced idle draws, and the next lab run measured 60 fps with a 17 ms maximum frame instead of 47 fps with a 583 ms maximum. Device load can affect these figures. The saved scorecard carries the five punches, harbor, date and score, without any player guesses or names.

6. The fifth reviewer found that previewing a finalist moved the confirmation just below the phone viewport. Reserving the name line kept the action in view. A separate reviewer rechecked mobile. The mobile retest used fresh play and interaction captures and the unchanged opening and missing-page evidence.

7. The seventh pass shortened the mobile skyline transition, disabled confirmation until selection and put the selected name on the button for both screen sizes. Phones now show a preview of the printable scorecard after each game. Secondary lookups are available under “Copy or look up.” Only the phone was rescored in passes six and seven.

8. The eighth pass added short text labels under the navigation icons and a direct focus ring on the input. The silhouette stays above the skyline on phones. The ferry from the opening can now be dragged through five highlights on the completed profile. Players can tap the years, use arrow keys and follow a link directly to the degree or job. Each highlight keeps the original date and estimation label.

9. The ferry now moves across the numbered clues as the player advances. Drag back or press the arrow keys to compare evidence without spending a guess. The name stays redacted until confirmation and “Your pick” appears above the three choices. A direct link beside the scorecard opens the ferry timeline. The result consolidates copy tools and generic missing URLs have a separate message from expired dates. The unchanged landing page uses the preceding capture. The play and recovery pages and the phone and desktop handoffs have new captures.

A manual contrast sample of the seventh build used rendered textures on both screen sizes. The lowest sampled footer text contrast was 5.16 to 1 on desktop and 5.35 to 1 on mobile. The field border measured 3.51 to 1. The aggregate reports omit element IDs for the 17 manual checks, so the samples cannot resolve all of them.

An earlier keyboard crawl flagged the name input because its focus ring belonged to its wrapper. The direct outline passed the next crawl. A live keyboard check confirmed the blue ring, the accessible names for the options menu and numbered education clue, and Tab navigation through Guess and Skip. Mouse and keyboard confirmation of the shortlist are covered in the browser suite. This falls short of a full screen reader and manual contrast audit.

## Desktop scorecard and first ticket review


Independent AI estimate from three page types and playthrough captures on December 26, 2026. This review has no affiliation with Awwwards.

A five-clue résumé puzzle ends with the player’s guesses printed as a perforated New York ferry ticket.

| Area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Design (40%) | 8.5 | 8.3 | home/d-01 and m-01 pair a serif masthead with cards and an illustrated waterfront. The ticket and missing page use the same print treatment. |
| Usability (30%) | 8.2 | 7.8 | flow/*-5-lookback explains the cost of advancing. phone-7 and 8 preserve the selection, but phone-6b clips the action. |
| Creativity (20%) | 8.4 | 8.4 | flow/*-2 through 4 carry the cover into play. flow/*-6b previews the candidate. states/*-ticket turns the round into a keepsake. |
| Content (10%) | 8 | 8 | phone-miss, phone-loss and small-solved connect the 1987 crash and overlapping appointments to a Disney job offer. The fact source stays in the editorial notes. |
| **Raw score** | **8.34** | **8.14** | Weighted from the four rows above |

Only raw scores count toward the requested threshold. The separate two-site calibration (+1.1) would put desktop at about 9.4 and phone at about 9.2. Both fall in the rubric’s Site of the Day range. This small-sample adjustment cannot predict a real award.

| Developer area | Score | Evidence |
|---|---:|---|
| Semantics and SEO | 8 | Three distinct titles and single headings including the missing route. |
| Animation and transitions | 8 | Continuous skyline transition, 12 responding hover pairs, 59–60 fps across test routes. |
| Accessibility | 8 | Focus and reduced motion passed. Seventeen contrast cases remain for human review. |
| Web performance | 9 | Throttled LCP between 1.21 and 1.90 seconds, no layout shift. |
| Responsive design | 8 | No overflow or small targets in reports. The archive now fits whole rows. |
| Markup and metadata | 8 | No audit failures or warnings. Individual metadata values were not shown in the aggregate report. |

### Priorities

1. Reserve the space for the name and keep the confirmation visible.
2. Verify accessible labels for the menu and numbered clues. The screenshot crawler records visible text. The app provides separate accessible names.
3. Make supporting material easy to find. This version retains the project requirement to keep sources outside the game.
4. Manually evaluate the remaining contrast combinations.

### Chrome measurements

| Route | Phone LCP (ms) | CLS | FPS desktop / phone | Serious axe | Overflow | No hover / color only | Idle movement |
|---|---:|---:|---:|---:|---|---:|---|
| home | 1596 | 0 | 60 / 59 | 0 | False | 0 / 0 | True |
| play | 1896 | 0 | 60 / 60 | 0 | False | 0 / 0 | True |
| 404 | 1208 | 0 | 60 / 60 | 0 | False | 0 / 0 | False |

No explicit loader detected. 0 FAIL, 0 WARN. Performance is from a local production server with phone throttling. The evidence cannot establish how motion feels on a physical device, audio quality, actual completion rates or legal clearance.

## Phone layout retest

A redacted résumé becomes a five-clue daily mystery with a printed harbor ticket. A fresh AI reviewer evaluated mobile after the selected name was fitted into the available space.

| Area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Design (40%) | — | 8 | The vertical masthead in home/m-01 and the perforations in play/m-01 carry into the printed ticket. |
| Usability (30%) | — | 7 | phone-7 and 8 preserved the choice. In phone-6-choose the confirmation looked available before the player had selected a name. |
| Creativity (20%) | — | 8 | phone-1 through 4 opened a profile from the deck, phone-6b tried a name and phone-confirmed-ticket printed the attempts. |
| Content (10%) | — | 8 | A scholarship, the October 1987 crash and the post-game Disney note added specificity. Inferred dates are labeled. |
| **Raw score** | — | **7.70** | Based on a mobile review only. |

| Developer area | Score | Evidence |
|---|---:|---|
| Semantics and SEO | 8 | No audit warnings. |
| Animation and transitions | 7 | The skyline looked soft when enlarged. All twelve hover pairs responded. |
| Accessibility | 8 | Focus ring visible on the input wrapper. No serious automated findings or lost text in reduced motion. |
| Performance | 8 | Phone LCP of 1.596, 1.884 and 1.208 seconds for opening, game and missing page. No layout shift. Opening scroll measured 59 fps with a 50 ms worst frame. |
| Responsive design | 8 | No horizontal overflow. |
| Markup | 8 | The aggregate crawl was clean. |

The reviewer prioritized the confirmation state, a smaller crop during navigation and a clearer action upon finishing. A separate small-sample calibration would give 8.80. Only the raw score counts.

## Scorecard preview

A résumé becomes a daily guessing game and the player’s record prints on a harbor ticket. A fresh AI reviewer evaluated the phone build.

| Area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Design (40%) | — | 8 | The masthead, cards and skyline have space in home/m-01. The perforation carries into play/m-01 and the ticket, but phone-loss loses rhythm in the long job history. |
| Usability (30%) | — | 8 | phone-5-lookback explains the cost of advancing. phone-6b through 8 preserve the pick. Play uses four unlabeled icons. The measured phone rate was 60 fps. |
| Creativity (20%) | — | 8 | The opening deck fans out in home/h-01, the profile becomes a tentative pick and the ticket encodes the player’s record. |
| Content (10%) | — | 8 | phone-miss and phone-fact connect an education and a market crash to a surprising job offer. The fact does not have an in-game citation. |
| **Raw score** | — | **8.00** | Phone only. |

| Developer area | Score | Evidence |
|---|---:|---|
| Semantics and SEO | 8 | Distinct titles and single H1s across all three routes. |
| Animation and transitions | 7 | Twelve responsive hover pairs. Phone captures missed the handoff and the portrait appeared a frame later. |
| Accessibility | 7 | No serious axe findings. The crawler flagged input focus despite the visible border in phone-keyboard-focus. |
| Performance | 8 | Phone LCP of 1.732, 1.960 and 1.208 seconds on opening, game and missing page. No layout shift. All measured 60 fps. |
| Responsive design | 8 | No overflow or undersized targets. The name and both actions fit in small-solved. |
| Markup and metadata | 8 | The audit summary shows zero failures and warnings. |

The reviewer prioritized a direct focus outline, labeled phone navigation and a continuous silhouette during the skyline transition. The unchanged missing page came from a prior capture. The next pass recaptures all three pages from the same build. A separate small-sample calibration would give 9.10. Only the raw score counts.

## Interactive career timeline

Two independent critics separately evaluated desktop and phone. The ferry on the opening screen becomes a timeline for the revealed executive, with a printable ticket for the player.

| Area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Design (40%) | 8 | 8 | home/d-01 and m-01 balance the type, fan of cards and skyline. The clue ticket, result and recovery screen continue the print treatment. The long résumé becomes repetitive. |
| Usability (30%) | 8 | 8 | play/d-01 and m-01 show score, clue and controls together. The selection survives a timeline detour, but phone-6b-pick risks pairing the wrong name with a portrait. |
| Creativity (20%) | 8 | 8 | Both sets of ferry captures show the year, position and destination change while the ferry moves. phone-2-depart through phone-3-arrive transform the opening artwork into the profile. The signature interaction can be hard to find after finishing. |
| Content (10%) | 8 | 8 | desktop-clue3 links an analyst’s coverage to a promotion and phone-miss ties an early job to the 1987 crash. The revealed profile still refers to “this executive” and the 404 assumes an expired puzzle. |
| **Raw score** | **8.00** | **8.00** | Weighted directly from the four rows. |

| Developer area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Semantics and SEO | 8 | 8 | Three titles, single headings, no warnings in the audit. |
| Animation and transitions | 7 | 8 | The mobile handoff was documented. Desktop continuity was unclear. All hover pairs had visible changes. |
| Accessibility | 8 | 8 | Focus visible, skip links first, zero axe violations and reduced motion passed. |
| Performance | 9 | 8 | Phone LCP 1.584, 1.888 and 1.188 seconds, CLS zero, 60–61 fps. Peak page weight of 357 KB. |
| Responsive design | 8 | 8 | No overflow or small targets. The landscape inset outline needed adjustment. |
| Markup and metadata | 8 | 8 | No crawl failures or warnings. The summary omits per-tag confirmation. |

Priorities included preserving the redaction, surfacing the ferry from the result, consolidating copy controls, documenting the desktop animation and giving unknown URLs a neutral recovery message. A separate small-sample calibration would give 9.10 on each device. Only raw scores count.

## Ferry and clue review

An independent AI critic reviewed 137 supplied screenshots of three page types and the playthroughs on December 26, 2026. The scores are unaffiliated estimates. The mystery follows a real résumé over five clues. A New York ferry connects the clues to career milestones, and the score becomes a stamped ticket.

| Area | Desktop | Phone | Evidence |
|---|---:|---:|---|
| Design (40%) | 8.5 | 8.3 | home/d-01 balances the masthead against the cards and waterfront. home/m-01 restacks them vertically. The printed ticket carries through the 404. A few wide marks shrink on desktop and phone-pick has limited space below the controls. |
| Usability (30%) | 8.3 | 8.1 | desktop-5-lookback explains the stakes and desktop-6b names the choice. phone-7 and 8 preserve the selection across a résumé detour. The result offers several actions. The phone screenshot shows little room below confirmation. |
| Creativity (20%) | 8.6 | 8.5 | desktop-2-depart through 4 turn the card into the cover. The mobile silhouette stays in place. Both 9-ferry sequences turn scenery into a career timeline. The ticket withholds names. The brief mobile bridge frame has considerable empty space. |
| Content (10%) | 8.1 | 8.1 | desktop-clue3 connects research and promotion. phone-miss uses a specific market event and phone-photo-info explains date estimates. The fact is documented in editorial notes outside the game. |
| **Raw score** | **8.42** | **8.26** | The four weighted categories exceed 8.15 on each device. |

The raw scores use the displayed inputs, with no adjustment. The separate two-site calibration would give 9.52 and 9.36. It plays no role in the target or result. No real award or human playtest is implied.

| Developer area | Score | Evidence |
|---|---:|---|
| Semantics and SEO | 8.0 | Three distinct titles with one H1 each. The two-page audit showed no failures or warnings. |
| Animation and transitions | 8.3 | All twelve hover pairs responded, with no unchanged or color-only pairs. Both opening transitions show continuity. Measured 60–61 fps. |
| Accessibility | 8.0 | Visible skip links and focus. No serious automated findings, missing focus, lost content or movement under reduced motion. Some contrast combinations need human review. |
| Web performance | 8.5 | Local throttled phone LCP 1.584 seconds on the opening, 1.952 in play and 1.212 on the missing page. CLS zero. Peak 358 KB, 34 KB compressed JS. The play page had readable first paint. Interaction readiness was not measured. |
| Responsive design | 8.3 | Zero reported overflow or small targets. Twenty-four playthrough states passed. The smallest solved capture fits 320px. |
| Markup and metadata | 8.0 | Clean crawl summary. Separate HTTP tests checked the social image, page titles, descriptions and dated canonical URLs. |

##### Remaining review items

1. Check the final guess on devices with real safe areas and software keyboards. Four emulated widths kept the button stable and visible through all 168 selections, but the bottom margin is small.
2. Consider reducing the number of competing actions after a desktop win.
3. Revisit very wide organization marks at résumé-row size.
4. Continue manual contrast review. Keep editorial citations outside the playing interface as requested.

The opening measurements and screenshots are reused from the preceding round. The latest capture set has fresh game, recovery, keyboard, playthrough and navigation evidence. Both the initial and final opening were checked against the same local production origin. Lab performance is distinct from real visitor data.
