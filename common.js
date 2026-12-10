/* سماء القاعة | الملف المشترك: الأسئلة + رسم النجم + قناة المزامنة */
const SKY = {};

/* ===== الأسئلة ===== */
SKY.STAGES = [
 { id:'cloud', title:'السحابة', sub:'كل نجم يبدأ سحابة من الأسئلة', qs:[
  { id:1, text:'الأسبوع الماضي.. كم مرة سألت نفسك: لماذا أعلّم هذا الدرس؟',
    opts:['لم أسأل','مرة','مرتين','عدة مرات','كل يوم'],
    echo:['السؤال الذي لم يُطرح بعد.. قد يكون أهمها.','مرة واحدة تكفي لتبدأ الحكاية.','سؤالان.. وبدأ المعنى يتشكّل.','من يكرر السؤال يقترب من الجواب.','كل يوم تسأل.. كل يوم تولد من جديد.'] },
  { id:2, twin:'هل يشعر أنه يفهم لماذا يتعلّم؟', text:'طلابك.. يحفظون ما تقوله، أم يفهمون لماذا تقوله؟',
    opts:['يحفظون','يحفظون غالبًا','بين الاثنين','يفهمون غالبًا','يفهمون'],
    echo:['الحفظ بداية الطريق، لا نهايته.','الذاكرة تعمل.. والفهم ينتظر دوره.','في المنتصف.. حيث يبدأ التحوّل.','الفهم يتسلل إلى فصلك.','حين يفهمون لماذا.. يحفظون بلا جهد.'] },
  { id:3, attr:'color', text:'متى آخر مرة تعلّمت شيئًا جديدًا في مادتك؟',
    opts:['منذ زمن','هذا العام','هذا الفصل','هذا الشهر','هذا الأسبوع'],
    echo:['أحمر: نجم حكيم يحتفظ بدفئه طويلًا. «دفء»','برتقالي: نجم ناضج متّقد. «نضج»','أصفر: مثل شمسنا، يمنح الحياة. «حياة»','أبيض: ساطع وصافٍ. «صفاء»','أزرق: فتيّ حار يتجدد بسرعة. «تجدد»'] },
 ]},
 { id:'merge', title:'الاندماج', sub:'حين يقترب نجمك من طلابك', qs:[
  { id:4, twin:'من يرى أنه يتحدث أكثر؟', text:'في حصتك.. من يتحدث أكثر؟',
    opts:['أنا دائمًا','أنا غالبًا','بالتساوي','طلابي غالبًا','طلابي دائمًا'],
    echo:['صوتك مرجعهم.. فأي سؤال تتركه لهم؟','تقود الحديث.. وتفتح له نوافذ.','توازن جميل بين صوتين.','طلابك يجدون أصواتهم.','فصلك يتكلم.. وأنت تصغي.'] },
  { id:5, attr:'crown', text:'لو دخل زائر فصلك فجأة.. ماذا سيرى طلابك يفعلون؟',
    opts:['يستمعون','يكتبون','يجيبون','يتناقشون','يصنعون'],
    echo:['الإصغاء أول التعلّم.','الكتابة أثر يبقى.','الإجابة شرارة المشاركة.','النقاش يصنع الفهم معًا.','حين يصنعون.. يملكون ما تعلّموه.'] },
  { id:6, text:'الشهر الماضي.. كم مرة فاجأك طالب بفكرة أفضل من فكرتك؟',
    opts:['لم يحدث','مرة','مرتين','عدة مرات','كل أسبوع'],
    echo:['ربما تنتظر الفكرة سؤالًا يوقظها.','مرة واحدة.. ولن تنساها.','طلابك بدؤوا يفاجئونك.','فصلك منجم أفكار.','كل أسبوع تتعلم منهم.. وهذا معلم حقيقي.'] },
 ]},
 { id:'radiate', title:'الإشعاع', sub:'الضوء الذي يصل لغيرك', qs:[
  { id:7, attr:'flare', twin:'هل يشعر أنه شريك في صنع الدرس؟', text:'درسك القادم.. كم شخصًا سيشاركك تصميمه؟',
    opts:['وحدي','زميل','زميلان','فريق','فريق وطلابي'],
    echo:['الوحدة تمنح التركيز.. والشراكة تمنح الضوء.','زميل واحد يضاعف الضوء.','ثلاثة عقول.. درس أوسع.','الفريق يرى ما لا يراه الفرد.','حين يشارك الطلاب.. يصبح الدرس درسهم.'] },
  { id:8, kind:'pick', text:'ما الذي تحتاجه من زميلك.. ولم تطلبه بعد؟',
    opts:['فكرة','ملاحظة صادقة','وقت مشترك','تجربة ناجحة','أن يحضر حصتي'],
    echo:['فكرة واحدة قد تغيّر درسًا كاملًا.','الصدق أثمن هدية بين زميلين.','الوقت المشترك يصنع ما لا يصنعه الوقت الطويل.','تجربة ناجحة تختصر عليك الطريق.','أن يراك زميلك.. شجاعة تستحق التقدير.'] },
  { id:9, kind:'names', text:'لو صممت درسًا مع أحد في القاعة.. من تختار؟',
    opts:[], echo:['اختيارك يرسم خيطًا من الضوء.','خيط بين نجمين.. بداية مدار جديد.','الشراكة تبدأ بسؤال بسيط.','الضوء يحب الرفقة.','لا بأس، بعض الخيوط تُنسج لاحقًا.'] },
 ]},
];
SKY.NAMES = ['يُشعل الفضول','يصنع الأسئلة','يبني مع غيره','يتعلّم كل يوم','يترك أثرًا'];
SKY.COLOR_NAMES = ['أحمر','برتقالي','أصفر','أبيض','أزرق'];
SKY.KELVIN = [3200,4500,5800,8500,15000];
SKY.ORBIT = g => g < .5 ? 'متلامس' : g < 1.5 ? 'قريب' : 'متباعد';

