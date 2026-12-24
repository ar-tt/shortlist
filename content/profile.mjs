import network from './network.mjs'
import portraits from './portraits.mjs'
import marks from './marks.mjs'

// Banners come from public profile captures. Some include the original overlapping
// headshot, so wait for the last turn. Book covers require masking the author.
const covers = {
  'jamie-dimon': [
    'ec7127',
    'https://nationalhealthcouncil.org/wp-content/uploads/2023/02/Anthony-Shop-Presentation-Slides.pdf#page=13',
  ],
  'larry-fink': ['ce2927', 'https://www.lobstr.io/blog/linkedin-url-example', null, 'low'],
  'ray-dalio': ['f6234b', 'https://www.linkedin.com/in/raydalio', 'books'],
  'reid-hoffman': [
    'a2729b',
    'https://www.eweek.com/news/hoffman-says-ai-will-copilot-every-job/',
    'author',
    'high',
  ],
  'sallie-krawcheck': ['bd729f', 'https://blog.hubspot.jp/marketing/generate-leads-on-linkedin'],
}

// Shortlist's descriptions. These are editorial cues rather than quotations.
// Keep surnames out of headlines, even when the company is named after its founder.
const headlines = {
  'jamie-dimon': ['Banking', 'Chairman and CEO of JPMorganChase'],
  'jane-fraser': ['Banking', 'Chief Executive Officer at Citi'],
  'david-solomon': ['Investment Banking', 'Chairman and CEO at Goldman Sachs'],
  'larry-fink': ['Investment Management', 'Chairman and CEO at BlackRock'],
  'david-rubenstein': ['Private Equity', 'Co-Founder of The Carlyle Group'],
  'reid-hoffman': ['Venture Capital', 'Co-Founder of LinkedIn and Investor at Greylock'],
  'sallie-krawcheck': ['Financial Services', 'Founder of Ellevest'],
  'warren-buffett': ['Investment Management', 'Former CEO of Berkshire Hathaway'],
  'abigail-johnson': ['Financial Services', 'Chair and CEO at Fidelity Investments'],
  'ray-dalio': ['Investment Management', 'Founder of Bridgewater Associates'],
  'marc-andreessen': ['Venture Capital', 'Co-Founder and General Partner at a16z'],
  'peter-thiel': ['Venture Capital', 'Co-Founder of PayPal and early investor in Facebook'],
  'michael-bloomberg': [
    'Financial Services',
    'Financial data entrepreneur and former Mayor of New York City',
  ],
  'cathie-wood': ['Investment Management', 'Founder and CIO at ARK Invest'],
}

// Original public-biography summaries. Never expose an answer in the text.
const summaries = {
  'jamie-dimon':
    'After running a Chicago bank, this executive became president and chief operating officer of JPMorgan Chase in the 2004 merger. The move to CEO came 18 months later.',
  'jane-fraser':
    'A career in finance began in London and continued in Madrid. After a decade in consulting, this executive joined Citi and went on to lead businesses across the United States and Latin America.',
  'david-solomon':
    'A debt salesperson who moved into investment banking, this executive joined Goldman Sachs as a partner in 1999 and later co-led the investment banking division.',
  'larry-fink':
    'One of eight partners who started a fixed-income investment business in 1988. The firm took the BlackRock name in 1992 and went public seven years later.',
  'david-rubenstein':
    'A background in law and domestic policy led to the founding of a Washington investment firm. Its co-founder went on to serve as co-CEO and support historic preservation.',
  'reid-hoffman':
    'An early interest in online communities led to work on Apple’s eWorld and a new professional network in 2003. Later, as a venture capitalist at Greylock, this executive invested in Airbnb.',
  'sallie-krawcheck':
    'From covering stocks to leading Smith Barney, this executive built a career in financial research and wealth management. The next venture focused on how women invest.',
  'warren-buffett':
    'A student of value investing who returned to Omaha to run a partnership. A struggling textile company became the base for buying and holding businesses across industries.',
  'abigail-johnson':
    'An equity analyst who researched industrial and telecommunications companies before becoming a portfolio manager. The next move was leading the mutual fund business at a family-owned firm.',
  'ray-dalio':
    'A summer at the New York Stock Exchange led to a career in commodity futures. A business started in a two-bedroom apartment grew into a global investment firm.',
  'marc-andreessen':
    'A student programming project brought images and text together in an early web browser. Two technology companies later, this entrepreneur started backing founders through a venture capital firm.',
  'peter-thiel':
    'A legal education and a short career on Wall Street preceded a move to California. The next decade included leading a payments platform and investing in an early social network.',
  'michael-bloomberg':
    'An electrical engineering graduate who went on to run trading and information systems on Wall Street. A financial data business came next, followed by three terms in public office.',
  'cathie-wood':
    'After covering individual stocks and managing thematic portfolios, this investor started a firm to research and invest in technologies changing established industries.',
}

export function profileFor(person, clues, experience = []) {
  const { id } = person
  const n = clues.length
  const net = network[id]
  const cover = covers[id]
  const [industry, headline] = headlines[id]
  const final = n === 1 + person.experience.length
  const profile = {
    industry,
    experience,
    logos: clues.map(({ org }) => marks[org] || null),
    earlierEducation: person.education.slice(1).map((school) => ({
      ...school,
      logo: marks[school.org] || null,
    })),
  }
  if (n >= 2 && net.location) profile.location = net.location
  if (n >= 3 && net.followers) {
    profile.followers = net.followers
    profile.connections = net.connections
    profile.asOf = net.asOf
  }
  if (final) {
    profile.about = summaries[id]
    profile.headline = headline
    profile.photo = portraits[id]?.file
    if (cover) profile.cover = { file: cover[0] + '.webp', mask: cover[2], layout: cover[3] }
  }
  return profile
}
export function attribution(id) {
  const { label, url } = portraits[id]
  return {
    linkedin: network[id].url,
    ...(url.startsWith('https://commons.wikimedia.org/') ? { photoCredit: { label, url } } : {}),
  }
}
