// Flotzman and Mom. Shouting shrinks, dries and cracks him; his angry words pile up as poops around him.
// Flowers make him grow, the cracks heal into gold, and the pile turns into a garden.
const momEl = $('#mom'), shoutBtn = $('#shoutBtn'), flowerBtn = $('#flowerBtn');

// Level goes from -5 (raisin) to 5 (strong and wise).
const SIZES = [.3, .42, .55, .7, .85, 1, 1.05, 1.1, 1.16, 1.22, 1.28];
const TITLES = ['Tiny raisin', 'Dry peanut', 'Cracked cookie', 'Wilting', 'Shrinking', 'Flotzman', 'Kinder', 'Stronger', 'Real hero', 'Very wise', 'Strong AND wise!'];
const SHOUTS = ['GRRRR!', 'LEAVE ME ALONE!', "IT'S NOT FAIR!", 'BLAH BLAH BLAH!', 'AAAARGH!', '#@%$&!'];
const FLOWERS = [ANEMONE, ANEMONE, '🌼', ANEMONE, ANEMONE, '🌻'];
// Where words land around his feet: [x in hero widths, height in hero heights, in front of him?]
const SPOTS = [[-.17, -.05, 1], [.17, -.05, 1], [-.32, .02, 0], [.32, .02, 0], [-.3, -.07, 1], [.12, .07, 0], [.3, -.07, 1], [-.12, .07, 0], [-.23, .13, 0], [.23, .13, 0], [0, .19, 0], [-.12, .23, 0], [.12, .23, 0], [-.42, -.04, 1], [.42, -.04, 1]];

const CRACKS = {
  head: ['M424 236 l-28 10 l-4 18 l-24 8 l-6 18', 'M178 250 l26 4 l8 20 l22 2 l8 20', 'M322 152 l-16 20 l14 14 l-16 24'],
  body: ['M374 360 l-24 26 l14 22 l-26 28 l8 26', 'M216 512 l24 -26 l-6 -24 l26 -20 l-2 -22'],
};
const CRACK_ORDER = [['head', 0], ['body', 0], ['head', 1], ['body', 1], ['head', 2]];

function addMomParts() {
  const crack = part => CRACK_ORDER.map(([p, i], n) => p === part ? `<g class="crack" data-n="${n}"><path class="edge" d="${CRACKS[p][i]}"/><path class="core" d="${CRACKS[p][i]}"/></g>` : '').join('');
  hero.querySelector('.body').insertAdjacentHTML('beforeend', `
    <g class="muscle" fill="${HEROES.flotzman.shirt}" stroke="${INK}" stroke-width="6"><ellipse cx="206" cy="396" rx="31" ry="38" transform="rotate(20 206 396)"/><ellipse cx="394" cy="396" rx="31" ry="38" transform="rotate(-20 394 396)"/><path fill="none" stroke-width="5" stroke-linecap="round" d="M194 384 q14 -12 26 0 M380 384 q14 -12 26 0"/></g>${crack('body')}`);
  hero.querySelector('.head').insertAdjacentHTML('beforeend', `
    <g class="wrinkles" fill="none" stroke="#a5663f" stroke-width="5" stroke-linecap="round"><path d="M222 232 q20 14 42 2 M336 234 q22 12 42 -2 M254 306 q12 -8 20 2 M326 308 q8 -10 20 -2 M206 282 q8 12 22 10 M394 282 q-8 12 -22 10"/></g>
    <g class="beard" stroke="${INK}" stroke-width="6" stroke-linejoin="round" fill="#fff"><path d="M182 250 Q200 306 254 302 Q300 322 346 302 Q400 306 418 250 Q440 390 374 428 Q350 492 300 514 Q250 492 226 428 Q160 390 182 250 Z"/><path fill="none" stroke="#cfd6e4" stroke-linecap="round" d="M250 340 q4 50 26 90 M300 350 v110 M350 340 q-4 50 -26 90"/><path stroke-width="5" d="M212 166 q30 -20 62 -2 q-28 0 -62 2 Z M388 166 q-30 -20 -62 -2 q28 0 62 2 Z"/></g>${crack('head')}`);
}

function momSpot(x, y) {
  const r = momEl.getBoundingClientRect(), k = MOM.scale;
  return [r.left + (300 + (x - 300) * k) / 600 * r.width, r.top + (y * k + MOM.lift) / 520 * r.height];
}

function momFace() {
  const l = momScene.level;
  if (l < 0 && momScene.kind) setFace(momEl, 'open', 'smile');
  else if (l <= -3) setFace(momEl, 'sad', 'sad');
  else if (l < 0) setFace(momEl, 'open', 'sad');
  else if (l === 0) setFace(momEl, 'open', 'smile');
  else setFace(momEl, l === 5 ? 'happy' : 'wink', l > 1 ? 'grin' : 'smile'); // her famous wink
}
function sonFace() {
  const l = momScene.level;
  if (l < 0 && momScene.kind) setFace(hero, 'open', 'smile');
  else if (l <= -4) setFace(hero, 'wide', 'sad');
  else if (l < 0) setFace(hero, 'angry', 'sad');
  else if (l === 0) setFace(hero, 'open', 'sleep');
  else setFace(hero, 'happy', l > 2 ? 'grin' : 'smile');
}

