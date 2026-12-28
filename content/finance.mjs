import bank from './bank-roles.mjs'
import leadership from './leadership-roles.mjs'
import venture from './venture-roles.mjs'

// Schools are newest first. Experience is split into four chronological reveals.
export default [
  {
    id: 'jamie-dimon',
    name: 'Jamie Dimon',
    aliases: ['James Dimon', 'James L. Dimon', 'Dimon'],
    role: 'CEO, JPMorgan Chase',
    note: 'Jamie Dimon’s mother sent one of his college papers to Sandy Weill. It landed him a summer job making budgets for Shearson branches.',
    sources: [
      { label: 'Harvard Business School', url: 'https://www.alumni.hbs.edu/news-insights/stories/james-dimon-mba-1982' },
      { label: 'Bank One merger filing', url: 'https://www.sec.gov/Archives/edgar/data/19617/000095012304001008/y93579ae425.htm' },
      { label: 'JPMorgan Chase', url: 'https://www.jpmorganchase.com/about/leadership/jamie-dimon' },
    ],
    education: [
      { year: '1982', org: 'Harvard Business School', title: 'MBA', detail: 'Baker Scholar' },
      { year: '1978', org: 'Tufts University', title: 'BA in Economics and Psychology', detail: 'Summa cum laude' },
    ],
    experience: bank['jamie-dimon'],
  },
  {
    id: 'jane-fraser',
    name: 'Jane Fraser',
    aliases: ['Jane Fraser, DBE', 'Dame Jane Fraser', 'Fraser'],
    role: 'Chair and CEO, Citigroup',
    note: 'Fraser co-wrote a book that praised Citi in 1999, five years before she joined the bank.',
    sources: [
      { label: 'University of Cambridge', url: 'https://www.econ.cam.ac.uk/media-mentions/2020/citigroup-names-jane-fraser-new-ceo' },
      { label: 'Quartz', url: 'https://qz.com/gateway/citigroup-jane-fraser-ceo-wall-street-bank-1851563732' },
      { label: 'Citi', url: 'https://www.citigroup.com/global/about-us/leadership/jane-fraser3' },
    ],
    education: [
      { year: '1994', org: 'Harvard Business School', title: 'MBA', detail: 'The move to Boston came after working on mergers in London and Madrid.' },
      { year: '1988', org: 'University of Cambridge', title: 'BA in Economics', period: '1985 – 1988', detail: 'Girton College. Also holds the Cambridge MA, awarded by seniority without further coursework.' },
    ],
    experience: bank['jane-fraser'],
  },
  {
    id: 'david-solomon',
    name: 'David Solomon',
    aliases: ['David M. Solomon', 'Solomon'],
    role: 'CEO, Goldman Sachs',
    note: 'Goldman Sachs turned Solomon down for an analyst job after college, then hired him as a partner in 1999.',
    sources: [
      { label: 'Hamilton College', url: 'https://www.hamilton.edu/news/story/david-solomon-goldman-sachs-ceo-chair-hamilton-board-trustees' },
      { label: 'Vanity Fair', url: 'https://www.vanityfair.com/news/2018/09/goldman-sachs-david-solomon-ceo-interview' },
      { label: 'Goldman Sachs', url: 'https://www.goldmansachs.com/our-firm/history/moments/2018-solomon-ceo.html' },
    ],
    education: [
      { year: '1984', org: 'Hamilton College', title: 'BA in Political Science', detail: 'Returned to the college as a trustee in 1996.' },
    ],
    experience: leadership['david-solomon'],
  },
  {
    id: 'larry-fink',
    name: 'Larry Fink',
    aliases: ['Laurence Fink', 'Laurence D. Fink', 'Fink'],
    role: 'Co-founder and CEO, BlackRock',
    note: 'Fink doubled BlackRock’s portfolio in 2006 by merging with Merrill Lynch Investment Managers.',
    sources: [
      { label: 'Yale School of Management', url: 'https://som.yale.edu/blog/interview-with-laurence-d-fink' },
      { label: 'Economic Club interview', url: 'https://www.economicclub.org/sites/default/files/Laurence_Fink_Transcript_2017.pdf#page=13' },
      { label: 'BlackRock history', url: 'https://www.blackrock.com/us/individual/literature/whitepaper/eng-blackrock-worldwide-leader-in-asset-and-risk-management.pdf#page=2' },
      { label: 'UCLA', url: 'https://newsroom.ucla.edu/releases/blackrock-chairman-laurence-fink-receives-ucla-medal' },
    ],
    education: [
      { year: '1976', org: 'UCLA Anderson School of Management', title: 'MBA in Real Estate', detail: 'He stayed at UCLA to study real estate after earning a degree in political science.' },
      { year: '1974', org: 'UCLA', title: 'BA in Political Science' },
    ],
    experience: leadership['larry-fink'],
  },
  {
    id: 'david-rubenstein',
    name: 'David Rubenstein',
    aliases: ['David M. Rubenstein', 'Rubenstein'],
    role: 'Co-founder, The Carlyle Group',
    note: 'Rubenstein later helped fund repairs to both the Washington Monument and the Lincoln Memorial.',
    sources: [
      { label: 'UChicago Law', url: 'https://www.law.uchicago.edu/events/conversation-david-rubenstein-73' },
      { label: 'University of Chicago Chronicle', url: 'https://chronicle.uchicago.edu/070712/boardoftrustees.shtml' },
      { label: 'UChicago News', url: 'https://news.uchicago.edu/story/david-m-rubenstein-awarded-presidential-medal-freedom' },
    ],
    education: [
      { year: '1973', org: 'University of Chicago Law School', title: 'Juris Doctor (JD)', detail: 'Editor of the Law Review' },
      { year: '1970', org: 'Duke University', title: 'BA in Political Science', detail: 'Magna cum laude · Phi Beta Kappa' },
    ],
    experience: leadership['david-rubenstein'],
  },
  {
    id: 'reid-hoffman',
    name: 'Reid Hoffman',
    aliases: ['Reid G. Hoffman', 'Hoffman'],
    role: 'LinkedIn co-founder and Greylock investor',
    note: 'Reid Hoffman initially dismissed Airbnb as a way to rent couches. Two minutes into meeting the founders, he was ready to invest.',
    sources: [
      { label: 'Academy of Achievement', url: 'https://achievement.org/achiever/reid-hoffman/' },
      { label: 'PayPal prospectus', url: 'https://www.sec.gov/Archives/edgar/data/1103415/000091205702025671/a2083393z424b1.htm' },
      { label: '2016 proxy statement', url: 'https://www.sec.gov/Archives/edgar/data/1271024/000104746916012483/a2228356zdef14a.htm' },
      { label: 'Greylock', url: 'https://greylock.com/blog/airbnb-reflections/' },
    ],
    education: [
      { year: '1993', org: 'University of Oxford', title: 'MA in Philosophy', detail: 'Marshall Scholar at Wolfson College' },
      { year: '1990', org: 'Stanford University', title: 'BS in Symbolic Systems', detail: 'Graduated with distinction' },
    ],
    experience: venture['reid-hoffman'],
  },
  {
    id: 'sallie-krawcheck',
    name: 'Sallie Krawcheck',
    aliases: ['Sallie L. Krawcheck', 'Krawcheck'],
    role: 'Founder, Ellevest',
    note: 'Krawcheck went back to business school hoping to leave Wall Street. Her dream job offer came from Disney.',
    sources: [
      { label: 'FINRA', url: 'https://www.finra.org/sites/default/files/NoticeDocument/p123830.pdf#page=6' },
      { label: 'Financial Planning', url: 'https://www.financial-planning.com/news/the-unconventional-wisdom-of-sallie-krawcheck' },
      { label: 'Citi filing', url: 'https://www.sec.gov/Archives/edgar/data/831001/000095012304011419/y02860e8vk.txt' },
      { label: 'Ellevest', url: 'https://www.ellevest.com/magazine/message-sallie-krawcheck' },
    ],
    education: [
      { year: '1992', org: 'Columbia Business School', title: 'MBA', period: '1990 – 1992', detail: 'Graduated with honors' },
      { year: '1987', org: 'UNC Chapel Hill', title: 'BA in Journalism', period: '1983 – 1987', detail: 'Morehead Scholar · Summa cum laude' },
    ],
    experience: bank['sallie-krawcheck'],
  },
]
