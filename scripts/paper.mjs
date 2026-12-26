import sharp from 'sharp'
// A small repeating field of independently seeded pulp fibres.
let seed = 1929
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647
const sheet = new Uint8Array(240 * 240)
for(let i=0;i<sheet.length;i++) sheet[i]=rnd()<.13 ? 150+rnd()*85:220+rnd()*35
await sharp(sheet,{raw:{width:240,height:240,channels:1}}).webp({quality:84}).toFile('public/assets/print.webp')
