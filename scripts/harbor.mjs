// Two original screen prints. Bake the hatching into small static plates once.
// Dates, the ferry and the portrait stay separate, driven by the active clue.
import sharp from 'sharp'
const repeat = (n, draw) => Array.from({length:n}, (_,i) => draw(i)).join('')
const palette = {
  finance:['#67bfe0','#fff4c9','#ffe798','#95c1bc','#518d99','#225873','#142f50','#40a5bd','#1b5681','#ffd474','#f76b35'],
  famous:['#b796cd','#ffebbb','#ffab74','#d1848b','#97648a','#513c70','#24274e','#9174a2','#393468','#ffbc50','#f55348'],
}
for(const [mode,colors] of Object.entries(palette)) {
 const [sky,cream,haze,ridge,middle,shade,ink,sea,deep,light,red]=colors
 const stage = mode==='famous'
 let seed=123
 const rnd = n => ((seed=seed*16807%2147483647)/2147483647)*n
 const path = (d,c,attr='')=>`<path d="${d}" fill="${c}" ${attr}/>`
 const rect = (x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
 const circle = (x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const group=(x,y,s,items)=>`<g transform="translate(${x} ${y}) scale(${s})">${items}</g>`
 const pine=(x,y,s,c)=>group(x,y,s,
    path('M0 0L-2 -11L-15 -9L-9 -20L-14 -18L-7 -30L-12 -28L-4 -44L-8 -42L0 -65L5 -45L3 -46L11 -31L6 -33L13 -18L9 -21L16 -8L2 -10L2 0Z',c))
 const boat=(x,y,s)=>group(x,y,s,
    path('M-24 -6H23L14 0H-18Z M-2 -65H0V-5H-2Z',ink)+path('M-4 -60V-9H-21Q-8 -29 -4 -60M2 -52V-9H21Z','#fff8da')+path('M2 -44V-36L12 -13H16Z',red)+path('M0 4H30L0 6H-20Z',cream))
 const sunX=stage?676:717
 const sunY=stage?89:81
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 250" width="1920" height="400">
 <defs>
 <linearGradient id="sky" x2="0.08" y2="1"><stop stop-color="${sky}"/><stop offset=".63" stop-color="${haze}"/><stop offset="1" stop-color="${cream}"/></linearGradient>
 <linearGradient id="shore" x2="0" y2="1"><stop stop-color="${sea}"/><stop offset="1" stop-color="${deep}"/></linearGradient>
 <radialGradient id="air"><stop stop-color="${cream}"/><stop offset="1" stop-color="${cream}" stop-opacity="0"/></radialGradient>
 <pattern id="etch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="${ink}" stroke-width=".65" opacity=".42"/></pattern>
 </defs>`+
 rect(0,0,1200,250,'url(#sky)')+
 '<ellipse cx="320" cy="60" rx="402" ry="204" fill="url(#air)"/>'+
 group(sunX,sunY,1,repeat(78,i=>path('M-1 -58L-2.3 -198H2Z',cream,`opacity=".15" transform="rotate(${i*360/78})"`))+
 circle(0,0,56,'#ffef9a')+circle(0,0,52,stage?'#ffdf6b':'#ffcd55'))+
 repeat(35,()=>{const x=rnd(1250)-50,y=rnd(105);return path(`M${x} ${y}l${rnd(70)} -1l${rnd(135)} 2l-${rnd(120)+40} 1Z`,cream,'opacity=".53"')})+
 // Streamers of cloud and a flock of gulls
 [[-59,45,1.3],[409,37,.87],[732,62,1.18],[900,18,.55],[1100,35,1.3],[546,100,.49]].map(([x,y,s])=>group(x,y,s,
   path('M-32 2Q-3 0 5 -1Q12 -8 28 -6Q35 -19 49 -16Q62 -27 76 -24Q89 -23 93 -12Q102 -16 111 -7Q128 -9 134 -3L224 2L87 3L36 4Z','#fff8df')+
   path('M-4 6H156L115 8H31ZM76 12H212L191 13H104Z',cream))).join('')+
 [[531,53,1.3],[562,73,.74],[587,34,.86],[488,84,.57],[808,75,.52],[786,67,.65]].map(([x,y,s])=>group(x,y,s,path('M-12 -3Q-5 -5 0 0Q3 -6 13 -6Q5 -4 0 3Q-4 -2 -12 -3',ink))).join('')+
 path('M0 53L164 127L264 140L407 134L444 112L465 121L483 112L510 116L544 99L607 120L627 116L713 142L862 89L952 123L1200 53V170H0Z',ridge)+
 path('M0 63L185 132L480 142L538 119L622 138L717 141L820 107L834 112L880 99L1200 69V165H0Z',middle)+
 path('M0 60L193 131L463 139L564 126L687 148L831 112L918 117L1200 99V163H0Z','url(#etch)')+
 rect(0,147,1200,103,'url(#shore)')+
 repeat(740,()=>{const x=rnd(1200),y=147+rnd(104),w=3+rnd(46)
   return path(`M${x} ${y}l${w} -1l${rnd(8)} 1l-${w} ${.5+rnd(2)}Z`,Math.abs(x-sunX)<(y-117)*.7?(rnd(2)>1?light:cream):[sea,deep,cream][Math.floor(rnd(2.35))],`opacity="${.25+rnd(.54)}"`)})+
 repeat(33,i=>rect(sunX-50+rnd(65),148+i*2.75,rnd(62)+7,rnd(2)+1,i%3?cream:light))+
 // The left harbor entrance
 path('M0 26L47 59L132 91L174 133L243 158L215 163L0 167Z',shade)+
 repeat(26,i=>pine(i*8,76+i*3.3,.42+rnd(.84),shade))+
 path('M0 61L137 125L236 162H0Z',ink)+
 repeat(16,i=>pine(i*8,98+i*3,.5+rnd(1.2),ink))+
 path('M0 157L217 161L273 166L0 173Z',deep)+
 boat(595,149,.43)+boat(786,156,.68)+boat(826,150,.36)+
 // Far shore and jetty
 path('M842 142L883 131L922 115L973 118L1021 91L1111 84L1200 23V161L960 150Z',shade)+
 repeat(38,i=>pine(870+i*9,140-i*.72,.32+rnd(.43),shade))+
 repeat(15,i=>pine(1100+i*8,124-i*1.6,.8+rnd(1.2),ink))+
 path('M815 156L903 130L1200 93V172L1010 155Z',ink)+
 group(879,143,.86,
   path('M-20 0L-11 -70H11L19 0Z','#fff6d5')+path('M0 -70H12L19 0H4Z',middle)+
   path('M-17 -19L-14 -39H15L17 -19Z M-13 -56L-12 -67H11L14 -56Z',red)+
   path('M-18 -86L0 -99L18 -86Z M-16 -75H17V-69H-16Z M-3 0V-14H4V0Z',ink)+rect(-12,-86,24,13,ink)+rect(-9,-84,17,9,light)+rect(-2,-85,2,10,ink)+rect(0,-106,1.5,10,ink)+circle(1,-108,2.6,red))+
 group(941,130,1,stage?
  // Open-air concert shell, flags and spotlights
  path('M5 0Q24 -172 164 0Z',red)+path('M11 0Q23 -149 170 0Z',cream)+path('M16 0Q30 -133 173 0Z',ink)+
  repeat(7,i=>path(`M${21+5*i} 0Q${37+i*3} ${-115+i*13} ${163-i*10} 0`,'none',`stroke="${i%2?red:light}" stroke-width="3"`))+
  repeat(3,i=>rect(182+19*i,-85+i*15,2,90-i*15,ink)+path(`M${183+19*i} ${-85+i*15}l-28 5l28 6Z`,i%2?light:red)):
  // Trading hall facade
  rect(11,-62,153,60,shade)+path('M114 -66L159 -48V-2H114Z',ink)+
  repeat(8,i=>rect(11+14*i,-60,8,57,cream)+rect(15+14*i,-57,3,54,light)+rect(9+14*i,-60,12,5,cream)+rect(9+14*i,-8,12,5,cream))+
  path('M-1 -63L65 -98L127 -63V-59H0Z',cream)+path('M12 -66L64 -93L113 -66Z',shade)+path('M24 -69L65 -89L102 -69Z',light)+
  path('M65 -98L122 -94L176 -59L128 -59Z',ink)+rect(3,-5,169,5,cream)+rect(0,0,176,5,light)+
  rect(65,-125,2,27,ink)+path('M65 -124L35 -121L47 -117L38 -112L65 -113Z',red))+
 repeat(12,i=>pine(1094+i*12,135+rnd(7),.75+rnd(.72),ink))+
 path('M845 154L957 131L1090 135L1200 116V174L1028 155Z',shade)+
 path('M864 155L991 133L1200 126V174L1031 155Z','url(#etch)')+
 repeat(19,i=>rect(1004+11*i,143,3,25,ink))+
 rect(999,141,201,5,ink)+rect(999,141,201,1.5,light)+
 repeat(14,i=>rect(1018+14*i,135,1.8,7,ink))+rect(1019,135,181,2,ink)+
 path('M1041 172L1162 161L1200 146V183L1162 180Z',ink)+
 repeat(12,i=>rect(1060+rnd(150),170+rnd(14),rnd(81),1,shade))+
 '</svg>'
 const {data,info}=await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({resolveWithObject:true})
 for(let i=0;i<data.length;i+=3){
   const grain=(rnd(1)+rnd(1)-1)*11
   for(let k=0;k<3;k++)data[i+k]=Math.max(0,Math.min(255,data[i+k]+grain))
 }
 await sharp(data,{raw:info}).resize(960,200).webp({quality:83}).toFile('public/assets/'+mode+'-harbor-phone.webp')
 await sharp(data,{raw:info}).resize(1608,335).webp({quality:82}).toFile('public/assets/'+mode+'-harbor.webp')
}
