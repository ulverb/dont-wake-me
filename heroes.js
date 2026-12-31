// Drawings. Every hero shares one skeleton: head centre (300,215), eyes at x 245/355, so all outfits fit everybody.
const INK = '#2b2140';

const HEROES = {
  // The kids. Looks live in these two lines plus drawKid(); `scale` sets how tall the figure is drawn.
  lili:     { kind: 'kid', who: 'sister', name: 'Liel', about: 'The dream flyer', card: '#ffd6ec', scale: .87, tall: false,
    skin: '#f8cda9', hair: '#b07c4c', hair2: '#8a5c36', shirt: '#22a7e0', trim: '#2b3f8f', pants: '#2b3f8f', shoes: '#f0609a', iris: '#6b3f22', brow: '#8a5c36',
    dreams: ['Fairy, I missed you so much! Teach me how to fly!', "Mommy, I don't want to fall out of bed like Yosi!", "Wow… I'm so strong in my sleep!"] },
  flotzman: { kind: 'kid', who: 'brother', name: 'Flotzman', about: 'His burps save the world', card: '#bfe3ff', scale: .76, tall: true,
    skin: '#fbcba6', hair: '#b78a57', hair2: '#8d6438', shirt: '#3dbd8c', trim: '#24806a', pants: '#8d9098', shoes: '#ffffff', iris: '#6f8478', brow: '#94693c', teeth: 'gap', emblem: 'F' },
  biscuit:  { kind: 'cat',   name: 'Biscuit',  about: 'A very round cat',   card: '#ffd9a0', c1: '#f39a3e', c2: '#d5702a', c3: '#ffe3bd' },
  midnight: { kind: 'cat',   name: 'Midnight', about: 'A cat full of secrets', card: '#b9c7ee', c1: '#5a5687', c2: '#3d3a66', c3: '#cfcbea' },
  lolly:    { kind: 'fairy', name: 'Lolly',    about: 'The giggle fairy',   card: '#ffc4d6', hair: '#f0609a', hair2: '#c93d79', dress: '#ffd257', wing: '#ffeef6', bun: 'heart' },
  sparky:   { kind: 'fairy', name: 'Sparky',   about: 'The oopsie fairy',   card: '#b6ecdc', hair: '#2fb7a3', hair2: '#1d8a80', dress: '#ff8f6b', wing: '#eafff8', bun: 'star' },
};

// Not in the menu: she appears in Flotzman's scene (mom.js).
// `lift` moves the drawing up so that her long legs still end on the floor.
const MOM = { kind: 'mom', scale: .68, lift: -105, skin: '#ffdac0', hair: '#c9682f', hair2: '#9d4a1e', shirt: '#3f3f49', pants: '#969aa3', shoes: '#ffffff', iris: '#7a6a45', brow: '#a9582a', teeth: 'full' };

const HEART = 'M0 34 C-46 4 -40 -36 -14 -34 C-4 -33 0 -24 0 -20 C0 -24 4 -33 14 -34 C40 -36 46 4 0 34 Z';
const STAR = 'M0 -40 L11 -14 L39 -12 L17 6 L25 34 L0 18 L-25 34 L-17 6 L-39 -12 L-11 -14 Z';

