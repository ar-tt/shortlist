# Shortlist · Who gets to play?

**The first clue is the biggest barrier.** Famous gives new players familiar names. Finance sometimes asks them to identify a stranger from a degree shared by eight possible answers. More logos help recognition, but a recognizable career detail gives a player something to reason from even with images turned off.

This is an editorial review using simulated player perspectives, an independent AI critic and browser checks. The ratings are judgments about the clues, not observed success rates. The independent design score covers the opening of one Famous puzzle before V10. The content review covers both editions. Some examples below reveal answers.

## Different seats at the table

| Player | Where play stalls | Best change to test |
|---|---|---|
| First-time player or student | One reviewer rated the opening 5/10 in Finance and 8/10 in Famous. Twenty-three Finance openings start with an abbreviated credential, compared with three in Famous. Six Finance entries lack an extra detail. | Give each opening one short biographical hook. Start with the six sparse entries. Put the free five-name option next to the guess field. |
| Finance regular | Eight people have the same Harvard Business School MBA. Players may know the career but have no basis for distinguishing those degrees. | Keep open recall and optional help. Test one early role or unusual transition, such as moving from engineering into investing. Keep named employers for later clues. |
| Sports fan | The sports reviewer rated the first clue 3/5 and guided play 4/5. Sometimes only one of five suggested names is an athlete. Elsewhere two basketball greats compete. | Offer at least two plausible peers per hint list. Translate sports jargon like “late jumper” into “a jump shot in the final seconds.” |
| Music or film fan outside the US | The entertainment reviewer rated early play 3/5 and guided play 4/5. A school can be obscure abroad, while a song such as “Just Dance” travels well. | Keep the title readable beside the studio or record label. Add a fact about an early performance or creative field before a famous release. Explain US-specific terms in context. |
| Blind or low-vision player | Text conveys the institution and related mark. The portrait still adds information that the text alone may miss. The first automated scan also left four contrast items for manual review. | At the portrait reveal, add an equally distinctive written accomplishment for everyone. Test hints, changes to points, final choices and the scorecard with VoiceOver and NVDA. |
| Keyboard, switch or limited-dexterity player | A skip costs points and sits near free help. Small or ambiguous controls make an accidental skip expensive. | Keep large, separated targets and visible focus. Verify a complete round, including opening and closing the result, without touch or a mouse. |
| Phone, slow connection or motion sensitivity | Small wordmarks can be difficult to decode. The cover was slow in one cold desktop run. | Preserve the organization name and space for its image. Measure time to the first usable guess. Test a slow connection with images disabled and reduced motion enabled. |

## What V10 changes

* Names stay in the reading order. Artwork is decorative to screen readers. A separate text line identifies a related studio, parent school, district or federation. Initials fill uncovered rows.
* The education section explains common degree abbreviations. The help line tells players the five-name hint is free and a skip or miss costs 20 points.
* Mobile hint and skip controls have 44-pixel minimum heights. The edition switch gains a visible underline on hover and keyboard focus. Reduced motion suppresses its arrow animation.
* Profile information explains that the skyline repeats across puzzles. The legal page now includes the missing share metadata.
* Daily scores, practice saves, the four open guesses and the three-name finish are unchanged.

## Test next

1. **Give players a reason to guess before clue five.** Compare the current opening and a single extra career fact in practice, using different people of similar difficulty. Keep hints optional so experts can still play from memory.
2. **Make visual clues fair in text.** Pair the last photo with a concise, identifying fact. Keep the answer out of alternative text and avoid repeating organization names.
3. **Balance the five-name hints.** Mix in believable peers by field and era, then check that the correct answer is never the only athlete or musician. Keep daily scoring comparable between editions.

Recruit six to eight people across the groups above, including at least one screen-reader user and one keyboard-only player. Alternate which edition comes first. Ask each person to try one unsupported round, one with hints and one practice puzzle under their usual device settings. Ask what they think costs points before they tap. Observe when they first have a plausible guess, which clue wins, accidental skips, whether they discover free help and whether they can return from the scorecard. Collect feedback without recording names or typed guesses. Compare results by group. Do not draw population-wide conclusions from a small trial.

---


# Shortlist · independent critique

One independent AI critic reviewed the live [Famous opening](https://shortlist-nine-gray.vercel.app/famous) on December 27, 2026. The assessment describes V9 before the artwork and accessibility pass. It covers 36 desktop, phone, keyboard and interaction captures of one puzzle page. The separate markup audit covered four routes. No human playtest was conducted.

The critic recognized a daily game about identifying a famous person from a reconstructed career, with up to five clues and fewer points as clues unlock. That matches the intended game.

**Raw score 7.0/10.** Design carries 40%, usability 30%, creativity 20% and content 10%. A rough estimate of 8.1 falls in the Site of the Day scoring range under a two-site comparison using an offset of 1.1. It is an unofficial estimate with very limited calibration. Shortlist has no Awwwards jury score or award from this review.

| Criterion | Score /10 | Evidence |
|---|---:|---|
| Design | 7 | d-01-hero and m-01-hero show a distinctive serif masthead, printed ticket and perforations. The skyline competes with the education clue. |
| Usability | 7 | m-01-hero fits the main actions, mobile scroll measured 61 fps. h-08 changes only color. The desktop cover loaded late in one run. |
| Creativity | 7 | m-03-scroll shows the ferry moving through ticket stops. The first screen only establishes one stop. |
| Content | 7 | m-06-scroll supplies a school, date and choir detail, but repeats opening information. The location illustration could look like a clue. |

| Technical review | Score /10 | Evidence |
|---|---:|---|
| Semantics and search | 7 | audit.txt recorded zero failures. The puzzle has one main heading. |
| Motion | 7 | h-07 shows a transform, while h-08 relies on color. Reduced motion shows no hidden text or continued movement. |
| Accessibility | 8 | The automated scan found no serious issues on this view and flagged four contrast items for manual inspection. k-01 through k-04 show a skip link and visible focus. |
| Performance | 8 | Mobile LCP 1.972 s, layout shift 0. Desktop LCP 11.508 s on the cover, layout shift 0.001. Investigate cold-load variability. |
| Responsive layout | 8 | No sideways overflow at either measured width. Scrolling reached 60 fps on desktop and 61 fps on mobile. |
| Metadata | 7 | Four share metadata warnings on the legal page. |

## Priorities from the review

1. Separate the clue from the visual setting. Make the ferry stops and clue cost unmistakable.
2. Repeat cold-load tests for the cover and check when a player can enter a guess.
3. Give the edition switch visible hover and keyboard feedback independent of color.
4. Give the opening a distinguishing detail beyond a degree or school.
5. Complete the legal page’s share metadata.

The first capture measured total load times of 11.556 s on desktop and 1.960 s on mobile. No loader was detected. All tested hover targets responded. The edition switch changed only color. Desktop idle motion was present. Stills cannot establish sound quality, perceived motion or how people using assistive technology experience a full round.