/* ===== أدوات ===== */
SKY.hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
SKY.rand = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
SKY.lerp = (a, b, t) => a + (b - a) * t;
SKY.param = () => new URLSearchParams(location.search);
SKY.session = () => (SKY.param().get('s') || 'DEMO').toUpperCase();
SKY.uid = () => Math.random().toString(36).slice(2, 10);

/* ===== الألوان الفلكية (غير مشبعة) ===== */
SKY.PAL = [[255,150,120],[255,196,140],[255,236,205],[244,244,255],[188,208,255]];
SKY.GOLD = [240,200,120]; SKY.SILVER = [205,215,232];
SKY.colorAt = v => { v = Math.max(0, Math.min(4, v)); const i = Math.min(3, Math.floor(v)), t = v - i, a = SKY.PAL[i], b = SKY.PAL[i + 1]; return a.map((x, k) => Math.round(SKY.lerp(x, b[k], t))); };
SKY.rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

/* ===== صور جيميناي (اختيارية، تتبدل تلقائيًا إن وُجدت) ===== */
SKY.IMG = {};
SKY.loadAssets = (base = 'assets/') => {
  const list = [];
  for (let i = 1; i <= 5; i++) list.push(['core' + i, `stars/core_${i}.png`], ['crown' + i, `stars/crown_${i}.png`], ['flare' + i, `stars/flare_${i}.png`]);
  list.forEach(([k, p]) => { const im = new Image(); im.onload = () => SKY.IMG[k] = im; im.src = base + p; });
};
SKY.hasImgs = p => ['core', 'crown', 'flare'].every((k, i) => SKY.IMG[k + (Math.round([p.color, p.crown, p.flare][i]) + 1)]);

/* ===== رسم النجم =====
 p = {color, crown, flare: 0..4 مستمر, seed, size(px), alpha, twin(bool)} */