const ball = (x, y, iris) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="23" fill="#fff" stroke-width="6"/><circle cx="${x}" cy="${y + 2}" r="17" fill="${iris}" stroke="none"/><circle cx="${x}" cy="${y + 2}" r="10" fill="${INK}" stroke="none"/><circle cx="${x + 6}" cy="${y - 5}" r="5.5" fill="#fff" stroke="none"/>`;
const eyes = (y, iris, dots) => iris ? ball(245, y, iris) + ball(355, y, iris) : dots;
const TEETH = {
  full: '<path fill="#fff" stroke="none" d="M263 257 h74 q-2 11 -7 16 h-60 q-5 -5 -7 -16 Z"/>',
  gap: '<path fill="#fff" stroke="none" d="M263 257 h15 v12 h-9 q-5 -5 -6 -12 Z M281 257 h15 v15 q-8 4 -14 0 Z M305 257 h15 l-1 15 q-6 4 -14 0 Z M323 257 h14 q-1 7 -6 12 h-8 Z M278 293 v-8 h10 v11 Z M291 297 v-11 h9 v11 Z M303 297 v-11 h9 v10 Z"/>',
};
const face = ({ lashes, iris, brow, teeth }) => `
  <g class="face" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none">
    ${brow ? `<path data-brows="" stroke="${brow}" stroke-width="8" d="M220 170 q22 -13 46 -3 M380 170 q-22 -13 -46 -3"/>` : ''}
    <g data-eye="closed"><path d="M218 205 q27 24 54 0 M328 205 q27 24 54 0"/>${lashes ? '<path stroke-width="5" d="M220 210 l-9 9 M380 210 l9 9"/>' : ''}</g>
    <g data-eye="happy"><path d="M218 214 q27 -32 54 0 M328 214 q27 -32 54 0"/></g>
    <g data-eye="squeeze"><path d="M222 190 l40 16 l-40 16 M378 190 l-40 16 l40 16"/></g>
    <g data-eye="peek"><path d="M218 205 q27 24 54 0"/><ellipse cx="355" cy="203" rx="24" ry="27" fill="#fff"/><circle cx="350" cy="205" r="10" fill="${INK}"/></g>
    <g data-eye="wide"><circle cx="245" cy="200" r="30" fill="#fff"/><circle cx="355" cy="200" r="30" fill="#fff"/><circle cx="247" cy="202" r="8" fill="${INK}"/><circle cx="353" cy="202" r="8" fill="${INK}"/></g>
    <g data-eye="dizzy"><path stroke-width="6" d="M245 203 m0 0 q8 -8 12 2 q0 14 -14 13 q-18 -4 -15 -20 q8 -20 28 -14 q20 10 14 32 M355 203 m0 0 q8 -8 12 2 q0 14 -14 13 q-18 -4 -15 -20 q8 -20 28 -14 q20 10 14 32"/></g>
    <g data-eye="open">${eyes(204, iris, `<g fill="${INK}" stroke="none"><ellipse cx="245" cy="206" rx="14" ry="17"/><ellipse cx="355" cy="206" rx="14" ry="17"/></g><g fill="#fff" stroke="none"><circle cx="250" cy="199" r="5"/><circle cx="360" cy="199" r="5"/></g>`)}${iris && lashes ? '<path stroke-width="5" d="M224 196 l-11 -7 M376 196 l11 -7"/>' : ''}</g>
    <g data-eye="wink">${eyes(204, iris, '').slice(0, iris ? ball(245, 204, iris).length : 0)}<path d="M328 212 q27 -26 54 0"/></g>
    <g data-eye="sad">${eyes(210, iris, `<g fill="${INK}" stroke="none"><ellipse cx="245" cy="210" rx="14" ry="16"/><ellipse cx="355" cy="210" rx="14" ry="16"/></g>`)}<path stroke-width="6" d="M222 184 l40 -14 M378 184 l-40 -14"/><path fill="#7fd0f2" stroke-width="4" d="M236 236 q-12 20 0 24 q12 -4 0 -24 Z"/></g>
    <g data-eye="angry">${eyes(210, iris, `<g fill="${INK}" stroke="none"><circle cx="247" cy="210" r="13"/><circle cx="353" cy="210" r="13"/></g>`)}<path stroke-width="10" d="M218 176 l46 18 M382 176 l-46 18"/></g>
    <g data-mouth="smile"><path stroke-width="6" d="M268 260 q32 32 64 0"/></g>
    <g data-mouth="sad"><path stroke-width="6" d="M276 284 q24 -22 48 0"/></g>
    <g data-mouth="sleep"><path stroke-width="6" d="M286 262 q14 10 28 0"/></g>
    <g data-mouth="grin"><path fill="#a8324a" stroke-width="6" d="M258 254 h84 q-4 46 -42 46 q-38 0 -42 -46 Z"/><path fill="#ff8d9c" stroke="none" d="M276 289 q24 -20 48 0 q-10 9 -24 9 q-14 0 -24 -9 Z"/>${TEETH[teeth] || ''}</g>
    <g data-mouth="o"><ellipse fill="#a8324a" stroke-width="6" cx="300" cy="272" rx="17" ry="20"/></g>
    <g data-mouth="big"><ellipse fill="#a8324a" stroke-width="6" cx="300" cy="280" rx="44" ry="36"/><ellipse fill="#ff8d9c" stroke="none" cx="300" cy="300" rx="25" ry="12"/></g>
    <g data-mouth="puffed"><path stroke-width="6" d="M290 264 h20"/><circle cx="205" cy="256" r="28" fill="#ff9d9d" stroke="none"/><circle cx="395" cy="256" r="28" fill="#ff9d9d" stroke="none"/></g>
  </g>`;

const nose = color => `<g data-zone="nose"><circle cx="300" cy="234" r="34" fill="transparent"/>${color
  ? `<path fill="${color}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" d="M284 226 q16 -8 32 0 q-3 15 -16 20 q-13 -5 -16 -20 Z"/>`
  : `<ellipse cx="300" cy="238" rx="9" ry="6" fill="#e58a72"/>`}</g>`;

const GEAR = {
  hat:      { name: 'Party hat', at: 10, slot: 'top',  box: '225 5 150 135',
    svg: `<path fill="#3fb8c9" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M300 24 L352 122 Q300 140 248 122 Z"/><path stroke="#fff4dc" stroke-width="10" d="M279 72 l48 18 M262 102 l62 22"/><circle cx="300" cy="24" r="15" fill="#f2583e" stroke="${INK}" stroke-width="5"/>` },
  stache:   { name: 'Mustache', at: 30, slot: 'lip',  box: '215 205 170 100',
    svg: `<path fill="${INK}" d="M300 250 C282 232 252 236 244 256 C240 266 230 266 222 258 C226 288 276 292 300 264 C324 292 374 288 378 258 C370 266 360 266 356 256 C348 236 318 232 300 250 Z"/>` },
  undies:   { name: 'Undies hat', at: 60, slot: 'top', box: '190 45 220 130',
    svg: `<path fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M200 62 Q300 44 400 62 L402 96 Q352 104 330 154 Q300 164 270 154 Q248 104 198 96 Z"/><path stroke="#f2583e" stroke-width="7" fill="none" d="M202 76 Q300 58 398 76"/><g fill="#f0609a"><path transform="translate(262 100) scale(.32)" d="${HEART}"/><path transform="translate(338 100) scale(.32)" d="${HEART}"/><path transform="translate(300 126) scale(.32)" d="${HEART}"/></g>` },
  shades:   { name: 'Cool shades', at: 100, slot: 'eyes', box: '185 140 230 130',
    svg: `<path fill="none" stroke="${INK}" stroke-width="10" d="M278 196 q22 -14 44 0 M206 190 l-28 -8 M394 190 l28 -8"/><path fill="${INK}" d="M203 178 h80 q2 56 -38 56 q-42 0 -42 -56 Z M317 178 h80 q0 56 -42 56 q-40 0 -38 -56 Z"/><path stroke="#8fd8f0" stroke-width="7" stroke-linecap="round" d="M220 208 l18 -18 M334 208 l18 -18"/>` },
  bow:      { name: 'Fancy bow', at: 150, slot: 'neck', box: '215 285 170 100',
    svg: `<path fill="#f2583e" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M300 334 L232 300 Q222 334 232 368 Z M300 334 L368 300 Q378 334 368 368 Z"/><circle cx="300" cy="334" r="17" fill="#ffc23d" stroke="${INK}" stroke-width="6"/>` },
  crown:    { name: 'Royal crown', at: 200, slot: 'top', box: '215 25 170 120',
    svg: `<path fill="#ffc23d" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M232 126 L222 52 L262 88 L300 36 L338 88 L378 52 L368 126 Q300 142 232 126 Z"/><circle cx="300" cy="106" r="10" fill="#f0609a"/><circle cx="259" cy="107" r="7" fill="#3fb8c9"/><circle cx="341" cy="107" r="7" fill="#3fb8c9"/>` },
};
// Kids wear a diaper on the head instead of the undies.
const DIAPER = { name: 'Diaper hat', svg: `<path fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M192 74 Q300 42 408 74 L404 116 Q362 116 346 152 Q300 172 254 152 Q238 116 196 116 Z"/><path fill="none" stroke="#c9e6f5" stroke-width="6" stroke-linecap="round" d="M214 122 Q246 126 262 150 M386 122 Q354 126 338 150"/><path fill="#8fd8f0" stroke="${INK}" stroke-width="5" stroke-linejoin="round" d="M196 78 l40 -10 v26 l-40 8 Z M404 78 l-40 -10 v26 l40 8 Z"/><path transform="translate(300 100) scale(.5)" d="${HEART}" fill="#ffb3c7"/>` };
const gearFor = (id, heroId) => id === 'undies' && HEROES[heroId]?.kind === 'kid' ? { ...GEAR.undies, ...DIAPER } : GEAR[id];

