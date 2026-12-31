// Flotzman against Mega-Flotz: drink cola -> get the superpower -> burp the villain into space.
const COLA_MAX = 8;
const villain = $('#villain'), act = $('#actBtn');

const COLA = `<svg viewBox="0 0 60 130" aria-hidden="true"><path fill="#5a2a1c" stroke="${INK}" stroke-width="5" stroke-linejoin="round" d="M22 18 H38 V38 Q52 52 50 72 V116 Q50 124 42 124 H18 Q10 124 10 116 V72 Q8 52 22 38 Z"/><rect x="20" y="5" width="20" height="14" rx="4" fill="#f2583e" stroke="${INK}" stroke-width="5"/><path fill="#f2583e" d="M12.500 66 H47.500 V98 H12.500 Z"/><text x="30" y="87" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">COLA</text></svg>`;

villain.innerHTML = `<svg viewBox="0 0 400 400" aria-hidden="true">
  <path fill="#7a3fa0" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M120 130 Q30 250 40 372 L92 340 L140 384 L200 346 L260 384 L308 340 L360 372 Q370 250 280 130 Z"/>
  <path fill="#a5d44f" stroke="${INK}" stroke-width="8" stroke-linejoin="round" d="M96 306 C40 312 22 244 66 218 C36 168 82 116 128 130 C140 70 226 58 254 108 C306 88 358 134 336 186 C384 206 374 284 318 290 C306 338 236 344 206 316 C176 348 112 344 96 306 Z"/>
  <path fill="none" stroke="#7fb032" stroke-width="9" stroke-linecap="round" d="M88 262 q14 20 38 14 M300 158 q20 4 20 24 M150 306 q16 10 32 2"/>
  <path fill="#ffc23d" stroke="${INK}" stroke-width="7" stroke-linejoin="round" d="M136 104 L122 36 L164 66 L194 18 L224 66 L266 36 L252 104 Q194 122 136 104 Z"/>
  <text x="194" y="98" text-anchor="middle" font-size="34" font-weight="900" fill="${INK}">M</text>
  <g stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="152" cy="186" r="27" fill="#fff"/><circle cx="244" cy="186" r="27" fill="#fff"/>
    <circle cx="146" cy="191" r="7" fill="${INK}"/><circle cx="238" cy="191" r="7" fill="${INK}"/>
    <path stroke-width="13" d="M116 146 L176 168 M280 146 L220 168"/>
    <path fill="#5b2440" d="M134 236 Q198 262 262 236 Q254 296 198 298 Q142 296 134 236 Z"/>
    <path fill="#fff" stroke-width="5" d="M156 246 l12 20 l12 -15 M216 251 l12 15 l12 -20"/>
  </g></svg>`;

const TAUNTS = {
  0: 'MWA-HA-HA! I am MEGA-FLOTZ! The whole city smells like ME!',
  3: "Cola? Ha! I'm not scared of bubbles!",
  6: 'Umm… why is your belly rumbling?',
  8: 'Wait! WAIT! Let’s talk about this!',
};

function vSpot(x, y) {
  const r = villain.getBoundingClientRect();
  return [r.left + x / 400 * r.width, r.top + y / 400 * r.height];
}
const say = text => speak(vSpot(200, -20), text);
const belly = size => { hero.querySelector('.belly').style.transform = `scale(${1 + size * .55}, ${1 + size * .1})`; };

function drawBattle() {
  const full = battle.cola / COLA_MAX;
  $('#meterLabel').textContent = battle.step === 'won' ? `Victories: ${save.wins}` : 'Burp power';
  $('#meterFill').style.width = full * 100 + '%';
  $('#meterFill').classList.toggle('hot', full >= 1);
  act.className = battle.step;
  act.disabled = battle.step === 'busy';
  $('#victoryBtn').hidden = battle.step !== 'won';
  act.innerHTML = { drink: `${COLA}<span>Give him cola!</span>`, busy: '<span>…</span>', ready: '<span>BURP!</span>', won: '<span>Fight again!</span>' }[battle.step];
}

