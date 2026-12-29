import investment from './investment-roles.mjs'
import venture from './venture-roles.mjs'

// Schools are newest first. Experience is split into four chronological reveals.
export default [
  {
    id: 'warren-buffett',
    name: 'Warren Buffett',
    aliases: ['Warren E. Buffett', 'Warren Edward Buffett', 'Warren Buffet', 'Buffett', 'Buffet', 'Oracle of Omaha'],
    role: 'Former CEO, Berkshire Hathaway',
    note: 'Buffett once offered to work for Benjamin Graham for free. Graham still turned him down.',
    sources: [
      { label: 'Columbia Business School', url: 'https://business.columbia.edu/insights/finance-economics/warren-buffett-steps-down-investing-legend-reflections' },
      { label: 'University of Nebraska', url: 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ind.009.html' },
      { label: 'The Warren Buffett Way', url: 'https://catalogimages.wiley.com/images/db/pdf/9781394239849.excerpt.pdf#page=13' },
    ],
    education: [
      { year: '1951', org: 'Columbia Business School', title: 'MS in Economics', detail: 'Studied value investing after graduating from Nebraska.' },
      { year: '1951', org: 'University of Nebraska–Lincoln', title: 'BS in Business Administration', period: 'Class of 1951' },
      { year: '1949', org: 'The Wharton School', title: 'Undergraduate studies at the University of Pennsylvania', detail: 'Transferred to Nebraska after two years.', period: '1947 – 1949' },
    ],
    experience: investment['warren-buffett'],
  },
  {
    id: 'abigail-johnson',
    name: 'Abigail Johnson',
    aliases: ['Abby Johnson', 'Abigail P. Johnson', 'Abigail Pierrepont Johnson', 'Johnson'],
    role: 'Chair and CEO, Fidelity Investments',
    note: 'Johnson first worked at Fidelity in 1980, answering customer service calls straight out of high school.',
    sources: [
      { label: 'Encyclopedia.com', url: 'https://www.encyclopedia.com/books/culture-magazines/johnson-abigail' },
      { label: 'Forbes', url: 'https://images.forbes.com/lists/2006/10/WTEB.html' },
      { label: 'Fidelity Investments', url: 'https://institutional.fidelity.com/app/proxy/content?literatureURL=%2FB-CCFL-PTB.PDF#page=34' },
    ],
    education: [
      { year: '1988', org: 'Harvard Business School', title: 'MBA', detail: 'She came to business school from art history and a consulting job in New York.' },
      { year: '1984', org: 'Hobart and William Smith Colleges', title: 'BA in Art History' },
    ],
    experience: investment['abigail-johnson'],
  },
  {
    id: 'ray-dalio',
    name: 'Ray Dalio',
    aliases: ['Raymond Dalio', 'Raymond T. Dalio', 'Dalio'],
    role: 'Founder, Bridgewater Associates',
    note: 'Dalio put $300 into Northeast Airlines at age 12. A merger announcement tripled his money.',
    sources: [
      { label: 'Bridgewater Associates', url: 'https://www.bridgewater.com/our-founder' },
      { label: 'Academy of Achievement', url: 'https://achievement.org/achiever/ray-dalio/' },
      { label: 'Leaders interview', url: 'https://leadersmag.com/issues/2010.3_Jul/Shaping%20The%20Future/Ray-Dalio-Bridgewater-Associates-Interview-Principles.html' },
    ],
    education: [
      { year: '1973', org: 'Harvard Business School', title: 'MBA', detail: 'Between years at Harvard, he assisted the head of commodities at Merrill Lynch.' },
      { year: '1971', org: 'C.W. Post College', title: 'BS in Finance', detail: 'Discovered commodity futures while studying on Long Island.' },
    ],
    experience: investment['ray-dalio'],
  },
  {
    id: 'marc-andreessen',
    name: 'Marc Andreessen',
    aliases: ['Marc L. Andreessen', 'Mark Andreessen', 'Marc Andreesen', 'Andreessen', 'Andreesen'],
    role: 'Cofounder, Andreessen Horowitz',
    note: 'Andreessen and Ben Horowitz started Loudcloud on 9/9/99, a decade before launching their venture firm.',
    sources: [
      { label: 'Smithsonian interview', url: 'https://americanhistory.si.edu/comphist/ma1.html' },
      { label: 'Hewlett-Packard proxy', url: 'https://www.sec.gov/Archives/edgar/data/47217/000119312515028338/d849848ddef14a.htm' },
      { label: 'Andreessen Horowitz', url: 'https://a16z.com/author/marc-andreessen/' },
    ],
    education: [
      { year: '1994', org: 'University of Illinois Urbana-Champaign', title: 'BS in Computer Science', detail: 'Worked at IBM in Austin, Texas, on a college co-op.' },
    ],
    experience: venture['marc-andreessen'],
  },
  {
    id: 'peter-thiel',
    name: 'Peter Thiel',
    aliases: ['Peter A. Thiel', 'Thiel'],
    role: 'Cofounder, PayPal',
    note: 'Thiel and future LinkedIn cofounder Reid Hoffman became friends at Stanford over debates about philosophy and politics.',
    sources: [
      { label: 'PayPal prospectus', url: 'https://www.paypalobjects.com/html/PayPal_Prospectus.pdf#page=73' },
      { label: 'Fortune', url: 'https://fortune.com/2014/09/04/peter-thiels-contrarian-strategy/' },
      { label: 'Independent Institute', url: 'https://www.independent.org/person/peter-a-thiel/' },
    ],
    education: [
      { year: '1992', org: 'Stanford Law School', title: 'Juris Doctor (JD)', detail: 'He stayed at Stanford for law school after studying philosophy.' },
      { year: '1989', org: 'Stanford University', title: 'BA in Philosophy' },
      { year: '1989', org: 'Stanford University', title: 'Bachelor of Science (BS)' },
    ],
    experience: venture['peter-thiel'],
  },
  {
    id: 'michael-bloomberg',
    name: 'Michael Bloomberg',
    aliases: ['Mike Bloomberg', 'Michael R. Bloomberg', 'Bloomberg'],
    role: 'Cofounder, Bloomberg LP',
    note: 'Bloomberg brought coffee to potential customers in the halls of Merrill Lynch, which became his first client.',
    sources: [
      { label: 'Johns Hopkins University', url: 'https://hub.jhu.edu/2021/05/14/johns-hopkins-2021-commencement-speaker-mike-bloomberg/' },
      { label: 'Harvard Business School', url: 'https://www.hbs.edu/entrepreneurship/founders-investors/michael-bloomberg' },
      { label: 'IEEE Spectrum', url: 'https://spectrum.ieee.org/bloomberg-terminal' },
    ],
    education: [
      { year: '1966', org: 'Harvard Business School', title: 'MBA', detail: 'He switched from electrical engineering to business two years after graduating from Johns Hopkins.' },
      { year: '1964', org: 'Johns Hopkins University', title: 'BS in Electrical Engineering', detail: 'Helped pay tuition by working summers as a parking lot attendant.' },
    ],
    experience: venture['michael-bloomberg'],
  },
  {
    id: 'cathie-wood',
    name: 'Cathie Wood',
    aliases: ['Catherine Wood', 'Catherine D. Wood', 'Cathy Wood', 'Kathy Wood', 'Wood'],
    role: 'Founder, ARK Invest',
    note: 'Wood says she chose the name ARK after repeatedly opening her Bible to passages about the Ark of the Covenant.',
    sources: [
      { label: 'ARK Funds', url: 'https://helpcenter.ark-funds.com/what-is-cathie-woods-background' },
      { label: 'ARK regulatory brochure', url: 'https://research.ark-invest.com/hubfs/1_Download_Files_ARK-Invest/Investor%20Resources/ARK%20ADV%20Brochure.pdf#page=99' },
    ],
    education: [
      { year: '1981', org: 'University of Southern California', title: 'BS in Finance and Economics', detail: 'Summa cum laude' },
    ],
    experience: investment['cathie-wood'],
  },
]
