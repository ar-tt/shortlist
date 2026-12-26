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