function startBattle() {
  run++; busy = false;
  clearMoves(); endParty(); clearMom();
  fx.replaceChildren();
  Sound.hush(); Sound.wake();
  battle = { cola: 0, step: 'drink' };
  $('#game').classList.add('battle');
  hero.innerHTML = heroSvg(current, save.worn);
  setFace(hero, 'wide', 'o');
  villain.hidden = false;
  villain.getAnimations().forEach(a => a.cancel());
  animate(villain, [{ transform: 'translateX(130%) rotate(20deg)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.2, 1.3, .5, 1)' });
  Sound.play('evil');
  say(TAUNTS[0]);
  drawBattle();
}
// Called whenever a normal game or the menu opens.
function clearBattle() {
  battle = null;
  $('#victoryBtn').hidden = true;
  $('#game').classList.remove('battle');
  villain.hidden = true;
}

function drink() {
  battle.cola++;
  Sound.play('gulp');
  const b = act.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top, [mx, my] = spot(300, 275);
  spawn('cola', x, y, '', [{ transform: 'scale(.7)' }, { transform: `translate(${mx - x}px, ${my - y}px) rotate(200deg)`, offset: .55 }, { transform: `translate(${mx - x}px, ${my - y}px) rotate(200deg) scale(.2)`, opacity: 0 }], 520).innerHTML = COLA;
  setFace(hero, 'happy', 'o');
  belly(battle.cola / COLA_MAX);
  if (TAUNTS[battle.cola]) say(TAUNTS[battle.cola]);
  if (battle.cola < COLA_MAX) return drawBattle();

  battle.step = 'busy'; drawBattle();
  const mine = run;
  perform(async c => {
    c.face('wide', 'puffed'); Sound.play('rumble');
    await c.move([{ transform: 'none' }, { transform: 'translateX(-1.5%)' }, { transform: 'translateX(1.5%)' }, { transform: 'none' }], { duration: 120, iterations: 8 });
    hero.firstElementChild.classList.add('super');
    Sound.play('tada'); word('FLOTZMAN!'); burst(...spot(300, 300), 26, 1);
    await c.move([{ transform: 'none' }, { transform: 'translateY(-14%) scale(1.08)' }, { transform: 'none' }], 600);
  }).then(() => {
    if (mine !== run) return;
    setFace(hero, 'wide', 'puffed');
    battle.step = 'ready'; drawBattle();
  });
}

function superBurp() {
  battle.step = 'busy'; drawBattle();
  const mine = run;
  perform(async c => {
    c.face('squeeze', 'puffed');
    await c.head([{ transform: 'none' }, { transform: 'rotate(-12deg) translateY(-10px)' }], 500);
    Sound.play('megaburp'); c.face('squeeze', 'big'); word('BUUUUURP!!!');
    const [x, y] = spot(320, 280), [vx, vy] = vSpot(200, 200);
    for (let i = 0; i < 10; i++) spawn('ring', x, y, '', [{ transform: 'scale(.15)', opacity: 1 }, { transform: `translate(${vx - x}px, ${vy - y}px) scale(1.5)`, opacity: .2 }], { duration: 650, delay: i * 130, easing: 'linear' });
    animate($('#stage'), [{ transform: 'none' }, { transform: 'translate(-6px, 4px)' }, { transform: 'translate(6px, -4px)' }, { transform: 'none' }], { duration: 160, iterations: 10 });
    animate(hero.querySelector('.belly'), [{}, { transform: 'none' }], { duration: 1500, fill: 'forwards' });
    animate(villain, [{ transform: 'none' }, { transform: 'rotate(-9deg) skewX(-14deg)' }, { transform: 'rotate(9deg) skewX(-22deg)' }, { transform: 'none' }], { duration: 300, iterations: 5 });
    await c.wait(1500);
    belly(0);
    Sound.play('deflate'); say('I should have brought a naaaapkiiin!');
    const fly = villain.animate([{ transform: 'none' }, { transform: 'translate(-30%, -40%) rotate(400deg) scale(.7)' }, { transform: 'translate(60%, -260%) rotate(1300deg) scale(.08)' }], { duration: 1500, easing: 'ease-in', fill: 'forwards' });
    await c.wait(1500);
    villain.hidden = true; fly.cancel();
    Sound.play('party'); c.face('happy', 'grin');
    word('FLOTZMAN WINS!'); burst(innerWidth / 2, innerHeight / 3, 40, 1.4);
    for (let i = 0; i < 3; i++) await c.move([{ transform: 'none' }, { transform: `translateY(-14%) rotate(${i % 2 ? 8 : -8}deg)` }, { transform: 'none' }], 480);
    // Mom runs in where the villain was.
    momEl.innerHTML = heroSvg('mom');
    setFace(momEl, 'happy', 'big');
    momEl.hidden = false;
    animate(momEl, [{ transform: 'translateX(130%)' }, { transform: 'translateX(-4%) rotate(-4deg)', offset: .75 }, { transform: 'none' }], 700);
    await c.wait(700);
    Sound.play('tada');
    for (let i = 0; i < 6; i++) spawn('emoji', ...momSpot(rnd(200, 400), 150), '💛', [{ transform: 'scale(.2)', opacity: 1 }, { transform: `translate(${rnd(-10, 10)}vmin, -24vmin) scale(.9)`, opacity: 0 }], { duration: 1200, delay: i * 110 });
    speak(momSpot(300, -50), "Thank you for saving me! You didn't let me choke on that stink!");
    animate(momEl, [{ transform: 'none' }, { transform: 'translateY(-9%) rotate(3deg)' }, { transform: 'none' }], { duration: 420, iterations: 4 });
    await c.wait(1800);
    setFace(momEl, 'wink', 'grin');
  }).then(() => {
    if (mine !== run) return;
    setFace(hero, 'happy', 'grin');
    save.wins++; store();
    battle.step = 'won'; drawBattle();
  });
}

act.onclick = () => {
  Sound.wake();
  if (battle) ({ drink, ready: superBurp, won: startBattle }[battle.step] || (() => {}))();
};
$('#fightBtn').onclick = startBattle;
$('#homeBtn').onclick = () => {
  if (!battle && !momScene) return home();
  Sound.hush(); fx.replaceChildren();
  open(current);
};