function drawCat(h) {
  const ear = `<path fill="${h.c1}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M172 190 L176 66 Q236 76 278 128 Z"/><path fill="#ff9fae" d="M192 150 L194 94 Q226 104 246 128 Z"/>`;
  return {
    back: `<g class="tail"><path fill="none" stroke="${INK}" stroke-width="50" stroke-linecap="round" d="M470 440 C590 440 600 320 540 300"/><path fill="none" stroke="${h.c2}" stroke-width="37" stroke-linecap="round" d="M470 440 C590 440 600 320 540 300"/></g>`,
    body: `<ellipse cx="300" cy="384" rx="216" ry="126" fill="${h.c1}" stroke="${INK}" stroke-width="7"/>
      <path stroke="${h.c2}" stroke-width="15" stroke-linecap="round" fill="none" d="M112 350 q26 6 40 28 M104 396 q24 0 38 16 M488 350 q-26 6 -40 28 M496 396 q-24 0 -38 16"/>
      <ellipse cx="300" cy="420" rx="124" ry="78" fill="${h.c3}"/>
      ${[212, 388].map(x => `<ellipse cx="${x}" cy="490" rx="54" ry="27" fill="${h.c3}" stroke="${INK}" stroke-width="7"/><path stroke="${INK}" stroke-width="5" stroke-linecap="round" d="M${x - 15} 496 v14 M${x + 15} 496 v14"/>`).join('')}`,
    head: `${ear}<g transform="translate(600 0) scale(-1 1)">${ear}</g>
      <ellipse cx="300" cy="215" rx="146" ry="114" fill="${h.c1}" stroke="${INK}" stroke-width="7"/>
      <path stroke="${h.c2}" stroke-width="14" stroke-linecap="round" d="M300 118 v34 M264 124 l5 24 M336 124 l-5 24"/>
      <ellipse cx="300" cy="258" rx="62" ry="42" fill="${h.c3}"/>
      <path stroke="${INK}" stroke-width="4" stroke-linecap="round" d="M196 240 l-66 -12 M196 256 l-66 8 M404 240 l66 -12 M404 256 l66 8"/>`,
    front: nose('#ff7d92'), lashes: false,
  };
}

