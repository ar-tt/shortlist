// Each inner array is a reveal. Keep concurrent appointments grouped by organization.
// See investment-roles.md for sources, gaps and the distinction between dates and snapshots.
const fidelity = 'Fidelity Investments'
const fil = 'Fidelity International'
const mit = 'MIT Corporation'
const bridgewater = 'Bridgewater Associates'
const berkshire = 'Berkshire Hathaway'
const jennison = 'Jennison Associates'
const giving = { org: 'Family philanthropy', revealedOrg: 'Dalio Philanthropies' }

export default {
  'abigail-johnson': [
    [
      { org: fidelity, title: 'Customer service intern', period: 'Summer 1980', detail: 'Answered customer calls before starting college.' },
      { org: 'Booz Allen Hamilton', title: 'Research associate', start: '1984', end: '1986', detail: 'Worked in management consulting in New York before business school.' },
    ],
    [
      { org: fidelity, title: 'Summer research associate', period: 'Two summers starting in 1986', companyStart: '1988', companyEnd: 'present', detail: 'Returned to the firm to work with its investment research team.' },
      { evidence: true, org: fidelity, title: 'Equity research analyst', period: 'Joined full time in 1988', detail: 'Visited factories to assess machinery makers such as Caterpillar and Deere. Later covered telecommunications.' },
      { org: fidelity, title: 'Portfolio manager, Select industrial portfolios', start: '1988-10', end: '1992-07', detail: 'Managed the Automation & Machinery, Capital Goods and Industrial Technology portfolios over this period.' },
      { org: fidelity, title: 'Portfolio manager, Select Developing Communications', start: '1991-06', end: '1993-02', detail: 'Added communications stocks to a group of industrial fund assignments.' },
      { org: fidelity, title: 'Portfolio manager, Select Telecommunications', start: '1991-09', end: '1992-05', detail: 'Ran a second communications portfolio alongside Developing Communications.' },
      { org: fidelity, title: 'Portfolio manager, Dividend Growth Fund', period: 'Apr 1993 – 1994 · Nearly 1 yr', detail: 'Took responsibility for a diversified stock fund for the first time.' },
      { org: fidelity, title: 'Associate director, equities', start: '1994', end: '2001-06', detail: 'Combined equity division duties with running individual funds.' },
      { org: fidelity, title: 'Portfolio manager, OTC Portfolio', start: '1994-04', end: '1996-06', detail: 'Managed an over-the-counter stock portfolio that outpaced the S&P MidCap 400 during this tenure.' },
      { org: fidelity, title: 'Portfolio manager, Trend Fund', start: '1996-06', end: '1997-01', detail: 'Moved from OTC to Trend before taking charge of a group of growth funds.' },
    ],
    [
      { org: fidelity, title: 'Vice president, equity funds', start: '1997', end: '2001', detail: 'Oversaw the specialized growth funds under division president Robert Pozen.' },
      { org: fidelity, title: 'Senior vice president, equities', start: '1998', end: '2001-06', detail: 'Held a senior equity division post while continuing as associate director.' },
      { org: fidelity, title: 'President and director, Fidelity Management & Research', start: '2001-06', end: '2005-05', detail: 'Led the mutual fund business across stocks, bonds and money markets.' },
      { org: fidelity, title: 'Senior vice president, Fidelity funds', start: '2001', end: '2005', detail: 'Served as a fund officer alongside the presidency of the investment adviser.' },
      { org: fidelity, title: 'Trustee, Fidelity funds', start: '2001', end: '2005', detail: 'Served on boards of funds advised by three firms in the Fidelity group.' },
      { evidence: true, org: fidelity, title: 'President, Personal, Workplace and Institutional Services', start: '2005-05', end: 'present', detail: 'Took charge of employer services, including workplace retirement plans.' },
      { org: fidelity, title: 'Director, FMR LLC', start: '2007', end: 'present', detail: 'Joined the board of the parent company of Fidelity Investments.' },
      { org: fidelity, title: 'Vice chair, FMR LLC', start: '2007', end: '2016', detail: 'Served as deputy to the board chair before succeeding him.' },
    ],
    [
      { org: fidelity, title: 'Trustee, Fidelity funds', start: '2009', end: 'present', detail: 'Returned to fund governance after the earlier term ended in 2005.' },
      { org: fidelity, title: 'Chair of the board of trustees, Fidelity funds', start: '2009', end: '2025', detail: 'Chaired selected fund boards and remained a trustee after the chair handover.' },
      { org: fidelity, title: 'Chair and director, FMR Co., Inc.', start: '2011', end: '2019', detail: 'Chaired the board of one of the group’s investment advisers.' },
      { org: fidelity, title: 'Chair and director, Fidelity Management & Research Company LLC', start: '2011', end: 'present', detail: 'Returned to lead the board of the advisory firm previously run as president.' },
      { org: fidelity, title: 'President, Fidelity Financial Services', start: '2012', end: 'present', detail: 'Brought asset management, brokerage and workplace benefits under one executive.' },
      { org: fidelity, title: 'President, FMR LLC', start: '2013', end: '2016', detail: 'Added the parent company presidency to leadership of financial services.' },
      { org: fidelity, title: 'Chief executive officer, FMR LLC', start: '2014-10', end: 'present', detail: 'Became the third generation to run the family firm.' },
      { org: fidelity, title: 'Chair of the board, FMR LLC', start: '2016-12', end: 'present', detail: 'Succeeded the retiring chair two years after taking the CEO role.' },
      { org: fidelity, title: 'CEO, Fidelity Management & Research Company LLC', period: 'Listed in 2026', detail: 'Also identified as CEO of the investment adviser in its regulatory disclosures.' },
      { org: fil, title: 'Director, FIL Limited', start: '2012-11', end: 'present', detail: 'Joined the board of the separately governed international asset manager.' },
      { org: fil, title: 'Board chair, FIL Limited', start: '2014-02', end: 'present', detail: 'Became chair of the international business before taking the US parent company’s CEO role.' },
      { org: mit, title: 'Term member', start: '2007', end: '2018-06', detail: 'Served on the Massachusetts Institute of Technology’s board of trustees and was elected to another term in 2013.' },
      { org: mit, title: 'Life member', start: '2018-07', end: 'present', detail: 'Elected to a voting seat on the institute’s board until age 75.' },
    ],
  ],
  'warren-buffett': [
    [
      { org: 'Family brokerage', revealedOrg: 'Buffett-Falk & Co.', title: 'Investment salesman', start: '1951', end: '1954', detail: 'Returned to Omaha to sell securities after graduate school.' },
    ],
    [
      { org: 'Municipal University of Omaha', title: 'Investment instructor', start: '1952', end: '1962', detail: 'Taught adult education courses on investing at what is now the University of Nebraska Omaha.' },
      { org: 'Graham-Newman', title: 'Securities analyst', start: '1954', end: '1956', detail: 'Moved to New York to work for Benjamin Graham, who taught him at Columbia alongside David Dodd.' },
    ],
    [
      { org: 'Omaha investment partnerships', revealedOrg: 'Buffett Associates and successor partnerships', title: 'General partner', start: '1956-05', end: '1969', detail: 'Started with $100 of personal capital and $105,000 from seven partners.' },
    ],
    [
      { org: 'The Washington Post Company', title: 'Director', start: '1974', end: '1986', detail: 'Advised publisher Katharine Graham before leaving the board for a broadcasting company.' },
      { org: 'Capital Cities/ABC', title: 'Director', start: '1986', end: '1996', detail: 'Joined the board after Capital Cities acquired the ABC television network.' },
      { org: 'USAir Group', title: 'Director', period: 'On the board in 1995', detail: 'Announced plans to leave the airline’s board that March.' },
      { org: 'Salomon Brothers', title: 'Director, Salomon Inc.', period: 'Joined Oct 1987 · Still serving in 1995', detail: 'Joined the parent company’s board with Charlie Munger.' },
      { org: 'Salomon Brothers', title: 'Interim chairman and CEO, Salomon Inc. and Salomon Brothers Inc.', period: 'Aug 1991 – Jun 1992 · 10 mos', detail: 'Stepped in at both companies during a Treasury auction scandal.' },
      { org: 'The Gillette Company', title: 'Director', start: '1989', end: '2003-05', detail: 'Stepped down after 14 years as acquisitions demanded more time at Berkshire.' },
      { org: 'The Coca-Cola Company', title: 'Director', start: '1989', end: '2006', detail: 'Served on the beverage company’s audit and finance committees.' },
      { org: 'The Washington Post Company', title: 'Director', start: '1996-05', end: '2011-05', detail: 'Returned to the board, chaired the finance committee and served on the executive committee.' },
      { org: 'Bill & Melinda Gates Foundation', title: 'Trustee', start: '2006', end: '2021', detail: 'Worked with the two co-chairs to set priorities for the foundation’s giving.' },
      { org: 'H.J. Heinz Holding Corporation', title: 'Director', start: '2013-06', end: '2015-07', detail: 'Served on the Heinz board through the merger with Kraft Foods Group.' },
      { org: 'The Kraft Heinz Company', title: 'Director', start: '2015-07', end: '2018', detail: 'Joined the combined company’s first board and retired at the end of the term.' },
      { org: berkshire, title: 'Director', start: '1965', end: '2026-12', detail: 'Took control of a New England textile manufacturer.' },
      { org: berkshire, title: 'Chief executive officer', start: '1970', end: '2025-12', detail: 'Built a group spanning insurance, railroads and energy. Greg Abel took over in January 2026.' },
      { org: berkshire, title: 'Chairman of the board', start: '1970', end: '2026-09', detail: 'Continued to chair the board after handing over day-to-day management.' },
      { org: berkshire, title: 'Chairman emeritus', start: '2026-09', end: '2026-12', detail: 'Retained a board seat during the transition to a new chair.' },
    ],
  ],
  'ray-dalio': [
    [
      { org: 'New York Stock Exchange', title: 'Floor clerk', period: 'Summer 1971', detail: 'Worked on the trading floor before business school.' },
      { org: 'Merrill Lynch', title: 'Assistant to the director of commodities', period: 'Summer 1972', detail: 'Spent the summer between years of a Harvard MBA on the commodities desk.' },
    ],
    [
      { org: 'Dominick & Dominick', title: 'Director of commodities', start: '1973', end: '1974', detail: 'Joined a Wall Street brokerage as oil prices surged.' },
    ],
    [
      { org: 'Shearson Hayden Stone', title: 'Head of institutional futures', start: '1974', end: '1975', detail: 'Helped clients manage exposure to commodity prices.' },
    ],
    [
      { ...giving, title: 'Co-founder', period: 'Founded in 2003', detail: 'Set up a family foundation after a project supporting children in China.' },
      { ...giving, title: 'President', period: 'In office in 2020', detail: 'Represented the family’s giving initiative at the launch of the research vessel OceanXplorer.' },
      { ...giving, title: 'Chairman', period: 'In office in 2021', detail: 'Chaired the organization supporting education and ocean exploration.' },
      { org: 'OceanX', title: 'Co-founder', period: 'Launched Jun 2018', detail: 'Brought scientists and filmmakers together to document deep-sea exploration.' },
      { org: bridgewater, title: 'Founder and CEO', start: '1975', end: '2011', companyStart: '1975', companyEnd: '2025-07', detail: 'Started the firm in a two-bedroom apartment in New York, advising clients on commodities and futures.' },
      { org: bridgewater, title: 'President', period: 'From 1975 · Still serving in 2010', detail: 'Sent daily market research to institutional investors by telex.' },
      { org: bridgewater, title: 'Chief investment officer', period: 'From 1985 · Also held the title in 2010', estimated: true, detail: 'The first institutional account was a $5 million mandate from the World Bank.' },
      { org: bridgewater, title: 'Co-chief investment officer', period: '2006 – summer 2020 · about 14 yrs', estimated: true, detail: 'Shared investment leadership with Bob Prince and Greg Jensen before an investment committee took over.' },
      { org: bridgewater, title: 'Interim co-CEO', start: '2016-03', end: '2017-04', detail: 'Returned to management for a succession handover.' },
      { org: bridgewater, title: 'Co-chairman', period: '2017 – Dec 2021 · about 5 yrs', estimated: true, detail: 'Shared board leadership with John Megrue during the move to employee ownership.' },
      { org: bridgewater, title: 'CIO mentor', period: 'From summer 2020', detail: 'Helped the new investment committee take over portfolio decisions.' },
      { org: bridgewater, title: 'Operating board member', start: '2021-12', end: '2025-07', detail: 'Served on the new board through the transfer of control and left when the remaining ownership stake was sold.' },
    ],
  ],
  'cathie-wood': [
    [
      { org: 'Capital Group', title: 'Assistant economist', start: '1977', end: '1980', detail: 'Began working in Los Angeles while still in college.' },
    ],
    [
      { org: jennison, title: 'Chief economist', period: '1980 – 1985 · about 5 yrs', estimated: true, companyStart: '1980', companyEnd: '1998', detail: 'Moved from an assistant role in Los Angeles to lead economic research at the investment firm.' },
      { org: jennison, title: 'Equity research analyst', period: '1985 – 1990 · about 5 yrs', estimated: true, detail: 'Picked up coverage of companies such as Reuters that fell between established sectors.' },
      { evidence: true, org: jennison, title: 'Portfolio manager', period: '1990 – 1998 · about 8 yrs', estimated: true, detail: 'Began managing portfolios in 1990, investing in US and international securities.' },
      { org: jennison, title: 'Director', period: '1994 – 1998 · about 4 yrs', estimated: true, detail: 'Held a directorship during an 18-year career at the firm. The appointment date is uncertain.' },
    ],
    [
      { org: 'Tupelo Capital Management', title: 'Co-founder and chief investment officer', start: '1998', end: '2001', detail: 'Co-founded a hedge fund that managed about $800 million in global thematic strategies in 2000.' },
      { org: 'Tupelo Capital Management', title: 'General partner', period: 'Before joining Alliance Capital in 2001', detail: 'Shared management of the firm’s global equity portfolios.' },
      { org: 'AllianceBernstein', title: 'Portfolio manager', period: 'Joined in 2001 · Managing portfolios before 2006', companyStart: '2001', companyEnd: '2013', detail: 'Moved from a hedge fund to Alliance Capital, now AllianceBernstein.' },
      { org: 'AllianceBernstein', title: 'Senior vice president and US Mid Cap Growth team leader', period: 'In office in 2007', detail: 'Drew on the firm’s analysts to evaluate midsize US growth companies.' },
      { org: 'AllianceBernstein', title: 'Chief investment officer, US Strategic Research', period: 'In office in 2007', detail: 'Oversaw the Strategic Research strategy alongside the mid-cap team assignment.' },
      { org: 'AllianceBernstein', title: 'Senior vice president and CIO, Global Thematic Strategies', start: '2009', end: '2013', detail: 'Led the Global Thematic Growth team and oversaw more than $5 billion in thematic investments.' },
    ],
    [
      { org: 'ARK ETF Trust', title: 'President', start: '2014', end: '2015', detail: 'Served as the trust’s president during the launch of its first four exchange-traded funds.' },
      { org: 'ARK ETF Trust', title: 'Trustee, CEO and chief investment officer', start: '2014-06', end: 'present', detail: 'Combined oversight of the trust with responsibility for its investment program.' },
      { org: 'ARK Educate', title: 'Founder', period: 'Founded in 2021', detail: 'Created a nonprofit that develops school curricula and trains teachers to teach emerging technologies.' },
      { org: 'ARK Venture & Innovation Fund', title: 'Trustee, CEO and chief investment officer', start: '2022-04', end: 'present', detail: 'Launched as ARK Venture Fund, the portfolio spans private companies and public stocks.' },
      { org: 'ARK Venture & Innovation Fund', title: 'Portfolio manager', start: '2022-09', end: 'present', detail: 'Selects investments and manages the venture portfolio day to day.' },
      { org: 'ARK Invest', title: 'Founder, managing member and CEO', start: '2013', end: 'present', detail: 'Registered ARK Investment Management as an investment adviser in January 2014.' },
      { org: 'ARK Invest', title: 'Chief investment officer', start: '2014', end: 'present', detail: 'Sets the research agenda and makes final investment decisions for the thematic ETFs.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Next Generation Technology ETF', start: '2014-09', end: 'present', detail: 'Launched ARKW as one of the firm’s first two actively managed funds.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Autonomous Technology & Robotics ETF', start: '2014-09', end: 'present', detail: 'Directs ARKQ investments in automation and robotics.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Genomic Revolution ETF', start: '2014-10', end: 'present', detail: 'Oversees ARKG, which invests in advances such as DNA sequencing.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Innovation ETF', start: '2014-10', end: 'present', detail: 'Makes the final stock selections for ARKK, the firm’s flagship fund.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Blockchain & Fintech Innovation ETF', start: '2019-02', end: 'present', detail: 'Manages ARKF, a fund focused on changes in financial technology.' },
      { org: 'ARK Invest', title: 'Portfolio manager, ARK Space & Defense Innovation ETF', start: '2021-03', end: 'present', detail: 'Added ARKX to the portfolio lineup with a focus on space exploration.' },
      { org: 'ARK Invest', title: 'Co-portfolio manager, ARK DIET Q4 Buffer ETF', start: '2025-10', end: 'present', detail: 'Joined two managers at Milliman to run ARKT, the first in a series of funds linked to ARKK.' },
      { org: 'ARK Invest', title: 'Co-portfolio manager, ARK DIET Q1 Buffer ETF', start: '2026-01', end: 'present', detail: 'Added ARKD, which tracks a share of the flagship fund’s gains over a calendar year.' },
      { org: 'ARK Invest', title: 'Co-portfolio manager, ARK DIET Q2 Buffer ETF', start: '2026-04', end: 'present', detail: 'Took on ARKI, the series’ April-to-March portfolio.' },
      { org: 'ARK Invest', title: 'Co-portfolio manager, ARK DIET Q3 Buffer ETF', start: '2026-07', end: 'present', detail: 'Completed the four quarterly start dates with ARKE, whose first investment period runs through June 2027.' },
      { org: 'ARK Invest', title: 'Co-portfolio manager, ARK Active Autocallable Income ETF', start: '2026-08', end: 'present', detail: 'Shares responsibility for ARKY, an income strategy linked to the performance of individual stocks.' },
    ],
  ],
}
