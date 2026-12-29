import dispatches from './dispatches.mjs'
import portraits from './portraits.mjs'

// Each place belongs to a job in the first batch. See career-places.md.
const earlyCareerPlaces = {
  'jamie-dimon': 'Boston, Massachusetts',
  'jane-fraser': 'London, United Kingdom',
  'david-solomon': 'New York City',
  'larry-fink': 'New York City',
  'david-rubenstein': 'New York City',
  'reid-hoffman': 'Silicon Valley, California',
  'sallie-krawcheck': 'New York City',
  'warren-buffett': 'Omaha, Nebraska',
  'abigail-johnson': 'New York City',
  'ray-dalio': 'New York City',
  'marc-andreessen': 'Austin, Texas',
  'peter-thiel': 'New York City',
  'michael-bloomberg': 'New York City',
  'cathie-wood': 'Los Angeles, California',
}

// Shortlist's descriptions. These are editorial cues rather than quotations.
// Keep surnames out of headlines, even when the company is named after its founder.
// Each cover line is a Shortlist caption, independent of any account or banner.
const profiles = {
  'jamie-dimon': [
    'Banking', 'Chairman and CEO of JPMorganChase', 'Consumer & commercial banking',
    'A summer project on brokerage budgets led to a job with Sandy Weill at American Express. Together they built a consumer lender into the financial group that became Citigroup. After leading Bank One in Chicago, the banker joined JPMorgan Chase as president and COO in the 2004 merger and took over as CEO 18 months later.',
  ],
  'jane-fraser': [
    'Banking', 'Chair of the Board and Chief Executive Officer, Citigroup', 'Global banking',
    'After working on deals in London and Madrid, this banker spent a decade advising financial firms at McKinsey. A strategy role at Citi led to running its private bank, mortgage business, Latin America region and global consumer bank. In 2021 she became the first woman to lead a major Wall Street bank. She added the chair role in October 2025.',
  ],
  'david-solomon': [
    'Investment Banking', 'Chairman and Chief Executive Officer, Goldman Sachs', 'Investment banking',
    'Selling high-yield bonds led to financing projects such as the Venetian in Las Vegas. Goldman Sachs brought this banker in as a partner in 1999. After a decade as co-head of investment banking, he became president, then CEO and board chair. He also chairs the trustees at his alma mater, Hamilton College.',
  ],
  'larry-fink': [
    'Investment Management', 'Chairman and CEO of BlackRock · Interim Co-Chair, World Economic Forum', 'Asset management',
    'At First Boston, a UCLA real estate graduate built a mortgage trading desk and helped lead taxable fixed income. In 1988 he and seven partners started the business that became BlackRock. The firm went public in 1999 and expanded through a merger with Merrill Lynch Investment Managers. He joined the World Economic Forum board in 2019.',
  ],
  'david-rubenstein': [
    'Private Equity', 'Co-Founder and Co-Chairman of Carlyle · Principal Owner, Baltimore Orioles', 'Private equity & public service',
    'A lawyer who advised the Senate and President Carter helped start Carlyle in Washington in 1987. He moved from co-CEO to board leadership in 2018. Alongside investing, he interviews business leaders on television, supports historic preservation and led the group that bought his hometown baseball team in 2024.',
  ],
  'reid-hoffman': [
    'Venture Capital', 'Co-Founder of LinkedIn, Inflection AI and Manas AI · Partner at Greylock', 'Networks & artificial intelligence',
    'Work on Apple’s eWorld led to an early social network and a job building partnerships at PayPal. After co-founding LinkedIn, this entrepreneur joined Greylock and invested in Airbnb. More recent projects include a podcast about scaling companies and a venture using AI to discover cancer treatments.',
  ],
  'sallie-krawcheck': [
    'Financial Services', 'Co-Founder and former CEO of Ellevest · Author of Own It', 'Research & wealth management',
    'A journalism graduate became a Wall Street analyst covering brokers and insurers, then led the research department at Bernstein. She went on to run Smith Barney, serve as CFO of Citigroup and lead wealth management at Bank of America. She co-founded Ellevest to build investment services around women’s financial lives.',
  ],
  'warren-buffett': [
    'Investment Management', 'Former Chairman and CEO of Berkshire Hathaway', 'Long-term investing',
    'After working for Benjamin Graham in New York, this investor returned to Omaha to run a partnership. A struggling textile mill became the foundation of Berkshire Hathaway. Over the following decades, he bought companies outright, invested in public businesses and served on boards including Coca-Cola and The Washington Post Company.',
  ],
  'abigail-johnson': [
    'Financial Services', 'Chairman and CEO of Fidelity Investments', 'Mutual funds & retirement',
    'A summer answering customer calls was an introduction to the family business. After consulting and an MBA, she returned as an analyst covering industrial and telecommunications stocks. Portfolio management led to oversight of mutual funds and workplace retirement services. She became CEO of Fidelity in 2014 and chair in 2016.',
  ],
  'ray-dalio': [
    'Investment Management', 'Founder of Bridgewater Associates · Co-Founder of OceanX', 'Global markets & ocean exploration',
    'An early interest in commodity futures turned into a business advising clients on risk from a two-bedroom apartment in New York. The founder went on to oversee institutional portfolios at Bridgewater and help a new investment committee take over. Outside finance, he co-founded an ocean research and exploration initiative.',
  ],
  'marc-andreessen': [
    'Venture Capital', 'Co-Founder and General Partner at a16z · Co-Founder of Netscape', 'Software & venture capital',
    'A student programmer at Illinois helped create Mosaic, an early browser that put images alongside text. The project led to Netscape and a technology leadership role at AOL. After founding Loudcloud and Ning, he started a venture firm with Ben Horowitz and joined the boards of technology companies including Facebook and Coinbase.',
  ],
  'peter-thiel': [
    'Venture Capital', 'Partner at Founders Fund · Co-Founder and Chairman of Palantir', 'Technology & investing',
    'A Stanford law graduate moved from securities work to currency trading and then technology investing. As PayPal’s CEO, he led its IPO and sale to eBay. He later helped start Palantir and Founders Fund, backed Facebook early and taught a course on startups at Stanford.',
  ],
  'michael-bloomberg': [
    'Financial Services', 'Financial data entrepreneur · Former Mayor of New York City · UN climate envoy', 'Markets & public service',
    'After running stock trading and information systems at Salomon Brothers, this engineer built a business delivering real-time prices to financial professionals. Three terms as mayor of New York followed. His work with cities, the United Nations and the World Health Organization spans climate policy and public health.',
  ],
  'cathie-wood': [
    'Investment Management', 'Founder, CEO and Chief Investment Officer of ARK Invest', 'Thematic investing',
    'A career that began in economic research at Capital Group took a turn toward stocks and portfolio management at Jennison. After co-founding a hedge fund and managing thematic investments at AllianceBernstein, she launched ARK Invest. Its funds focus on changes in technology, including advances in genomics and automation.',
  ],
}

export function profileFor(person, clues, experience = []) {
  const { id } = person
  const n = clues.length
  const bio = person.bio
  const [industry, headline, caption, about] = bio
    ? [bio.field, bio.headline, bio.caption, bio.about] : profiles[id]
  const final = n === 1 + person.experience.length
  const profile = {
    ...(n>=3 ? { industry } : { fieldHint: industry }),
    ...(n===4 ? { initial: Array.from(person.name)[0] } : {}),
    notes: (bio?.notes || dispatches[id]).slice(0, n),
    experience,
    earlierEducation: person.education.slice(1),
  }
  if (n >= 2) profile.earlyCareerPlace = bio?.place || earlyCareerPlaces[id]
  if (n >= 3) {
    // Only count visible positions. Returning to the same employer adds no new organization.
    profile.roleCount = experience.reduce((total, group) => total + group.roles.length, 0)
    profile.employerCount = new Set(experience.map((group) => group.org)).size
  }
  if (final) {
    profile.about = about
    profile.caption = caption
    profile.headline = headline
    profile.photo = portraits[id].file
    if (portraits[id].frame) profile.frame = portraits[id].frame
  }
  return profile
}
