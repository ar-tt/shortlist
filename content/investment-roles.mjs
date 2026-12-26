// Oldest first. Each inner array is one reveal. See investment-roles.md for sources.
const fidelity = 'Fidelity Investments'
const bridgewater = 'Bridgewater Associates'
const berkshire = 'Berkshire Hathaway'
const jennison = 'Jennison Associates'

export default {
  'abigail-johnson': [
    [
      { org: fidelity, title: 'Customer service intern', period: 'Summer 1980', detail: 'Answered customer calls before starting college.' },
      { org: 'Booz Allen Hamilton', title: 'Research associate', start: '1984', end: '1986', detail: 'Worked in management consulting before business school.' },
    ],
    [
      { org: fidelity, title: 'Summer research associate', period: 'Two summers starting in 1986', companyStart: '1988', companyEnd: 'present' },
      { evidence: true, org: fidelity, title: 'Equity research analyst', period: 'Joined full time in 1988', detail: 'Researched industrial equipment and telecommunications stocks.' },
      { org: fidelity, title: 'Portfolio manager, industrial sector funds', start: '1988-10', end: '1992-07', detail: 'Covered automation, capital goods and industrial technology portfolios.' },
      { org: fidelity, title: 'Portfolio manager, Developing Communications', start: '1991-06', end: '1993-02' },
      { org: fidelity, title: 'Portfolio manager, Telecommunications', start: '1991-09', end: '1992-05' },
      { org: fidelity, title: 'Portfolio manager, Dividend Growth Fund', period: 'Apr 1993 – 1994 · Nearly 1 yr' },
      { org: fidelity, title: 'Associate director, equities', start: '1994', end: '2001-06' },
      { org: fidelity, title: 'Portfolio manager, OTC Portfolio', start: '1994-04', end: '1996-06' },
      { org: fidelity, title: 'Portfolio manager, Trend Fund', start: '1996-06', end: '1997-01' },
    ],
    [
      { org: fidelity, title: 'Vice president, equity funds', start: '1997', end: '2001', detail: 'Oversaw a group of specialized growth funds.' },
      { org: fidelity, title: 'Senior vice president, equities', start: '1998', end: '2001-06' },
      { org: fidelity, title: 'President and director, Fidelity Management & Research', start: '2001-06', end: '2005-05', detail: 'Led the mutual fund business, including investment research and trading.' },
      { org: fidelity, title: 'Senior vice president and trustee, Fidelity funds', start: '2001', end: '2005' },
      { evidence: true, org: fidelity, title: 'President, Personal, Workplace and Institutional Services', start: '2005-05', end: 'present', detail: 'Took charge of the employer services business, including retirement plans.' },
      { org: fidelity, title: 'Director, FMR LLC', start: '2007', end: 'present' },
      { org: fidelity, title: 'Vice chair, FMR LLC', start: '2007', end: '2016' },
    ],
    [
      { org: fidelity, title: 'Chair and director, FMR Co., Inc.', start: '2011', end: '2019' },
      { org: fidelity, title: 'Chair and director, Fidelity Management & Research Company LLC', start: '2011', end: 'present' },
      { org: fidelity, title: 'President, Fidelity Financial Services', start: '2012', end: 'present' },
      { org: fidelity, title: 'President, FMR LLC', start: '2013', end: '2016' },
      { org: fidelity, title: 'Chief executive officer', start: '2014-10', end: 'present', detail: 'Became the third generation to run the family firm.' },
      { org: fidelity, title: 'Chair of the board', start: '2016-12', end: 'present' },
    ],
  ],
  'warren-buffett': [
    [
      { org: 'Family brokerage', revealedOrg: 'Buffett-Falk & Co.', title: 'Investment salesman', start: '1951', end: '1954', detail: 'Returned to Omaha to sell securities after graduate school.' },
    ],
    [
      { org: 'Graham-Newman', title: 'Securities analyst', start: '1954', end: '1956', detail: 'Moved to New York to work for Benjamin Graham, who taught him at Columbia alongside David Dodd.' },
    ],
    [
      { org: 'Omaha investment partnerships', revealedOrg: 'Buffett Associates and successor partnerships', title: 'General partner', start: '1956-05', end: '1969', detail: 'Started with $100 of personal capital and $105,000 from seven partners.' },
    ],
    [
      { org: 'Salomon Brothers', title: 'Interim chairman and CEO, Salomon Inc.', period: 'Aug 1991 – Jun 1992 · 10 mos', detail: 'Stepped in during a Treasury auction scandal while continuing to lead another company.' },
      { org: berkshire, title: 'Director', start: '1965', end: '2026-12', detail: 'Took control of a New England textile manufacturer.' },
      { org: berkshire, title: 'Chief executive officer', start: '1970', end: '2025-12' },
      { org: berkshire, title: 'Chairman of the board', start: '1970', end: '2026-09' },
      { org: berkshire, title: 'Chairman emeritus', start: '2026-09', end: '2026-12' },
    ],
  ],
  'ray-dalio': [
    [
      { org: 'New York Stock Exchange', title: 'Floor clerk', period: 'Summer 1971', detail: 'Worked on the trading floor before business school.' },
      { org: 'Merrill Lynch', title: 'Assistant to the director of commodities', period: 'Summer 1972' },
    ],
    [
      { org: 'Dominick & Dominick', title: 'Director of commodities', start: '1973', end: '1974', detail: 'Joined a Wall Street brokerage as oil prices surged.' },
    ],
    [
      { org: 'Shearson Hayden Stone', title: 'Head of institutional futures', start: '1974', end: '1975', detail: 'Helped clients manage exposure to commodity prices.' },
    ],
    [
      { org: bridgewater, title: 'Founder and CEO', start: '1975', end: '2011', companyStart: '1975', companyEnd: '2025-07', detail: 'Started the firm in a two-bedroom apartment in New York.' },
      { org: bridgewater, title: 'President and chief investment officer', period: 'President from 1975 · CIO from 1985 · Both in 2010', estimated: true },
      { org: bridgewater, title: 'Interim co-CEO', start: '2016-03', end: '2017-04', detail: 'Returned to management for a succession handover.' },
      { org: bridgewater, title: 'Co-chief investment officer', period: '2006 – summer 2020 · about 14 yrs', estimated: true },
      { org: bridgewater, title: 'Co-chairman', period: '2017 – Dec 2021 · about 5 yrs', estimated: true },
      { org: bridgewater, title: 'Investment committee mentor', period: 'From summer 2020', detail: 'Helped the investment committee take over portfolio decisions.' },
      { org: bridgewater, title: 'Operating board member', start: '2021-12', end: '2025-07' },
    ],
  ],
  'cathie-wood': [
    [
      { org: 'Capital Group', title: 'Assistant economist', start: '1977', end: '1980', detail: 'Began working in Los Angeles while still in college.' },
    ],
    [
      { org: jennison, title: 'Chief economist', period: '1980 – 1985 · about 5 yrs', estimated: true, companyStart: '1980', companyEnd: '1998' },
      { org: jennison, title: 'Equity research analyst', period: '1985 – 1990 · about 5 yrs', estimated: true },
      { evidence: true, org: jennison, title: 'Portfolio manager', period: '1990 – 1998 · about 8 yrs', estimated: true },
      { org: jennison, title: 'Director', period: '1994 – 1998 · about 4 yrs', estimated: true },
    ],
    [
      { org: 'Tupelo Capital Management', title: 'Co-founder and chief investment officer', start: '1998', end: '2001', detail: 'Managed global thematic investments at a hedge fund.' },
      { org: 'AllianceBernstein', title: 'Senior vice president and CIO, Global Thematic Strategies', start: '2001', end: '2013', detail: 'Oversaw more than $5 billion in assets.' },
    ],
    [
      { org: 'ARK ETF Trust', title: 'President', start: '2014', end: '2015' },
      { org: 'ARK ETF Trust', title: 'Trustee, CEO and chief investment officer', start: '2014-06', end: 'present' },
      { org: 'ARK Invest', title: 'Founder, managing member and CEO', start: '2013', end: 'present', detail: 'Registered the firm as an investment adviser in January 2014.' },
      { org: 'ARK Invest', title: 'Chief investment officer', start: '2014', end: 'present' },
      { org: 'ARK Invest', title: 'Portfolio manager', start: '2014-09', end: 'present', detail: 'Focused on emerging technologies including robotics and DNA sequencing.' },
    ],
  ],
}