function drawFairy(h) {
  const skin = '#ffdcc2', shape = h.bun === 'heart' ? HEART : STAR;
  const bun = (x, r) => `<path transform="translate(${x} 112) rotate(${r}) scale(1.6)" d="${shape}" fill="${h.hair}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>`;
  const wing = `<path fill="${h.wing}" fill-opacity=".88" stroke="${INK}" stroke-width="6" d="M262 350 C190 240 60 230 52 306 C48 356 120 372 160 366 C100 384 84 452 134 456 C190 460 240 410 262 350 Z"/>`;
  return {
    back: `<g class="wing l">${wing}</g><g transform="translate(600 0) scale(-1 1)"><g class="wing l">${wing}</g></g>`,
    body: `${[258, 342].map(x => `<path stroke="${INK}" stroke-width="36" stroke-linecap="round" d="M${x} 440 v44"/><path stroke="${skin}" stroke-width="24" stroke-linecap="round" d="M${x} 440 v40"/><ellipse cx="${x}" cy="494" rx="33" ry="19" fill="${h.hair2}" stroke="${INK}" stroke-width="6"/>`).join('')}
      <path fill="${h.dress}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M256 306 H344 Q418 384 436 446 Q414 468 390 450 Q368 474 344 454 Q322 476 300 456 Q278 476 256 454 Q232 474 210 450 Q186 468 164 446 Q182 384 256 306 Z"/>
      <path transform="translate(300 398) scale(.85)" d="${shape}" fill="#fff4dc"/>
      <path fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round" d="M238 346 L190 398 M362 346 L410 398"/><path fill="none" stroke="${skin}" stroke-width="22" stroke-linecap="round" d="M238 346 L190 398 M362 346 L410 398"/>
      <path stroke="${INK}" stroke-width="9" stroke-linecap="round" d="M404 414 L470 330"/><path transform="translate(478 318) scale(.8)" d="${STAR}" fill="#ffc23d" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`,
    head: `${bun(152, -22)}${bun(448, 22)}
      <ellipse cx="300" cy="216" rx="160" ry="126" fill="${h.hair2}" stroke="${INK}" stroke-width="7"/>
      <ellipse cx="300" cy="226" rx="134" ry="106" fill="${skin}"/>
      <path fill="${h.hair}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M150 236 C136 120 226 88 300 88 C374 88 464 120 450 236 C428 206 412 184 396 158 C352 184 276 178 236 148 C218 182 178 200 150 236 Z"/>
      <circle cx="205" cy="256" r="20" fill="#ff9fae"/><circle cx="395" cy="256" r="20" fill="#ff9fae"/>`,
    front: nose(null), lashes: true,
  };
}

