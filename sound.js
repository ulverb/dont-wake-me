// All sounds are synthesised, so there are no audio files to download.
const Sound = (() => {
  let ac, out, noiseBuf, muted = false;

  function connect() {
    out = ac.createGain();
    out.gain.value = muted ? 0 : .55;
    out.connect(ac.createDynamicsCompressor()).connect(ac.destination);
  }
  function wake() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ac = new AC();
      connect();
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }

  function env(g, t, d) {
    const n = ac.createGain();
    n.gain.setValueAtTime(.0001, t);
    n.gain.exponentialRampToValueAtTime(g, t + .015);
    n.gain.exponentialRampToValueAtTime(.0001, t + d);
    n.connect(out);
    return n;
  }
  function tone(f, f2, d, { t = 0, type = 'sine', g = .3, vib = 0, rate = 20 } = {}) {
    if (!ac) return;
    const s = ac.currentTime + t, o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, s);
    o.frequency.exponentialRampToValueAtTime(f2, s + d);
    if (vib) {
      const l = ac.createOscillator(), lg = ac.createGain();
      l.frequency.value = rate; lg.gain.value = vib;
      l.connect(lg).connect(o.frequency); l.start(s); l.stop(s + d);
    }
    o.connect(env(g, s, d)); o.start(s); o.stop(s + d);
  }
  function hiss(f, f2, d, { t = 0, g = .4, q = 1 } = {}) {
    if (!ac) return;
    const s = ac.currentTime + t, n = ac.createBufferSource(), b = ac.createBiquadFilter();
    n.buffer = noiseBuf; n.loop = true;
    b.type = 'bandpass'; b.Q.value = q;
    b.frequency.setValueAtTime(f, s);
    b.frequency.exponentialRampToValueAtTime(f2, s + d);
    n.connect(b).connect(env(g, s, d)); n.start(s); n.stop(s + d);
  }

  const play = {
    pop:     () => tone(320 + Math.random() * 260, 900, .09, { g: .22 }),
    honk:    () => { tone(300, 280, .16, { type: 'sawtooth', g: .25 }); tone(230, 210, .24, { t: .17, type: 'sawtooth', g: .25 }); },
    achoo:   () => { tone(300, 620, .5, { type: 'triangle' }); hiss(3500, 700, .45, { t: .62, g: .8 }); tone(700, 180, .3, { t: .62, type: 'triangle' }); },
    fart:    () => { const f = 75 + Math.random() * 60; tone(f, f * .6, .75, { type: 'sawtooth', g: .35, vib: 28, rate: 26 }); hiss(300, 160, .7, { g: .25 }); },
    burp:    () => tone(130, 62, .9, { type: 'sawtooth', g: .4, vib: 22, rate: 34 }),
    inflate: () => tone(180, 760, 1.1, { type: 'triangle', vib: 14, rate: 9 }),
    deflate: () => { tone(900, 120, 1.2, { type: 'sawtooth', g: .16, vib: 70, rate: 17 }); hiss(2500, 500, 1.2, { g: .25 }); },
    blow:    () => tone(240, 480, 1.1, { g: .2 }),
    burst:   () => { hiss(1800, 300, .16, { g: .9 }); tone(600, 90, .14, { type: 'square', g: .2 }); },
    whirl:   () => tone(260, 900, 1, { type: 'triangle', vib: 90, rate: 7 }),
    hic:     t => tone(420, 1050, .1, { t, type: 'triangle', g: .35 }),
    boing:   () => tone(140, 420, .7, { type: 'triangle', g: .4, vib: 60, rate: 13 }),
    squeak:  () => { tone(1500, 2100, .1); tone(1700, 2400, .12, { t: .16 }); },
    mumble:  () => { for (let i = 0; i < 7; i++) tone(190 + Math.random() * 150, 170 + Math.random() * 130, .12, { t: i * .15, type: 'triangle', g: .28 }); },
    rocket:  () => { hiss(200, 2600, 1, { g: .7 }); tone(90, 700, 1, { type: 'sawtooth', g: .15 }); },
    thud:    () => { tone(150, 45, .25, { g: .6 }); hiss(300, 90, .2, { g: .5 }); },
    magic:   () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .3, { t: i * .09, g: .2 })),
    plop:    () => { for (let i = 0; i < 5; i++) tone(500 - i * 40, 200, .1, { t: .2 + i * .17, g: .25 }); },
    whoop:   () => { tone(300, 800, .35, { type: 'triangle' }); tone(800, 300, .4, { t: .6, type: 'triangle' }); },
    moo:     () => { tone(150, 175, .4, { type: 'sawtooth', g: .3 }); tone(175, 105, .7, { t: .38, type: 'sawtooth', g: .3 }); },
    tada:    () => { [392, 523, 659].forEach(f => tone(f, f, .16, { type: 'triangle', g: .18 })); [523, 659, 784].forEach(f => tone(f, f, .6, { t: .2, type: 'triangle', g: .18 })); },
    shout:   n => { const k = 1 + n * .75; tone(170 * k, 120 * k, .75, { type: 'sawtooth', g: .4 / (1 + n * .4), vib: 26 * k, rate: 21 }); if (n < 3) hiss(900, 500, .7, { g: .25 }); },
    crack:   () => [0, .05, .12, .16].forEach(t => hiss(2600, 900, .05, { t, g: .8 })),
    gulp:    () => [0, .13, .26].forEach((t, i) => tone(230 + i * 50, 90, .1, { t, type: 'triangle', g: .4 })),
    rumble:  () => { tone(60, 95, 1, { type: 'sawtooth', g: .4, vib: 18, rate: 14 }); tone(300, 900, 1, { g: .15, vib: 40, rate: 9 }); },
    megaburp: () => { tone(150, 44, 2, { type: 'sawtooth', g: .6, vib: 30, rate: 31 }); tone(95, 34, 2, { type: 'square', g: .3, vib: 16, rate: 23 }); hiss(500, 130, 2, { g: .5 }); },
    evil:    () => [0, .22, .44, .66].forEach((t, i) => tone(210 - i * 18, 140 - i * 12, .19, { t, type: 'sawtooth', g: .28 })),
    yawn:    () => tone(520, 170, 1.2, { type: 'triangle', g: .22 }),
    party:   () => {
      const n = [60, 64, 67, 72, 67, 64, 62, 65, 69, 74, 69, 65, 59, 62, 67, 71, 67, 62, 60, 67, 72, 76, 79, 72];
      const hz = m => 440 * 2 ** ((m - 69) / 12);
      n.forEach((m, i) => {
        tone(hz(m + 12), hz(m + 12), .22, { t: i * .25, type: 'square', g: .08 });
        if (i % 2 === 0) tone(130, 45, .16, { t: i * .25, g: .5 });
        else hiss(6000, 5000, .06, { t: i * .25, g: .25 });
      });
    },
  };
  return {
    wake,
    play: (name, arg) => { try { if (ac && !muted) play[name](arg); } catch (e) { console.warn(e); } },
    setMuted: m => { muted = m; if (out) out.gain.value = m ? 0 : .55; },
    hush: () => { if (ac) { out.disconnect(); connect(); } }, // drops everything still scheduled
    sleep: () => ac && ac.suspend().catch(() => {}),
  };
})();
