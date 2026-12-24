// Public LinkedIn snapshots. asOf records the approximate month indexed. See network-sources.md.
const profile = (slug, followers, connections, location, asOf) => {
  const url = 'https://www.linkedin.com/in/' + slug
  return { url, followers, connections, location, asOf, source: url }
}
const unavailable = () => ({
  url: null,
  followers: null,
  connections: null,
  location: null,
  asOf: null,
  source: null,
})

export default {
  'jamie-dimon': profile('jamiedimon', '2M', null, 'New York, New York, United States', 'Sep 2026'),
  'jane-fraser': profile(
    'jane-fraser-dbe-3292068',
    '488K',
    '500+',
    'New York, New York, United States',
    'Sep 2026',
  ),
  'david-solomon': profile('david-m-solomon', '1M', '500+', 'New York, New York, United States', 'Sep 2026'),
  'larry-fink': profile('laurencefink', '1M', '2', 'New York, New York, United States', 'Sep 2026'),
  'david-rubenstein': profile('david-m-rubenstein', '33K', null, 'Washington DC-Baltimore Area', 'Oct 2026'),
  'reid-hoffman': profile('reidhoffman', '3M', '500+', 'United States', 'Oct 2026'),
  'sallie-krawcheck': profile(
    'salliekrawcheck',
    '3M',
    '500+',
    'New York, New York, United States',
    'Sep 2026',
  ),
  'warren-buffett': unavailable(),
  'abigail-johnson': unavailable(),
  'ray-dalio': profile('raydalio', '3M', '8', 'Westport, Connecticut, United States', 'Sep 2026'),
  'marc-andreessen': unavailable(),
  'peter-thiel': profile('peterthiel', '95K', '114', 'San Francisco, California, United States', 'Sep 2026'),
  'michael-bloomberg': profile(
    'mikebloomberg',
    '3M',
    '500+',
    'New York, New York, United States',
    'Oct 2026',
  ),
  'cathie-wood': profile(
    'catherinedwood',
    '56K',
    '500+',
    'St. Petersburg, Florida, United States',
    'Sep 2026',
  ),
}
