# V8 · The daily edition

Shortlist is the finance puzzle in a pocket edition of a New York paper. Players range from students opening their first deal book to people who know these careers by heart. A mystery should take a minute to start on either screen. The handwritten story on each card should make another guess feel worthwhile.

## Three ideas
Ratings cover originality, fit, feasibility and portability from one to five. Low portability is a sign of specificity.

* A stock ticker trades points for answers. Five rolling prices drop with each loss. Suspense peaks at the last quote. It ties to the five fixed stakes. 3 / 4 / 5 / 4.
* A library of diplomas seals and unseals each academic credential. A wall of crests gives a satisfying first impression. The diplomas lose relevance when the second clue arrives. 4 / 3 / 3 / 2.
* A daily waterfront edition opens with a deck of clipped profile cards. Turn one over for the rules. Deal a card with each guess. The archive is a rack of former editions. The first shot pairs an illustrated financial district with somebody’s unsigned résumé. Curiosity and the thrill of recognition tie it to five real milestones, one executive and a New York midnight reset. 5 / 5 / 4 / 1.

## Design
Deal printed cards across the fold, then keep them available for rereading. A marine skyline, pen-drawn underline and scored ticket distinguish the opening. The wide layout pairs a masthead and copy on the left with a movable card stack on the right. The phone folds the deck above the start control. One wide river illustration runs under both compositions. The profile stays familiar with a vertical résumé. In play, the right column is a narrow file of clues. On phones the open clue sits directly above the input.

Use the current Node renderer and module graph to keep answers off the client. Three.js handles the real thickness of the ticket deck. A single GSAP clock controls the turning cards. Elements settle on a power-three ease in 180–540 ms. The game page stays still while people read. A still and semantic rules work on low-power devices. Locally served Fraunces carries headlines, Instrument Sans carries content, system mono labels the issue. Navy #102b51 ink, #174bb6 blue, #54637a secondary ink, #ffc24a pencil and #fbf6e9 paper. The desktop uses two columns aligned to a single masthead, 24px gutters and short rules. Use a tight corner radius on printed cards, round on the portrait.

    edition mark        date                archive
    masthead + premise  /  bank, school and profile cards
    play                /  flip for rules
    bridge  /  ferry  /  Manhattan

    masthead            /  today, archive, record, help
    skyline and name    /  points and five clue tabs
    attached résumé     /  clue, guess, skip
# Shortlist V7 profile design

## Opening

The three cards in the Shortlist mark become a physical stack. A bank and a graduation cap peek out from behind a clipped profile. Its skyline and mystery portrait match the first clue. The player can start at any point, resume a saved round or open a completed result. Dated links still take players directly to their puzzles.

The cards fan out over about a second. They have beveled edges, printed grain, a wire clip and a raised portrait. The pointer changes the viewing angle. A short transition leads into the profile. The Three.js renderer pauses in hidden tabs and caps the pixel ratio at two. A still from the same scene replaces the animation for reduced motion or unavailable WebGL. The game itself never loads Three.js.

## How a round progresses

Start with the skyline, mystery portrait, industry and all documented schools, newest first. Each school links to the corresponding degree. The second clue adds early jobs and a historical workplace. The third adds the number of positions and distinct organizations in view. Select the counts to jump to Experience. The fourth fills out later roles. Group promotions on one vertical timeline and keep Education below it.

The last turn adds a static portrait, headline, About paragraph and the three finalists. Keep the name masked through selection. Link to a standalone credit page with a spoiler warning while the puzzle is live. The original skyline stays put through the reveal. A solve at any point unlocks the full career, name, score and fun fact. Name copying and score sharing remain separate actions.

## Layout and interaction

The Shortlist mark, game description and horizontal navigation distinguish the masthead. Use the opening screen’s Instrument Sans, navy type, cobalt controls and a cool gray page. The main profile spans up to 792px. The score and input share a sticky side column on tall desktop screens. Preserve the 4:1 illustrated cover, round avatar, compact profile and recognizable résumé sections. At widths below 900px the game follows the profile and precedes the timeline. A link after the timeline returns to the guess field, finalists or result.

Use the [reviewed logos](LOGOS.md) beside revealed institutions, preserving their original proportions. Smaller affiliation slots use illustrations where a mark needs more clearance. The fallback school and office illustrations in `public/icons.mjs` use the organization name to choose a repeatable building shape and color. These are Shortlist drawings. Every institution also appears in plain text. Controls operate the puzzle. The only route to the LinkedIn® service is a player-initiated homepage link after completion.

## Editorial boundary

Use public biographies and independent career records. An early city is a historical clue. It does not identify a residence or claim a current location. Dates and titles reflect selected reports. Keep estimates visible, credit each image, avoid reproducing social audience metrics and review the [rights assessment](LEGAL.md) before changing data sources.

## Alternatives

Scores run from 1 to 5 in the order originality, fit, feasibility and portability. A low portability score means the idea depends on this brief.

