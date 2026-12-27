import leadersAndAthletes from './leaders-sport.mjs'
import entertainers from './stars.mjs'

// The first seven retain their original order for replaying saved final choices.
const profiles = new Map([...leadersAndAthletes, ...entertainers].map((p) => [p.id, p]))
export default [
  'barack-obama',
  'simone-biles',
  'taylor-swift',
  'john-kennedy',
  'oprah-winfrey',
  'michael-jordan',
  'dwayne-johnson',
  'beyonce',
  'lionel-messi',
  'emma-watson',
  'nelson-mandela',
  'adele',
  'lebron-james',
  'steven-spielberg',
  'michelle-obama',
  'elvis-presley',
  'serena-williams',
  'tom-hanks',
  'malala-yousafzai',
  'lady-gaga',
  'cristiano-ronaldo',
  'zendaya',
  'jimmy-carter',
  'rihanna',
  'usain-bolt',
  'leonardo-dicaprio',
  'bill-clinton',
  'ariana-grande',
  'ronald-reagan',
  'dolly-parton',
].map((id) => profiles.get(id))