function drawLevel() {
  const l = momScene.level, bad = Math.max(0, -l), svg = hero.firstElementChild;
  hero.style.transform = `scale(${SIZES[l + 5]})`;
  hero.style.filter = l < 0 ? `sepia(${bad * .13}) saturate(${1 - bad * .02}) brightness(${1 - bad * .04})`
    : l === 5 ? 'drop-shadow(0 0 22px #ffe27a)' : '';
  hero.querySelectorAll('.crack').forEach(c => {
    const n = +c.dataset.n;
    c.style.display = n < momScene.scars ? 'inline' : 'none';
    c.classList.toggle('gold', n >= bad);
  });
  svg.classList.toggle('dry', l <= -4);
  svg.classList.toggle('strong', l >= 2);
  svg.classList.toggle('caped', l >= 3);
  svg.classList.toggle('wise', l >= 4);
  $('.scenery').style.filter = l < 0 ? `saturate(${1 - bad * .18}) brightness(${1 - bad * .06})` : l > 0 ? `saturate(${1 + l * .07}) brightness(${1 + l * .05})` : '';
  $('#meterLabel').textContent = TITLES[l + 5];
  $('#meterFill').style.width = (l + 5) * 10 + '%';
  $('#meterFill').classList.toggle('hot', l < 0);
  flowerBtn.classList.toggle('hint', l <= -4);
  momFace(); sonFace();
}

// One place in the pile: nothing, a poop or a flower.
function plant(i, what) {
  let el = momScene.spots[i];
  if (!el) {
    const [dx, up, front] = SPOTS[i], stage = $('#stage'), w = hero.offsetWidth, h = hero.offsetHeight;
    el = momScene.spots[i] = document.createElement('div');
    el.className = 'plot' + (front ? ' front' : '');
    el.style.left = (hero.offsetLeft + w / 2 + dx * w) / stage.offsetWidth * 100 + '%';
    el.style.bottom = up * h / stage.offsetHeight * 100 + '%';
    stage.append(el);
  }
  el.dataset.what = what;
  el.innerHTML = what === 'poop' ? '💩' : FLOWERS[i % FLOWERS.length];
  animate(el, what === 'poop'
    ? [{ transform: 'translate(-50%, -30vh) scale(.5)' }, { transform: 'translate(-50%, 0) scale(1.2, .7)', offset: .8 }, { transform: 'translate(-50%, 0)' }]
    : [{ transform: 'translate(-50%, 20%) scale(.1)' }, { transform: 'translate(-50%, 0) scale(1.35)', offset: .7 }, { transform: 'translate(-50%, 0)' }], 420);
}
function change(count, what) {
  const all = SPOTS.map((_, i) => i), is = i => momScene.spots[i]?.dataset.what;
  // Poops take free places first, then trample the garden. Flowers grow out of the poops first.
  const order = what === 'poop' ? [...all.filter(i => !is(i)), ...all.filter(i => is(i) === 'flower')]
    : [...all.filter(i => is(i) === 'poop'), ...all.filter(i => !is(i))];
  order.slice(0, count).forEach(i => plant(i, what));
}

function startMom(afterVictory) {
  run++; busy = false;
  clearMoves(); endParty(); clearBattle(); clearMom();
  fx.replaceChildren();
  Sound.hush(); Sound.wake();
  momScene = { level: 0, scars: 0, spots: [], sorry: false, kind: false, shouts: 0 };
  $('#game').classList.add('with-mom');
  hero.innerHTML = heroSvg(current, save.worn);
  addMomParts();
  momEl.innerHTML = heroSvg('mom');
  momEl.hidden = false;
  drawLevel();
  if (afterVictory) {
    speak(spot(300, 0), 'I beat Mega-Flotz! And now, the most important thing…');
    perform(c => c.wait(2200)).then(() => { if (momScene && momScene.level === 0) giveFlowers(); });
    sonFace();
  }
}
function clearMom() {
  momScene?.spots.forEach(el => el.remove());
  momScene = null;
  $('#game').classList.remove('with-mom');
  hero.style.transform = hero.style.filter = momEl.style.transform = $('.scenery').style.filter = '';
  momEl.hidden = true;
}
// Runs one action, then puts the right faces back.
function act2(job) {
  const mine = run;
  perform(job).then(() => { if (mine === run) { momFace(); sonFace(); } });
}

