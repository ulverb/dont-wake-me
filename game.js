const $ = s => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const hero = $('#hero'), fx = $('#fx');

/* ---------- Saved progress ---------- */
const KEY = 'dont-wake-me-v1';
const fresh = () => ({ wins: 0, pokes: 0, found: [], worn: {}, muted: false });
let save = fresh();
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { /* storage is optional */ }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* storage is optional */ } };

/* ---------- Effects ---------- */
function animate(el, frames, opts) {
  const o = typeof opts === 'number' ? { duration: opts } : opts;
  const a = el.animate(frames, { easing: 'ease-in-out', ...o });
  // The timer covers browsers that pause animations while the page is hidden.
  return Promise.race([a.finished.catch(() => {}), new Promise(r => setTimeout(r, (o.duration + (o.delay || 0)) * (o.iterations || 1) + 300))]);
}
function spawn(cls, x, y, content, frames, opts) {
  const el = document.createElement('div');
  el.className = cls;
  if (content) el.textContent = content;
  fx.append(el);
  const half = el.offsetWidth / 2 + 8;
  x = Math.max(half, Math.min(innerWidth - half, x));
  y = Math.max(el.offsetHeight / 2 + 8, y);
  const at = f => ({ ...f, transform: `translate(${x}px, ${y}px) translate(-50%, -50%) ${f.transform || ''}` });
  animate(el, frames.map(at), { fill: 'both', ...(typeof opts === 'number' ? { duration: opts } : opts) }).then(() => el.remove());
  return el;
}
// A point on the hero, in drawing coordinates (600 x 520).
function spot(x, y) {
  const r = hero.getBoundingClientRect(), k = HEROES[current]?.scale || 1;
  x = 300 + (x - 300) * k; y *= k;
  return [r.left + x / 600 * r.width, r.top + y / 520 * r.height];
}
function word(text) {
  const [x, y] = spot(300 + rnd(-60, 60), 60), r = rnd(-10, 10);
  spawn('word', x, y, text, [
    { transform: `scale(.2) rotate(${r}deg)`, opacity: 0 },
    { transform: `scale(1.15) rotate(${r}deg)`, opacity: 1, offset: .2 },
    { transform: `scale(1) rotate(${r}deg)`, opacity: 1, offset: .75 },
    { transform: `translateY(-40px) scale(1) rotate(${r}deg)`, opacity: 0 }], 1300);
}
function speak([x, y], text) {
  fx.querySelectorAll('.bubble').forEach(b => b.remove());
  spawn('bubble', x, y, text, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .08 }, { transform: 'scale(1)', opacity: 1, offset: .93 }, { transform: 'scale(.9)', opacity: 0 }], 3000);
}
const COLORS = ['#ffc23d', '#f2583e', '#3fb8c9', '#f0609a', '#8fd19b', '#fff4dc'];
function burst(x, y, n, power = 1) {
  for (let i = 0; i < n; i++) {
    const dx = rnd(-1, 1) * 38 * power, dy = rnd(-34, 6) * power;
    spawn('bit', x, y, '', [{ transform: 'scale(.4)', opacity: 1 },
      { transform: `translate(${dx}vmin, ${dy}vmin) rotate(${rnd(-400, 400)}deg)`, opacity: 1, offset: .5, easing: 'ease-in' },
      { transform: `translate(${dx * 1.2}vmin, ${dy + 45}vmin) rotate(${rnd(-800, 800)}deg)`, opacity: 0 }], { duration: rnd(900, 1500), easing: 'ease-out' })
      .style.background = pick(COLORS);
  }
}
let toastTimer;
function toast(t) {
  $('#toast').textContent = t;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 1900);
}