const limb = (d, w, c) => `<path fill="none" stroke="${INK}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/><path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const sneaker = (x, y, h) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="21" fill="${h.shoes}" stroke="${INK}" stroke-width="6"/>${h.shoes === '#ffffff' ? `<path fill="none" stroke="#a9adb8" stroke-width="5" stroke-linecap="round" d="M${x - 28} ${y + 8} h56 M${x - 10} ${y - 10} h20"/>` : ''}`;
const ear = (x, y, r, h) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="${h.skin}" stroke="${INK}" stroke-width="6"/><path fill="none" stroke="#d98f6c" stroke-width="5" stroke-linecap="round" d="M${x - 5} ${y - 9} q${x < 300 ? '-10 9 4 18' : '18 9 6 18'}"/>`;
const cheeks = (y, r, c = '#ff9f9a') => `<circle cx="210" cy="${y}" r="${r}" fill="${c}" fill-opacity=".7"/><circle cx="390" cy="${y}" r="${r}" fill="${c}" fill-opacity=".7"/>`;

// Mom: copper ponytail with a white band, cat-eye sunglasses on her head, dark tee with a golden pattern, grey trousers, belt bag.
function drawMom(h) {
  return {
    back: `<path fill="${h.hair}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M404 104 C500 84 540 190 516 288 C508 330 524 356 500 398 C490 372 480 384 462 408 C462 372 444 372 436 340 C424 290 448 220 404 170 Z"/>
      <path fill="none" stroke="${h.hair2}" stroke-width="7" stroke-linecap="round" d="M446 132 C492 170 494 240 482 330 M462 200 C472 250 458 290 462 340"/>`,
    body: `${sneaker(256, 884, h)}${sneaker(344, 884, h)}
      <path fill="${h.pants}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M234 510 H366 Q392 600 374 868 Q342 876 310 868 L300 640 L290 868 Q258 876 226 868 Q208 600 234 510 Z"/><path fill="none" stroke="#7d818b" stroke-width="5" stroke-linecap="round" d="M300 590 V636 M242 574 q14 10 20 30 M358 574 q-14 10 -20 30"/>
      ${limb('M300 320 V356', 34, h.skin)}
      ${limb('M222 384 L186 456 L178 548', 23, h.skin)}${limb('M378 384 L414 456 L422 548', 23, h.skin)}
      <path fill="${h.shirt}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M258 348 Q300 396 342 348 L380 358 L414 428 L376 446 L366 426 Q354 472 370 536 Q300 552 230 536 Q246 472 234 426 L224 446 L186 428 L220 358 Z"/>
      <path fill="none" stroke="#e2ab4b" stroke-width="5" stroke-linecap="round" d="M269 354 Q300 386 331 354"/>
      <g transform="translate(0 14)" fill="none" stroke-linecap="round"><path stroke="#d9a04a" stroke-width="7" d="M300 408 q34 6 28 40 q-6 26 -28 34 q-22 -8 -28 -34 q-6 -34 28 -40 Z"/><path stroke="#3f8fd0" stroke-width="7" d="M300 424 q16 10 6 26 q-14 10 -18 -4"/><path stroke="#d9a04a" stroke-width="5" d="M266 412 q-12 10 -6 24 M334 412 q12 10 6 24 M284 496 h32"/></g>
      <g transform="translate(0 30)"><path fill="none" stroke="${INK}" stroke-width="11" d="M232 506 Q300 522 368 506"/><path fill="#2a2a31" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M240 504 Q276 514 314 510 Q318 556 280 558 Q240 556 240 504 Z"/><path fill="none" stroke="#b9bcc6" stroke-width="5" stroke-linecap="round" d="M252 524 q24 7 50 4"/></g>`,
    head: `${ear(180, 236, 17, h)}${ear(420, 236, 17, h)}
      <path fill="${h.skin}" stroke="${INK}" stroke-width="7" d="M182 206 C182 84 418 84 418 206 C418 284 366 338 300 338 C234 338 182 284 182 206 Z"/>
      <path fill="${h.hair}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M174 236 C146 120 216 66 304 66 C396 66 450 124 428 236 C420 226 414 206 410 184 C396 150 350 132 270 122 C240 134 206 156 194 188 C190 208 184 226 174 236 Z"/>
      <path fill="none" stroke="${h.hair2}" stroke-width="6" stroke-linecap="round" d="M270 122 C300 92 350 86 400 108 M288 126 C330 112 376 120 412 152 M256 124 C232 116 206 126 186 158"/>
      <path fill="none" stroke="${h.hair}" stroke-width="7" stroke-linecap="round" d="M186 206 q-12 24 -4 48 M414 200 q14 28 4 52"/>
      <path fill="#fff" stroke="${INK}" stroke-width="6" d="M416 92 q26 8 32 40 q-10 14 -22 10 q-20 -20 -10 -50 Z"/>
      <g stroke="${INK}" stroke-linejoin="round" stroke-width="7"><path fill="none" d="M286 98 q14 -8 28 0"/><path fill="#9a4f94" d="M196 84 Q240 70 286 86 Q288 128 246 130 Q206 128 196 84 Z M404 84 Q360 70 314 86 Q312 128 354 130 Q394 128 404 84 Z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M200 82 Q240 69 280 83 M400 82 Q360 69 320 83"/></g>
      ${cheeks(262, 16)}<g fill="#dd9468"><circle cx="262" cy="244" r="3"/><circle cx="274" cy="252" r="3"/><circle cx="338" cy="244" r="3"/><circle cx="326" cy="252" r="3"/><circle cx="250" cy="254" r="3"/><circle cx="350" cy="254" r="3"/></g>`,
    front: nose(null), lashes: true,
  };
}