function shout() {
  if (busy) return;
  const from = momScene.level, tiny = from <= -4;
  momEl.style.transform = '';
  momScene.kind = false;
  Sound.play('shout', Math.max(0, -from));
  if (from === -5) { // no voice left
    speak(spot(300, 0), 'meep…');
    return act2(async c => { c.face('squeeze', 'big'); await c.wait(500); });
  }
  act2(async c => {
    c.face('angry', 'big');
    const [x, y] = spot(330, 270), [mx, my] = momSpot(300, 250), dx = (mx - x) * .5, dy = Math.min(0, (my - y) * .5) - 20;
    const cloud = spawn('angry', x, y, SHOUTS[momScene.shouts++ % SHOUTS.length], [
      { transform: 'scale(.2)', opacity: 0 }, { transform: `translate(${dx}px, ${dy}px) scale(1)`, opacity: 1, offset: .45, easing: 'ease-in' },
      { transform: `translate(${dx * .9}px, ${dy}px) scale(1) rotate(-12deg)`, offset: .6 }, { transform: 'scale(.35) rotate(-300deg)', opacity: 1 }], 1150);
    if (tiny) cloud.style.fontSize = '1em';
    await c.wait(1100);
    // The words come back and hit him.
    Sound.play('crack');
    momScene.level--;
    momScene.scars = Math.max(momScene.scars, -momScene.level);
    drawLevel();
    c.face('dizzy', 'o');
    change(3, 'poop'); Sound.play('plop');
    await c.move([{ transform: 'none' }, { transform: 'translateX(-4%) rotate(-5deg)' }, { transform: 'translateX(3%) rotate(4deg)' }, { transform: 'none' }], 450);
    await c.wait(250);
    if (momScene.level === -3) speak(momSpot(300, 0), 'Ouch, that hurts you too. I still love you.');
    if (momScene.level === -5) speak(spot(300, 0), 'Oh no… these are all MY words?');
  });
}

function giveFlowers() {
  if (busy) return;
  act2(async c => {
    momScene.kind = true;
    c.face('open', 'smile');
    if (momScene.level < 0 && !momScene.sorry) { momScene.sorry = true; speak(spot(300, 0), "I'm sorry, Mom."); }
    const [x, y] = spot(420, 440), [mx, my] = momSpot(230, 420);
    spawn('emoji', x, y, '💐', [{ transform: 'scale(.3)' }, { transform: `translate(${(mx - x) / 2}px, ${(my - y) / 2 - 90}px) scale(1.4)`, offset: .5 }, { transform: `translate(${mx - x}px, ${my - y}px) scale(1.1)` }], 800);
    Sound.play('magic');
    await c.wait(800);
    for (let i = 0; i < 5; i++) spawn('emoji', ...momSpot(rnd(200, 400), 150), '💛', [{ transform: 'scale(.2)', opacity: 1 }, { transform: `translate(${rnd(-8, 8)}vmin, -22vmin) scale(.8)`, opacity: 0 }], { duration: 1100, delay: i * 90 });
    const before = momScene.level;
    if (before < 5) momScene.level++;
    if (momScene.level >= 0) momScene.sorry = false;
    change(momScene.level === 5 ? SPOTS.length : 3, 'flower');
    drawLevel(); c.face('happy', 'grin');
    Sound.play(before === 5 ? 'pop' : 'boing');
    await c.squash([{ transform: 'none' }, { transform: 'scale(.92, 1.1)' }, { transform: 'scale(1.05, .95)' }, { transform: 'none' }], 600);
    if (before === 4) await hug(c);
  });
}
async function hug(c) {
  const a = hero.getBoundingClientRect(), b = momEl.getBoundingClientRect();
  const x = a.left + a.width * .8;
  momEl.style.transform = `translateX(${x - b.left - b.width / 2}px)`;
  await c.wait(600);
  Sound.play('party'); word('HUG!'); burst(innerWidth / 2, innerHeight / 3, 36, 1.3);
  for (let i = 0; i < 6; i++) spawn('emoji', rnd(.1, .9) * innerWidth, innerHeight * .7, '🦋', [{ transform: 'scale(.6)', opacity: 0 }, { opacity: 1, offset: .2, transform: `translate(${rnd(-10, 10)}vw, -15vh)` }, { transform: `translate(${rnd(-25, 25)}vw, -75vh)`, opacity: 0 }], { duration: rnd(2500, 4000), delay: i * 150 });
  await c.move([{ transform: 'none' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'none' }], 1300);
  speak([x, momSpot(300, -10)[1]], 'You are my hero!');
  await c.wait(1200);
}

shoutBtn.onclick = () => { Sound.wake(); if (momScene) shout(); };
flowerBtn.onclick = () => { Sound.wake(); if (momScene) giveFlowers(); };
$('#momBtn').onclick = () => startMom(false);
$('#victoryBtn').onclick = () => startMom(true);
