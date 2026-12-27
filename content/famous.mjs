// A separate, shorter edition built around recognizable milestones. The opening
// year dates a school or training milestone, which need not be a graduation.
function story(id, name, aliases, field, headline, place, badge, note, school, stages) {
  const [year, org, title, first] = school
  return {
    id, name, aliases, role: headline, note,
    education: [{ year, org, title, detail: first }],
    experience: stages.map(([period, org, title, detail]) => [{ org, title, period, detail }]),
    feature: {
      field, headline, place, badge,
      notes: [first, ...stages.slice(0, 3).map(row => row[3])],
      about: stages[3][3],
    },
  }
}

export default [
  story('barack-obama', 'Barack Obama', ['Obama', 'Barack Hussein Obama', 'President Obama'],
    'Public service', '44th President of the United States', 'Chicago, Illinois', '44',
    'A summer law internship in Chicago came with an adviser named Michelle Robinson. They married three years later.',
    ['1991', 'Harvard Law School', 'Juris Doctor · Magna cum laude', 'Born in Hawaii, this future U.S. senator went to law school in Massachusetts and edited the Harvard Law Review.'],
    [
      ['1985 – 1988', 'Developing Communities Project', 'Community organizer', 'Before law school, this organizer worked with churches on Chicago’s South Side.'],
      ['1997 – 2004', 'Illinois Senate', 'State senator', 'While representing Chicago’s South Side, this state senator gave the keynote speech at the 2004 Democratic convention in Boston.'],
      ['2005 – 2008', 'U.S. Senate', 'Senator for Illinois', 'A first-term senator announced a run for the White House in Springfield, Illinois, and won in 2008.'],
      ['2009 – 2017', 'The White House', 'President of the United States', 'The first Black U.S. president served two terms with Joe Biden as vice president and signed the Affordable Care Act in 2010.'],
    ]),
  story('simone-biles', 'Simone Biles', ['Biles', 'Simone Arianne Biles'],
    'Gymnastics', 'Seven-time Olympic gold medalist', 'Texas', '7',
    'Her day care had planned a trip to a farm. Rain sent the group to a gym instead, and she came home with a letter inviting her to take classes.',
    ['2003', 'Bannon’s Gymnastix', 'Gymnastics training', 'On a day care field trip in Texas, a six-year-old started copying the gymnasts. A coach noticed.'],
    [
      ['2013', 'World Championships · Antwerp', 'All-around champion', 'At 16, this American gymnast won the world all-around title in Belgium.'],
      ['2016', 'Team USA · Rio', 'Olympic gymnast', 'Four gold medals in Rio came with a new assignment, carrying the U.S. flag at the closing ceremony.'],
      ['2021', 'Team USA · Tokyo', 'Olympic gymnast', 'After pulling out of several events in Tokyo, this gymnast returned for a bronze medal on the balance beam.'],
      ['2024', 'Team USA · Paris', 'Olympic gymnast', 'In Paris, this U.S. gymnast won the team, individual all-around and vault titles, plus silver on floor. That brought her Olympic medal total to eleven.'],
    ]),
  story('taylor-swift', 'Taylor Swift', ['Swift', 'Taylor Alison Swift'],
    'Music', 'Singer-songwriter and headliner of the Eras Tour', 'Nashville, Tennessee', '1989',
    'In Nashville in 2018, she sang her debut single “Tim McGraw” with Tim McGraw himself and Faith Hill.',
    ['2005', 'Hendersonville High School', 'Later earned a diploma through Aaron Academy in 2008', 'A childhood on a Pennsylvania Christmas tree farm came before high school near Nashville and a career writing songs.'],
    [
      ['2006', 'Big Machine Records', 'Country recording artist', 'At 16, this singer released a first album featuring “Tim McGraw,” “Teardrops on My Guitar” and “Our Song.”'],
      ['2008', 'Fearless', 'Singer-songwriter', 'The album that gave us “Love Story” and “You Belong with Me” won the Grammy for Album of the Year.'],
      ['2014', '1989', 'Pop artist', 'This singer named a pop album after her birth year. Its first single was “Shake It Off.”'],
      ['2023 – 2024', 'The Eras Tour', 'Headliner', 'The stadium show retraced a journey from country to pop. In 2024, Midnights made its songwriter the first artist to win four Album of the Year Grammys.'],
    ]),
  story('john-kennedy', 'John F. Kennedy', ['JFK', 'John Kennedy', 'John Fitzgerald Kennedy', 'Kennedy', 'President Kennedy', 'Jack Kennedy'],
    'Public service', '35th President of the United States', 'the South Pacific', '35',
    'His senior thesis became a bestseller called Why England Slept the same year he graduated from Harvard.',
    ['1940', 'Harvard University', 'Bachelor’s degree · Cum laude', 'This future president wrote a senior thesis on Britain’s preparations for World War II.'],
    [
      ['1943', 'U.S. Navy', 'Commander of PT-109', 'After a Japanese destroyer sank his patrol boat, this naval officer helped the surviving crew reach safety.'],
      ['1947 – 1953', 'U.S. House of Representatives', 'Representative for Massachusetts', 'Back from the Pacific, this Massachusetts Democrat served three terms in the House before moving to the Senate.'],
      ['1953 – 1960', 'U.S. Senate', 'Senator for Massachusetts', 'The senator who won a Pulitzer for Profiles in Courage defeated Richard Nixon in the 1960 presidential race.'],
      ['1961 – 1963', 'The White House', 'President of the United States', 'The 35th president set a goal of landing an American on the Moon before the decade was out. Lyndon Johnson succeeded him in 1963.'],
    ]),
  story('oprah-winfrey', 'Oprah Winfrey', ['Oprah', 'Winfrey', 'Oprah Gail Winfrey'],
    'Television', 'Talk show host, producer and actor', 'Nashville, Tennessee', '25',
    'Before her talk show went national, she played Sofia in The Color Purple and earned an Academy Award nomination.',
    ['1971', 'Tennessee State University', 'Speech Communication and Theatre · Graduated with high distinction in 1987', 'A Nashville radio station’s fire prevention contest helped this future talk show host get on the air.'],
    [
      ['1971', 'WVOL', 'Radio newscaster', 'A teenage newsreader in Nashville moved from radio to television while still in college.'],
      ['1976 – 1983', 'WJZ-TV', 'News anchor and talk show co-host', 'An evening news job in Baltimore led to a daytime program called People Are Talking.'],
      ['1984', 'WLS-TV', 'Host of A.M. Chicago', 'This host took over a struggling Chicago morning show. It soon carried her own name.'],
      ['1986 – 2011', 'National syndication', 'Host and producer', 'For 25 seasons, this daytime host interviewed guests in front of a studio audience and turned book club selections into bestsellers.'],
    ]),
  story('michael-jordan', 'Michael Jordan', ['MJ', 'Jordan', 'Michael Jeffrey Jordan'],
    'Basketball', 'Six-time NBA champion with the Chicago Bulls', 'Chicago, Illinois', '23',
    'He won six NBA championships and was named Finals MVP in all six.',
    ['1982', 'UNC Chapel Hill', 'College basketball · Freshman season', 'As a freshman in North Carolina, this guard sank the jump shot that beat Georgetown for the national title.'],
    [
      ['1984 – 1993', 'Chicago Bulls', 'Shooting guard', 'Chicago picked this guard third in the 1984 NBA draft. Nine years later, the Bulls had won three straight titles.'],
      ['1994', 'Birmingham Barons', 'Outfielder', 'In the middle of a basketball career, this three-time NBA champion spent a season playing minor league baseball.'],
      ['1995 – 1998', 'Chicago Bulls', 'Shooting guard', 'Back in Chicago, this guard teamed up with Scottie Pippen for another three straight NBA championships.'],
      ['2001 – 2003', 'Washington Wizards', 'Guard', 'After six championships in Chicago and a second retirement, the five-time league MVP returned for two final seasons in Washington.'],
    ]),
  story('dwayne-johnson', 'Dwayne Johnson', ['The Rock', 'Rock', 'Dwayne The Rock Johnson', 'Johnson', 'Dwayne Douglas Johnson'],
    'Sports and film', 'WWE champion and action film star', 'Calgary, Canada', '94',
    'He played his own father, a professional wrestler, in an episode of That ’70s Show.',
    ['1995', 'University of Miami', 'Bachelor of General Studies · Hurricanes football', 'Before the wrestling ring and Hollywood, this future action star wore number 94 on Miami’s defensive line.'],
    [
      ['1995', 'Calgary Stampeders', 'Practice roster', 'After a Canadian football team cut him before he played a regular-season game, this future actor followed his father and grandfather into wrestling.'],
      ['1996', 'WWE', 'Professional wrestler', 'A debut at Survivor Series made him the first third-generation wrestler in WWE history.'],
      ['2011', 'Fast Five', 'Actor', 'The wrestler with the famous raised eyebrow joined the Fast & Furious films as a federal agent.'],
      ['2013', 'WWE', 'WWE champion', 'The star of Fast Five returned to the ring to win the WWE title from CM Punk, then faced John Cena at WrestleMania.'],
    ]),
]
