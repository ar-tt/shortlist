import { artwork } from './organization-art.mjs'

const additional = Object.entries(artwork).flatMap(([file, labels]) => labels.map(label => [label, file]))

// Only named, visible organizations can select a file. See LOGOS.md for each decision.
export const marks = Object.freeze({
  ...Object.fromEntries(additional),
  AllianceBernstein: 'alliancebernstein.png',
  'ARK Invest': 'ark-invest.png',
  'Bank of America': 'bank-of-america.png',
  'Bank One': 'bank-one.png',
  'Bear Stearns': 'bear-stearns.png',
  'Berkshire Hathaway': 'berkshire-hathaway.png',
  BlackRock: 'blackrock.png',
  'Booz Allen Hamilton': 'booz-allen-hamilton.png',
  'C.W. Post College': 'c-w-post-college.png',
  'Capital Group': 'capital-group.png',
  Citigroup: 'citigroup.png',
  'Credit Suisse Financial Products': 'credit-suisse-financial-products.png',
  'Dominick & Dominick': 'dominick-dominick.png',
  'Donaldson, Lufkin & Jenrette': 'donaldson-lufkin-jenrette.png',
  'Drexel Burnham Lambert': 'drexel-burnham-lambert.png',
  'Fidelity Investments': 'fidelity-investments.png',
  'Founders Fund': 'founders-fund.png',
  Fujitsu: 'fujitsu.png',
  'Goldman Sachs': 'goldman-sachs.png',
  Greylock: 'greylock.png',
  'Inflection AI': 'inflection-ai.png',
  'Irving Trust': 'irving-trust.png',
  'JPMorgan Chase': 'jpmorgan-chase.png',
  'Mosaic Ventures': 'mosaic-ventures.png',
  NCSA: 'ncsa.png',
  Netscape: 'netscape.png',
  'Palantir Technologies': 'palantir-technologies.png',
  'Salomon Brothers': 'salomon-brothers.png',
  'Salomon Smith Barney': 'salomon-smith-barney.png',
  'Smith Barney': 'smith-barney.png',
  SocialNet: 'socialnet.png',
  'The Carlyle Group': 'the-carlyle-group.png',
  'University of Illinois Urbana-Champaign': 'university-of-illinois.png',
  'Valar Ventures': 'valar-ventures.png',
  'Village Global': 'village-global.png',
})

// Detailed lockups require more room than the 22–32px affiliation slot.
export function markFile(org, compact = false) {
  if (!Object.hasOwn(marks, org)) return null
  const file = marks[org]
  if (compact && ['university-of-illinois.png', 'ncsa.png', 'donaldson-lufkin-jenrette.png', 'salomon-brothers.png'].includes(file)) return null
  return file
}