function drawKid(h) {
  const cape = `<path class="superOnly cape" fill="#f2583e" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M236 346 Q130 470 104 610 L176 590 L236 624 L300 594 L364 624 L424 590 L496 610 Q470 470 364 346 Z"/>`;
  const mask = '<path class="superOnly" fill="#f2583e" d="M184 176 Q300 150 416 176 Q420 236 356 240 Q318 240 300 214 Q282 240 244 240 Q180 236 184 176 Z"/>';
  // Flotzman: straight sandy hair with a messy fringe, ears that stick out, gap-toothed grin, green tee, grey trousers.
  if (h.tall) return {
    back: cape,
    body: `${limb('M264 520 V630', 44, h.pants)}${limb('M336 520 V630', 44, h.pants)}${sneaker(256, 655, h)}${sneaker(344, 655, h)}
      ${limb('M300 320 V350', 36, h.skin)}
      <g class="belly"><path fill="${h.shirt}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M226 352 Q300 372 374 352 Q394 440 386 522 Q300 536 214 522 Q206 440 226 352 Z"/>
        <path fill="none" stroke="${h.trim}" stroke-width="6" stroke-linecap="round" d="M250 362 Q300 382 350 362 M222 510 Q300 522 378 510"/>
        <path fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" d="M244 492 q-10 -22 12 -24 q14 4 6 16 M262 494 q34 6 60 -8 q24 -14 34 4 q2 14 -12 10 M350 466 q14 -10 16 -26"/>
        <path fill="#28486e" d="M262 398 l14 10 l8 -18 l14 12 l16 -14 l8 18 l18 -4 l-4 20 l14 12 l-14 12 l4 20 l-20 -2 l-10 14 l-14 -10 l-16 8 l-6 -18 l-20 0 l6 -20 l-12 -14 l16 -10 Z"/>
        <circle cx="300" cy="432" r="31" fill="#ffc23d" stroke="${INK}" stroke-width="5"/><text x="300" y="447" text-anchor="middle" font-size="42" font-weight="900" fill="${INK}">${h.emblem}</text></g>
      ${limb('M220 378 L180 486', 24, h.skin)}${limb('M380 378 L420 486', 24, h.skin)}${limb('M224 372 L208 414', 38, h.shirt)}${limb('M376 372 L392 414', 38, h.shirt)}`,
    head: `${ear(170, 226, 24, h)}${ear(430, 226, 24, h)}<path fill="${h.skin}" stroke="${INK}" stroke-width="7" d="M176 200 C176 90 424 90 424 200 C424 262 396 296 340 330 Q300 350 260 330 C204 296 176 262 176 200 Z"/>
      ${mask}
      <path fill="${h.hair}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M174 214 C136 130 176 66 262 56 L270 44 L290 54 C380 44 462 92 426 214 C420 196 414 184 404 172 Q376 158 352 138 Q348 150 336 157 Q324 150 318 142 Q312 164 290 178 Q290 162 282 146 Q264 158 236 158 Q240 150 240 142 Q212 154 194 168 Q182 190 174 214 Z"/>
      <path fill="none" stroke="${h.hair2}" stroke-width="6" stroke-linecap="round" d="M280 70 C232 78 200 104 188 146 M292 72 C268 92 252 112 250 138 M306 74 C300 100 306 122 318 134 M322 74 C350 86 376 112 392 150 M352 78 C388 92 410 118 416 150"/>${cheeks(256, 21)}`,
    front: nose(null), lashes: false,
  };
  // Liel: big forehead, round cheeks, brown eyes, chestnut hair with a tuft that always stands up, blue-and-navy top.
  return {
    back: `<path fill="${h.hair2}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M160 180 C116 300 118 400 160 432 Q190 420 210 436 H390 Q410 420 440 432 C482 400 484 300 440 180 Z"/>`,
    body: `${limb('M268 480 V556', 24, h.skin)}${limb('M332 480 V556', 24, h.skin)}${sneaker(260, 572, h)}${sneaker(340, 572, h)}
      <path fill="${h.pants}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M238 424 H362 Q398 460 410 504 Q300 532 190 504 Q202 460 238 424 Z"/><path fill="none" stroke="${h.shirt}" stroke-width="7" d="M202 490 Q300 514 398 490"/>
      <g class="belly"><path fill="${h.shirt}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M244 326 Q300 344 356 326 Q372 380 366 436 Q300 448 234 436 Q228 380 244 326 Z"/><path fill="${h.trim}" d="M239 392 q14 20 12 45 l-14 -3 q-3 -20 2 -42 Z M361 392 q-14 20 -12 45 l14 -3 q3 -20 -2 -42 Z"/><path fill="none" stroke="${h.trim}" stroke-width="9" stroke-linecap="round" d="M262 336 Q300 350 338 336"/><path transform="translate(300 394) scale(.76)" d="${STAR}" fill="#ffdf3d" stroke="#e8455a" stroke-width="8" stroke-linejoin="round"/></g>
      ${limb('M238 350 L196 430', 21, h.skin)}${limb('M362 350 L404 430', 21, h.skin)}${limb('M242 346 L226 378', 32, h.shirt)}${limb('M358 346 L374 378', 32, h.shirt)}`,
    head: `${ear(176, 236, 18, h)}${ear(424, 236, 18, h)}<path fill="${h.skin}" stroke="${INK}" stroke-width="7" d="M176 206 C176 74 424 74 424 206 C432 290 372 334 300 334 C228 334 168 290 176 206 Z"/>
      <path fill="${h.hair}" stroke="${INK}" stroke-width="6" stroke-linejoin="round" d="M158 256 C136 130 200 82 262 78 Q252 54 262 34 Q276 50 284 66 Q288 38 308 22 Q312 46 312 64 Q326 48 346 44 Q338 62 338 78 C402 86 464 134 442 256 C428 232 418 206 410 176 C390 142 350 126 316 124 C280 128 218 138 190 176 C182 206 172 232 158 256 Z"/>
      <path fill="none" stroke="${h.hair2}" stroke-width="6" stroke-linecap="round" d="M316 122 C312 104 300 92 288 86 M334 124 C366 126 404 146 422 188 M292 122 C246 122 200 142 180 186 M300 122 C262 106 226 108 196 128 M322 120 C346 102 384 110 406 130"/>${cheeks(262, 24)}`,
    front: nose(null), lashes: true,
  };
}