SKY.drawStar = (ctx, x, y, p, t = 0) => {
  const s = p.size, a = p.alpha ?? 1, r = SKY.rand(p.seed || 1), rot = r() * Math.PI;
  const col = p.twin ? SKY.SILVER : SKY.colorAt(p.color ?? 2);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y);
  const breathe = 1 + Math.sin(t * 1.3 + r() * 6) * .04;
  if (!p.twin && SKY.hasImgs(p)) {
    const d = s * 11 * breathe; ctx.globalAlpha = a;
    ['flare', 'crown', 'core'].forEach((k, i) => ctx.drawImage(SKY.IMG[k + (Math.round([p.flare, p.crown, p.color][i]) + 1)], -d / 2, -d / 2, d, d));
    ctx.restore(); return;
  }
  // الهالة
  let g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.4 * breathe);
  g.addColorStop(0, SKY.rgba(col, .55 * a)); g.addColorStop(.25, SKY.rgba(col, .18 * a)); g.addColorStop(1, SKY.rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s * 2.4 * breathe, 0, 7); ctx.fill();
  // التاج حسب الشكل
  if (!p.twin) SKY.drawCrown(ctx, s, p.crown ?? 0, col, a, t, r);
  // أشعة جيمس ويب الثمانية
  const fl = p.twin ? 1 : (p.flare ?? 0), L = s * (1.6 + fl * 1.5) * breathe;
  ctx.rotate(rot * .04);
  // ٦ طويلة كل ٦٠° + ٢ قصيرة أفقية (توقيع جيمس ويب)
  const spikes = [30, 90, 150, 210, 270, 330].map(d => [d, 1]).concat([[0, .45], [180, .45]]);
  for (const [deg, k] of spikes) {
    const len = L * k, w = s * (.05 + fl * .015);
    ctx.save(); ctx.rotate(deg * Math.PI / 180);
    const lg = ctx.createLinearGradient(0, 0, len, 0);
    lg.addColorStop(0, SKY.rgba(col, (.35 + fl * .12) * a)); lg.addColorStop(1, SKY.rgba(col, 0));
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(0, -w); ctx.lineTo(len, 0); ctx.lineTo(0, w); ctx.fill(); ctx.restore();
  }
  // النواة
  g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * .55);
  g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.5, SKY.rgba(col, .9 * a)); g.addColorStop(1, SKY.rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s * .55, 0, 7); ctx.fill();
  ctx.restore();
};
SKY.drawCrown = (ctx, s, c, col, a, t, r) => {
  const w = [0, 1, 2, 3, 4].map(i => Math.max(0, 1 - Math.abs(c - i))); // مزج سلس بين الأشكال
  ctx.lineWidth = Math.max(1, s * .04);
  if (w[0]) { ctx.strokeStyle = SKY.rgba(col, .35 * a * w[0]); ctx.beginPath(); ctx.arc(0, 0, s * 1.3, 0, 7); ctx.stroke(); }
  if (w[1]) for (let k = 1; k <= 3; k++) { ctx.strokeStyle = SKY.rgba(col, .25 * a * w[1] / k); ctx.beginPath(); ctx.arc(0, 0, s * (1 + k * .35 + Math.sin(t + k) * .03), 0, 7); ctx.stroke(); }
  if (w[2]) { ctx.strokeStyle = SKY.rgba(col, .4 * a * w[2]); for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(an) * s * 1.1, Math.sin(an) * s * 1.1); ctx.lineTo(Math.cos(an) * s * 1.55, Math.sin(an) * s * 1.55); ctx.stroke(); } }
  if (w[3]) for (let k = 0; k < 2; k++) { ctx.strokeStyle = SKY.rgba(col, .3 * a * w[3]); ctx.beginPath(); for (let i = 0; i <= 64; i++) { const an = i / 64 * 6.283, rr = s * (1.3 + .18 * Math.sin(an * 5 + t * (k ? 1 : -1) + k * 3)); i ? ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : ctx.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.stroke(); }
  if (w[4]) { ctx.strokeStyle = SKY.rgba(col, .3 * a * w[4]); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + r() * .6, R = s * (1.4 + r() * .8); ctx.beginPath(); ctx.ellipse(Math.cos(an) * s * .9, Math.sin(an) * s * .9, R * .5, R * .22, an, 0, 7); ctx.stroke(); } }
};

/* ===== المزامنة =====
 Supabase Realtime (Broadcast) بين الأجهزة. ?local=1 = قناة المتصفح للتجربة بدون إنترنت. */
