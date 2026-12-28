// Second Finance collection. Rows are ordered within a career chapter. A single
// period reports a dated observation, launch or appointment when tenure is unclear.
const school = (year, org, title, detail) => ({ year, org, title, detail })
const job = (org, title, date, detail, revealedOrg) => {
  const [start, end] = date.split('/')
  return { org, title, ...(end ? { start, end } : { period: date }), detail, ...(revealedOrg ? { revealedOrg } : {}) }
}
const source = (label, url) => ({ label, url })
const history = (slug) => source('Federal Reserve History', 'https://www.federalreservehistory.org/people/' + slug)
const fed = 'Federal Reserve Board'
const treasury = 'U.S. Department of the Treasury'
const cea = 'Council of Economic Advisers'
const fomc = 'Federal Open Market Committee'
const imf = 'International Monetary Fund'
const pr = 'Princeton University'
const gs = 'Goldman Sachs'
const hbs = 'Harvard Business School'
const harvard = 'Harvard University'
const brookings = 'Brookings Institution'

export default [
  {
    id: 'janet-yellen', name: 'Janet Yellen', aliases: ['Yellen', 'Janet L. Yellen', 'Janet Louise Yellen'],
    role: 'Former U.S. Treasury Secretary and Federal Reserve Chair',
    note: 'Janet Yellen was the first person to lead all three of the Treasury, the Federal Reserve and the White House Council of Economic Advisers.',
    sources: [history('janet-l-yellen'), source('Brookings', 'https://www.brookings.edu/people/janet-l-yellen/'), source('Brookings appointment', 'https://www.brookings.edu/news/former-treasury-secretary-janet-yellen-rejoins-brookings-institution-as-a-distinguished-fellow/')],
    education: [
      school('1971', 'Yale University', 'PhD in Economics', 'Studied labor markets under James Tobin.'),
      school('1967', 'Brown University', 'BA in Economics', 'Graduated summa cum laude in Providence.'),
    ],
    experience: [
      [
        job(harvard, 'Assistant professor of economics', '1971/1976', 'Began teaching in Cambridge after graduate school.'),
        job(fed, 'Economist', '1977/1978', 'Moved from teaching to economic research in Washington.'),
        job('London School of Economics', 'Lecturer', '1978/1980', 'Returned to university teaching across the Atlantic.'),
      ], [
        job('University of California, Berkeley', 'Professor of business and economics', 'Joined in 1980', 'Taught macroeconomics at the Haas School and later held the Trefethen chair.'),
        job(fed, 'Governor', '1994-08/1997-02', 'Took leave from Berkeley for a seat on the central bank board.'),
        job('OECD', 'Chair, Economic Policy Committee', '1997/1999', 'Led discussions among member countries on their economic policies.'),
        job(cea, 'Chair', '1997-02/1999-08', 'Advised President Bill Clinton on the U.S. economy.'),
      ], [
        job('Federal Reserve Bank of San Francisco', 'President and CEO', '2004/2010', 'Led the Twelfth District, which covers nine western states.'),
        job(fed, 'Vice chair', '2010-10/2014-02', 'Helped steer the recovery after the financial crisis.'),
        job(fed, 'Chair', '2014-02/2018-02', 'Led the board as the central bank began raising rates again in 2015.'),
      ], [
        job(brookings, 'Distinguished fellow in residence', '2018/2021', 'Joined the Economic Studies program after leaving the central bank.'),
        job(treasury, '78th Secretary of the Treasury', '2021-01/2025-01', 'Led federal economic policy during the pandemic recovery.'),
        job(brookings, 'Distinguished fellow', 'Returned in April 2025', 'Rejoined the research institution after leaving the Cabinet.'),
      ],
    ],
    bio: {
      field: 'Economics', headline: 'Labor economist and former central bank chair', place: 'Cambridge, Massachusetts', caption: 'Jobs and interest rates',
      about: 'Why do people lose work in a downturn, and what brings them back? That question followed this economist from the classroom to the central bank. After running the western district, this policymaker led the entire Federal Reserve and later joined President Biden’s Cabinet.',
      notes: [
        "This Yale economist studied why people lose jobs, then became the first woman to run the US central bank.",
        "Before joining President Biden’s Cabinet, she taught at the London School of Economics.",
        "Bill Clinton picked this Berkeley professor to lead his council of economic advisers.",
        "In 2015 she led the Federal Reserve as it began raising interest rates again.",
        "President Biden picked her to be the first woman to lead the US Treasury.",
      ],
      hint: 'After the Fed, this economist became the first woman to lead the U.S. Treasury.', primary: treasury,
    },
  },
  {
    id: 'jerome-powell', name: 'Jerome Powell', aliases: ['Powell', 'Jay Powell', 'Jerome H. Powell', 'Jerome Hayden Powell'],
    role: 'Former Chair, Federal Reserve',
    note: 'Jerome Powell edited the Georgetown Law Journal before starting his career as a federal appeals court clerk.',
    sources: [history('jerome-h-powell'), source('Senate nomination questionnaire', 'https://fraser.stlouisfed.org/title/nomination-jerome-h-powell-5945/fulltext'), source('Federal Reserve', 'https://www.federalreserve.gov/aboutthefed/bios/board/powell.htm'), source('EBSCO biography', 'https://www.ebsco.com/research-starters/biography/jerome-powell/')],
    education: [
      school('1979', 'Georgetown University Law Center', 'JD', 'Editor in chief of the Georgetown Law Journal.'),
      school('1975', pr, 'AB in Politics', 'Completed undergraduate studies in New Jersey.'),
    ],
    experience: [
      [
        job('Baker & McKenzie', 'Summer associate', 'Summer 1978', 'Worked in the Washington office during law school.'),
        job('Gibson, Dunn & Crutcher', 'Summer associate', 'Summer 1979', 'Spent the summer in Los Angeles before a clerkship.'),
        job('U.S. Court of Appeals, Second Circuit', 'Law clerk', '1979-08/1980-07', 'Clerked for Judge Ellsworth Van Graafeiland in Rochester.'),
        job('Davis Polk & Wardwell', 'Associate', '1981-01/1982-09', 'Started practicing law in New York City.'),
        job('Werbel & McMillin', 'Associate', '1982-10/1983-12', 'Moved to a second Manhattan law firm.'),
      ], [
        job('Dillon, Read & Co.', 'Associate', '1980s', 'Switched from corporate law to investment banking.'),
        job('Dillon, Read & Co.', 'Vice president', '1980s', 'Earned a promotion at the New York investment bank.'),
        job('Dillon, Read & Co.', 'Senior vice president', 'By June 1990', 'Left the bank to take a job in Washington.'),
        job(treasury, 'Assistant secretary for domestic finance', '1990-06/1991-12', 'Worked on the savings and loan crisis and bank insurance.'),
        job(treasury, 'Under secretary for finance', '1992-01/1993-01', 'Oversaw financial institutions and the Treasury debt market.'),
      ], [
        job('Bankers Trust', 'Managing director', '1993-03/1994-12', 'Returned to private finance in New York.'),
        job('Dillon, Read & Co.', 'Managing director', '1995-01/1997-08', 'Rejoined the investment bank in a senior role.'),
        job('The Carlyle Group', 'Partner', '1997-09/2005-09', 'Spent eight years in private equity in Washington.'),
        job('Severn Capital Partners', 'Co-founder', '2005', 'Started an investment partnership after leaving Carlyle.'),
        job('Global Environment Fund', 'Managing partner', 'Joined in 2008', 'Moved into investing in sustainable businesses.'),
        job('Bipartisan Policy Center', 'Visiting scholar', '2010/2012', 'Studied federal fiscal policy and the debt limit.'),
      ], [
        job(fed, 'Governor', '2012-05/2018-02', 'Appointed by Barack Obama, then sworn in for a full term in 2014.'),
        job(fed, 'Chair', '2018-02/2026-05', 'Led the central bank through the pandemic and a surge in inflation.'),
        job(fomc, 'Chair', '2018-02/2026-05', 'Presided over votes on the target range for the federal funds rate.'),
        job(fed, 'Governor', '2026-05/present', 'Remained on the board after the chairmanship ended.'),
      ],
    ],
    bio: {
      field: 'Central banking', headline: 'Lawyer, private equity partner and monetary policymaker', place: 'Rochester, New York', caption: 'From the courtroom to the Fed',
      about: 'An appeals court clerk traded a legal career for investment banking. At Treasury, a scandal over bids at government debt auctions landed on this official’s desk. Years later, millions of borrowers watched the same person explain interest rate decisions at televised press conferences.',
      notes: [
        "He studied politics at Princeton and law at Georgetown. Borrowers watched him announce interest rates on TV.",
        "Two New York law firms and a move into investment banking came before a seat at the Federal Reserve.",
        "A scandal over government bond auctions landed on his desk at the Treasury under George H. W. Bush.",
        "He studied the US debt limit at a bipartisan policy center before joining the Federal Reserve Board.",
        "Donald Trump chose him to chair the Federal Reserve. Joe Biden chose him for a second term.",
      ],
      hint: 'Donald Trump picked this Fed chair for a first term and Joe Biden for a second.', primary: fed,
    },
  },
  {
    id: 'christine-lagarde', name: 'Christine Lagarde', aliases: ['Lagarde', 'Christine Madeleine Odette Lagarde'],
    role: 'President, European Central Bank',
    note: 'Christine Lagarde represented France in synchronized swimming before becoming an international lawyer.',
    sources: [source('European Central Bank CV', 'https://www.ecb.europa.eu/ecb/decisions/html/cvlagarde.en.html'), source('IMF biography', 'https://www.imf.org/en/About/senior-officials/Archive/christine-lagarde')],
    education: [
      school('1980', 'Université Paris X Nanterre', 'DESS in Commercial and Labour Law', 'Postgraduate diploma in business and employment law.'),
      school('1980', 'Université Paris X Nanterre', 'Master’s in Commercial Law', 'Studied commercial law outside Paris.'),
      school('1977', 'Sciences Po Aix', 'Master’s in Economics and Finance', 'Trained at the political studies institute in Aix-en-Provence.'),
      school('1977', 'Avignon Art College', 'Master’s in American Literature', 'Studied American writing in the south of France.'),
    ],
    experience: [
      [
        job('Université Paris X Nanterre', 'Lecturer in contract law', '1980/1982', 'Taught at the law school after completing postgraduate studies.'),
        job('Baker McKenzie', 'Lawyer', '1981/1999', 'Advised clients on mergers, competition, labor disputes and arbitration.'),
        job('Baker McKenzie', 'Managing partner, Paris', '1995/1999', 'Ran the French office while serving on the global executive committee.'),
      ], [
        job('Baker McKenzie', 'Global chair', '1999/2005', 'Moved to Chicago to lead the international law firm.'),
        job('Government of France', 'Minister for foreign trade', '2005/2007', 'Returned to Paris to oversee international trade.'),
        job('Government of France', 'Minister of agriculture and fisheries', '2007', 'Briefly took charge of farming and fisheries in a new cabinet.'),
        job('Government of France', 'Minister of economy and finance', '2007/2011', 'Became the first woman to hold the finance portfolio in a G7 country.'),
      ], [
        job('Council of the European Union', 'ECOFIN president', 'Second half of 2008', 'Chaired meetings of European economic and finance ministers during the crisis.'),
        job('G20', 'Chair, finance ministers and central bank governors', '2011', 'Coordinated meetings during the French presidency.'),
        job(imf, 'Managing director', '2011-07/2019-09', 'Led the Washington institution for more than eight years during the euro area debt crisis and its aftermath.'),
      ], [
        job('Bank for International Settlements', 'Director', 'Joined in 2019', 'Joined the board of the Basel institution that brings central banks together.'),
        job('European Systemic Risk Board', 'Chair', 'From November 2019', 'Led the European body that monitors threats to financial stability.'),
        job('European Central Bank', 'President', '2019-11/present', 'Chairs the Governing Council that sets monetary policy for the euro area.'),
      ],
    ],
    bio: {
      field: 'International finance', headline: 'International lawyer and European monetary policymaker', place: 'Paris, France', caption: 'From commercial law to the euro',
      about: 'Cross-border deals put this Paris lawyer in charge of a global firm in Chicago. A call from the French government brought a return to Paris and a seat at the negotiating table during the financial crisis. The next two offices were in Washington and Frankfurt.',
      notes: [
        "Before running a central bank, this Paris lawyer competed for France in synchronized swimming.",
        "Before leading the International Monetary Fund, she ran Baker McKenzie’s Paris law office.",
        "France made her the first woman to lead a finance ministry in the Group of Seven economies.",
        "She led the International Monetary Fund in Washington through the European debt crisis.",
        "She succeeded Mario Draghi as president of the European Central Bank in Frankfurt.",
      ],
      hint: 'This former French finance minister succeeded Mario Draghi at the ECB.', primary: 'European Central Bank',
    },
  },
  {
    id: 'ben-bernanke', name: 'Ben Bernanke', aliases: ['Bernanke', 'Ben S. Bernanke', 'Ben Shalom Bernanke'],
    role: 'Former Chair, Federal Reserve',
    note: 'Ben Bernanke shared the 2022 economics Nobel for research on banks and financial crises. His work explained how bank failures deepened the Great Depression.',
    sources: [history('ben-s-bernanke'), source('Academic CV', 'https://www.brookings.edu/wp-content/uploads/2016/07/20170501-bernanke-cv.pdf'), source('Brookings', 'https://www.brookings.edu/people/ben-s-bernanke/')],
    education: [
      school('1979', 'Massachusetts Institute of Technology', 'PhD in Economics', 'Studied how economic uncertainty affects investment.'),
      school('1975', harvard, 'BA in Economics', 'Graduated summa cum laude.'),
    ],
    experience: [
      [
        job('Stanford Graduate School of Business', 'Assistant professor of economics', '1979/1983', 'Started teaching economics at a California business school.'),
        job('Stanford Graduate School of Business', 'Associate professor of economics', '1983/1985', 'Published research on the banking collapse of the 1930s.'),
        job(pr, 'Professor of economics and public affairs', 'Joined in 1985', 'Moved east to teach economics and public policy.'),
      ], [
        job('Federal Reserve Bank of Philadelphia', 'Visiting scholar', '1987/1989', 'Worked with researchers in the Third District.'),
        job('Federal Reserve Bank of Boston', 'Visiting scholar', '1989/1990', 'Continued central bank research in New England.'),
        job('Massachusetts Institute of Technology', 'Visiting professor', '1989/1990', 'Returned to the department that granted the doctorate.'),
        job('Federal Reserve Bank of New York', 'Academic advisory panel member', '1990/2002', 'Brought academic research to the central bank’s New York district.'),
        job('New York University', 'Visiting professor', '1993', 'Taught in New York while on the Princeton faculty.'),
        job(pr, 'Class of 1926 Professor of Economics and Public Affairs', '1994/1996', 'Held an endowed professorship across two disciplines.'),
        job(pr, 'Chair, Department of Economics', '1996/2002', 'Led the department while holding the Beck professorship.'),
      ], [
        job('American Economic Review', 'Editor', 'Appointed in July 2001', 'Took editorial responsibility for a leading economics journal.'),
        job(fed, 'Governor', '2002/2005', 'Moved from academic research into monetary policy.'),
        job(cea, 'Chair', '2005-06/2006-01', 'Became President George W. Bush’s chief economic adviser.'),
      ], [
        job(fed, 'Chair', '2006-02/2014-01', 'Directed the central bank’s response to the 2008 financial crisis.'),
        job(fomc, 'Chair', '2006-02/2014-01', 'Led the committee as it cut rates close to zero and bought long-term bonds.'),
        job(brookings, 'Distinguished fellow in residence', 'Joined in February 2014', 'Returned to economic research after two terms at the central bank.'),
      ],
    ],
    bio: {
      field: 'Economics', headline: 'Scholar of banking crises and former central bank chair', place: 'Stanford, California', caption: 'Bank failures and the Great Depression',
      about: 'This professor studied what happens to businesses when their banks fail. A quarter century after publishing research on the Great Depression, the scholar faced a banking panic in real time. The response included emergency lending and large purchases of government bonds.',
      notes: [
        "This MIT economist studied the Great Depression before facing a banking panic of his own.",
        "This future Federal Reserve chair left Stanford to teach economics at Princeton.",
        "He led Princeton’s economics department and showed how bank failures deepened the Great Depression.",
        "After advising George W. Bush, he succeeded Alan Greenspan at the Federal Reserve.",
        "He chaired the Federal Reserve during the 2008 crash and shared the 2022 Nobel Prize in economics.",
      ],
      hint: 'This Fed chair during the 2008 crash later won a Nobel Prize.', primary: fed,
    },
  },
  {
    id: 'henry-paulson', name: 'Henry Paulson', aliases: ['Paulson', 'Hank Paulson', 'Henry M. Paulson Jr.', 'Henry Merritt Paulson Jr'],
    role: 'Former CEO, Goldman Sachs and U.S. Treasury Secretary',
    note: 'Henry Paulson helped launch the Latin America Conservation Council after his time on Wall Street and in Washington.',
    sources: [source('Senate Finance Committee', 'https://www.finance.senate.gov/wp-content/uploads/media/doc/31089.pdf#page=53'), source('Goldman Sachs proxy', 'https://www.sec.gov/Archives/edgar/data/886982/000095012300001143/0000950123-00-001143-d1.html'), source('Founder biography', 'https://www.paulsoninstitute.org/about/about-the-founder/'), source('Institute history', 'https://www.paulsoninstitute.org/about/')],
    education: [
      school('1970', hbs, 'MBA', 'Went straight from business school to the Pentagon.'),
      school('1968', 'Dartmouth College', 'BA in English', 'Studied English in Hanover, New Hampshire.'),
    ],
    experience: [
      [
        job('U.S. Department of Defense', 'Comptroller’s analysis group staff', '1970/1972', 'Worked on financial analysis at the Pentagon.'),
        job('The White House', 'Staff assistant', '1972/1974', 'Served on the domestic policy staff under Richard Nixon.'),
        job(gs, 'Associate', '1974/1977', 'Joined the Chicago office to work with corporate clients.'),
        job(gs, 'Vice president', '1977/1982', 'Advanced in the firm’s Midwest banking business.'),
      ], [
        job(gs, 'Partner', '1982/1999', 'Joined the partnership while based in Chicago.'),
        job(gs, 'Head of Midwest investment banking services', '1983/1988', 'Led the firm’s regional work with corporate clients.'),
        job(gs, 'Managing partner, Chicago', '1988/1990', 'Ran the Chicago office before taking a national role.'),
        job(gs, 'Co-head of investment banking', '1990-12/1994-11', 'Shared leadership of the division across Chicago and New York.'),
      ], [
        job(gs, 'Chief operating officer', '1994-12/1998-06', 'Moved from running one division to firmwide management.'),
        job(gs, 'Co-chair and co-CEO', '1998-06/1999-05', 'Shared the top position with Jon Corzine.'),
        job(gs, 'Director', 'Joined in August 1998', 'Joined the corporate board as the partnership prepared to go public.'),
        job(gs, 'Chair and CEO', '1999-05/2006', 'Led the bank as its shares began trading publicly in 1999.'),
      ], [
        job(treasury, '74th Secretary of the Treasury', '2006-07/2009-01', 'Helped design the financial rescue program known as TARP.'),
        job('U.S.–China Strategic Economic Dialogue', 'U.S. lead', 'Launched in 2006', 'Led cabinet-level talks on economic cooperation with China.'),
        job('Latin America Conservation Council', 'Co-founder and co-chair', '2011/2017', 'Brought business leaders together to support conservation.'),
        job('Chicago policy institute', 'Founder and chair', 'Founded in 2011', 'Built a research organization focused on sustainability and U.S.–China relations.', 'Paulson Institute'),
      ],
    ],
    bio: {
      field: 'Investment banking', headline: 'Former Wall Street CEO and U.S. Treasury secretary', place: 'Washington, D.C.', caption: 'Chicago banking to crisis management',
      about: 'Two Washington jobs came before a long career advising companies in the Midwest. This banker eventually guided a Wall Street partnership through its public listing. Back in government, the former CEO asked Congress for authority to rescue the financial system in 2008.',
      notes: [
        "This Dartmouth English major became a Wall Street CEO and asked Congress to rescue US banks in 2008.",
        "He went from the Nixon White House to advising Midwest companies at Goldman Sachs in Chicago.",
        "He went from advising Midwest companies to co-leading Goldman’s bankers in Chicago and New York.",
        "He led Goldman Sachs when the bank first sold shares to the public in 1999.",
        "As George W. Bush’s Treasury secretary, he worked with Ben Bernanke during the financial crisis.",
      ],
      hint: 'Known as Hank, this Treasury secretary worked with Ben Bernanke during the 2008 crash.', primary: treasury,
    },
  },
  {
    id: 'timothy-geithner', name: 'Timothy Geithner', aliases: ['Geithner', 'Tim Geithner', 'Timothy F. Geithner', 'Timothy Franz Geithner'],
    role: 'Chair, Warburg Pincus and former U.S. Treasury Secretary',
    note: 'Timothy Geithner studied in Beijing at two different universities over successive summers while enrolled at Dartmouth.',
    sources: [history('timothy-f-geithner'), source('Senate Finance Committee', 'https://www.finance.senate.gov/imo/media/doc/hrg105-428.pdf#page=179'), source('Treasury', 'https://home.treasury.gov/news/press-releases/rr1940'), source('New York Fed', 'https://www.newyorkfed.org/aboutthefed/orgchart/geithner.html'), source('Current appointments', 'https://warburgpincus.com/team/timothy-f-geithner/'), source('Warburg Pincus', 'https://warburgpincus.com/2023/07/19/warburg-pincus-announces-that-jeffrey-perlman-will-become-president/')],
    education: [
      school('1985', 'Johns Hopkins University', 'MA in International Economics and East Asian Studies', 'School of Advanced International Studies in Washington.'),
      school('1983', 'Dartmouth College', 'BA in Government and Asian Studies', 'Combined politics with a regional focus on Asia.'),
      school('1982', 'Beijing Normal University', 'Summer study', 'Second consecutive summer studying in Beijing.'),
      school('1981', 'Peking University', 'Summer study', 'Studied in China during undergraduate years.'),
    ],
    experience: [
      [
        job('Overseas Private Investment Corporation', 'International economist', '1984-06/1985-06', 'Worked in Washington during graduate school.'),
        job('Kissinger Associates', 'Research associate', '1985-08/1988-07', 'Researched international issues at a consulting firm.'),
        job(treasury, 'International economist', '1988-07/1989-08', 'Joined the Office of International Trade.'),
        job(treasury, 'Assistant to the U.S. financial services negotiator', '1989-08/1990-06', 'Supported negotiations on trade in financial services.'),
        job(treasury, 'Assistant financial attaché', 'Posted in 1990', 'Worked at the U.S. embassy in Tokyo.'),
      ], [
        job(treasury, 'Special assistant', '1992', 'Supported the assistant secretary for international affairs.'),
        job(treasury, 'Deputy assistant secretary', '1994-03/1997-02', 'Handled international monetary and financial policy.'),
        job(treasury, 'Senior deputy assistant secretary', 'Appointed in February 1997', 'Moved into a broader international affairs role.'),
        job(treasury, 'Assistant secretary for international affairs', '1997-09/1998', 'Helped shape the response to financial turmoil in Asia.'),
        job(treasury, 'Under secretary for international affairs', '1999/2001', 'Served under Treasury secretaries Robert Rubin and Lawrence Summers.'),
      ], [
        job(imf, 'Director, Policy Development and Review', '2001/2003', 'Led the department that reviewed lending policies and programs.'),
        job(fomc, 'Vice chair', '2003/2008', 'Served alongside the Fed chair in monetary policy meetings.'),
        job('Federal Reserve Bank of New York', 'President and CEO', '2003-11/2009-01', 'Helped coordinate the response to the failure of major financial institutions in 2008.'),
      ], [
        job(treasury, '75th Secretary of the Treasury', '2009-01/2013-01', 'Oversaw bank stress tests during the Obama administration.'),
        job('Council on Foreign Relations', 'Distinguished fellow', '2013', 'Returned to policy research after leaving the Cabinet.'),
        job('Warburg Pincus', 'President and managing director', '2014/2023', 'Joined the private equity firm after a long career in public service.'),
        job('Yale School of Management', 'Visiting lecturer and chair, Program on Financial Stability', 'Serving in 2026', 'Brings the experience of financial crises into research and teaching.'),
        job('Warburg Pincus', 'Chair', '2023/present', 'Handed the presidency to Jeffrey Perlman and became chair.'),
      ],
    ],
    bio: {
      field: 'Financial policy', headline: 'Private equity chair and former U.S. Treasury secretary', place: 'Washington, D.C.', caption: 'International markets and bank rescues',
      about: 'Studies in East Asia led to a financial posting at the U.S. embassy in Tokyo. This official worked through the Asian financial crisis at Treasury, then faced another crisis as head of the New York Fed. A return to Treasury put this policymaker in charge of testing whether major U.S. banks could survive further losses.',
      notes: [
        "He studied in Beijing as a Dartmouth student. After testing the health of US banks, he wrote Stress Test.",
        "Before running the New York Federal Reserve Bank, he worked at the US embassy in Tokyo.",
        "He helped manage the Asian financial crisis at the Treasury under President Bill Clinton.",
        "He was president of the New York Federal Reserve Bank when Lehman Brothers collapsed in 2008.",
        "As Barack Obama’s first Treasury secretary, he tested whether big US banks could survive further losses.",
      ],
      hint: 'Barack Obama’s first Treasury secretary later wrote the memoir Stress Test.', primary: 'Warburg Pincus',
    },
  },
  {
    id: 'george-soros', name: 'George Soros', aliases: ['Soros', 'György Soros', 'György Schwartz'],
    role: 'Founder, Soros Fund Management and Open Society Foundations',
    note: 'George Soros worked as a railway porter and a waiter while studying philosophy in London.',
    sources: [source('LSE alumni', 'https://blogs.lse.ac.uk/lsehistory/2026/07/15/lse-alumni-in-europe/'), source('Career history', 'https://www.encyclopedia.com/people/social-sciences-and-law/business-leaders/george-soros'), source('Investment memoir', 'https://www.georgesoros.com/wp-content/uploads/2017/10/soros_on_soros-chap-2-2017_10_05.pdf'), source('Open Society Foundations', 'https://www.opensocietyfoundations.org/george-soros'), source('EBSCO', 'https://www.ebsco.com/research-starters/biography/george-soros/')],
    education: [
      school('1954', 'London School of Economics', 'MSc in Philosophy', 'Influenced by philosopher Karl Popper.'),
      school('1951', 'London School of Economics', 'BSc in Philosophy', 'Moved to Britain from Hungary.'),
    ],
    experience: [
      [
        job('Singer & Friedlander', 'Merchant banking trainee', 'Mid-1950s', 'Started in London before moving to Wall Street.'),
        job('F. M. Mayer', 'Arbitrage trader', '1956/1959', 'Traded European securities in New York.'),
        job('Wertheim & Co.', 'Securities analyst', '1959/1963', 'Researched European investments for American buyers.'),
      ], [
        job('Arnhold and S. Bleichroeder', 'Vice president', '1963/1973', 'Moved from securities analysis to running money.'),
        job('First Eagle Fund', 'Fund manager', '1968', 'Turned a model portfolio into an investment fund.'),
        job('Double Eagle Fund', 'Fund manager', '1969', 'Started with $4 million and could bet against stocks as well as buy them.'),
      ], [
        job('Independent investment firm', 'Owner and fund manager', '1973/2000', 'Built an independent investment business with Jim Rogers.', 'Soros Fund Management'),
        job('Open Society Fund', 'Founder', '1979', 'Began funding scholarships for Black students in apartheid South Africa.'),
        job('Hungarian foundation', 'Founder', '1984', 'Backed access to information in Hungary, including the distribution of photocopiers.', 'Soros Foundation Hungary'),
        job('Central European University', 'Founder', '1991', 'Helped establish a graduate institution for a changing Europe.'),
      ], [
        job('Quantum Fund', 'Currency investor', 'September 1992', 'Bet against the British pound before Britain left the European Exchange Rate Mechanism.'),
        job('Investment management firm', 'Chair', 'From 1996', 'Oversaw a global investment operation based in New York.', 'Soros Fund Management'),
        job('Open Society Foundations', 'Founder and donor', '2017', 'Transferred $18 billion to the philanthropic network.'),
      ],
    ],
    bio: {
      field: 'Hedge funds', headline: 'Global macro investor and philanthropist', place: 'London, England', caption: 'Currencies and civil society',
      about: 'A philosophy student who left Hungary for Britain became a specialist in European stocks in New York. The investor came to believe that market prices can change the conditions they appear to measure. Profits from trading helped fund universities, scholarships and civil society groups around the world.',
      notes: [
        "This Hungarian philosophy student in London went on to bet against Britain’s own currency.",
        "The future Open Society founder got his start on Wall Street studying European stocks for US buyers.",
        "He started the Double Eagle Fund with $4 million and could profit when stocks fell.",
        "The Budapest native founded Central European University and funded the Open Society Foundations.",
        "His Quantum Fund bet against the British pound in 1992, earning him fame for taking on the Bank of England.",
      ],
      hint: 'A famous bet against sterling earned the nickname “the man who broke the Bank of England.”', primary: 'Quantum Fund',
    },
  },
  {
    id: 'charlie-munger', name: 'Charlie Munger', aliases: ['Munger', 'Charles Munger', 'Charles T. Munger', 'Charles Thomas Munger'],
    role: 'Former Vice Chair, Berkshire Hathaway',
    note: 'Charlie Munger graduated magna cum laude from Harvard Law School without ever earning a bachelor’s degree.',
    sources: [source('Museum of American Finance', 'https://static.moaf.org/docs/Tribute%20to%20Charlie%20Munger.pdf'), source('Caltech', 'https://www.alumni.caltech.edu/wp-content/uploads/2024/10/Techer_21_FALL.pdf#page=23'), source('Costco proxy', 'https://www.sec.gov/Archives/edgar/data/909832/000090983220000021/costproxy2020.htm'), source('Wesco proxy', 'https://www.sec.gov/Archives/edgar/data/105729/000109581101500997/a69804ddef14a.txt'), source('Daily Journal', 'https://www.dailyjournal.com/article/375936-charles-t-munger-1924-2023'), source('Berkshire shareholder letter', 'https://www.berkshirehathaway.com/2023ar/2023ar.pdf')],
    education: [
      school('1948', 'Harvard Law School', 'Law degree', 'Graduated magna cum laude.'),
      school('1943', 'California Institute of Technology', 'Meteorology training', 'Wartime study through the Army Air Corps.'),
      school('1942', 'University of Michigan', 'Mathematics studies', 'Attended from 1941 to 1942 before military service.'),
    ],
    experience: [
      [
        job('U.S. Army Air Corps', 'Meteorologist', '1940s', 'Trained to forecast weather during World War II.'),
        job('Los Angeles law practice', 'Attorney', '1948', 'Moved to California to practice law after Harvard.'),
      ], [
        job('Los Angeles law firm', 'Founding partner', '1962', 'Helped establish a firm with partners including Roy Tolles.', 'Munger, Tolles & Olson'),
        job('California investment partnership', 'Managing partner', '1962/1975', 'Ran an investment fund with Jack Wheeler alongside a legal career.', 'Wheeler, Munger & Co.'),
        job('Blue Chip Stamps', 'Director', 'Joined in 1969', 'Joined the board of a trading stamp business that invested its cash reserves.'),
      ], [
        job('Wesco Financial', 'Director', 'Joined in March 1973', 'Helped oversee a California savings and loan holding company.'),
        job('Blue Chip Stamps', 'Chair', 'From 1976', 'Oversaw a portfolio that included See’s Candies.'),
        job('Daily Journal Corporation', 'Chair', '1977/2022-03', 'Led a legal newspaper publisher that expanded into court software.'),
      ], [
        job('Berkshire Hathaway', 'Vice chair', '1978/2023', 'Worked alongside Warren Buffett on acquisitions and capital allocation.'),
        job('Wesco Financial', 'Chair and CEO', '1984/2011', 'Ran the company until Berkshire acquired the outstanding shares.'),
        job('Costco Wholesale', 'Director', '1997/2023', 'Served on the warehouse retailer’s board for more than two decades.'),
        job('Daily Journal Corporation', 'Director', '2022/2023', 'Stayed on the board after relinquishing the chair.'),
      ],
    ],
    bio: {
      field: 'Value investing', headline: 'Lawyer and long-term investor', place: 'Los Angeles, California', caption: 'Buying outstanding businesses',
      about: 'Wartime weather forecasting gave way to law and a California investment partnership. This investor persuaded an Omaha friend to pay a fair price for a great business instead of hunting exclusively for bargains. Their annual meetings became famous for long answers from one partner and very short replies from the other.',
      notes: [
        "A wartime weather forecaster went to Harvard Law and became an Omaha investor’s longtime partner.",
        "He practiced law in Los Angeles before partnering with Warren Buffett.",
        "He became chair of Blue Chip Stamps, a trading stamp company with a stake in See’s Candies.",
        "Alongside his work with Buffett, he chaired a newspaper publisher that branched into court software.",
        "As Berkshire Hathaway’s vice chair, he urged Buffett to pay fair prices for great companies.",
      ],
      hint: 'Berkshire Hathaway’s longtime vice chair often said, “I have nothing to add.”', primary: 'Berkshire Hathaway',
    },
  },
  {
    id: 'carl-icahn', name: 'Carl Icahn', aliases: ['Icahn', 'Carl C. Icahn', 'Carl Celian Icahn'],
    role: 'Chair, Icahn Enterprises',
    note: 'Carl Icahn studied philosophy, tried medical school and served in the Army before taking his first job on Wall Street.',
    sources: [source('Investor biography', 'https://carlicahn.com/about/'), source('Princeton Alumni Weekly', 'https://paw.princeton.edu/article/portrait-takeover-artist-controversial-corporate-raider-carl-c-icahn-57'), source('Career history', 'https://www.newyorkcharters.org/wp-content/uploads/Icahn-C.S.-3_Charter_Volume-01-of-01_redacted.pdf#page=430'), source('SEC annual report', 'https://www.sec.gov/Archives/edgar/data/813762/000155837025001612/tmb-20241231x10k.htm')],
    education: [
      school('1957', 'New York University', 'Medical studies', 'Entered medical school after college and left without a degree.'),
      school('1957', pr, 'AB in Philosophy', 'Completed undergraduate work in New Jersey.'),
    ],
    experience: [
      [
        job('Dreyfus & Company', 'Registered representative', '1961/1963', 'Began selling securities in New York.'),
        job('Tessel, Paturick & Co.', 'Options department manager', 'Joined in 1963', 'Moved from brokerage to running an options desk.'),
        job('Independent securities firm', 'Founder', '1968', 'Opened a brokerage specializing in arbitrage and options.', 'Icahn & Co.'),
      ], [
        job('Starfire Holding Corporation', 'Chair and director', 'From 1984', 'Oversaw a privately held investment company.'),
        job('Trans World Airlines', 'Controlling investor', '1985', 'Won a takeover battle for the airline.'),
        job('Trans World Airlines', 'Chair', '1986/1993', 'Took the airline private during a turbulent period for the carrier.'),
      ], [
        job('American Railcar Industries', 'Chair', '1994/2014', 'Oversaw a manufacturer of freight cars.'),
        job('XO Communications', 'Chair', '2003/2011', 'Led the board of a telecommunications provider and its predecessor businesses.'),
        job('American Railcar Leasing', 'Director', '2004/2013', 'Added railcar leasing to a portfolio that included manufacturing.'),
        job('Diversified investment group', 'CEO, investment management', 'From August 2007', 'Managed private funds through a subsidiary of a listed partnership.', 'Icahn Capital LP'),
      ], [
        job('Federal-Mogul', 'Director', '2007/2015', 'Joined the board of an automotive parts manufacturer.'),
        job('Federal-Mogul', 'Non-executive chair', '2008/2015', 'Led the board after the supplier emerged from bankruptcy.'),
        job('Tropicana Entertainment', 'Chair', '2010/2018', 'Oversaw a casino and resort operator.'),
        job('XO Holdings', 'President and executive committee member', '2011/2017', 'Took an operating role at the telecom holding company.'),
        job('CVR Energy', 'Chair', '2012/2018', 'Led the board of a refining and fertilizer business.'),
        job('CVR Refining', 'Chair', '2013/2018', 'Also headed the board of the related refining partnership.'),
      ],
    ],
    bio: {
      field: 'Activist investing', headline: 'Options trader and activist shareholder', place: 'New York, New York', caption: 'Takeovers and proxy fights',
      about: 'A New York options trader started buying enough stock to challenge company boards. One of the biggest battles put this investor in charge of an airline. Later campaigns targeted household names including Apple, eBay and Netflix.',
      notes: [
        "This Princeton philosophy major left medical school and made a career out of challenging company boards.",
        "The Wall Street trader who fought Apple over its cash opened his own brokerage in 1968.",
        "In the 1980s he bought control of Trans World Airlines and took it private.",
        "He managed private funds inside a company that traded on the stock market under his own name.",
        "He pushed Apple to buy back more shares and eBay to turn PayPal into a separate company.",
      ],
      hint: 'This outspoken activist pushed Apple to buy back more shares and eBay to spin off PayPal.', primary: 'CVR Energy',
    },
  },
  {
    id: 'steve-schwarzman', name: 'Stephen Schwarzman', aliases: ['Schwarzman', 'Steve Schwarzman', 'Stephen A. Schwarzman', 'Stephen Allen Schwarzman'],
    role: 'Co-founder, Chair and CEO, Blackstone',
    note: 'Stephen Schwarzman became a managing director at Lehman Brothers at just 31.',
    sources: [source('Yale biography', 'https://oyc.yale.edu/sites/default/files/schwarzman-stephen.pdf'), source('Blackstone', 'https://ir.blackstone.com/corporate-governance/'), source('Kennedy Center appointment', 'https://www.blackstone.com/news/press/stephen-a-schwarzman-named-chairman-of-the-board-of-trustees-of-the-kennedy-center/'), source('SEC filing', 'https://www.sec.gov/Archives/edgar/data/1393818/000119312508053079/d10k.htm')],
    education: [
      school('1972', hbs, 'MBA', 'Returned to the East Coast investment banking industry after graduation.'),
      school('1969', 'Yale University', 'BA', 'Studied at Yale College in New Haven.'),
    ],
    experience: [
      [
        job('Lehman Brothers', 'Investment banker', 'Joined in 1972', 'Started at the firm after business school.'),
        job('Lehman Brothers', 'Mergers and acquisitions banker', '1977/1984', 'Focused on advising companies buying or selling businesses.'),
        job('Lehman Brothers', 'Managing director', 'Promoted in 1978', 'Joined the senior ranks of the investment bank.'),
        job('Lehman Brothers', 'Chair, Mergers and Acquisitions Committee', '1983/1984', 'Led the committee during the period of the American Express acquisition.'),
      ], [
        job('Blackstone', 'Co-founder, president and CEO', 'Founded in 1985', 'Started an advisory and investment firm with former Lehman chief Pete Peterson.'),
        job('New York City Ballet', 'Director', 'Serving in 2004', 'Joined the board of the Lincoln Center ballet company.'),
        job('Film Society of Lincoln Center', 'Director', 'Serving in 2004', 'Helped govern the organization behind the New York Film Festival.'),
        job('New York Public Library', 'Director', 'Serving in 2004', 'Served on the library board before supporting the renovation of its flagship.'),
      ], [
        job('Kennedy Center', 'Chair, Board of Trustees', 'Named in 2004', 'Took a leadership role at the national performing arts center.'),
        job('Blackstone', 'Chair, general partner board', 'March 2007', 'Chaired the governing board as the firm prepared for its IPO.'),
        job('Tsinghua University', 'Founder, international scholarship program', '2013', 'Established a graduate program bringing scholars from around the world to Beijing.'),
      ], [
        job('Blackstone', 'Chair and CEO', 'Public company era since 2007', 'Leads a global manager of private equity, real estate and credit investments.'),
        job('Yale University', 'Founding donor, campus center', '2015', 'Committed $150 million to create a student center in the historic Commons.'),
        job('Inner-City Scholarship Fund', 'Founding gift, tuition assistance program', '2015', 'Committed $40 million to tuition support for New York students.'),
        job('Massachusetts Institute of Technology', 'Founding donor, College of Computing', '2018', 'Helped establish a college linking computing with other disciplines.'),
      ],
    ],
    bio: {
      field: 'Private equity', headline: 'Deal adviser and alternative asset manager', place: 'New York, New York', caption: 'Building a buyout firm',
      about: 'This mergers banker left Lehman Brothers to start a business with a former boss. The partners advised companies on deals while raising money to buy businesses themselves. A second career as a benefactor has put the founder’s name on institutions from Manhattan to Beijing.',
      notes: [
        "This Yale graduate earned a Harvard business degree. A New York library now bears his name.",
        "He led Lehman’s mergers committee before co-founding Blackstone with his former boss.",
        "As a New York Public Library trustee, he helped fund renovations to its flagship building.",
        "He set up a scholarship at Tsinghua University in Beijing modeled on the Rhodes Scholarship.",
        "He co-founded Blackstone with Pete Peterson and helped fund a new college of computing at MIT.",
      ],
      hint: 'Pete Peterson was the other half of the founding duo behind Blackstone.', primary: 'Blackstone',
    },
  },
  {
    id: 'ken-griffin', name: 'Ken Griffin', aliases: ['Griffin', 'Kenneth Griffin', 'Kenneth C. Griffin', 'Kenneth Cordele Griffin'],
    role: 'Founder and CEO, Citadel',
    note: 'Ken Griffin traded from his Harvard dorm room with a personal computer, a fax machine and a telephone.',
    sources: [source('Institutional Investor', 'https://www.institutionalinvestor.com/article/2btfmc4i914x7pya9zwg0/home/boy-wonder'), source('Citadel', 'https://www.citadel.com/who-we-are/leadership/kenneth-c-griffin/'), source('Firm history', 'https://www.citadel.com/who-we-are/'), source('Museum of American Finance', 'https://www.moaf.org/about/people/kenneth-griffin'), source('University of Chicago', 'https://news.uchicago.edu/story/two-new-members-elected-university-chicago-board-trustees'), source('Harvard', 'https://news.harvard.edu/gazette/story/2023/04/kenneth-c-griffin-makes-gift-of-300-million-to-fas/')],
    education: [school('1989', harvard, 'AB in Economics', 'Started an investment fund while still an undergraduate.')],
    experience: [
      [
        job('Independent trading', 'Student investor', '1986', 'Started investing from a dorm room in Cambridge.'),
        job('Student hedge fund', 'Founder and portfolio manager', '1987', 'Used quantitative analysis to spot mispriced securities while still in college.'),
        job('Glenwood Partners', 'Investment manager', '1989/1990', 'Moved to Chicago to manage capital for hedge fund investor Frank Meyer.'),
      ], [
        job('Citadel', 'Founder and CEO', '1990/present', 'Started in Chicago with $18 million and a focus on convertible bonds.'),
        job('Citadel Securities', 'Co-founder', '2002', 'Started a separate market maker to match buyers and sellers of securities.'),
      ], [
        job('University of Chicago', 'Education research donor', '2009', 'Committed $10 million to research on early childhood and school outcomes.'),
        job('Art Institute of Chicago', 'Trustee', 'Serving in 2014', 'Served on the board of the city’s encyclopedic art museum.'),
        job('Museum of Contemporary Art Chicago', 'Trustee', 'Serving in 2014', 'Supported a second Chicago museum as a board member.'),
        job('University of Chicago', 'Trustee', 'Elected in 2014', 'Joined the board after supporting education research.'),
      ], [
        job(harvard, 'Financial aid benefactor', '2014', 'Endowed $150 million for need-based undergraduate aid.'),
        job('Citadel', 'CEO, headquarters relocation', '2022', 'Announced the move of the firm’s headquarters from Chicago to Miami.'),
        job(harvard, 'Faculty of Arts and Sciences donor', '2023', 'Committed $300 million to the faculty that includes the graduate school.'),
      ],
    ],
    bio: {
      field: 'Hedge funds', headline: 'Quantitative investor and market maker', place: 'Cambridge, Massachusetts', caption: 'Trading from a dorm room',
      about: 'A college investor started by looking for gaps between the price of a convertible bond and the stock behind it. The strategy became the foundation of a Chicago hedge fund. A separate business now executes trades for brokers handling millions of ordinary investors’ orders.',
      notes: [
        "This Harvard economics student was already running a hedge fund from his dorm room.",
        "Frank Meyer gave him a job in Chicago. He went on to start Citadel there with $18 million.",
        "His second company, Citadel Securities, handles orders from brokers for millions of everyday investors.",
        "The hedge fund founder supported education research and joined the University of Chicago board.",
        "He founded Citadel and later moved the firm’s headquarters from Chicago to Miami.",
      ],
      hint: 'This billionaire moved Citadel’s headquarters from Chicago to Miami.', primary: 'Citadel',
    },
  },
  {
    id: 'bill-ackman', name: 'Bill Ackman', aliases: ['Ackman', 'William Ackman', 'William A. Ackman', 'William Albert Ackman'],
    role: 'Founder and CEO, Pershing Square Capital Management',
    note: 'Bill Ackman served on the board of Justice Holdings when the investment vehicle merged with Burger King Worldwide.',
    sources: [source('Investor presentation', 'https://assets.pershingsquareholdings.com/wp-content/uploads/2025/02/07151641/2024-Annual-Investor-Presentation.pdf#page=35'), source('Pershing Square', 'https://www.pershingsquareinc.com/team/bill-ackman/'), source('Board appointments', 'https://www.sec.gov/Archives/edgar/data/1498828/000104746919001919/a2237812zdef14a.htm'), source('Howard Hughes', 'https://www.sec.gov/Archives/edgar/data/1981792/000110465926051654/hhc-20251231x10ka.htm')],
    education: [
      school('1992', hbs, 'MBA', 'Started an investment firm the year of graduation.'),
      school('1988', 'Harvard College', 'AB', 'Graduated magna cum laude.'),
    ],
    experience: [
      [
        job('Gotham Partners', 'Co-founder and portfolio manager', '1992/2003', 'Managed a mix of public and private investments.'),
        job('Pershing Square Capital Management', 'Founder and CEO', '2003/present', 'Set up a new firm built around a small number of large investments.'),
        job('Pershing Square Foundation', 'Co-founder and board member', 'Founded in 2006', 'Established a foundation supporting research and social programs.'),
      ], [
        job('General Growth Properties', 'Director', '2009-06/2010-03', 'Served on the mall owner’s board during bankruptcy proceedings.'),
        job('Howard Hughes Corporation', 'Chair', '2010-11/2024-05', 'Led the board of the real estate developer spun out of General Growth.'),
        job('J.C. Penney', 'Director', '2011-02/2013-08', 'Joined the board during an attempted department store turnaround.'),
        job('Justice Holdings', 'Director', '2011-04/2012-06', 'Served until the merger with Burger King Worldwide.'),
      ], [
        job('Canadian Pacific Railway', 'Director', '2012-05/2016-09', 'Joined the railroad board after a proxy contest.'),
        job('Valeant Pharmaceuticals', 'Director', '2016-03/2017-05', 'Took a board seat during a crisis at a major portfolio company.'),
        job('Pershing Square Tontine Holdings', 'Chair and CEO', '2020/2022', 'Led a blank-check company that returned its capital to shareholders.'),
      ], [
        job('Pershing Square Inc.', 'Board chair', 'Since June 2024', 'Added the parent company board role to executive duties.'),
        job('Pershing Square SPARC Holdings', 'Chair and CEO', 'Serving in 2025', 'Pursued an acquisition model using rights to invest once a deal is identified.'),
        job('Howard Hughes Holdings', 'Executive chair', 'From May 2025', 'Returned to the real estate business in an executive capacity.'),
      ],
    ],
    bio: {
      field: 'Activist investing', headline: 'Concentrated equity investor and board chair', place: 'New York, New York', caption: 'Big stakes and board seats',
      about: 'This Harvard graduate started a fund named for New York and a second named for a Manhattan square. The investor campaigns for changes at companies and sometimes joins their boards. A Canadian railroad became a celebrated turnaround, while a pharmaceutical investment produced a costly loss.',
      notes: [
        "This two-time Harvard graduate ran a fund named after a Manhattan square and bet against Herbalife.",
        "After Gotham Partners, he named an investment firm and a charitable foundation after Pershing Square.",
        "He sat on the board of the company that helped bring Burger King back to the stock market.",
        "He led a company called Tontine that raised money for a takeover and later returned the cash to investors.",
        "The Pershing Square founder pushed for changes at Canadian Pacific Railway and became a director.",
      ],
      hint: 'The Pershing Square founder famously bet against Herbalife.', primary: 'Howard Hughes Holdings',
    },
  },
  {
    id: 'melinda-gates', name: 'Melinda French Gates', aliases: ['Melinda Gates', 'Melinda French', 'Gates'],
    role: 'Founder, Pivotal Ventures',
    note: 'Long before becoming a philanthropist, Melinda French Gates helped develop the travel service Expedia at Microsoft.',
    sources: [source('Duke University', 'https://100.duke.edu/story/melinda-french-gates/'), source('Washington Post departure', 'https://www.sec.gov/Archives/edgar/data/104889/000119312510258844/dex991.htm'), source('Drugstore.com appointment', 'https://www.sec.gov/Archives/edgar/data/1086467/000103221001500435/ddef14a.txt'), source('Drugstore.com board', 'https://www.sec.gov/Archives/edgar/data/1086467/000118143106049493/rrd128344_15719.htm'), source('Washington Post Company', 'https://www.sec.gov/Archives/edgar/data/104889/000010488904000004/gatespressrel.pdf'), source('Foundation biography', 'https://www.gatesfoundation.org/about/leadership/melinda-french-gates'), source('Giving Pledge', 'https://www.givingpledge.org/pledger/melinda-french-gates/'), source('Pivotal Ventures', 'https://www.pivotalventures.org/')],
    education: [
      school('1987', 'Duke University, Fuqua School of Business', 'MBA', 'Stayed in Durham to earn a business degree.'),
      school('1986', 'Duke University', 'Bachelor’s in Computer Science and Economics', 'Combined software and economics as an undergraduate.'),
    ],
    experience: [
      [
        job('Microsoft', 'Marketing manager', 'Joined in 1987', 'Joined the software maker after business school and worked on consumer products.'),
        job('Microsoft', 'General manager, Information Products', 'Through May 1996', 'Led hundreds of people building multimedia products, including the travel service Expedia.'),
      ], [
        job('Duke University', 'Trustee', '1996/2004', 'Returned to the university as a member of its governing board.'),
        job('Drugstore.com', 'Director', '1999-08/2006-08', 'Served on the online pharmacy’s board from the year it went public.'),
        job('Family foundation', 'Co-founder and co-chair', '2000/2024', 'Directed grants for global health, poverty reduction and U.S. education.', 'Bill & Melinda Gates Foundation'),
        job('Washington State Governor’s Commission on Early Learning', 'Co-chair', 'By 2004', 'Helped guide state discussions on early childhood education.'),
        job('The Washington Post Company', 'Director', '2004-09/2010-11', 'Joined a media and education company board that included Warren Buffett.'),
      ], [
        job('The Giving Pledge', 'Co-founder', '2010', 'Asked wealthy families to commit most of their fortunes to philanthropy.'),
        job('London Summit on Family Planning', 'Co-host through the foundation', '2012', 'Worked with the British government to expand access to contraception.'),
        job('Pivotal Ventures', 'Founder', '2015', 'Combined investing, advocacy and grantmaking to advance women’s economic opportunities.'),
      ], [
        job('Flatiron Books', 'Author, The Moment of Lift', '2019', 'Wrote about the women met through decades of philanthropic work.'),
        job('Pivotal Ventures', 'Sponsor, women’s power and influence initiative', '2019', 'Announced a ten-year, $1 billion commitment to expand opportunities for women in the United States.'),
        job('Pivotal Ventures', 'Sponsor, global giving commitment', '2024', 'Announced an additional $1 billion for women and families around the world.'),
        job('Flatiron Books', 'Author, The Next Day', '2025', 'Published a second book about navigating major personal and professional changes.'),
      ],
    ],
    bio: {
      field: 'Impact investing', headline: 'Technology executive, investor and philanthropist', place: 'Redmond, Washington', caption: 'Software and global health',
      about: 'A computer science graduate ran teams building consumer software in the Pacific Northwest. A second career in philanthropy took this executive to communities working on maternal health and access to contraception. Today, an independent organization invests in businesses and policies that can change who holds economic power.',
      notes: [
        "This Duke computer science graduate went from building software to funding women’s health worldwide.",
        "She led Microsoft teams that helped build Expedia, the online travel service.",
        "She and Warren Buffett both served on the board of The Washington Post Company.",
        "She helped launch the Giving Pledge and founded Pivotal Ventures to expand opportunities for women.",
        "She co-chaired a foundation with Microsoft’s co-founder for 24 years and wrote The Moment of Lift.",
      ],
      hint: 'This former Microsoft manager spent 24 years co-chairing a foundation with Bill.', primary: 'Pivotal Ventures',
    },
  },
  {
    id: 'masayoshi-son', name: 'Masayoshi Son', aliases: ['Son', 'Masa Son', 'Son Masayoshi', 'Masayoshi'],
    role: 'Founder, Chair and CEO, SoftBank Group',
    note: 'Masayoshi Son graduated from Berkeley in 1980. Decades later, his company funded a program that brought Japanese high school students to the same campus.',
    sources: [source('UC Berkeley', 'https://news.berkeley.edu/2012/04/30/uc-berkeley-faculty-staff-invited-to-host-japanese-students/'), source('SoftBank biography', 'https://group.softbank/en/about/officer/son'), source('SoftBank annual report', 'https://group.softbank/media/Project/sbg/sbg/pdf/ir/financials/annual_reports/annual-report_fy2012_01_en.pdf#page=56'), source('Alibaba board', 'https://www.sec.gov/Archives/edgar/data/1577552/000110465920076602/a20-23408_1ex99d1.htm'), source('Sprint proxy', 'https://www.sec.gov/Archives/edgar/data/101830/000010183019000027/sprintcorpform10-ka20190331.htm')],
    education: [school('1980', 'University of California, Berkeley', 'BA in Economics', 'Studied in California before returning to Japan.')],
    experience: [
      [
        job('Nihon SoftBank', 'Founder', 'September 1981', 'Started a distributor of packaged software for personal computers.'),
        job('Yahoo Japan', 'President and CEO', '1996-01/1996-07', 'Launched the Japanese venture with the American internet company.'),
        job('Yahoo Japan', 'Board chair', '1996-07/2015', 'Oversaw the portal as it grew into a major Japanese online destination.'),
      ], [
        job('BB Technologies', 'President', 'June 2001', 'Expanded from web services into broadband access.'),
        job('SoftBank BB', 'Chair and CEO', 'From February 2004', 'Led the broadband operation under its new name.'),
        job('Japan Telecom', 'Board chair', 'From July 2004', 'Added a fixed-line telecommunications provider to the group.'),
        job('Alibaba Group', 'Director', '2005-10/2020-06', 'Took a board seat after backing Jack Ma’s e-commerce company.'),
      ], [
        job('Vodafone Japan', 'Chair, president and CEO', '2006-04/2015', 'Took over the mobile operator that became SoftBank Mobile.'),
        job('Sprint', 'Director', 'From 2013', 'Joined the U.S. carrier’s board when the group acquired control.'),
        job('SoftBank Corp.', 'Chair', 'From 2015', 'Continued leading the board of the Japanese telecom subsidiary.'),
        job('Arm Holdings', 'Chair and executive director', 'September 2016', 'Took a board role after buying the British chip designer.'),
      ], [
        job('SoftBank Vision Fund', 'Founder', '2017', 'Brought sovereign and corporate investors together to fund technology companies at scale.'),
        job('SoftBank Group', 'Chair and CEO', 'June 2017', 'Led the parent company as its technology investment business expanded.'),
        job('SoftBank Group', 'Representative director, corporate officer, chair and CEO', '2020-11/present', 'Added a formal corporate officer role at the listed parent.'),
        job('SoftBank Corp.', 'Director and founder', '2021-04/present', 'Remained on the board of the operating company.'),
        job('Arm Holdings', 'Chair and director', '2023-08/present', 'Joined the board of the new holding company ahead of the Nasdaq listing.'),
      ],
    ],
    bio: {
      field: 'Technology investing', headline: 'Telecommunications founder and technology investor', place: 'Japan', caption: 'Software distribution to venture investing',
      about: 'A Berkeley economics graduate returned to Japan to sell software to computer retailers. Internet portals and broadband came next, followed by mobile networks on two continents. An early investment in Alibaba helped make this founder one of the best-known backers of technology companies.',
      notes: [
        "A Berkeley economics graduate went home to Japan to sell software and later backed Jack Ma.",
        "The founder of SoftBank also ran Yahoo Japan when the website launched.",
        "One early investment in Alibaba earned him a seat on the Chinese company’s board.",
        "He bought the British chip designer Arm through his Japanese technology group, SoftBank.",
        "He founded SoftBank and launched its Vision Fund to make enormous investments in startups.",
      ],
      hint: 'SoftBank’s founder launched the Vision Fund to write unusually large checks to startups.', primary: 'SoftBank Group',
    },
  },
  {
    id: 'mary-meeker', name: 'Mary Meeker', aliases: ['Meeker'],
    role: 'Co-founder and General Partner, BOND',
    note: 'Mary Meeker studied psychology at DePauw. In 2000, her alma mater invited the Wall Street analyst back for an honorary doctorate.',
    sources: [source('University biography', 'https://www.ecom-icom.hku.hk/expert-address-3'), source('The New Yorker', 'https://www.newyorker.com/magazine/1999/04/26/the-woman-in-the-bubble'), source('LendingClub filing', 'https://www.sec.gov/Archives/edgar/data/1409970/000119312512325342/d388230d10ka.htm'), source('Square proxy', 'https://www.sec.gov/Archives/edgar/data/1512673/000114036120009680/nc10010090x1_def14a.htm'), source('BOND', 'https://www.bondcap.com/partners/mary-meeker/'), source('Research archive', 'https://www.bondcap.com/reports/tai/')],
    education: [
      school('2000', 'DePauw University', 'Honorary Doctor of Letters', 'An honorary recognition from the undergraduate alma mater.'),
      school('1986', 'Cornell University', 'MBA in Finance', 'Returned to school after working as a stockbroker.'),
      school('1981', 'DePauw University', 'BA in Psychology', 'Studied in Greencastle, Indiana.'),
    ],
    experience: [
      [
        job('Merrill Lynch', 'Stockbroker', 'Early 1980s', 'Worked with investors before heading to business school.'),
        job('Salomon Brothers', 'Junior research analyst', 'Joined in 1986', 'Followed the personal computer industry in New York.'),
        job('Cowen & Company', 'Research analyst', 'By 1990', 'Continued covering computing businesses at a second Wall Street firm.'),
      ], [
        job('Morgan Stanley', 'Research analyst', '1991/2010', 'Started with PC hardware and software before covering internet companies.'),
        job('Morgan Stanley', 'Co-author, The Internet Report', '1995', 'Mapped the emerging web economy for institutional investors.'),
        job('Morgan Stanley', 'Co-author, The China Internet Report', '2004', 'Studied the development of online businesses in China.'),
        job('Morgan Stanley', 'Managing director and head of global technology research', 'By 2010', 'Led coverage of companies ranging from Apple to Amazon and Google.'),
      ], [
        job('Kleiner Perkins Caufield & Byers', 'General partner', '2010-12/2018-12', 'Moved from public stock research to investing in growing technology companies.'),
        job('Kleiner Perkins Caufield & Byers', 'Digital Growth Fund co-lead', '2011', 'Helped lead a billion-dollar fund targeting fast-growing internet companies.'),
        job('Square', 'Director', 'Joined in June 2011', 'Joined the mobile payments company’s board before its IPO.'),
        job('LendingClub', 'Director', '2012-06/2019-06', 'Served on the board of an online lender.'),
        job('DocuSign', 'Director', '2012-06/2019-06', 'Advised the electronic signature company as a board member.'),
      ], [
        job('BOND', 'Co-founder and general partner', '2019-01/present', 'Built a growth investment firm with colleagues from Kleiner Perkins.'),
        job('BOND', 'Lead author, Internet Trends', '2019', 'Presented an annual review of online behavior under the new firm’s banner.'),
        job('BOND', 'Co-author, Trends – Artificial Intelligence', 'May 2025', 'Compared the adoption of generative AI with earlier waves of technology.'),
      ],
    ],
    bio: {
      field: 'Venture capital', headline: 'Internet analyst turned growth investor', place: 'New York, New York', caption: 'Tracking the rise of the web',
      about: 'Personal computers were the first beat for this Wall Street analyst. A research report about the emerging internet grew into an annual event for technology founders and investors. After two decades following public companies, this analyst began investing in private businesses such as Airbnb and Spotify.',
      notes: [
        "This psychology graduate made an annual slideshow about internet trends a Silicon Valley event.",
        "Before tracking Amazon and Google, she studied personal computer companies for Wall Street.",
        "At Morgan Stanley she co-wrote The Internet Report and led a team of technology analysts.",
        "She joined the investment firm Kleiner Perkins and took a board seat at DocuSign.",
        "Known as the Queen of the Internet, she co-founded BOND and published the Internet Trends reports.",
      ],
      hint: 'The “Queen of the Internet” turned the annual Internet Trends slide deck into a Silicon Valley tradition.', primary: 'BOND',
    },
  },
  {
    id: 'jack-dorsey', name: 'Jack Dorsey', aliases: ['Dorsey', 'Jack Patrick Dorsey'],
    role: 'Co-founder, Twitter and Block',
    note: 'Jack Dorsey was writing dispatch software for taxis as a teenager, years before he sent the first tweet.',
    sources: [source('Singapore Management University', 'https://www.smu.edu.sg/node/8991'), source('The New Yorker', 'https://www.newyorker.com/magazine/2013/10/21/two-hit-wonder'), source('Twitter filing', 'https://www.sec.gov/Archives/edgar/data/1418091/000119312515220557/d941786d8k.htm'), source('Disney appointment', 'https://www.sec.gov/Archives/edgar/data/1001039/000100103913000190/fy2014_q1x8kxnewdirectordo.htm'), source('Block proxy', 'https://www.sec.gov/Archives/edgar/data/1512673/000095017025058701/sq-20250425.htm')],
    education: [
      school('1999', 'New York University', 'Undergraduate studies', 'Transferred to New York in 1997 and left before earning a degree.'),
      school('1997', 'University of Missouri–Rolla', 'Computer science and mathematics studies', 'Enrolled in 1995 at the school now known as Missouri S&T.'),
    ],
    experience: [
      [
        job('Independent programming', 'Dispatch software developer', 'Early 1990s', 'Wrote programs to route taxis while still in high school in St. Louis.'),
        job('Dispatch Management Services', 'Programmer', 'Late 1990s', 'Worked on courier dispatch systems in New York.'),
        job('Dispatch Network', 'Co-founder', 'By 2000', 'Moved to Oakland to offer dispatch software over the web.'),
        job('Odeo', 'Programmer', '2006', 'Pitched a service for exchanging short status messages at a podcast startup.'),
      ], [
        job('Twitter', 'Co-founder', 'March 2006', 'Sent the first public status update on the new service.'),
        job('Twitter', 'Director', '2007-05/2022-05', 'Kept a board seat through two separate terms as chief executive.'),
        job('Twitter', 'President and CEO', '2007-05/2008-10', 'Led the company through its first period of rapid growth.'),
        job('Twitter', 'Board chair', '2008-10/2015', 'Handed operating control to Evan Williams while remaining chair.'),
      ], [
        job('Square', 'Co-founder, president and CEO', '2009-07/2022-04', 'Built a business around a small reader that let merchants take card payments on phones.'),
        job('Square', 'Director', 'From July 2009', 'Joined the board of the company later renamed Block.'),
        job('Square', 'Board chair', 'From October 2010', 'Added board leadership to the operating role.'),
        job('The Walt Disney Company', 'Director', '2013-12/2018', 'Brought experience in consumer technology to the entertainment company’s board.'),
        job('Twitter', 'Returning CEO', '2015-07/2021-11', 'Returned as interim chief before taking the permanent job while also running Square.'),
      ], [
        job('Start Small', 'Founder', '2020', 'Pledged $1 billion in Square shares to support relief and other charitable work.'),
        job('Block', 'Block Head', '2022-04/present', 'Adopted a new title as principal executive officer after the corporate name change.'),
        job('Block', 'Square Head', '2023/2024', 'Also took direct responsibility for the seller business during 2023 and part of 2024.'),
      ],
    ],
    bio: {
      field: 'Financial technology', headline: 'Software developer and payments founder', place: 'St. Louis, Missouri', caption: 'Status updates and card readers',
      about: 'This programmer grew up fascinated by how dispatchers tracked vehicles across a city. Short updates from ordinary people became the basis of a social network. A second company turned a smartphone into a credit card terminal, and for several years the same founder ran both businesses.',
      notes: [
        "A teenager who wrote software to route taxis later dropped out of university and built a social network.",
        "At a podcast startup called Odeo, he pitched the short messages that would become tweets.",
        "He handed the Twitter CEO job to Evan Williams but stayed on as board chair.",
        "When he returned as Twitter CEO, he was also running the payments company Square.",
        "He sent the first tweet and later took the title Block Head at the company once called Square.",
      ],
      hint: 'The person who sent the first tweet eventually took the job title “Block Head.”', primary: 'Block',
    },
  },
]