function heroSvg(id, worn = {}) {
  const h = id === 'mom' ? MOM : HEROES[id], p = { cat: drawCat, fairy: drawFairy, kid: drawKid, mom: drawMom }[h.kind](h), k = h.scale || 1;
  const gear = slot => `<g class="wear" data-slot="${slot}">${worn[slot] ? gearFor(worn[slot], id).svg : ''}</g>`;
  return `<svg viewBox="0 0 600 520" aria-hidden="true"><g class="squash"><g class="breath"><g transform="translate(${300 - 300 * k} ${h.lift || 0}) scale(${k})">${p.back}<g class="body">${p.body}</g>
    <g class="head">${p.head}${face({ ...h, lashes: p.lashes })}${p.front}${gear('lip')}${gear('eyes')}${gear('top')}</g>${gear('neck')}</g></g></g></svg>`;
}

function setFace(root, eye = 'closed', mouth = 'sleep') {
  root.querySelectorAll('[data-eye]').forEach(g => g.style.display = g.dataset.eye === eye ? 'inline' : 'none');
  root.querySelectorAll('[data-brows]').forEach(b => b.style.display = eye === 'angry' || eye === 'sad' ? 'none' : 'inline');
  root.querySelectorAll('[data-mouth]').forEach(g => g.style.display = g.dataset.mouth === mouth ? 'inline' : 'none');
}

const ANEMONE = `<svg viewBox="0 0 100 130" style="width:1em;height:1.3em;display:block;overflow:visible" aria-hidden="true"><path fill="none" stroke="#3f8f3a" stroke-width="8" stroke-linecap="round" d="M50 60 Q56 96 50 128 M52 108 q18 -4 26 -20 M51 116 q-18 -2 -26 -16"/><g fill="#e3262e" stroke="${INK}" stroke-width="4">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="50" cy="24" rx="17" ry="22" transform="rotate(${a} 50 46)"/>`).join('')}</g><circle cx="50" cy="46" r="15" fill="#fff" fill-opacity=".85"/><circle cx="50" cy="46" r="11" fill="${INK}"/></svg>`;
