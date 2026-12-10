/* سماء القاعة | الصوت: طبقة لكل نجم (حتى ١٥)، الحدة من اللون، التوأم صدى */
SKY.sound = (() => {
  let ctx, master, rev; const layers = [];
  const SCALE = [196, 220, 261.63, 293.66, 329.63]; // خماسي هادئ: الأحمر أخفض.. الأزرق أعلى
  function unlock() {
    if (ctx) return; ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination);
    // صدى عام بسيط (تأخير مع تغذية راجعة)
    rev = ctx.createDelay(1.5); rev.delayTime.value = .42; const fb = ctx.createGain(); fb.gain.value = .38; const lp = ctx.createBiquadFilter(); lp.frequency.value = 1800;
    rev.connect(lp); lp.connect(fb); fb.connect(rev); lp.connect(master);
    // سديم يتنفس: نغمتان منخفضتان
    [55, 82.4].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.frequency.value = f; g.gain.value = .025; l.frequency.value = .08 + i * .03; lg.gain.value = .015; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(master); o.start(); l.start(); });
  }
  function tone(freq, at, dur, vol, type = 'sine', toRev = .4) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + dur);
    o.connect(g); g.connect(master); const s = ctx.createGain(); s.gain.value = toRev; g.connect(s); s.connect(rev); o.start(at); o.stop(at + dur + .1);
  }
  function birth(d) {
    if (!ctx) return; const now = ctx.currentTime, f = SCALE[Math.round(d.color)] * (1 + (d.seed % 2)), r = SKY.rand(d.seed);
    tone(f * 4, now + .2, 1.4, .03, 'sine', .6);                 // الشهاب
    tone(f, now + 1.5, 3.5, .14, 'sine'); tone(f * 2.01, now + 1.5, 2.2, .05, 'sine'); // الانفجار: جرس
    tone(f * 2, now + 4.2, 2.5, .05, 'sine', .9);                // التوأم: صدى أعلى بأوكتاف
    // الطبقة المستمرة
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f / 2; o2.frequency.value = f / 2 * (1.003 + r() * .004); o2.type = 'triangle';
    g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.018, now + 4); o.connect(g); o2.connect(g); g.connect(master); o.start(); o2.start();
    layers.push({ o, o2, g, pid: d.pid });
    if (layers.length > 15) { const x = layers.shift(); x.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 3); setTimeout(() => { x.o.stop(); x.o2.stop(); }, 3200); }
  }
  function glow(d) { if (ctx) tone(SCALE[Math.round(d.color)] * 2, ctx.currentTime, 1.6, .06, 'sine', .7); }
  function fade(sec = 12) { if (ctx) layers.forEach(x => x.g.gain.linearRampToValueAtTime(.004, ctx.currentTime + sec)); }
  return { unlock, birth, glow, fade };
})();