/* ---------- Reactions ---------- */
const DREAMS = [
  'No, Mr. Toaster… five more minutes…', 'Who put a duck in my sock?', "I'm not asleep. I'm loading.",
  'One pizza for my elbow, please…', 'The moon owes me a sandwich.', 'Do not tickle the potato…',
  'My homework ate the dog…', "Shhh… the bananas can hear us.", 'I am the king of pudding…', 'Why is my nose full of Tuesday?',
];
// Kids mostly say their own lines.
const dream = () => { const own = HEROES[current]?.dreams; return pick(own && Math.random() < .75 ? own : DREAMS); };
// c = tools for the current game: c.move / c.head animate, c.wait pauses, c.face changes the face.
// They stop the reaction if the player has left the game.
const REACTIONS = [
  { id: 'honk', icon: '🤡', name: 'Honky nose', async run(c) {
    Sound.play('honk'); word('HONK!'); c.face('wide', 'o');
    await c.head([{ transform: 'none' }, { transform: 'scale(1.12, .86)' }, { transform: 'scale(.95, 1.08)' }, { transform: 'none' }], 480);
    await c.wait(250);
  } },
  { id: 'sneeze', icon: '🤧', name: 'Mega sneeze', async run(c) {
    Sound.play('achoo'); c.face('squeeze', 'o');
    await c.head([{ transform: 'none' }, { transform: 'rotate(-9deg) translateY(-14px)' }], { duration: 600, fill: 'none' });
    c.face('squeeze', 'big'); word('ACHOO!'); burst(...spot(300, 280), 14, .8);
    await c.move([{ transform: 'translateX(0)' }, { transform: 'translateX(-9%) rotate(-5deg)', offset: .2 }, { transform: 'translateX(0)' }], 700);
  } },
  { id: 'fart', icon: '💨', name: 'Bottom trumpet', async run(c) {
    Sound.play('fart'); word(pick(['PFFFT!', 'TOOT!', 'BRRRAP!'])); c.face('peek', 'sleep');
    for (let i = 0; i < 5; i++) spawn('puff', ...spot(480, 460), '', [{ transform: 'scale(.3)', opacity: .9 }, { transform: `translate(${rnd(8, 30)}vmin, ${rnd(-20, 4)}vmin) scale(${rnd(1, 2)})`, opacity: 0 }], { duration: 1100, delay: i * 90 });
    await c.move([{ transform: 'none' }, { transform: 'translate(-3%, -5%) rotate(-7deg)' }, { transform: 'translate(-3%, -4%) rotate(-5deg)' }, { transform: 'none' }], 900);
  } },
  { id: 'balloon', icon: '🎈', name: 'Balloon belly', async run(c) {
    Sound.play('inflate'); c.face('wide', 'puffed');
    await c.move([{ transform: 'none' }, { transform: 'translateY(-14%) scale(1.22, 1.16)' }], { duration: 1100, fill: 'forwards' });
    Sound.play('deflate'); word('PHWEEEE!'); c.face('squeeze', 'big');
    await c.move([{ transform: 'translateY(-14%) scale(1.22, 1.16)' }, { transform: 'translate(-40%, -30%) rotate(-200deg) scale(.8)' }, { transform: 'translate(38%, -35%) rotate(-420deg) scale(.6)' }, { transform: 'translate(-10%, -10%) rotate(-640deg) scale(.7)' }, { transform: 'rotate(-720deg)' }], 1300);
    Sound.play('thud');
  } },
  { id: 'bubble', icon: '🫧', name: 'Snot bubble', async run(c) {
    Sound.play('blow');
    spawn('snot', ...spot(345, 262), '', [{ transform: 'scale(.05)' }, { transform: 'scale(.7)', offset: .5 }, { transform: 'scale(.6)', offset: .6 }, { transform: 'scale(1.7)' }], 1150);
    await c.wait(1150);
    Sound.play('burst'); word('POP!'); c.face('wide', 'o');
    await c.squash([{ transform: 'none' }, { transform: 'scale(.92, 1.12)' }, { transform: 'none' }], 350);
    await c.wait(300);
  } },
  { id: 'spin', icon: '🌀', name: 'Tornado', async run(c) {
    Sound.play('whirl'); word('WHEEE!'); c.face('happy', 'grin');
    await c.move([{ transform: 'rotate(0)' }, { transform: 'translateY(-8%) rotate(540deg)' }, { transform: 'rotate(1080deg)' }], 1100);
    c.face('dizzy', 'sleep');
    await c.head([{ transform: 'none' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-8deg)' }, { transform: 'none' }], 800);
  } },
  { id: 'burp', icon: '🍕', name: 'Royal burp', async run(c) {
    Sound.play('burp'); c.face('closed', 'big'); word('BUUURP!');
    await c.squash([{ transform: 'none' }, { transform: 'scale(1.06, .95)' }, { transform: 'scale(1.03, .98)' }, { transform: 'none' }], 950);
    c.face('happy', 'sleep'); await c.wait(350);
  } },
  { id: 'hiccup', icon: '🐸', name: 'Hiccups', async run(c) {
    word('HIC! HIC! HIC!');
    for (let i = 0; i < 3; i++) {
      Sound.play('hic'); c.face('wide', 'o');
      await c.move([{ transform: 'none' }, { transform: 'translateY(-11%)' }, { transform: 'none' }], 240);
      c.face('closed', 'sleep'); await c.wait(200);
    }
  } },
  { id: 'jelly', icon: '🍮', name: 'Jelly mode', async run(c) {
    Sound.play('boing'); word('BOING!'); c.face('happy', 'grin');
    await c.squash([{ transform: 'none' }, { transform: 'scale(1.3, .62)' }, { transform: 'scale(.78, 1.24)' }, { transform: 'scale(1.18, .8)' }, { transform: 'scale(.9, 1.1)' }, { transform: 'scale(1.05, .95)' }, { transform: 'none' }], 1200);
  } },
  { id: 'tiny', icon: '🐜', name: 'Teeny tiny', async run(c) {
    Sound.play('squeak'); c.face('wide', 'o');
    await c.squash([{ transform: 'none' }, { transform: 'scale(.18)' }], { duration: 300, fill: 'forwards' });
    word('eep!'); await c.wait(800);
    Sound.play('boing');
    await c.squash([{ transform: 'scale(.18)' }, { transform: 'scale(1.15)' }, { transform: 'none' }], 450);
  } },
  { id: 'talk', icon: '💬', name: 'Sleep talk', async run(c) {
    Sound.play('mumble');
    spawn('bubble', ...spot(300, 40), dream(), [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .08 }, { transform: 'scale(1)', opacity: 1, offset: .93 }, { transform: 'scale(.9)', opacity: 0 }], 2600);
    for (let i = 0; i < 5; i++) { c.face('closed', i % 2 ? 'sleep' : 'o'); await c.wait(190); }
    c.face(); await c.wait(1100);
  } },
  { id: 'rocket', icon: '🚀', name: 'Rocket launch', async run(c) {
    c.face('wide', 'big');
    await c.move([{ transform: 'none' }, { transform: 'translateX(-1.5%)' }, { transform: 'translateX(1.5%)' }, { transform: 'none' }], { duration: 110, iterations: 4 });
    Sound.play('rocket'); word('3… 2… 1…'); burst(...spot(300, 500), 12, .5);
    await c.move([{ transform: 'none' }, { transform: 'translateY(-220%)' }], { duration: 750, easing: 'cubic-bezier(.6,0,1,.6)', fill: 'forwards' });
    await c.wait(350);
    await c.move([{ transform: 'translateY(-220%) rotate(180deg)' }, { transform: 'translateY(0) rotate(360deg)' }], { duration: 600, easing: 'ease-in' });
    Sound.play('thud'); c.face('dizzy', 'o');
    await c.squash([{ transform: 'scale(1.25, .6)' }, { transform: 'scale(.94, 1.08)' }, { transform: 'none' }], 450);
  } },
  { id: 'rainbow', icon: '🌈', name: 'Rainbow power', async run(c) {
    Sound.play('magic'); word('SO SHINY!'); c.face('happy', 'grin');
    await c.move([{ filter: 'hue-rotate(0deg)' }, { filter: 'hue-rotate(360deg)' }], { duration: 1700, easing: 'linear' });
  } },
  { id: 'socks', icon: '🧦', name: 'Laundry rain', async run(c) {
    Sound.play('plop'); word('LAUNDRY!'); c.face('peek', 'o');
    for (let i = 0; i < 14; i++) spawn('emoji', rnd(0, innerWidth), 0, pick(['🧦', '🩲', '🧦', '👕', '🩳']), [{ transform: 'translateY(-20vh)' }, { transform: `translateY(115vh) rotate(${rnd(-360, 360)}deg)` }], { duration: rnd(1000, 1700), delay: rnd(0, 500), easing: 'ease-in' });
    await c.wait(1500);
  } },
  { id: 'flip', icon: '🙃', name: 'Upside down', async run(c) {
    Sound.play('whoop'); word('UMOP APISDN'); c.face('wide', 'grin');
    await c.move([{ transform: 'none' }, { transform: 'rotate(180deg)' }], { duration: 400, fill: 'forwards' });
    await c.wait(650);
    await c.move([{ transform: 'rotate(180deg)' }, { transform: 'rotate(360deg)' }], 400);
  } },
  { id: 'moo', icon: '🐮', name: 'Wrong animal', async run(c) {
    Sound.play('moo'); c.face('closed', 'big'); word('MOOOO!');
    await c.head([{ transform: 'none' }, { transform: 'rotate(-7deg) translateY(-10px)' }, { transform: 'rotate(-5deg)' }, { transform: 'none' }], 1050);
    c.face('wide', 'o'); await c.wait(550);
  } },
];

/* ---------- Game ---------- */
const WAKE_AT = 14;
let battle = null;   // see battle.js
let momScene = null; // see mom.js
let current = null, busy = false, party = false, wake = 0, last = '', lastPoke = 0;
let run = 0; // grows whenever a game starts or ends, so old reactions know to stop

function tools() {
  const mine = run, part = q => q ? hero.querySelector(q) : hero.firstElementChild;
  const guard = async p => { await p; if (mine !== run) throw 'left'; };
  const anim = q => (f, o) => guard(animate(part(q), f, o));
  return {
    move: anim(''), squash: anim('.squash'), head: anim('.head'),
    wait: ms => guard(new Promise(r => setTimeout(r, ms))),
    face: (e, m) => setFace(hero, e, m),
  };
}
function clearMoves() {
  // Leaves CSS animations (breathing) and transitions (growing) alone.
  hero.getAnimations({ subtree: true }).forEach(a => { if (!(a instanceof CSSAnimation || a instanceof CSSTransition)) a.cancel(); });
}
async function perform(job) {
  const mine = run;
  busy = true;
  try { await job(tools()); } catch (e) { if (e !== 'left') console.error(e); }
  if (mine !== run) return;
  clearMoves();
  setFace(hero);
  busy = false;
}

function choose(zone) {
  if (zone === 'nose' && last !== 'honk') return REACTIONS[0];
  const others = REACTIONS.filter(r => r.id !== last && r.id !== 'honk');
  const unseen = others.filter(r => !save.found.includes(r.id));
  return pick(unseen.length && Math.random() < .6 ? unseen : others);
}

function poke(x, y, zone) {
  Sound.wake();
  if (battle || momScene) { Sound.play('pop'); return burst(x, y, 4, .35); }
  lastPoke = Date.now();
  save.pokes++;
  $('#pokeCount').textContent = save.pokes;
  burst(x, y, party ? 14 : 4, party ? 1 : .35);
  unlock();
  store();
  if (party) return Sound.play('pop');
  wake += busy ? .25 : 1; // frantic tapping counts less, so there is time for jokes
  drawMeter();
  if (busy) {
    Sound.play('pop');
    animate(hero.querySelector('.breath'), [{ transform: 'none' }, { transform: 'scale(1.05, .93)' }, { transform: 'none' }], 160);
    return;
  }
  if (wake >= WAKE_AT) return startParty();
  const r = choose(zone);
  last = r.id;
  if (!save.found.includes(r.id)) {
    save.found.push(r.id);
    store(); drawBookCount();
    const all = save.found.length === REACTIONS.length;
    toast(all ? 'WOW! You found every silly thing!' : `${r.icon} New: ${r.name}!`);
    if (all) burst(innerWidth / 2, innerHeight / 3, 40, 1.4);
  }
  perform(r.run);
}

function startParty() {
  const mine = run;
  party = true;
  $('#game').classList.add('party');
  hero.classList.add('awake');
  $('#meterLabel').textContent = "Oops! It's a party!";
  perform(async c => {
    Sound.play('party'); word('AWAKE!!!'); c.face('wide', 'grin');
    burst(...spot(300, 250), 36, 1.4);
    for (let i = 0; i < 6; i++) {
      await c.move([{ transform: 'none' }, { transform: 'translate(-9%, -12%) rotate(-12deg)' }, { transform: 'none' }, { transform: 'translate(9%, -12%) rotate(12deg)' }, { transform: 'none' }], 1000);
      c.face('happy', 'grin');
    }
    Sound.play('yawn'); word('*yawn*'); c.face('closed', 'big');
    await c.wait(1200);
  }).then(() => { if (mine === run) endParty(); });
}
function endParty() {
  party = false; wake = 0;
  $('#game').classList.remove('party');
  hero.classList.remove('awake');
  $('#meterLabel').textContent = 'Wake-o-meter';
  drawMeter();
}
function drawMeter() {
  $('#meterFill').style.width = Math.min(100, wake / WAKE_AT * 100) + '%';
  $('#meterFill').classList.toggle('hot', wake > WAKE_AT * .65);
}
const drawBookCount = () => { $('#bookCount').textContent = `${save.found.length}/${REACTIONS.length}`; };

/* ---------- Outfits ---------- */
function unlock() {
  for (const [id, g] of Object.entries(GEAR)) if (g.at === save.pokes) {
    drawTray(id);
    toast(`You got the ${gearFor(id, current).name}! Tap it below!`);
    Sound.play('tada');
  }
}
function drawTray(newest) {
  $('#tray').replaceChildren(...Object.keys(GEAR).map(id => {
    const g = gearFor(id, current);
    const b = document.createElement('button'), open = save.pokes >= g.at, worn = save.worn[g.slot] === id;
    b.className = 'slot' + (open ? ' open' : '') + (worn ? ' worn' : '') + (newest === id ? ' new' : '');
    b.innerHTML = open ? `<svg viewBox="${g.box}" aria-hidden="true">${g.svg}</svg>` : g.at;
    b.setAttribute('aria-label', open ? g.name : `Locked until ${g.at} pokes`);
    if (open) b.setAttribute('aria-pressed', worn);
    b.onclick = () => {
      Sound.wake(); Sound.play('pop');
      if (!open) return toast(`${g.at - save.pokes} more pokes for a surprise!`);
      if (worn) delete save.worn[g.slot]; else save.worn[g.slot] = id;
      hero.querySelector(`[data-slot=${g.slot}]`).innerHTML = worn ? '' : g.svg;
      if (!worn && id === 'undies' && HEROES[current].who) {
        speak(spot(300, 0), `Mom, look! My ${HEROES[current].who} needs a new diaper!`);
      }
      store(); drawTray();
    };
    return b;
  }));
}

/* ---------- Screens ---------- */
function drawMenu() {
  $('#cards').replaceChildren(...Object.entries(HEROES).map(([id, h]) => {
    const b = document.createElement('button');
    b.className = 'card';
    b.style.setProperty('--card', h.card);
    b.innerHTML = `${heroSvg(id, save.worn)}<b>${h.name}</b><span>${h.about}</span>`;
    setFace(b);
    b.onclick = () => { Sound.wake(); Sound.play('pop'); open(id); };
    return b;
  }));
}
function open(id) {
  run++; current = id; busy = false; last = '';
  endParty(); clearBattle(); clearMom();
  $('#extras').hidden = id !== 'flotzman';
  hero.innerHTML = heroSvg(id, save.worn);
  hero.setAttribute('aria-label', `Poke ${HEROES[id].name}!`);
  setFace(hero);
  $('#game').className = 'screen ' + HEROES[id].kind;
  $('#pokeCount').textContent = save.pokes;
  drawTray(); drawBookCount();
  $('#menu').hidden = true; $('#game').hidden = false;
}
function home() {
  run++; current = null; busy = false; party = false;
  clearMoves(); clearBattle(); clearMom();
  fx.replaceChildren();
  Sound.hush();
  drawMenu();
  $('#game').hidden = true; $('#menu').hidden = false;
}

let resetArmed = false;
function drawBook() {
  const n = save.found.length, total = REACTIONS.length;
  $('#bookText').textContent = n === total ? 'You found them all. You are the Boss of Silly!' : `${total - n} silly things are still hiding. Keep poking!`;
  $('#stickers').innerHTML = REACTIONS.map(r => save.found.includes(r.id)
    ? `<div class="sticker found"><i>${r.icon}</i>${r.name}</div>` : '<div class="sticker"><i>❔</i>???</div>').join('');
  resetArmed = false;
  $('#resetBtn').textContent = 'Start over';
}
$('#bookBtn').onclick = () => { drawBook(); $('#book').hidden = false; $('#closeBook').focus({ focusVisible: false }); };
$('#closeBook').onclick = () => { $('#book').hidden = true; };
$('#book').onclick = e => { if (e.target.id === 'book') $('#book').hidden = true; };
$('#resetBtn').onclick = () => {
  if (!resetArmed) { resetArmed = true; $('#resetBtn').textContent = 'Really forget everything? Tap again'; return; }
  save = { ...fresh(), muted: save.muted };
  store(); $('#book').hidden = true; open(current);
};
function drawSound() { $('#soundBtn').setAttribute('aria-pressed', !save.muted); Sound.setMuted(save.muted); }
$('#soundBtn').onclick = () => { save.muted = !save.muted; store(); drawSound(); Sound.wake(); Sound.play('pop'); };

hero.addEventListener('pointerdown', e => poke(e.clientX, e.clientY, e.target.closest('[data-zone]')?.dataset.zone));
hero.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); poke(...spot(300, 300)); }
});
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#book').hidden = true; });
document.addEventListener('visibilitychange', () => { if (document.hidden) Sound.sleep(); else if (current) Sound.wake(); });

// Snoring, and calming down when nobody pokes.
setInterval(() => {
  if (!current || party || battle || momScene || document.hidden) return;
  if (!busy) spawn('zed', ...spot(400, 130), 'Z', [{ transform: 'scale(.4)', opacity: 0 }, { opacity: 1, offset: .3, transform: 'translate(3vmin, -5vmin) scale(.8)' }, { transform: 'translate(9vmin, -17vmin) scale(1.5) rotate(15deg)', opacity: 0 }], 2400);
  if (wake > 0 && Date.now() - lastPoke > 4000) { wake = Math.max(0, wake - 1); drawMeter(); }
}, 1300);

// On a tablet the first tap opens the game full screen, even from a plain browser tab.
document.addEventListener('pointerup', () => {
  if (document.fullscreenElement || !document.documentElement.requestFullscreen) return;
  if (!matchMedia('(pointer: coarse)').matches || matchMedia('(display-mode: fullscreen)').matches) return;
  document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
}, true);

drawMenu();
drawSound();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