* **Predict the next offer** (4, 4, 3, 2). A recruiter compares two offer letters after each career move. Flip the winning letter to reveal the job. The surprise comes from seeing an unexpected fork in a famous career. The best frame pairs a job with the offer someone chose. The losing offers risk implying a real choice that never occurred.
* **Sort the résumé** (3, 4, 4, 3). Deal verified jobs out of order. Slide them into chronological order, then turn on the dates. A satisfying completed timeline is the shareable frame. One unusually easy last role can give the rest away.
* **Shortlist** (4, 5, 5, 1). Interview in reverse. Start with an anonymous profile, unseal one milestone at a time and put a name to it. One résumé supports five increasingly informed decisions. A masked avatar over a financial district is the recognizable frame. Pick this for the moment when an obscure analyst job suddenly makes someone recognizable.

## Artwork

The built-in image generator produced the original still for public/assets/skyline-1540.webp and public/assets/skyline-880.webp. The two widths keep the phone download small. The prompt follows.

Create a very wide full-bleed landscape illustration, about 4:1 panoramic aspect ratio, as the cover art for a daily finance game. NO text or typography. A beautifully stylized, lively, sunny early morning skyline of the Manhattan financial district from the East River. Art direction of a contemporary midcentury screen-printed travel poster or premium editorial illustration, with crisply designed, exquisitely composed flat gouache shapes, slightly grainy printed paper texture, atmospheric depth, luminous light and wonderful tiny details. Saturated cobalt ultramarine blues, marine indigo navy blue shaded faces on clusters of Manhattan towers, cornflower blue and light cerulean highlights, a sky of light and brilliant cyan blue, ivory sunlit soft peach clouds shaped like long sweeping brush marks, a few windows glowing warm pale gold from the sunlight. The sky should be bright blue and the buildings bold BLUE, appealing and clean in morning light. On the right third stands an iconic detailed New York art deco skyscraper cluster with narrow spires, taller buildings, dynamic stepped profiles, lots of rhythmic tiny window details. On the far left, a cropped, close, handsome blue shadow Brooklyn Bridge stone tower with its fan of thin suspension cables sweeping down into the image and off frame; smaller rooftops spread along the lower edge. Center-left is open blue sky with a small warm pale yellow sun near horizon and 4 tiny dark birds soaring in a loose group. Pale layered more distant blue towers between. The composition is designed to be seen through a VERY wide and short horizontal strip, accurate generous breathing room. Put all important detail within the middle horizontal 60% of the image. Sky visible between buildings. Very little water. Edge to edge illustration, no white frame, no lettering, no people, no logos, no UI. Avoid 3D plastic, avoid photorealism, avoid muddy or dull colors.

## What to learn from pilot play

Watch where players first recognize someone, which clues help them eliminate names, and whether a surprising move makes them want to read the full profile. Compare early solves with final guesses. If most rounds end as blind guesses, revise the middle clues before adding harder profiles. A separate experiment could ask for the next employer after the identity reveal, with no effect on the daily score.

# V12 · Five stops

## Brief and choice
Keep the Node renderer, local GSAP, Three.js home deck and native controls. The game needs legible unanswered profiles on slow phones and saved plays must survive. We assume the player wants one fair guess in the first minute and the option to look back at clues. Local illustrations describe game state. Geographic details come only from the text of the profile.

Scores below use originality, fit, feasibility and portability, each out of five. Low portability is better.

* A typographer’s puzzle could print the answer one letter at a time under a magnifier. The moment the surname appears would make a striking, tense frame, but five clues rarely match the length of a name. 3 / 2 / 4 / 4.
* A school transcript could fold into employment records. The reveal would unfold a single long paper trail. That rewards digging, but privileges graduates over performers. 4 / 3 / 3 / 3.
* A passenger ticket connects five real career dates across an illustrated harbor. Moving through the stops changes the edition date in the sky. The shareable image is the ticket printed when the name is guessed. The old ferry scrubber, five fixed point values and the archive of individual dates make this particular to Shortlist. 5 / 5 / 4 / 1.

## Concept card
The visitor travels through five stops in a career and names the passenger. Each step on the ticket brings the ferry to a new year, including when looking back. The first frame should feel like picking up an illustrated travel print with an unsolved name on it. The ferry glides, and a sheet of paper settles. A brass token occupies the portrait frame. Flip it for a custom field engraving and first initial. Cross names off the candidate slips with a pencil and restore them with the same button. The image to save is the passenger’s ticket with a stamped score.

## Art and movement
The rail stays readable with still images and no motion. A morning harbor and an evening harbor identify the editions without implying a real location. The illustration makes the year of the active clue the biggest type on the page. Keep the same ink, printed paper, gold, muted ink and blue accents as V8. Locally served Fraunces has tight display spacing, Instrument Sans carries the résumé and system mono labels the issue. The 12-column desktop grid splits 8/4 with a 24px gutter and 12px sheet corners. At phone width use four columns and move the ticket ahead of long text. Aligned year, school and role fields anchor scanning. Preserve one short native document transition with the same settling ease. No loader or scroll interception. Use GSAP for interactive travel, rest on still water under reduced motion. Keep the static drawing deliberate when the player pauses to read.

    edition mark and section             navigation
    year, harbor and moving ferry        score and punch marks
    identity and school records          clue sheet
    full chronological records           form and free hints
    ship's ticket, replay                next issue
    clock and provenance                 legal links

    phone   year and harbor
            identity / years
            clue and guess
            records
            clock and provenance

A generic profile header could fit any networking service. The integrated year and changes of light, tiny ferry on the ticket and full crossing in the cover make changing a clue visible without disclosing a name.