SKY.CFG = { url: 'https://uebjyfqqrjwxpnythcij.supabase.co', key: 'sb_publishable_8momKuwlvQxpwI4QEY8rzg_1kKtK41Z' };
SKY.online = () => !!(window.supabase && !SKY.param().has('local'));
SKY.sb = () => SKY._sb || (SKY._sb = window.supabase.createClient(SKY.CFG.url, SKY.CFG.key));
SKY.Bus = class {
  constructor(session) {
    this.h = {}; this.q = []; this.ready = false;
    const fire = (t, d) => (this.h[t] || []).forEach(f => f(d));
    if (SKY.online()) {
      this.ch = SKY.sb().channel('sky-' + session, { config: { broadcast: { self: false } } });
      this.ch.on('broadcast', { event: '*' }, m => fire(m.event, m.payload));
      this.ch.subscribe(st => { this.ready = st === 'SUBSCRIBED'; (this.h._status || []).forEach(f => f(st)); if (this.ready) { this.q.splice(0).forEach(([t, d]) => this.send(t, d)); fire('_up', {}); } });
    } else { this.bc = new BroadcastChannel('sky-' + session); this.bc.onmessage = e => fire(e.data.t, e.data.d); this.ready = true; setTimeout(() => fire('_up', {})); }
  }
  on(t, f) { (this.h[t] = this.h[t] || []).push(f); return this; }
  send(t, d = {}) {
    if (this.bc) return this.bc.postMessage({ t, d });
    if (!this.ready) return this.q.push([t, d]);
    this.ch.send({ type: 'broadcast', event: t, payload: d });
  }
};
/* الحفظ في القاعدة (للاستئناف وقراءة السماء). الأسماء لا تُحفظ مع الإجابات. */
SKY.db = {
  put: async (table, row, key) => { if (!SKY.online()) return; try { await SKY.sb().from(table).upsert(row, { onConflict: key }); } catch (e) {} },
  list: async (table, session) => { if (!SKY.online()) return []; try { const { data } = await SKY.sb().from(table).select('*').eq('session', session).order('created_at'); return data || []; } catch (e) { return []; } },
};

/* السماء الحالية: رابط ثابت للمتدربين بدون رمز */
SKY.setCurrent = code => SKY.db.put('current_sky', { k: 'main', session: code, updated_at: new Date().toISOString() }, 'k');
SKY.getCurrent = async () => { if (!SKY.online()) return null; try { const { data } = await SKY.sb().from('current_sky').select('session').eq('k', 'main').maybeSingle(); return data?.session || null; } catch (e) { return null; } };
SKY.isClosed = async code => { if (!SKY.online()) return false; try { const { data } = await SKY.sb().from('closed_sky').select('session').eq('session', code).maybeSingle(); return !!data; } catch (e) { return false; } };
SKY.closedScreen = (msg, img) => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.92);overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;font-family:inherit;color:#ece8df'; d.innerHTML = '<div style="font-size:46px">🌙</div><div style="font-size:30px;font-weight:700;color:#f0c878">شكرًا من القلب</div><div style="font-size:20px;line-height:1.8;color:#b9b4aa">' + msg + '</div>' + (img ? '<img src="' + img + '?v=' + Date.now() + '" alt="سماء القاعة" onerror="this.remove()" style="max-width:100%;max-height:34vh;border-radius:14px;border:1px solid rgba(240,200,120,.3);touch-action:auto"><div style="font-size:18px;color:#8d8a84">هكذا بدت سماؤنا في الختام</div>' : ''); document.body.appendChild(d); };
SKY.TRAINEE_URL = () => new URL('s/', location.href.replace(/[^/]*$/, '')).href;

/* ===== الحفظ والاستئناف ===== */
SKY.store = (k, v) => v === undefined ? JSON.parse(localStorage.getItem('sky:' + k) || 'null') : localStorage.setItem('sky:' + k, JSON.stringify(v));
SKY.wakeLock = async () => { try { const l = await navigator.wakeLock?.request('screen'); document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && SKY.wakeLock(), { once: true }); return l; } catch (e) {} };
