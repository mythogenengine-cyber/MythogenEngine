{
 const {newGame, B, FX, RM, TR, debt} = E19;
 const $ = i => document.getElementById(i), KEY = 'two-cycles-v2';
 const T = [ '穩健', '建設', '走位', '進取' ], AT = [ '死性不改', '憑感覺', '審時度勢' ], COL = [ '#ffd447', '#7cc8ff', '#ff8f7a', '#c9a4ff' ], PUB = '#c4c4c4';
 const DESC11 = {
  穩健: '最多借一棟，有錢立刻還。',
  建設: '借錢蓋房，看到紅牌就逐張還。',
  走位: '好景時借，賺夠就賣房移民。',
  進取: '借到極限，不肯走。'
 };
 const Wi = (x, y, w = 5, h = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--win)"/>`, SH = 'fill="#0003"';
 const ART = {
  工廠: `<path d="M33 8h7v20h-7z"/><path d="M4 50V26l11 7v-7l11 7v-7l11 7h7v17z"/><path ${SH} d="M37 33h7v17h-7zM37 8h3v20h-3z"/><circle cx="35" cy="5" r="3.5" fill="#fff9"/><circle cx="29" cy="3" r="2.5" fill="#fff6"/>${Wi(9, 38)}${Wi(18, 38)}${Wi(27, 38)}`,
  公寓: `<path d="M11 6h26v44H11z"/><path ${SH} d="M29 6h8v44h-8z"/><path d="M9 4h30v3H9z"/>${[ 11, 20, 29 ].map(y => Wi(14, y) + Wi(22, y) + `<path ${SH} d="M12 ${y + 6}h17v1.6H12z"/>` + Wi(31, y, 4)).join('')}<path fill="#fff" d="M9 38h30v4H9z"/>${Wi(14, 43, 8, 7)}`,
  商場: `<path d="M3 22h42v28H3z"/><path d="M12 22c0-14 24-14 24 0z"/><path ${SH} d="M35 22h10v28H35zM24 11.500c8 0 12 4 12 10.500H24z"/>${Wi(8, 27, 24, 8)}<path fill="#fff" d="M3 38h42v3H3z"/>${Wi(18, 42, 12, 8)}`,
  農場: `<path d="M4 50V28l13-11 13 11v22z"/><path ${SH} d="M17 17l13 11v22H17z"/><path fill="#fff" d="M12 34h10v16H12z"/><path ${SH} d="M12 34l10 16M22 34L12 50" stroke="#0006"/><path d="M34 50V22h10v28zM34 22c0-8 10-8 10 0z"/><path ${SH} d="M40 17v33h4V22c0-3-2-5-4-5z"/>`,
  錢莊: `<path d="M3 20L24 6l21 14v4H3zM5 44h38v6H5z"/><path d="M8 24h6v20H8zM17 24h6v20h-6zM26 24h6v20h-6zM35 24h6v20h-6z"/><path ${SH} d="M24 6l21 14v4H24zM12 24h2v20h-2zM21 24h2v20h-2zM30 24h2v20h-2zM39 24h2v20h-2z"/><circle cx="24" cy="16" r="4" fill="var(--win)"/>`,
  醫院: `<path d="M6 16h36v34H6z"/><path ${SH} d="M33 16h9v34h-9z"/><path fill="#fff" d="M15 4h18v16H15z"/><path fill="#2c8a63" d="M22 6h4v4h4v4h-4v4h-4v-4h-4v-4h4z"/>${Wi(10, 25)}${Wi(18, 25)}${Wi(26, 25)}${Wi(10, 34)}${Wi(26, 34)}${Wi(17, 36, 7, 14)}`,
  倉庫: `<path d="M3 50V26C3 8 45 8 45 26v24z"/><path ${SH} d="M34 14.500C41 17 45 20 45 26v24H34z"/><path fill="#fff" d="M10 28h22v22H10z"/><path ${SH} d="M10 32h22v2H10zM10 37h22v2H10zM10 42h22v2H10z"/>${Wi(17, 18, 8, 4)}`,
  電廠: `<path d="M3 50c5-14 5-22 3-32h16c-2 10-2 18 3 32zM26 50c4-12 4-18 2-26h14c-2 8-2 14 3 26z"/><path ${SH} d="M16 18h6c-2 10-2 18 3 32h-7c-3-14-3-22-2-32zM37 24h5c-2 8-2 14 3 26h-6c-3-12-3-18-2-26z"/><circle cx="14" cy="11" r="5" fill="#fff9"/><circle cx="20" cy="6" r="4" fill="#fff6"/><path fill="var(--win)" d="M15 27l-5 9h4l-2 8 7-10h-4l3-7z"/>`,
  廢墟: `<path fill="#6d667a" d="M3 50l5-14 5 6 4-16 6 9 5-5 4 12 6-7 7 15z"/><path ${SH} d="M23 35l5-5 4 12 6-7 7 15H21z"/>`
 };
 const pic = (n, c) => `<svg viewBox="0 0 48 50" fill="${c || '#999'}" aria-hidden="true">${ART[n]}</svg>`;
 const has = [ ...'甲乙丙' ];
 let TE = true;
 try {
  TE = localStorage.getItem('jqdh-te') != '0';
 } catch (e) {}
 let cfg, g, G, y, ans = [], mark = 0, sub = null, sel = [], lots = [], frames = [], fmark = 0, rv = -1, quiet = false, seen = {}, coach = true, tip = null, num = 0;
 let pref = {
  n: 4,
  w: 'r',
  long: false,
  ver: 19,
  hard: false,
  foes: [ '穩健', '建設', '進取' ],
  hide: false
 };
 const LANG = window.JQL || 'hk', loadV = () => {
  const s = {
   ...load()
  }, ok = c => c && c.v >= 28;
  ok(s.cfg) || (s.cfg = null);
  s.last && !ok(s.last.cfg) && (s.last = null);
  return s;
 };
 const load = () => {
  try {
   return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
   return {};
  }
 };
 const save = () => {
  try {
   if (G && cfg && cfg.rp) {
    localStorage.setItem(KEY, JSON.stringify({
     ...load(),
     pref,
     seen,
     coach
    }));
    return;
   }
   localStorage.setItem(KEY, JSON.stringify({
    pref,
    seen,
    coach,
    cfg: G && !G.over ? cfg : null,
    ans: G && !G.over ? ans : [],
    last: G && G.over ? {
     cfg,
     ans
    } : load().last
   }));
  } catch {}
 };
 const col = i => i == -3 ? '#8a8371' : i == -2 ? '#1b1a17' : i < 0 ? PUB : COL[cfg.col[i]], nm = i => i == -3 ? '城市' : i == -2 ? '全桌' : i < 0 ? '外資' : G.ps[i].name, me = () => G.ps[cfg.me];
 const btn = (d, t, s, off, c) => `<button data-a='${JSON.stringify(d)}'${off ? ' disabled' : ''}${c ? ` class="${c}"` : ''}>${t}${s ? `<small>${s}</small>` : ''}</button>`;
 const GNM = { 工廠: '外資', 公寓: '房價', 商場: '紅牌', 農場: '農場數目', 錢莊: '財赤', 醫院: '危機', 倉庫: '紅牌', 電廠: '全城樓數' };
 const RTB = { 工廠: [['在場', 5], ['走了', 2]], 公寓: [['5、7', 2], ['10、14', 4], ['20、28', 5], ['40、56', 7], ['80、112', 10], ['160 起', 14]], 商場: [['沒有紅牌', 8], ['1 張', 5], ['2 張', 2]], 倉庫: [['沒有紅牌', 2], ['1 張', 5], ['2 張', 8]], 農場: [['1 棟', 6], ['2 棟', 4], ['3 棟', 2]], 錢莊: [['0 起', 2], ['3', 3], ['6', 5], ['10', 7], ['20', 9], ['40', 11]], 醫院: [['1 起', 2], ['4', 3], ['6', 5], ['8', 7], ['10', 9]], 電廠: [['0 起', 3], ['5', 5], ['9', 6], ['13', 7], ['17', 8], ['21', 9]] };
 const gAt = (m, t) => ({ 工廠: t.liq ? '外資在場' : '外資走了', 公寓: `房價 ${t.px} 元`, 農場: `全城 ${t.num[m]} 棟`, 錢莊: `財赤 ${t.hole} 張`, 醫院: `危機 ${t.kk} 級`, 電廠: `全城 ${t.size} 棟房子` })[m] || `紅牌 ${Math.min(2, t.red)} 張`;
 const rTab = n => `<table class="rtb"><tr><th>${GNM[n]}</th>${RTB[n].map(x => `<td>${x[0]}</td>`).join('')}</tr><tr><th>每棟收</th>${RTB[n].map(x => `<td><b>${x[1]}</b></td>`).join('')}</tr></table>`;
 const rSh = n => { const L = RTB[n], v = L.map(x => x[1]); return L.length < 4 ? L.map(([a, b]) => a + ' ' + b).join('，') : Math.min(...v) + ' 至 ' + Math.max(...v) + ' 元'; };
 const gNow = n => ({ 工廠: G.liquid() ? '在場' : '走了', 公寓: G.pr() + ' 元', 農場: '全城 ' + G.num('農場') + ' 棟', 錢莊: G.hole() + ' 張', 醫院: G.k + ' 級', 電廠: G.size() + ' 棟' })[n] || Math.min(2, G.red) + ' 張';
 const incF = 0;
 // 點解同牌面唔同：公式、而家用緊咩數
  const VNOTE = () => `<div class="stl vn">${SR('vn', '', '<b>八種房子，現在每棟收多少？</b>', '', '', `<table class="vs lft"><tr><th></th><th>看哪裡</th><th>現在收</th></tr>${Object.keys(B).map(n => `<tr><td>${n}</td><td>${GNM[n]}：${gNow(n)}</td><td><b>${G.inc(n)} 元</b></td></tr>`).join('')}</table><p class="s">數字印在桌布和牌上面，看棋子在哪一格，不用乘。擲到紅牌那一輪先結帳，照那一刻的尺收。</p>`, OPN.vn ?? false)}</div>`;
 const vals = (n, nw, sp = '<br>') => `現在每次收 <b>${G.inc(n, !!nw)} 元</b>${sp}看${GNM[n]}：${rSh(n)}`;
 const vals0 = 0;
 const GB = () => G.inf ? '接手舊房子' : '撿便宜', nb = p => p.nb && !G.era && G.r < 2;
 const DCW = h => h;
 const kn = i => i ? '通膨' : '收縮', WN = [ '自由社會', '資本氾濫', '暴君' ], FXW = h => h, SZ = (h, w = G.w) => FXW(G.known && !w ? h.replace(/末世/g, '冬天') : h), W = k => G.known && G.w == k, LQ = () => W(1) && G.cyc == 1, kw = c => KI(c) == 'bail' ? '借外債救市' : G.w == 1 && c ? '清算' : kn(KI(c));
 const HKN = n => Math.min(4, n) * G.ml(), MLN = (e, q = 1) => q * Math.max(0, 2 * e - 10), BO = () => false, GN = () => G.ps.filter(p => p.gone).length, XX = () => !!G.xx, WNX = () => XX() ? '極度氾濫' : WN[G.w], RP = () => {
  const k = G.pool || 0;
  return k ? k < 20 ? '不多' : `傳聞 ${Math.floor(k / 20) * 20} 至 ${Math.floor(k / 20) * 20 + 20}` : '空的';
 }, CNM = {
  R: '紅',
  W: '白',
  G: '金',
  E: '災'
 }, TT = q => q.pen + (q.ab || 0), TL = q => q.ab ? `養老金 ${q.pen}，海外 ${q.ab}` : `養老金 ${q.pen}`, OUTT = () => '已移民', HB = p => p.b.some(x => x.n == '醫院') ? 5 * (G.M || 1) : 0, HFs = (w = G.w) => w == 1 ? '兩成' : '一半', HI9 = () => G.pm, HOT = () => G.known && G.price >= 2 && !G.pq && !G.pop && HI9() < G.P.cap[G.w], X1 = () => G.ml(), CN = [ '第一週期', '第二週期', '第三週期', '第四週期' ], cn = c => CN[2 * G.act + c], LG = () => G.acts > 1, FIN = () => G.act == G.acts - 1, HI = c => G.hist[2 * G.act + c], KI = c => G.kinds[2 * G.act + c];
 const EN = [ '', '盛世贏家', '安享晚年', '獨善其身', '繁榮與你無關', '同歸於盡' ], EX0 = [ '', '城市守住，而且你最有錢。', '城市守住，你自己也站得穩。', '城市倒了，但你留住了一筆錢防身。', '城市守住了，但好景與你無關。', '城市倒了，你也什麼都沒了。' ], EX = EX0.map((t, i) => t);
 Object.defineProperty(EX, 5, {
  get: () => '城市倒了，你自己也沒有足夠的錢防身。'
 });
 const EX15 = [ '', '城市守住。只算養老金，你過了生存線，而且最多。', '城市守住。只算養老金，你過了生存線。', '投降輸一半：沒有徹底輸，但不算贏。城市守不住，或者你中途走了，加上海外資金才過線。', '城市守住了，但好景與你無關。', '城市倒了，你自己也沒有足夠的錢防身。' ], EXV = () => EX15;
 const XT = '<b>借到極限。</b>舊債未還清，又再借外債。玩法和氾濫一樣，但舊城市債帶了四分之一下來，生活費一開始就貴，也更容易崩盤。';
 const EVS = x => x ? `${x > 0 ? '收' : '給'} ${Math.abs(x)} 元` : '沒有收沒有給', ICT = d => d == 9 ? '立刻變 6 元' : d == -9 ? '立刻變 0 元' : d > 0 ? `加 ${d} 元` : d < 0 ? `減 ${-d} 元` : '不變', ICS = d => d == 9 ? '變6' : d == -9 ? '變0' : d > 0 ? '+' + d : d < 0 ? '−' + -d : '不變', ICG = [ [ '變 0', d => d == -9 ], [ '減', d => d < 0 && d > -9 ], [ '不變', d => !d ], [ '加', d => d > 0 && d < 9 ], [ '變 6', d => d == 9 ] ], PCT = e => e > 0 ? `升 ${e} 級` : e < 0 ? `跌 ${-e} 級` : '不變', PCS = e => e > 0 ? `▲${e}` : e < 0 ? `▼${-e}` : '不變', EV2 = (L, z) => E19.EV * (L && L[0] == z && L[1] == z ? 2 : 1), PCC = [ 2, 1, 0, -1, -2 ], PCN = (L, w, e) => PCC.map(k => L.filter(i => E19.PC[i][w][e] == k).length), PCTB = () => `<table class="vs ty"><tr><th>房價怎麼動</th>${PCC.map(k => `<th>${PCT(k).replace(' 級', '')}</th>`).join('')}</tr>${[ 0, 1, 2 ].map(w => [ 0, 1 ].map(e => `<tr><td>${[ '自由', '氾濫', '暴君' ][w]}，${e ? '存量' : '增量'}</td>${PCN(E19.PC.map((_, i) => i), w, e).map(v => `<td>${v} 張</td>`).join('')}</tr>`).join('')).join('')}</table>`, ICX = c => `利率${c.a == c.b ? `停在 ${c.b} 元` : ` ${c.a} → ${c.b} 元`}${Math.abs(c.d) < 9 && c.a + c.d != c.b ? c.d > 0 ? '（到頂）' : '（到底）' : ''}，房價${c.f == c.t ? `停在 ${c.t} 元` : ` ${c.f} → ${c.t} 元`}${Math.abs(E19.TR.indexOf(c.t) - E19.TR.indexOf(c.f)) < Math.abs(c.e) ? c.e > 0 ? '（到頂）' : '（到底）' : ''}`, ICN = (L, w, e) => ICG.map(([ , f ]) => L.filter(i => f(E19.IC[i][w][e])).length), ICTB = () => `<table class="vs ty"><tr><th>利率怎麼動</th>${ICG.map(x => `<th>${x[0]}</th>`).join('')}</tr>${[ 0, 1, 2 ].map(w => [ 0, 1 ].map(e => `<tr><td>${[ '自由', '氾濫', '暴君' ][w]}，${e ? '存量' : '增量'}</td>${ICN(E19.IC.map((_, i) => i), w, e).map(v => `<td>${v} 張</td>`).join('')}</tr>`).join('')).join('')}</table>`, ICL = () => { const c = G.icl; return c ? `<p class="icl ${c.b > c.a ? 'up' : c.b < c.a ? 'dn' : ''}"><button class="cb" data-cz="ic|${c.i}" aria-label="看大張景氣卡">${cardS('景氣卡', { mini: 1, ic: c.i, w: G.w, e: Math.min(1, G.era) })}</button><span><small>這一輪景氣卡：利率${ICT(c.d)}，房價${PCT(c.e)}</small><b>利率${c.a == c.b ? `停在 ${c.b} 元` : ` ${c.a} → ${c.b} 元`}</b><b>房價${c.f == c.t ? `停在 ${c.t} 元` : ` ${c.f} → ${c.t} 元`}</b></span></p>` : ''; }, TYT = (l, x) => `<table class="vs ty"><tr><th>暴政尺</th><th>每人交</th><th>城市債</th><th>抄房子</th></tr>${E19.TY.map((t, i) => `<tr${i === l ? ' class="on"' : ''}><td>第 ${i + 1} 級</td><td>${t.tx} 元</td><td>加 ${t.s} 張</td><td>${t.a ? `每人 ${t.a} 棟` : t.r ? '房子最多的人 1 棟' : '沒有'}</td></tr>`).join('')}</table>`, RTT = (f, m) => `<table class="vs ty"><tr><th>兩顆骰子都要</th>${E19.RT[G.n][0].slice(0, m || G.n).map((_, i) => `<th>${i + 1} 人反</th>`).join('')}</tr>${E19.RT[G.n].map((L, q) => `<tr${f === q ? ' class="on"' : ''}><td>${q ? `失敗過 ${q} 次` : '未失敗過'}</td>${L.slice(0, m || G.n).map(v => `<td>${v == 20 ? '20' : v + ' 起'}</td>`).join('')}</tr>`).join('')}</table>`;
 const wt = w => wt0(w), XTT = () => XT, wt0 = w => [ "<b>慢慢熬。</b>城市庫錢不夠發租金、發薪水，就借。利率由 1 元起，每輪翻一張景氣卡，利率和房價一起動：房價升，利率多數跟著加，有煞車。想走，外資在場就走得了。", "<b>借。</b>錢不夠發租金，城市就借，借完房價升，紅牌還會減少。利率由 1 元起，增量房價狂升，利率反而減，引你借；入了存量，利率就狂加。破產的人欠下的債，城市要背四分之三。房價沒有封頂，但每創一次新高就翻崩盤卡。可以移民，但離境稅很重：先交 20 元，剩下的再交三分之一。", "<b>搶。</b>利率由 2 元起，和房價各走各的，朝令夕改。存量每一輪，大家暗中決定反不反抗。沒有人反抗，暴君就照暴政尺收錢、借債、抄房子，級數越來越高。反抗就擲兩顆二十面骰，越多人反抗越容易成功；失敗的人，失去所有現金，還要多抄 1 棟房子，不過下次反抗會容易 1 點。看到第一張紅牌，外資就走。<b>立刻封鎖邊境：</b>錢不准出境，想走只能靠地下錢莊，只拿得回一半，還有三分之一的機率被抓到，全部沒收。" ][w];
 // ── 開局 ──
 const HS = () => Math.max(1, Math.min(pref.n, +pref.hs || 1));
 const home = () => {
  document.body.dataset.e = 0;
  $('game').hidden = true;
  $('home').hidden = false;
  document.querySelectorAll('#num button').forEach(b => b.setAttribute('aria-pressed', b.dataset.n == pref.n));
  document.querySelectorAll('#wld button').forEach(b => b.setAttribute('aria-pressed', b.dataset.w == pref.w));
  document.querySelectorAll('#hum button').forEach(b => {
   b.setAttribute('aria-pressed', b.dataset.h == HS());
   b.hidden = +b.dataset.h > pref.n;
  });
  $('humt').textContent = HS() < 2 ? `你和 ${pref.n - 1} 個電腦對手玩。` : `同一部裝置輪流玩。要保密的選擇，畫面會先遮住，交給下一個人才打開。${pref.n > HS() ? `另外 ${pref.n - HS()} 個由電腦補位。` : '全部都是真人，沒有電腦。'}`;
  $('nms').innerHTML = HS() < 2 ? '' : [ 0, 1, 2, 3 ].slice(0, HS()).map(i => `<label>${PNM(i)}<input id="nm${i}" data-i="${i}" maxlength="6" autocomplete="off" placeholder="${PNM(i)}" value="${NMC((pref.nms || [])[i])}"></label>`).join('');
  $('nms').hidden = HS() < 2;
  document.querySelectorAll('#len button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l == '1' == !!pref.long));
  $('lent').textContent = pref.long ? '大約 32 輪。玩到一半，社會可能變天，舊帳照算，電腦也可能改變打法。' : '大約 15 輪，從頭到尾都是同一個社會。';
  const s = loadV();
  $('resume').hidden = !(s.cfg && s.ans && s.ans.length);
  $('last').hidden = !s.last;
 };
 $('poster').innerHTML = [ [ '公寓', '工廠', '商場' ], [ '倉庫', '錢莊', '電廠' ], [ '廢墟', '醫院', '廢墟' ] ].map((a, i) => `<div>${a.map((n, j) => pic(n, [ '#ffd447', '#7cc8ff', '#ff8f7a' ][(i + j) % 3])).join('')}</div>`).join('') + '<h1>景氣遁環</h1><p>循環一定會再來，你走得掉嗎？</p>';
 $('num').onclick = e => {
  const n = +e.target.dataset?.n;
  if (n) {
   pref.n = n;
   home();
   save();
  }
 };
 $('hum').onclick = e => {
  const h = +e.target.dataset?.h;
  if (h) {
   pref.hs = h;
   home();
   save();
  }
 };
 $('nms').oninput = e => {
  (pref.nms = pref.nms || [])[+e.target.dataset.i] = NMC(e.target.value);
  save();
 };
 $('rcb').onclick = () => {
  const d = recD($('rct').value);
  $('rcm').textContent = d.e || '';
  if (d.e) return;
  $('rct').value = '';
  begin(d.c, d.a);
  frames.length && review(0);
 };
 {
 };
 $('len').onclick = e => {
  const l = e.target.dataset?.l;
  if (l) {
   pref.long = l == '1';
   home();
   save();
  }
 };
 $('wld').onclick = e => {
  const w = e.target.closest('button')?.dataset.w;
  if (w) {
   pref.w = w;
   home();
   save();
  }
 };
 const world = () => pref.w == 'r' ? Math.floor(Math.random() * 3) : +pref.w;
 $('tec').checked = TE;
 $('tec').onchange = e => setTE(e.target.checked);
 $('start').onclick = () => {
  const seed = Math.floor(Math.random() * 4294967295);
  begin({
   seed,
   foes: FOE(pref.n - HS()),
   hs: HS(),
   nms: HS() > 1 ? [ 0, 1, 2, 3 ].slice(0, HS()).map(i => NMC((pref.nms || [])[i])) : void 0,
   hide: false,
   v: 28.5,
   ...OPT(),
   w: world(),
   long: pref.long,
   pick: pref.w != 'r'
  }, []);
 };
 $('resume').onclick = () => {
  const s = load();
  begin(s.cfg, s.ans);
 };
 $('last').onclick = () => {
  const s = load();
  begin(s.last.cfg, s.last.ans);
  frames.length && review(0);
 };
 // 電腦對手：每個一半機會似真人、一半機會精明，開局先定
 const OPT = () => ({ hard: false, hum: false, mix: true }), FOE = n => T.map(t => [ Math.random(), t ]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
 // ── 逐步教學 ── 引擎每做完一步就通知一聲，呢度影低嗰刻枱面。淨係記錄，唔郁規則
  const HUT = [ '', '先顧自己', '一毛不拔', '憑感覺湊' ];
  let RS = [], ACT = [], LP = 0, OPN = {}, SEENP = new Set;
 const capS = (k, d) => {
  if (k == 'a') {
   ACT.push(d);
   return;
  }
  G.log.length < LP && (LP = 0);
  const t = {
   k,
   d: d || {},
   acts: ACT,
   lg: G.log.slice(LP),
   mt: mtS({
    e: G.era
   }, G.w, false),
   c: G.ps.map(p => p.c),
   b: G.ps.map(p => p.b.map(x => [ x.n, x.k ])),
   out: G.ps.map(p => p.out),
   neg: G.ps.map(p => p.neg),
   ab: G.ps.map(p => p.ab),
   px: G.pr(),
   kk: G.k,
   red: Math.min(3, G.red),
   tre: G.tre,
   cd: G.debtN(),
   un: G.un || 0,
   ml: G.ml(),
   rt: G.rate(),
   fee: G.fee(),
   e: G.era,
   r: G.r,
   w: G.w,
   pub: G.pub.length,
   ord: (G.ord || G.ps.map(p => p.i)).slice(),
   pop: !!G.pop,
   hole: G.hole(),
   liq: G.liquid(),
   size: G.size(),
   num: Object.fromEntries(Object.keys(B).map(n => [ n, G.num(n) ])),
   inc: Object.fromEntries(Object.keys(B).map(n => [ n, G.inc(n) ]))
  };
  ACT = [];
  LP = G.log.length;
  if (k == 'st') {
   RS = [];
   OPN = {};
   capS.p = t;
   return;
  }
  t.p = capS.p || t;
  capS.p = t;
  RS.push(t);
 };
 // 真人幾多個、部機喺邊個手上。一個真人嗰陣，全部同以前一樣
 let HOLD = null, CVR = false;
 const MP = () => !!cfg && (cfg.hm || []).length > 1, YOU = i => MP() ? nm(i) : '你', WHO = () => y.to != null ? y.to : y.p.i, SEC = () => [ 'dec', 'resist', 'scrap', 'give' ].includes(y.ask);
 const NMC = s => String(s || '').replace(/[<>&"'`\\{}$]/g, '').trim().slice(0, 6), PNM = i => '玩家' + (i + 1);
 const mkPl = c => {
  const H = c.hs || 1, names = c.foes.map((f, i) => c.hide || c.hum || c.mix ? '電腦' + has[i] : c.foes.filter(x => x == f).length > 1 ? f + has[c.foes.slice(0, i).filter(x => x == f).length] : f);
  const pl = c.foes.map((f, i) => ({
   name: names[i],
   sty: f,
   k: i + H
  }));
  if (H < 2) {
   pl.splice(c.seed % (pl.length + 1), 0, {
    name: '你',
    k: 0
   });
   return pl;
  }
  const hs = [ ...Array(H).keys() ].map(i => ({
   name: NMC((c.nms || [])[i]) || PNM(i),
   k: i
  }));
  hs.forEach((p, i) => {
   [ ...hs.slice(0, i), ...pl ].some(q => q.name == p.name) && (p.name = p.name.slice(0, 5) + (i + 1));
  });
  const L = [ ...hs, ...pl ], t = c.seed % L.length;
  return [ ...L.slice(t), ...L.slice(0, t) ];
 };
 const cover = () => `<div class="cvr"><p>請把裝置交給</p><h2><i style="background:${col(cfg.me)}"></i>${nm(cfg.me)}</h2><p>${{
  dec: '暗中選借還是不借。其他人不要看。',
  resist: '暗中選是否反抗。其他人不要看。',
  scrap: '暗中選湊多少錢。其他人不要看。',
  give: '暗中選湊多少錢。其他人不要看。',
  turn: '輪到他行動。這一步公開做，大家可以一起看。',
  interest: '他付不起利息，要賣房。',
  raise: '他錢不夠，要賣房。',
  grab: '輪到他撿便宜。',
  keep: '他要選留下哪幾棟房子。',
  lose: '他要交出一棟房子。'
 }[y.ask] || '輪到他。'}</p><div class="row k">${btn('mehold', `我是${nm(cfg.me)}，開始`, '', 0, 'p')}</div></div>`;
 // ── 紀錄碼 ── 規則版本、種子數、座位、每個選擇。冇名
 const AK = { build: 'b', work: 'w', hike: 'h', sell: 's', cut: 'c', repay: 'r', fsell: 'f', buy: 'u', quit: 'q', give: 'g' }, KA = Object.fromEntries(Object.entries(AK).map(([ a, b ]) => [ b, a ]));
 const encA = a => a === true ? 'Y' : a === false ? 'N' : Array.isArray(a) ? 'A' + a.join('.') : typeof a == 'number' ? '' + a : AK[a.t] + (a.t == 'build' ? a.i + (a.loan ? 'L' : '') : a.t == 'buy' ? a.o + '.' + a.i : a.i ?? a.o ?? ''), decA = s => {
  if (s == 'Y' || s == 'N') return s == 'Y';
  if (s[0] == 'A') return s.length > 1 ? s.slice(1).split('.').map(Number) : [];
  if (/^-?\d+$/.test(s)) return +s;
  const t = KA[s[0]], z = s.slice(1);
  if (!t) throw Error('code');
  if (t == 'work' || t == 'quit') return { t };
  if (t == 'build') return { t, i: parseInt(z), loan: z.endsWith('L') ? 1 : 0 };
  if (t == 'buy') { const [ o, i ] = z.split('.').map(Number); return { t, o, i }; }
  return t == 'hike' ? { t, o: +z } : { t, i: +z };
 }, sum9 = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
 // 引擎由頭行一次，逢係畫面停就補返「下一步」，咁紀錄碼淨係要記真人嘅選擇
 const run9 = (c, f) => {
  const z = newGame({ seed: c.seed, players: mkPl(c), v: c.v, w: c.w || 0, long: !!c.long, hard: !!c.hard, hum: !!c.hum, mix: !!c.mix });
  let s = z.it.next(), n = 0;
  const all = [];
  while (!s.done && !z.G.over && n++ < 9999) {
   const a = f(s.value);
   if (a === void 0) break;
   all.push(a);
   s = z.it.next(a);
  }
  return [ all, !!z.G.over ];
 };
 const recC = () => {
  const L = [];
  let i = 0;
  run9(cfg, v => {
   const a = ans[i++];
   a !== void 0 && v.ask && L.push(encA(a));
   return a;
  });
  const b = [ 'JQ1', cfg.v, cfg.seed.toString(36), [ cfg.w, +!!cfg.long, cfg.hs || 1, cfg.mix ? 3 : cfg.hard ? 2 : cfg.hum ? 0 : 1, +!!cfg.pick ].join(''), cfg.foes.map(f => T.indexOf(f)).join('') || 'x', L.join(',') ].join(':');
  return b + ':' + sum9(b);
 };
 const recD = s => {
  s = String(s).replace(/\s+/g, '');
  const m = s.match(/JQ1:([\d.]+):([0-9a-z]+):(\d{5}):([0-3]*|x):([^:]*):([0-9a-z]+)/);
  if (!m) return { e: '找不到紀錄碼。要由 JQ1 開始，整段一起貼。' };
  if (sum9(m[0].slice(0, m[0].lastIndexOf(':'))) != m[6]) return { e: '這段碼不完整，或者被改過。請對方再複製一次。' };
  const [ w, l, h, o, p ] = m[3].split('').map(Number), foes = m[4] == 'x' ? [] : m[4].split('').map(i => T[i]), c = { seed: parseInt(m[2], 36), foes, hide: false, v: +m[1], w, long: !!l, hs: h, hard: o == 2, hum: o == 0, mix: o == 3, pick: !!p, rp: 1 };
  if (c.v < 28 || w > 2 || h < 1 || h + foes.length < 3 || h + foes.length > 4) return { e: '這段碼不對這個版本。' };
  try {
   const L = m[5] ? m[5].split(',').map(decA) : [];
   let i = 0;
   const [ a, ok ] = run9(c, v => v.ask ? L[i++] : 1);
   return ok && i == L.length ? { c, a } : { e: '這一局未玩完，重播不到。' };
  } catch (e) {
   return { e: '這段碼重播不到，可能是舊版本。' };
  }
 };
 const cp9 = (b, T9, lb) => {
  const no9 = () => {
   b.textContent = '複製不到，請在下面的框裡選取';
   let x = document.querySelector('.cpy');
   x || (x = document.createElement('textarea'), x.className = 'cpy', x.readOnly = true, (b.closest('.row') || b).after(x));
   x.setAttribute('aria-label', lb);
   x.value = T9;
   x.focus();
   x.select();
  };
  navigator.clipboard ? navigator.clipboard.writeText(T9).then(() => b.textContent = '複製了', no9) : no9();
 };
 const begin = (c, a) => {
  RS = [];
  ACT = [];
  LP = 0;
  OPN = {};
  SEENP.clear();
  capS.p = null;
  const pl = mkPl(c), seat = pl.findIndex(p => !p.sty);
  skB = '';
  skM = '';
  LD = LR = [];
  PRE = MID = DM9 = SN9 = null;
  REC = [];
  CUR = [];
  cfg = {
   ...c,
   me: seat,
   hm: pl.map((p, i) => p.sty ? -1 : i).filter(i => i >= 0),
   col: pl.map(p => p.k)
  };
  HOLD = null;
  CVR = false;
  g = newGame({
   seed: c.seed,
   players: pl,
   v: c.v || 1,
   w: c.w || 0,
   long: !!c.long,
   hard: !!c.hard,
   hum: !!c.hum,
   mix: !!c.mix
  });
  G = g.G;
  G.hook = capS;
  ans = [];
  lots = [];
  frames = [];
  fmark = 0;
  cmk = 0;
  rv = -1;
  mark = 0;
  sub = null;
  tip = null;
  y = g.it.next().value;
  try {
   for (const x of a) {
    y.stop == 'round' && (RS = []);
    place();
    mark = G.log.length;
    y = g.it.next(x).value;
    G.log.length < mark && (mark = 0);
    ans.push(x);
    snap();
    if (G.over) break;
   }
  } catch {
   return begin(c, []);
  }
  $('home').hidden = true;
  $('game').hidden = false;
  enter();
 };
 let skB = '', skM = '';
 const step = a => {
  y.stop == 'round' && (RS = []);
  mark = G.log.length;
  const v = y;
  try {
   y = g.it.next(a).value;
  } catch (e) {
   console.error(e);
   return begin(cfg, ans.slice());
  }
  y === void 0 && (y = v);
  G.log.length < mark && (mark = 0);
  ans.push(a);
  snap();
  enter();
 };
 const enter = () => {
  rv = -1;
  sub = null;
  sel = [];
  CVR = false;
  if (MP()) {
   if (y.ask) {
    cfg.me = WHO();
    HOLD != cfg.me && (y.ask == 'take' || y.ask == 'sellto' ? soldG = 0 : (CVR = true, HOLD = null, soldG = 0));
   } else if (y.stop == 'end') cfg.me = cfg.hm[0];
  }
  num = y.ask == 'give' ? Math.min(y.p.c, Math.max(1, SHR(y.p, G.crisis.hole) - (y.two ? 0 : HB(y.p)), Math.min(soldG, G.crisis.hole))) : 0;
  tip = coach ? lesson() : null;
  tip && (seen[tip[0]] = 1);

  place();
  save();
  draw();
  $('dock').scrollTop = 0;
  $('board').scrollTop = 0;
 };
 // ── 城市板 ──
  const place = () => {
  const all = [ ...G.ps.flatMap(p => p.b.map(x => ({
   x,
   o: p.i
  }))), ...G.pub.map(x => ({
   x,
   o: -1
  })) ], m = new Map(all.map(a => [ a.x.id, a ]));
  (y?.stop == 'reborn' || G.era == 0 && lots.includes('ruin')) && (lots = []);
  lots = Array.from({
   length: Math.max(4 * G.n, G.slots)
  }, (_, i) => {
   const id = lots[i];
   return m.has(id) ? id : id && G.era == 2 ? 'ruin' : void 0;
  });
  for (const id of m.keys()) if (!lots.includes(id)) {
   let i = lots.indexOf(G.era == 2 ? 'ruin' : void 0);
   i < 0 && (i = lots.indexOf(G.era == 2 ? void 0 : 'ruin'));
   lots[i] = id;
  }
  return m;
 };
 const view = () => {
  const m = place(), n = G.n, E = G.era, C = G.crisis, HF = y.stop == 'half' || y.ask == 'keep' && G.cyc == 1, ow = HF ? G.path[G.act] : G.w, v = {
   w: ow,
   e: HF ? 2 : E == 2 ? G.inf ? 3 : G.known && !G.w ? 4 : 2 : E
  };
  const c = CN[Math.min(3, 2 * G.act + Math.min(1, G.cyc) + (y.stop == 'reborn' ? 1 : 0))];
  v.era = HF ? `<small>第二週期完，${WN[ow] == WNX() ? '世界沒有變' : `${[ '自由', '氾濫', '暴君' ][ow]}轉${XX() ? '極度氾濫' : [ '自由', '氾濫', '暴君' ][G.w]}`}</small>半場` : `<small>${c}${G.known || cfg.pick ? `，${[ XX() && !HF ? '極度氾濫' : '自由', '氾濫', '暴君' ][XX() && !HF ? 0 : G.w]}${G.known && G.w == 2 ? `，動亂 ${G.un}` : ''}` : ''}</small>${HF ? '半場' : E == 2 ? C ? (LQ() ? '清算' : kn(G.inf)) + '末世' : '末世' : [ '增量', '存量' ][E] + '第 ' + G.r + ' 輪'}`;
  let blank = Math.max(0, 4 * n - G.slots);
  const free = lots.map((v, i) => v === void 0 ? i : -1).filter(i => i >= 0), shut = new Set(free.slice(free.length - blank));
  v.lots = lots.map((id, i) => {
   const a = m.get(id);
   if (a) return `<button class="lot" data-b="${a.x.n}" data-o="${a.o}" data-k="${a.x.k}" style="--o:${col(a.o)}" aria-label="${nm(a.o)}的${a.x.n}${a.x.k ? '，欠 ' + a.x.k * 10 + ' 元' : ''}">${a.x.k ? `<b>欠${a.x.k * 10}</b>` : ''}${pic(a.x.n, col(a.o))}<span>${a.x.n}</span></button>`;
   return id == 'ruin' ? `<div class="lot">${pic('廢墟')}<span>倒閉</span></div>` : shut.has(i) ? '<div class="lot x"><i></i><span>封地</span></div>' : '<div class="lot e"><i></i><span>空地</span></div>';
  }).join('');
  const KN = G.known, fl = y.stop == 'round' && !quiet && rv < 0, EC = E == 2 ? HF ? [ '半場', '' ] : [ SZ('末世', ow), C ? [ G.inf ? '付息關' : '升息關', '清債關' ][C.t] : G.over || y.stop == 'score' ? '過了' : ow == 1 ? '等開始' : '等擲骰子' ] : [ [ '增量', '存量' ][E], [ '3 張紅轉存量', "3 張紅轉" + (W(0) ? '冬天' : '末世') ][E] ], nt = `週期 ${Math.min(1, G.cyc) + 1}/2`;
  const cd = (k, c, t, x, l) => `<button class="tc ${c}" data-c="${k}" aria-label="${l || t}"><b>${t}</b><small>${x}</small></button>`;
  v.tb = cd('era', 'era e' + (HF ? 2 : E), EC[0], EC[1], '時代牌：' + EC[0]) + (KN || cfg.pick ? cd('wld', 'wd w' + ow + (KN ? '' : ' dim'), XX() && !HF ? '極度<br>氾濫' : [ '自由', '氾濫', '暴君' ][ow], KN ? nt : '未揭曉', '世界牌：' + (XX() && !HF ? '極度氾濫' : WN[ow])) : cd('wld', 'back q', '？', '存量揭曉', '世界牌未翻')) + (E < 2 ? `<button class="tc kr" data-c="deck" aria-label="危機 ${G.k} 級，擲到 2 至 ${G.k + 1} 拿紅牌"><b>${G.k}</b><small>危機</small></button><span class="gp"><span class="fp">${(LR.length ? LR : [ 0, 0 ]).map((v, i) => d20(v, v ? LD[i] : '', fl ? 'rl' : '')).join('')}</span><small class="tk"><i class="G${G.gu ? ' off' : ''}">金</i><i class="E${G.bu ? ' off' : ''}">災</i></small></span><button class="gp" data-c="red" aria-label="紅牌 ${Math.min(3, G.red)} 張"><span class="rs">${[ 0, 1, 2 ].map(i => `<i class="${i < G.red ? 'on' : ''}${fl && i < G.red && i >= G.red - LD.filter(c => c == 'R').length ? ' lt' : ''}">${i < G.red ? '紅' : ''}</i>`).join('')}</span><small>紅牌 ${Math.min(3, G.red)}/3</small></button>` : E < 2 ? `<button class="tc back pile${fl ? ' sh' : ''}" data-c="deck" aria-label="景氣牌堆 ${G.D.length} 張"><b>${G.D.length}</b><small>景氣牌</small></button><span class="gp"><span class="fp">${(LD.length ? LD : [ '', '' ]).map((c, i) => `<i class="${c || 'no'}${fl ? ' fl' : ''}" style="animation-delay:${.7 + i * .35}s">${c ? CNM[c] : ''}</i>`).join('')}</span><small>這一輪翻</small></span><button class="gp" data-c="red" aria-label="紅牌 ${Math.min(3, G.red)} 張"><span class="rs">${[ 0, 1, 2 ].map(i => `<i class="${i < G.red ? 'on' : ''}${fl && i < G.red && i >= G.red - LD.filter(c => c == 'R').length ? ' lt' : ''}">${i < G.red ? '紅' : ''}</i>`).join('')}</span><small>紅牌 ${Math.min(3, G.red)}/3</small></button>` : `<button class="tc ${G.kinds.length > 2 * G.act + G.cyc && y.stop != 'doom' && !HF ? 'dk' : 'back q'}" data-c="doom" aria-label="末世骰"><b>${G.kinds.length > 2 * G.act + G.cyc && y.stop != 'doom' && !HF ? SZ(kw(G.cyc), ow) : '？'}</b><small>${ow == 1 ? '末世' : '末世骰'}</small></button>`) + (E < 2 ? `<button class="tc kr hl" data-c="bomb" aria-label="財赤 ${G.hole()} 張"><b${G.hole() > 99 ? ' class="w3"' : ''}>${G.hole()}</b><small>財赤${G.pop ? '<br>已崩' : ''}</small></button>` : '') + (W(2) && !HF ? `<button class="tc pool" data-c="pool" aria-label="暴君私庫，暴政尺第 ${G.lv + 1} 級"><b>盒</b><small>${G.free ? "收手" : `第 ${G.lv + 1} 級`}</small></button>` : '');
  const tr = TR, hi = HOT() ? HI9() : 99;
  v.ru = `<button class="pd" data-c="px" aria-label="房價骰，第 ${G.price + 1} 級">${die(12, G.price + 1)}</button><div class="cells" style="--n:${tr.length}">${tr.map((p, i) => `<span class="${i == G.price ? 'at' : i > hi && i <= G.P.cap[G.w] ? 'hot' : i > (KN ? G.P.cap[G.w] : 6) ? 'na' : ''}">${p}${G.ps.filter(q => q.mx === p).map((q, j) => `<u style="--o:${col(q.i)};--j:${j}"></u>`).join('')}</span>`).join('')}</div><p><span>房價 <b>${G.pr()}${E < 2 && G.icl && G.icl.t != G.icl.f ? G.icl.t > G.icl.f ? '↑' : '↓' : ''}</b></span><span>生活費 <b>${G.fee()}</b></span><span>物價 <b>${G.ml()}</b></span><span>每棟可借 <b>${G.loan()}</b> 張</span>${BO() && !G.shut() ? `<span>債價 <b>${G.bp()}</b></span>` : ''}</p>`;
  const DN = G.debtN();
  const bondT = `<h2>城市債</h2><p>城市欠 <b>${DN}</b> 張，每張 10 元。${G.w == 1 && KN ? '等到第二次末世清算。' : '到末世的清債關要還。'}每次結帳，每張給外資利息 ${G.crate()} 元：照利息尺，但城市最多付 2 元。</p><p>全部是向外資借的。有人移民，也會加在這裡：這個週期已經走了 <b>${GN()}</b> 個，下一個走，再加 ${E19.XD[GN()] || 0} 張。</p>`;
  const cnt = k => G.D.filter(x => x == k).length;
  v.tc = {
   px: `<h2>房價骰：第 ${G.price + 1} 級，${G.pr()} 元</h2>${die(12, G.price + 1, 'px', 'xl')}<p>一顆十二面骰，<b>不用擲，只轉面</b>。房子的買賣價、生活費、加租和公寓的租，都跟著這個數。</p><table>${[ 0, 6 ].map(o => `<tr>${[ 0, 1, 2, 3, 4, 5 ].map(i => `<td${i + o == G.price ? ' class="at"' : ''}><small>${i + o + 1} 級</small><br>${TR[i + o]}</td>`).join('')}</tr>`).join('')}</table>`,
   era: `<h2>時代牌：${EC[0]}</h2><p>時代牌不必抽，看紅牌夠不夠 3 張。</p><ul><li><b>增量：</b>有空地蓋房。紅牌滿 3 張就翻去存量。空地蓋滿，每輪自動多 1 張紅牌。</li><li><b>存量：</b>危機升得快了，結帳要付生活費，也可以向人加租。紅牌再夠 3 張，就翻去末世。</li><li><b>末世：</b>先過升息關，再過清債關。撐過去就重生，回到增量。</li></ul>`,
   wld: `<h2>世界牌：${KN || cfg.pick ? XX() && !HF ? '極度氾濫' : WN[ow] : '未翻'}</h2><p>${cfg.pick ? '這一局是你自己選的世界。' : '開局擲一顆六面骰：1、2 暴君，3、4 自由，5、6 氾濫，所有人都看得到。'}一個世界走兩個週期：第一次是教你，第二次才見真章。</p>${KN || cfg.pick ? `<p>${XX() && !HF ? XTT() : wt(ow)}</p>` : ''}<h3>長局到了半場怎麼變</h3><table class="wt"><tr><td>自由</td><td>守不住變暴君。守得住，但有 2 個人破產，或者全城帶 ${3 * n} 張債進入末世，變氾濫。</td></tr><tr><td>氾濫</td><td>清算守得住，城市債少於 ${7 * n} 張變自由；${7 * n} 張或以上，變極度氾濫。守不住變暴君。</td></tr><tr><td>暴君</td><td>反抗成功過就變自由。沒有成功過，守不住變氾濫。</td></tr></table><p>${LG() ? '' : '這一局是標準局，只有兩個週期，所以從頭到尾都是同一個世界。'}以上都不符合就維持原狀。換世界的時候，每人最多帶 2 棟房子。</p>`,
   deck: E < 2 ? `<h2>危機 ${G.k} 級</h2><p>每輪結束擲兩顆二十面骰。危機愈高，拿紅牌的點數範圍愈大。</p>${ST20(G.k, G.gu, G.bu, LR)}<ul style="margin-top:10px"><li><b>2 至 ${G.k + 1}：</b>紅牌。先結帳，再拿紅牌。兩顆都擲到紅牌、又還沒轉時代，就是房市重挫。</li><li><b>其他：</b>平安。</li></ul>${TKT('金')}${G.gu ? '<p><b>這個時代已經出過，再擲到 20 當作平安。</b></p>' : ''}${TKT('災')}${G.bu ? '<p><b>這個時代已經出過，再擲到 1 當作平安。</b></p>' : ''}<p>${TKN}</p><h3>危機怎麼動</h3><table class="wt"><tr><td>起步</td><td>增量 3 級，存量 4 級</td></tr><tr><td>每過一輪</td><td>增量加 1，存量加 2</td></tr><tr><td>有人借錢</td><td>${n > 3 ? `2 個人加 1，${n - 1} 個或以上加 2` : '2 個或以上加 2'}</td></tr><tr><td>拿紅牌</td><td>每張減 1</td></tr></table><p>醫院的租也是看危機。</p>` : '',
   red: `<h2>紅牌，${Math.min(3, G.red)} 張</h2><p>滿 3 張就進入下一個時代，之後清空重新計算。商場和倉庫的租，看最上面那張牌。利率不看紅牌，看利息尺。</p><table class="vs"><tr><th></th><th>沒有紅牌</th><th>1 張</th><th>2 張</th></tr><tr><td>商場</td><td>8 元</td><td>5 元</td><td>2 元</td></tr><tr><td>倉庫</td><td>2 元</td><td>5 元</td><td>8 元</td></tr></table>`,
   doom: '<h2>末世骰</h2><p>擲一顆六面骰：1 至 4 收縮，5、6 通膨。氾濫不必擲：第一次一定是借外債救市，第二次一定是清算。</p>',
   bomb: E < 2 ? bcH() : '',
   pool: `<h2>暴君私庫</h2><p>一個真的盒子。每個人都看著錢進去，但沒有人知道確實的數目。現在${RP()}${G.pool >= 20 ? ' 元' : ''}。反抗成功才打開，由反抗的人平分。</p>${TYT(G.lv)}<p>${G.free ? '<b class="good">這個存量反抗成功了，暴君不再出手。</b>' : `現在第 ${G.lv + 1} 級。沒有人反抗，下一輪升 1 級，最高第 4 級。每次進入存量，由第 1 級開始。`}</p>${RTT(G.free || G.era != 1 ? -1 : Math.min(2, G.fc || 0))}<p>暴君這個存量偷借了 <b>${G.sk1 || 0}</b> 張城市債，反抗成功就一筆勾銷。</p>`,
   debt: bondT,
   ir: `<h2>利率：每張債 ${G.rate()} 元</h2>${G.icl ? `<div class="irb">${cb('ic|' + G.icl.i)}</div>` : ''}<p>每輪開頭翻一張景氣卡，<b>利率和房價一起動</b>。利率由 0 至 6 元。房價尺一動，生活費、物價、每棟可借多少張、公寓的租金都跟著變。</p><p>城市債一樣要付利息，但最多每張 2 元。24 張牌用足兩個週期，半場才洗。</p><p><b>翻過 ${(G.icu || []).length} 張，牌堆剩 ${(G.icd || []).length} 張。</b>翻過的牌打開放，人人看得到。</p>${G.icd ? `<table class="vs ty"><tr><th>${[ '自由', '氾濫', '暴君' ][G.w]}，${E ? '存量' : '增量'}</th>${ICG.map(x => `<th>${x[0]}</th>`).join('')}</tr><tr><td>一副 24 張</td>${ICN(E19.IC.map((_, i) => i), G.w, E ? 1 : 0).map(v => `<td>${v}</td>`).join('')}</tr><tr><td>翻過</td>${ICN(G.icu, G.w, E ? 1 : 0).map(v => `<td>${v}</td>`).join('')}</tr></table><table class="vs ty"><tr><th>房價</th>${PCC.map(k => `<th>${PCT(k).replace(' 級', '')}</th>`).join('')}</tr><tr><td>一副 24 張</td>${PCN(E19.PC.map((_, i) => i), G.w, E ? 1 : 0).map(v => `<td>${v}</td>`).join('')}</tr><tr><td>翻過</td>${PCN(G.icu, G.w, E ? 1 : 0).map(v => `<td>${v}</td>`).join('')}</tr></table>` : ''}`,
   fx: `<h2>外資：${G.liquid() ? G.fok() ? '在場' : '在場，這一輪已經收了一棟' : '走了'}</h2><p><b>外資每輪只收一棟，全桌計。</b>照低一級的價收，收完房價跌 1 級，外資牌打橫放，下一輪才放回直。</p><ul><li><b>增量：</b>紅牌還不夠 3 張都在場。</li><li><b>存量：</b>自由和氾濫 1 張或以下，暴君要 0 張才在場。</li><li><b>崩盤、緊縮，或者房價只剩 5 元：</b>不在場。</li></ul><p>工廠的租看外資：在場 5 元，走了 2 元。灰色的房子就是外資房${G.fsx9() ? `，末世每棟分擔 2 元${G.w == 1 ? '，清算每棟 5 元' : ''}` : '。暴君封鎖邊境，末世外資不會分擔'}。</p>`
  };
  v.st = E == 2 ? `<div>城市庫<strong>${G.tre} 元</strong></div><div>銀行缺口<strong>${C && (y.stop == 'shock' || y.stop == 'result' || y.stop == 'short' || y.ask == 'scrap' || y.ask == 'give' || y.fine) ? C.hole + ' 元' : G.over || HF || y.stop == 'score' ? '—' : C && C.t && (y.ask == 'grab' || y.stop == 'grabbed') ? '填了' : '未知'}</strong></div><div>末世<strong>${C ? [ G.inf ? '付息' : '升息', '清債' ][C.t] + '關' : G.over || HF || y.stop == 'score' ? '過了' : y.stop == 'kind' ? LQ() ? '清算' : kn(G.inf) : y.stop == 'bail' ? '救市' : '未知'}</strong></div>` : `<button data-c="ir">利率<strong>${G.rate()} 元${G.icl && G.icl.b != G.icl.a ? `<i class="${G.icl.b > G.icl.a ? 'bad' : 'good'}">${G.icl.b > G.icl.a ? '↑' : '↓'}</i>` : ''}</strong></button><div>城市庫<strong>${G.tre} 元</strong></div><button data-c="debt">城市債<strong>${DN} 張</strong></button><button data-c="fx" class="fx${G.liquid() ? '' : ' out'}">外資<strong>${G.liquid() ? G.fok() ? '在場' : '收了' : '走了'}</strong></button>`;
  v.pl = G.ps.map(p => `<div style="--o:${col(p.i)}"${y.p === p && y.ask ? ' class="on"' : ''}><p><span>${G.ord ? `<i class="od" title="行動順序" aria-label="行動順序 ${G.ord.indexOf(p.i) + 1}">${G.ord.indexOf(p.i) + 1}</i>` : ''}${p.name}${p.out ? `<small>（${OUTT()}）</small>` : ''}${p.neg ? `<em class="b">欠 ${p.neg}</em>` : ''}${p.fz ? `<em class="b">凍 ${p.fz}</em>` : ''}${p.gd && !p.neg ? `<em class="h">恩${p.gd}</em>` : ''}</span><span>${p.gone ? '' : E == 2 && y.stop != 'doom' ? `現金 ${p.c}` : `${p.neg ? '身' : '身家'} ${G.net(p) < 0 ? '−' + -G.net(p) : G.net(p)}`}</span></p><p${p.ab && p.bo && debt(p) ? ' class="t6"' : ''}>${p.gone ? `<span>養老 <b>${p.pen}</b></span><span>海外 <b>${p.ab}</b></span>` : `${E == 2 && y.stop != 'doom' ? '' : `<span>${p.ab || p.bo ? '現' : '現金'} <b>${p.c}</b></span>`}<span>房子 <b>${p.b.length}</b></span>${p.ab && !debt(p) ? '' : `<span>債 <b>${debt(p)}</b></span>`}${p.ab && p.bo && debt(p) && !p.pen ? '' : `<span>${p.ab || p.bo ? '養' : '養老'} <b>${p.pen}</b></span>`}${p.ab ? `<span>${G.shut() ? '凍' : '外'} <b>${p.ab}</b></span>` : ''}`}${p.bo ? `<span>券 <b>${p.bo}</b></span>` : ''}</p></div>`).join('');
  v.ow = Object.keys(B).map(n => [ n, ...G.ps.map(p => p.b.filter(x => x.n == n).length), G.pub.filter(x => x.n == n).length ]);
  v.nm = G.ps.map(p => p.name);
  v.own = v.ow.map(([n, ...c]) => {
   const t = c.reduce((a, b) => a + b, 0);
   return `<span class="${t ? '' : 'z'}">${n}<b>${t}</b><em>${c.map((k, i) => `<i style="--o:${col(i < G.n ? i : -1)}"></i>`.repeat(k)).join('')}</em></span>`;
  }).join('');
  v.mt = mtS(v, ow, HF);
  return v;
 };
 const ODR = () => G.ord ? `<h3>行動順序牌</h3><ol class="odl">${G.ord.map((i, j) => {
  const a = G.rkA && G.rkA[i];
  return `<li style="--o:${col(i)}"><b>${j + 1}</b><span>${G.ps[i].name}</span><small>${a ? a.bk ? `破產，末世前 ${a.b < 0 ? '−' + -a.b : a.b} 元` : `${a.e} 元` : ''}</small></li>`;
 }).join('')}</ol><p class="s">${G.rkA ? '照上個週期名次。破產的排後面，再比末世前身家。同分就擲骰子。' : '第一個週期擲骰子決定。下個週期起，照上個週期名次。'}</p>` : '';
 let cur, LD = [], LR = [];
 const note = () => {
  if (y.stop == 'round') {
   SN9 = pre9(G.ps.map(p => p.gone ? 0 : G.net(p)));
   CUR.push({ k: 2 * G.act + G.cyc, e: G.era, r: G.r, a: avgOf(SN9.t), s: !y.skip });
   y.turn && !G.era && REC.push({ ...SN9, at: '增量完結' });
  }
  y.stop == 'burst' && SN9 && REC.every(x => x.t + '' != SN9.t + '') && REC.push({ ...SN9, at: '崩盤之前' });
  y.stop == 'reborn' && (REC = []);
  if (y.stop == 'doom') {
   FHW = null;
   DM9 = { ...pre9(G.ps.map(p => p.gone ? 0 : G.net(p))), at: '末世前' };
   CUR.push({ k: 2 * G.act + G.cyc, e: 1, r: 99, a: avgOf(DM9.t), s: true });
   REC.push(DM9);
   G.cyc == 1 && (PRE = REC.reduce((a, b) => b.a > a.a ? b : a), PRE.L = REC.map(x => [ x.at, x.a ]));
  }
  y.stop == 'shock' && (FHX = { h: G.crisis.hole, p: G.pool || 0, al: G.ps.reduce((a, p) => a + p.c + p.b.filter(x => !x.k).reduce((s, x) => s + G.val(x), 0), 0) });
  y.stop == 'result' && !y.ok && !FHW && (FHW = FHX);
  y.stop == 'reborn' && y.half && PRE && (MID = mid9());
  if (y.stop == 'round') {
   LD = y.d.slice();
   LR = (y.rl || []).slice();
  } else [ 'stock', 'reborn', 'bail', 'doom', 'half' ].includes(y.stop) && (LD = LR = []);
 };
 // 桌布模式：實體枱面嘅模擬。對手手上幾多錢，要自己開「程式幫手計」先顯示
  let MM = false, AID = false;
 try {
  MM = localStorage.getItem('jqdh-mat') == '1';
  AID = localStorage.getItem('jqdh-aid') == '1';
 } catch (e) {}
 const lgP = m => `<ul class="lgp" aria-label="玩家顏色">${(G.ord ? G.ord : G.ps.map(p => p.i)).map((i, j) => {
  const c = col(i), q = Object.values(m.cells || {}).flat().filter(x => x && x[0] == c).length;
  return `<li style="--o:${c}"><i class="od">${j + 1}</i><b>${G.ps[i].name}</b><small>${q} 棟</small></li>`;
 }).join('')}${(k => k ? `<li style="--o:${PUB}"><b>外資</b><small>${k} 棟</small></li>` : '')(Object.values(m.cells || {}).flat().filter(x => x && x[0] == PUB).length)}</ul>`;
 const miH = v => `${lgP(v.mt)}<p><span>${v.mt.me == null ? `${nm(v.mt.mi ?? cfg.me)}已經離開` : `${nm(v.mt.mi ?? cfg.me)}手上 <b>${v.mt.me}</b> 元${v.mt.rt ? `，利率每張債 <b>${v.mt.rt}</b> 元` : ''}`}</span><button data-aid="1" aria-pressed="${AID}">程式幫我算：${AID ? '開' : '關'}</button></p>${AID ? `<small>以下是程式幫你算的。實體桌要自己心算，或者等結算才知道。</small><div class="pl">${SZ(v.pl, v.w)}</div>` : ''}`;
 const pMat = v => {
  const on = MM && !!v.mt;
  $('board').classList.toggle('mm', on);
  $('game').classList.toggle('mm', on);
  $('matw').hidden = !on;
  $('matb').setAttribute('aria-pressed', on);
  $('matb').disabled = !v.mt;
  if (on) {
   $('mi').innerHTML = miH(v);
   const mk = $('mat').querySelector('.mx'), ml = mk ? mk.scrollLeft : 0;
   $('mat').innerHTML = mxw(SZ(matSVG(v.mt, 'lv'), v.w).replace(/<\/g><\/svg>$/, '<g id=hz></g></g></svg>'));
   ml && ($('mat').querySelector('.mx').scrollLeft = ml);
  }
 };
 const sMat = () => {
  sheet('');
  $('sheet').classList.add('full');
  $('shb').innerHTML = `<div class="gb mf">${mxw(SZ(matSVG(cur.mt, 'lv bm'), cur.w))}${lg5(cur.mt)}${chipK()}</div>`;
 };
 const paint = v => {
  cur = v;
  pMat(v);
  document.body.dataset.e = v.e;
  $('st').className = 'st';
  $('lots').style.gridTemplateColumns = `repeat(${2 * G.n},minmax(0,1fr))`;
  for (const k of [ 'era', 'lots', 'own', 'tb', 'ru', 'st', 'pl' ]) $(k).innerHTML = SZ(v[k], v.w);
  $('tipb').setAttribute('aria-pressed', coach);
  $('revb').setAttribute('aria-pressed', rv >= 0);
  $('revb').disabled = !frames.length;
 };
 const draw = () => {
  if (rv >= 0) return review(rv);
  paint(view());
  if (CVR) {
   $('dock').innerHTML = SZ(cover());
   return;
  }
  const tp = tip ? `<div class="stl tpl">${SR('tip', '', `<b>${tip[1]}</b>`, '', '', `<div class="tip">${tip[2]}</div>`, OPN.tip ?? TE)}</div>` : '', pn = panel();
  $('dock').innerHTML = (MP() && y.ask ? `<p class="hvp"><i style="background:${col(cfg.me)}"></i>${HOLD == cfg.me ? `現在由<b>${nm(cfg.me)}</b>操作` : `問<b>${nm(cfg.me)}</b>，由他決定`}</p>` : '') + SZ(y.stop == 'burst' ? pn.replace('<div class="row k">', tp + '<div class="row k">') : tp + pn) + (y.stop == 'world' ? '' : pgL());
  if (y.stop == 'world' && G.hook) {
   const e = $('dock').querySelector('.kind');
   e.insertAdjacentHTML('afterend', pgL());
  }
 };
 const WH = i => `<b class="wh"><i style="background:${col(i)}"></i>${nm(i)}</b>`, FM = t => `<p class="fm"><small>公式</small>${t}</p>`, DOO = t => `<p class="doo"><small>桌面做法</small>${t}</p>`, CRW = L => `<ul class="crw">${L.map(([i, t, z]) => `<li>${WH(i)}<span>${t}</span>${z == null ? '' : `<b>${z}</b>`}</li>`).join('')}</ul>`, LGL = L => L.map(e => `${WH(e.w)} ${e.t}`).join('<br>'), BN = (w, t, n) => {
  const b = FLW.find(b => b[0] == [ '自由', '氾濫', '暴君' ][w]);
  let k = 0;
  for (let i = 1; i < b.length; i++) {
   const p = b[i], z = p[0] == '續' ? k : 0, c = p.slice(4).filter(l => l[0] == '*').length;
   if (p[1] == t) return [ i, z + (n < 0 ? c + 1 + n : n) ];
   p[0] != '外' && (k = z + c);
  }
  return null;
 };
 const HR = { K: [ 4.5, 442, 351, 50 ], P: [ 4.5, 346, 351, 96 ], N: [ 4.5, 494, 351, 51 ], T: [ 113, 561, 60, 64 ], C: [ 174, 561, 58, 64 ], H: [ 234, 561, 62, 64 ], R: [ 11, 561, 100, 64 ], I: [ 11, 799, 339, 126 ], F: [ 125, 33, 53, 72 ] };
 const dCell = t => {
  const o = [], a = t.p.mt.cells, b = t.mt.cells;
  Object.keys(B).forEach((n, i) => b[n].forEach((z, q) => {
   const y = (a[n] || [])[q];
   JSON.stringify(y || 0) != JSON.stringify(z || 0) && o.push([ 12 + i % 4 * 84.7 + 2 + q * 25.5, 188 + Math.floor(i / 4) * 78 + 18, 26.5, 54 ]);
  }));
  return o;
 };
 const aRow = (a, t) => {
  const S = (x, y) => [ a.i, x, y ];
  if (a.t == 'build') return a.k ? S(`房價 ${a.v} 元 ＝ 銀行借 ${10 * a.k} 元（${a.k} 張債）${a.v < 10 * a.k ? `，找回 ${10 * a.k - a.v} 元` : ''}`, `城市庫 ＋${a.v}`) : S(`用現金付清房價 ${a.v} 元，沒有債`, `城市庫 ＋${a.v}`);
  if (a.t == 'work') return S(`薪水 ${a.g} 元，從城市庫拿`, `＋${a.g}`);
  if (a.t == 'hike') return S(`房子數 ${a.b}（最多算 4）× 物價 ${a.m} ＝ ${a.b * a.m} 元${a.g < a.b * a.m ? `，但對方只有 ${a.g} 元` : ''}`, `＋${a.g}`);
  if (a.t == 'deal') return S(`${a.cut ? '平一級' : '照房價'} ${a.v} 元，買${a.o < 0 ? '外資' : nm(a.o)}的${a.n}${a.pay ? `。賣家要先還 ${a.k} 張債，每張 11 元，共 ${a.pay} 元，只收 ${a.v - a.pay} 元` : ''}`, `−${a.v}`);
  if (a.t == 'mkt') return S(`${a.n}賣給外資，便宜一級，${a.v} 元${a.pay ? `，還 ${a.k} 張債 ${a.pay} 元` : ''}`, `${a.v >= a.pay ? '＋' : '−'}${Math.abs(a.v - a.pay)}`);
  if (a.t == 'repay') return S('還 1 張債 ＝ 11 元', '−11');
  if (a.t == 'quit') return S(a.no ? `手上 ${a.c} 元，先給暴君 ${a.f} 元，暴君封鎖邊境，要賭一把地下錢莊` : `手上 ${a.c} 元 − 離境稅 ${a.f} 元${a.tx ? `，剩下再交三分之一，${a.tx} 元` : ''}，帶走 ${a.k} 元。稅入城市庫` + (a.xd ? `。這個週期第 ${E19.XD.indexOf(a.xd) + 1} 個走，城市債加 ${a.xd} 張` : ''), `帶走 ${a.k}`);
 };
 // 一步 → 畫面。回傳字串即係冇嘢做，夾喺下一步講；回傳空即係唔使講
  const stF = t => {
  const p = t.p, d = t.d, n = G.n, E = t.e, a1 = E ? '存量 1' : '增量 1', L = t.lg, my = MP() ? -9 : cfg.me, PM = v => v == null ? '' : v > 0 ? '＋' + v : v < 0 ? '−' + -v : '0', pxT = `房價 ${p.px} → <b>${t.px} 元</b>`, trT = `<p class="eq">城市庫 ${p.tre} → <b>${t.tre} 元</b></p>`, cdT = t.cd != p.cd ? `<p class="eq">城市債 ${p.cd} → <b>${t.cd} 張</b></p>` : '', ty = t.w == 2;
  if (t.k == 'rs') return { f: BN(t.w, a1, 1), o: [ HR.K ], t: t.r == 1 ? `危機尺留在 <b>${t.kk} 級</b>` : `危機尺 ${p.kk} → <b>${t.kk} 級</b>`, h: (t.r == 1 ? DOO('每個時代第一輪不用升。') : DOO(`危機尺的棋子向右移 ${t.kk - p.kk} 格。`) + FM(`每過一輪，${E ? '存量升 2' : '增量升 1'} 級：${p.kk} ＋ ${t.kk - p.kk} ＝ ${t.kk}`)) + '<p class="s">級數愈高，擲骰子就愈容易出紅牌。</p>' };
  if (t.k == 'ir') return { f: BN(t.w, a1, 2), o: [ HR.I, HR.P ], t: `景氣卡：利率${d.a == d.b ? `停在 <b>${d.b} 元</b>` : ` ${d.a} → <b>${d.b} 元</b>`}，房價${d.f == d.t ? `停在 <b>${d.t} 元</b>` : ` ${d.f} → <b>${d.t} 元</b>`}`, h: DOO(`翻一張景氣卡，看「${[ '自由', '氾濫', '暴君' ][t.w]}」那行的${E ? '存量' : '增量'}，利息尺和房價尺一起動。`) + `<p>牌上寫著：利率${ICT(d.d)}，房價${PCT(d.e)}。</p>` + (d.b != d.a + d.d && d.d && Math.abs(d.d) < 9 ? '<p class="s">利率最低 0 元，最高 6 元。</p>' : '') + (d.e > 0 && d.f == d.t ? '<p class="s">房價已經到頂，不再升。</p>' : d.e < 0 && d.f == d.t ? '<p class="s">房價已經到底，不再跌。</p>' : '') + '<p class="s">人人的債，新的舊的，都照這個利率付利息。</p>' };
  if (t.k == 'dec') return { f: BN(t.w, a1, 3), o: [], t: '一起翻表態牌', v: `<p class="chs">${t.ord.map(i => `<span class="${d.go[i] ? 'y' : ''}">${WH(i)}${d.go[i] == null ? '走了' : d.go[i] ? '借' : '不借'}</span>`).join('')}</p>`, h: DOO('每人蓋著一張牌，一起翻開。出「借」就一定要借錢蓋房。') };
  if (t.k == 'turn') {
   const i = d.i;
   if (p.out[i]) return '';
   const A = t.acts.filter(a => a.i == i), bd = A.filter(a => a.t == 'build'), R = A.map(a => aRow(a, t)).filter(Boolean), dc = t.c[i] - p.c[i], ys = L.filter(e => e.y && e.w != my && coach).map(e => e.y);
   return { f: BN(t.w, a1, E ? 3 : 4), o: [ ...dCell(t), ...(t.size != p.size ? [ HR.N ] : []), ...(A.some(a => a.t == 'mkt') ? [ HR.F, HR.P ] : []) ], t: L.length ? LGL(L) : `${WH(i)} 沒有做東西`, z: PM(dc), v: ys.length ? `<p class="s">${ys.join('')}</p>` : '', h: (bd.length ? DOO(`${bd[0].n}放一顆自己顏色的籌碼${bd[0].k ? `，下面疊 ${bd[0].k} 顆紅籌碼` : ''}。全城樓數前進 1 格。`) : '') + (A.some(a => a.t == 'mkt') ? DOO('換上灰色籌碼，還清的紅籌碼收走。房價跌 1 級，外資牌打橫放。') : A.some(a => a.t == 'deal') ? DOO('換走屋主那顆籌碼，還清的紅籌碼收走。') : '') + R.map(r => `<p class="fm"><small>怎麼算</small>${r[1]}${/^城市庫/.test(r[2] || '') ? `，${r[2]}` : ''}</p>`).join('') + `<p class="eq">${G.ps.filter(q => t.c[q.i] != p.c[q.i] || q.i == i).map(q => `${WH(q.i)} 現金 ${p.c[q.i]} → <b>${t.c[q.i]} 元</b>`).join('　')}</p>` };
  }
  if (t.k == 'cnt') {
   const q = d.q, W = [ ...Array(n + 1).keys() ].map(k => [ k, k == 0 ? '每人付 2 元給城市庫' : k == 1 ? '什麼也不變' : k >= n - 1 ? '房價升 1 級，危機升 2 級' : '房價升 1 級，危機升 1 級' ]);
   return { f: BN(t.w, '增量 2', 1), o: [ HR.P, HR.K ], t: `${q} 個人借過錢${q > 1 ? `，${pxT}，危機 ${p.kk} → <b>${t.kk} 級</b>` : q ? '，什麼也不變' : '，<b>每人付 2 元給城市庫</b>'}`, h: `<table class="vs lft">${W.map(([k, x]) => `<tr${k == q ? ' class="on"' : ''}><td>${k} 個借</td><td>${x}</td></tr>`).join('')}</table>` };
  }
  if (t.k == 'bond') return L.length ? { f: null, o: [], t: LGL(L), h: FM('每張 10 元 ＋ 1 元手續費，每人每輪最多 1 張') } : '';
  if (t.k == 'tax') return '';
  if (t.k == 'trd') {
   const f = BN(t.w, E ? a1 : '增量 2', E ? ty ? 5 : 4 : 2);
   return d.on ? { f, o: [ HR.P ], t: `有成交，${t.px != p.px ? pxT : '但房價這一輪已經升夠'}`, h: FM('這一輪有人照房價買賣過，房價升 1 級') + '<p class="s">房價一輪最多升 2 級。</p>' } : [ f, '沒有人照房價買賣過，房價不動' ];
  }
  if (t.k == 'dice') {
   const q = v => v == 1 ? d.b ? '天災這個時代出過，平安' : '天災' : v == 20 ? d.g ? '牛市這個時代出過，平安' : '牛市' : v <= d.k + 1 ? `在 2 至 ${d.k + 1} 之間，紅牌` : '平安', nr = d.d.filter(x => x == 'R').length, fu = !E && t.size >= G.slots;
   return { f: BN(t.w, E ? a1 : '增量 2', E ? ty ? 6 : 5 : 3), o: [], t: `擲骰子：${d.rl.join('、')}。${nr ? `<b>${nr} 張紅牌，先結帳</b>` : fu ? '<b>空地蓋滿，照樣要結帳</b>' : '沒有紅牌，這一輪不必結帳'}`, v: ST20(d.k, d.g, d.b, d.rl) + `<div class="dr d2">${d.d.map((c, k) => d20(d.rl[k], c, '')).join('')}<p>${d.rl.map(v => `${v}：${q(v)}`).join('<br>')}</p></div>`, h: FM(`紅牌範圍 ＝ 2 至「危機級數 ＋ 1」。現在 ${d.k} 級，也就是 2 至 ${d.k + 1}`) + '<p>有紅牌先結帳，照現在的尺收租和付利息。結完先拿紅牌。</p>' };
  }
  if (t.k == 'live') {
   const F = t.fee, fl = t.w == 1 && t.cd >= 5;
   return { f: BN(t.w, '結帳 1', 1), o: [ HR.P, HR.T ], t: `結帳：每人付生活費 <b>${F} 元</b>`, z: p.out[my] ? '' : d.live[my] == null ? '' : PM(-d.live[my]), h: DOO('看房價尺「生活費」那行，交入城市庫。') + (fl ? FM(`房價尺那一格 ${F - Math.floor(t.cd / 5)} ＋ 城市債 ${t.cd} 張 ÷ 5 ＝ ${F} 元`) : '') + CRW(t.ord.filter(i => !p.out[i] || d.live[i]).map(i => [ i, d.live[i] < F ? `只有 ${p.c[i]} 元，全部付了` : `${p.c[i]} − ${d.live[i]} ＝ ${t.c[i]} 元`, PM(-d.live[i]) ])) + trT };
  }
  if (t.k == 'news') return L.length ? { f: t.w == 1 ? null : BN(t.w, '結帳 1', 2), o: [ HR.T, HR.C ], t: LGL(L), h: (ty ? FM(`維穩費 ＝ 動亂 ${p.un} 點 × ${E ? 2 : 1} 元 ＝ ${p.un * (E ? 2 : 1)} 元`) : FM('城市庫還 5 元，還滿 10 元減 1 張城市債')) + trT + cdT } : '';
  if (t.k == 'inc') {
   const all = Object.keys(B).filter(m => t.b.some(b => b.some(x => x[0] == m)));
   return { f: BN(t.w, '結帳 1', t.w == 1 ? 2 : 3), o: [ HR.T ], t: `結帳：發租金${L.length ? '<br>' + LGL(L) : ''}`, z: PM(d.got[my]), h: DOO('逐種叫，有那種房子的人就去城市庫拿。') + `<ul class="crw rl">${all.filter(m => t.b.some(b => b.some(x => x[0] == m))).map(m => `<li><b class="wh">${m}</b><span>${gAt(m, p)}，每棟 ${d.iv[m]} 元</span><b>${t.b.map((b, i) => [ i, b.filter(x => x[0] == m).length ]).filter(x => x[1]).map(([ i, k ]) => `<i class="dt" style="background:${col(i)}"></i>${k * d.iv[m]}`).join(' ')}</b></li>`).join('') || '<li><span>沒有人有房子</span></li>'}</ul>` + CRW(t.ord.filter(i => t.b[i].length).map(i => [ i, `${t.b[i].length} 棟，合共`, PM(d.got[i]) ])) + (L.length ? FM('城市庫不夠，就借到夠為止，每張 10 元') : '') + trT + cdT };
  }
  if (t.k == 'pay') {
   const D = t.b.map(b => b.reduce((a, [ , k ]) => a + k, 0)), f = BN(t.w, '結帳 2', 1);
   const CI = d.cd > 0 ? `<p class="eq">城市也要付利息：${d.cd} 張 × ${Math.min(E19.CM, p.rt)} ＝ <b>${d.ci} 元</b>，給外資${p.rt > E19.CM ? '（城市最多每張 2 元）' : ''}${d.ck ? `。錢不夠，再借 ${d.ck} 張` : ''}</p>` : '';
   if (!D.some(x => x) && !L.length && !CI) return [ f, '沒有人有債，不用付利息' ];
   const FS = t.acts.filter(a => a.t == 'fs' || a.t == 'neg');
   return { f, o: [ HR.I, ...dCell(t) ], t: `結帳：付利息，每張債 ${p.rt} 元${L.length ? '<br>' + LGL(L) : ''}`, z: d.paid[my] == null ? '' : PM(-d.paid[my]), h: FM(`利息 ＝ 債張數 × ${p.rt} 元。看利息尺棋子那一行`) + (FS.length ? FM(`付不出，就照房價 ${p.px} 元賣房給銀行，先還那一棟的債，每張 11 元`) + FS.map(a => a.t == 'fs' ? `<p class="eq">${WH(a.i)} ${a.n}：${a.v}${a.pay ? ` − ${a.k} 張 × 11` : ''} ＝ <b>${a.v < a.pay ? '−' : ''}${Math.abs(a.v - a.pay)} 元</b></p>` : `<p class="eq">${WH(a.i)} 賣光還是不夠，<b>負資產 ${a.m} 元</b></p>`).join('') : '') + CRW(t.ord.map(i => [ i, t.neg[i] ? '負資產，不必給' : D[i] ? `${D[i]} × ${p.rt} ＝ ${d.paid[i]} 元` : '沒有債', PM(-d.paid[i]) ])) + CI + trT + cdT };
  }
  if (t.k == 'cut') return [ BN(2, d.ok ? '反抗成功' : '暴政', 1), d.k ? `${d.k} 個人反抗，擲到 ${d.u}、${d.z}，${d.ok ? '成功' : '失敗'}` : `沒有人反抗，暴君照第 ${d.L + 1} 級做` ];
  if (t.k == 'fb') return { f: null, o: [ HR.P, HR.R ], t: LGL(L), h: FM('城市借過錢發租金：房價升 1 級，紅牌減 1 張。每個時代最多減 3 次') };
  if (t.k == 'roll') {
   const nr = d.d.filter(x => x == 'R').length, f = BN(t.w, E ? '存量 2' : '增量 3', 1);
   return nr ? { f, o: [ HR.R, HR.K ], t: `拿紅牌，紅牌 ${p.red} → <b>${t.red} 張</b>，危機 ${p.kk} → <b>${t.kk} 級</b>`, h: DOO('每顆紅骰拿 1 張紅牌，疊在紅牌位，危機退 1 級。') + '<p class="s">夠 3 張紅牌，就進入下一個時代。</p>' } : '';
  }
  if (t.k == 'ev') {
   const W = [];
   d.ev == 'crash' && W.push('兩顆都是紅牌，房價跌 2 級。');
   d.ev == 'bull' && W.push(`${EV2(d.rl, 20) > E19.EV ? '兩顆都是 20，牛市加倍' : '擲到 20，牛市'}，房價升 2 級，每棟房子收 ${EV2(d.rl, 20)} 元。`);
   d.turn && d.d.includes('G') && W.push('擲到 20，但這一輪要轉時代，牛市沒有效。');
   d.d.includes('E') && W.push(`${EV2(d.rl, 1) > E19.EV ? '兩顆都是 1，天災加倍' : '擲到 1，天災'}，每棟房子付 ${EV2(d.rl, 1)} 元，${DZT(d.dz)}。`);
   d.full && W.push('空地用完，多拿 1 張紅牌。');
   if (!W.length) return '';
   const ek = d.ev == 'bull' || d.d.includes('E');
   return { z: ek && me && d.evm[my] ? PM(d.evm[my]) : '', f: BN(t.w, E ? '存量 2' : '增量 3', d.full && W.length == 1 ? 2 : 1), o: [ ...(t.px != p.px ? [ HR.P ] : []), ...(d.d.includes('E') ? [ HR.T ] : []), ...(d.full ? [ HR.R ] : []) ], t: W.join('<br>') + (t.px != p.px ? `<br>${pxT}` : ''), h: (L.length ? `<p>${LGL(L)}</p>` : '') + '<p>牛市和天災，每個時代各得一次，出過就把籌碼翻面。</p><p>牛市：每棟房子收 5 元。天災：每棟房子付 5 元修房子，不夠就交出手上所有的錢。兩顆都是 20，或者都是 1，就改做 10 元。和銀行收付。</p>' + (ek ? `<ul>${d.nb.map((q, i) => q ? `<li>${nm(i)}：${q} 棟房子，${EVS(d.evm[i])}</li>` : '').join('')}</ul>` : '') + (t.tre != p.tre ? trT : '') };
  }
  if (t.k == 'bc') {
   const f = BN(t.w, '崩盤', 1);
   if (!d.bc.length) return t.pop ? '' : [ f, '房價沒有創新高，不必翻崩盤卡' ];
   const e = d.bc[0];
   return { f, o: [ HR.P, HR.H ], t: `<b class="bad">房價創新高，要翻${d.bc.length > 1 ? ` ${d.bc.length} 張` : ''}崩盤卡。</b>`, v: bcs(d.bc, true), h: FM('財赤 ＝ 全城房貸 ＋ 城市債') + `<p class="eq">${e.ph} ＋ ${e.cd} ＝ <b>${e.D} 張</b></p><p>新高升了 ${d.bc.length} 級，就翻 ${d.bc.length} 張。看「${[ '自由', '氾濫', '暴君' ][t.w]}」那個數，財赤未到就沒事。</p>` };
  }
  return '';
 };
 const SR = (k, no, t, z, v, h, op) => `<section class="sr" data-k="${k}"><button class="srh" data-x="${k}" aria-expanded="${op}"><i class="tri"></i>${no ? `<i class="no">${no}</i>` : ''}<span>${t}</span>${z ? `<b class="${z[0] == '−' ? 'bad' : ''}">${z}</b>` : ''}</button>${v || ''}<div class="mo"${op ? '' : ' hidden'}>${h}</div></section>`;
 const XA = (t, nb) => `<div class="xa"><h3>${t}</h3>${nb ? '' : `<button data-xa="1">${TE ? '全部收起' : '全部展開'}</button>`}</div>`;
 const stL = A => {
  let L = A.map((s, i) => {
   const f = stF(s);
   if (!f) return '';
   if (Array.isArray(f)) return `<p class="sk"${TE ? '' : ' hidden'}>${f[0] ? `<i class="no">${f[0][1]}</i>` : ''}${f[1]}</p>`;
   const op = OPN[i] ?? TE;
   return SR(i, f.f && f.f[1], f.t, f.z, f.v, f.h + (f.f ? `<p class="pgr">手冊第 ${f.f[0]} 頁，第 ${f.f[1]} 步</p>` : ''), op);
  }).join('');
  return L ? `<div class="stl">${XA('這一輪每一步')}${L}</div>` : '';
 };
 // 手冊嗰頁直接夾喺畫面，要睇先打開。第一次見就自動打開
  const PGS = () => {
  const E = G.era, w = G.w, C = G.crisis, s = y.stop, a = y.ask;
  if (s == 'world') return [ [ '開局', '這座城市', '開局 1', '開局 2', '開局 3', '開局 4' ], [ WN2[w], '開始之前', '租金表' ] ];
  if (s == 'half') return [ [ '長局', '長局 1', '長局 2', '長局 3' ] ];
  if (s == 'end') return [ [ '結算', '算養老金', '誰贏', '這座城市' ] ];
  const act = { build: [ '蓋房', ...(!E && y.mode != 'no' ? [ '借錢' ] : []) ], quit: [ '移民', '移民 2' ], fsell: [ '賣給外資' ], buy: [ '行動 2', w == 1 ? '借錢 2' : '借錢' ], sell: [ '行動 1' ], cut: [ '行動 1' ], hike: [ '行動 1' ] };
  const T1 = a == 'dec' ? [ '借錢' ] : a == 'turn' ? sub ? act[sub] || [ '行動 2' ] : [ '行動 1', '行動 2', '賣給外資', ...(!E && y.mode != 'no' ? [ '借錢' ] : []), '蓋房', '移民' ] : a == 'interest' ? [ '結帳 3' ] : a == 'resist' ? [ '反抗', '反抗表' ] : a == 'lose' && y.raid ? y.why == 'reb' ? [ '反抗失敗' ] : [ '抄房子' ] : a == 'lose' && y.raid ? [ '暴政' ] : s == 'cut' ? [ y.ok ? '反抗成功' : y.k ? '反抗失敗' : '暴政', ...(y.k && !y.ok ? [ '暴政' ] : []) ] : s == 'stock' ? [ '轉入存量' ] : s == 'burst' ? [ '崩盤' ] : s == 'round' ? y.skip ? [] : [ '租金表' ] : s == 'bail' ? [ '第一次末世 1' ] : s == 'doom' ? [ w == 1 ? G.cyc ? '第二次末世 1' : '第一次末世 1' : '末世 1' ] : s == 'kind' ? [ w == 1 ? '第二次末世 1' : '末世 1' ] : a == 'raise' ? [ w == 1 ? C && C.t ? '第二次末世 4' : '第二次末世 2' : C && C.t ? '末世 5' : '末世 2' ] : s == 'shock' ? w == 1 ? [ C.t ? '第二次末世 4' : '第二次末世 2' ] : C.t ? [ '末世 5', '末世 3' ] : [ '末世 2', '末世 3' ] : [ 'give', 'scrap', 'lose' ].includes(a) || [ 'short', 'result' ].includes(s) ? [ w == 1 ? '第二次末世 3' : '末世 4' ] : a == 'grab' || s == 'grabbed' ? [ w == 1 ? '第二次末世 4' : '末世 5' ] : s == 'score' ? [ w == 1 ? '' : '週期結束' ] : s == 'reborn' ? y.bail ? [ '第一次末世 2' ] : [] : [];
  return [ [ WN2[w], ...T1.filter(Boolean) ] ];
 };
 const WN2 = [ '自由', '氾濫', '暴君' ];
 const pgL = () => {
  if (quiet) return '';
  const out = [];
  for (const [bn, ...T] of PGS()) {
   const b = FLW.find(z => z[0] == bn), P = T.length ? bkAll(b) : [];
   for (const t of T) {
    const i = b.findIndex((p, j) => j && p[1] == t);
    if (i < 1) continue;
    const k = bn + i, nw = !SEENP.has(k);
    k in OPN || (OPN[k] = TE && (nw || y.stop == 'world'));
    SEENP.add(k);
    out.push(SR(k, '', `<b>${b[i][1]}</b>　${b[i][2]}`, '', '', `<div class="pw">${P[i - 1]}</div>`, OPN[k]));
   }
  }
  return out.length ? `<div class="stl pgl">${XA(y.stop == 'world' ? '開局怎麼擺，跟著做' : '手冊，想看才點開', G.era < 2 && RS.length)}${out.join('')}</div>` : '';
 };
 const setTE = b => {
  TE = b;
  sv('jqdh-te', b ? '1' : '0');
  const e = $('tec');
  e && (e.checked = b);
 };
 // 開咗一步，桌布圈住嗰個位
  const hzS = k => {
  const z = $('hz') || document.getElementById('hz');
  if (!z) return;
  const s = RS[k], f = s && stF(s), o = f && f.o || [];
  z.innerHTML = o.map(([x, y, w, h]) => y > 440 ? [ x + 360, y - MDY, w, h ] : [ x, y, w, h ]).map(([x, y, w, h]) => `<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`).join('');
  const e = z.firstChild;
  e && e.scrollIntoView({
   block: 'nearest',
   inline: 'center',
   behavior: 'smooth'
  });
 };
 // ── 回看：每次結算影低成個畫面。對局由種子同玩家答案重播得返，所以中途載入都齊 ──
  const plain = h => h.replace(/<svg class="die[\s\S]*?<\/svg>/g, '').replace(/<td[\s\S]*?<\/td>/g, m => m.replace(/<br>/g, '，')).replace(/<small>/g, '（').replace(/<\/small>/g, '）\n').replace(/<\/(i|strong|td|th)>/g, ' ').replace(/<\/tr>/g, '\n').replace(/\n\s+/g, '\n').replace(/<\/(p|li|h2|div|small|b)>|<br>/g, m => m == '</b>' ? ' ' : '\n').replace(/<[^>]+>/g, '').replace(/\n\s*\n+/g, '\n').trim();
 const DZT = z => z == 2 ? '城市庫不夠 10 元救災，倒了一棟房子' : z == 1 ? '城市沒有錢，借 10 元救災' : '城市庫出 10 元救災';
 let oldF = false, det = false, cmk = 0, icd9 = null;
 // 今輪樓價逐步點行
 const PXW = () => {
  const a = G.ch.length ? G.ch.map(e => e.k).lastIndexOf('ir') : -1, L = a < 0 ? [] : G.ch.slice(a).filter(e => e.k == 'px' && e.f != e.t);
  return L.length ? `房價怎樣變：${L[0].f} 元${L.map(e => ` → ${e.t} 元（${e.y}）`).join('')}。` : '';
 };
 const CTD = D => [ 'R', 'W', 'G', 'E' ].map(k => [ k, D.filter(x => x == k).length ]).filter(a => a[1]).map(([k, c]) => `${CNM[k]} ${c}`).join('、'), fan = D => `<div class="fan" aria-hidden="true">${[ 'R', 'W', 'G', 'E' ].flatMap(k => D.filter(x => x == k)).map(k => `<i class="${k}"></i>`).join('')}</div>`, mc = a => `<span class="mc">${a.map(([c, t]) => `<i class="${c}">${t}</i>`).join('')}</span>`, LV = v => TR.indexOf(v) + 1, pct = x => x <= 0 ? '0%' : x < .01 ? '少於 1%' : Math.round(100 * x) + '%';
 const EVT = {
  k0: e => [ `<span class="kb">${e.cr}</span>`, `${e.e ? '存量' : '增量'}開始，危機尺放在 ${e.cr} 級。金牌和天災重新可以出現。` ],
  ck: e => [ `<span class="kb">${e.t}</span>`, `危機 ${e.f} → ${e.t} 級：${{
   turn: '每過一輪照例上升',
   hot: '太多人同時借，過熱',
   two: '兩個人借錢',
   red: '拿了紅牌，縮小'
  }[e.y]}。` ],
  roll: e => [ `<span class="mc">${e.rl.map((v, i) => d20(v, e.d[i])).join('')}</span>`, `擲兩顆二十面骰：${e.rl.map((v, i) => `${v}（${CNM[e.d[i]]}）`).join('、')}。危機 ${e.cr} 級，2 至 ${e.cr + 1} 拿紅牌。${e.b ? '天災已經出過，1 視為空白。' : ''}${e.g ? '金牌已經出過，20 視為空白。' : ''}這一輪兩張都紅 ${pct((e.cr / 20) ** 2)}，出金牌 ${e.g ? '0%' : '10%'}，轉時代 ${pct(P3(e.cr, e.r0, e.full))}。`, ST20(e.cr, e.g, e.b, e.rl) ],
  bs: e => [ mc(e.d.map(n => [ 'P', n ])), `建築牌洗勻，翻開 ${e.d.length} 張：${e.d.join('、')}。牌堆剩 ${e.m} 張。` ],
  bd: e => [ mc([ [ 'P', e.nw ] ]), `${nm(e.i)}拿了${e.c}，從建築牌堆補 1 張：${e.nw}。剩 ${e.m} 張。` ],
  
  
  px: e => [ die(12, LV(e.t)), `房價骰由 ${LV(e.f)} 級轉到 ${LV(e.t)} 級，${e.f} → ${e.t} 元。${e.y.startsWith('金牌') ? '擲到 20，牛市' : e.y}。` ],
  
  w6: e => [ cfg.pick ? mc([ [ 'w' + e.w, WN[e.w][0] ] ]) : die(6, e.u, 'sh'), cfg.pick ? `這一局的世界由你自己選：${WN[e.w]}。` : `開局擲世界骰：${e.u}，${WN[e.w]}。1、2 暴君，3、4 自由，5、6 氾濫。` ],
  bc: e => [ `<span class="kb${e.b ? '' : ' ok'}">${e.t}</span>`, `房價創新高 ${e.at} 元，翻崩盤卡：財赤達到 ${e.t} 張就崩盤。${HT([ e.ph, e.cd ])}，財赤 ${e.D} 張。${e.b ? '崩盤！' : '沒事。'}還剩 ${e.left} 張卡。` ],
  
  sh: e => e.pq ? null : [ die(6, e.u, 'sh'), `轉入存量，擲緊縮骰：${e.u}。${e.u == 1 ? '擲到 1，立刻緊縮。' : '不是 1，沒有緊縮。'}機率六分之一。` ],
  wd: e => [ mc([ [ 'w' + e.w, WN[e.w][0] ] ]), `翻開世界牌：${WN[e.w]}。${cfg.pick ? '這張是你開局自己選的。' : '開局 3 張抽 1 張蓋著，機率三分之一。'}` ],
  reb: e => [ `<span class="mc">${[ e.u, e.z ].map(v => d20(v, v >= e.need ? 'G' : 'R')).join('')}</span>`, `${e.k} 個人反抗，擲兩顆二十面骰：${e.u}、${e.z}。兩顆都要 ${e.need}${e.need < 20 ? ' 或以上' : ''}，${e.ok ? '成功' : '失敗'}。成功機會 ${pct(((21 - e.need) / 20) ** 2)}。` ],
  smug: e => [ die(6, e.u, 'smug'), `${nm(e.i)}賭一把地下錢莊，擲到 ${e.u}：${e.bad ? '1、2 是被抓到，全部沒收。' : '3 或以上，成功脫身。'}機率三分之一被抓。` ],
  burn: e => [ mc([ [ 'P', e.c ] ]), `將全城 ${e.m} 棟房子的牌洗勻抽 1 張，抽中${nm(e.i)}的${e.c}。` ],
  kind: e => e.liq ? null : [ die(6, e.u, 'bu'), `擲末世骰：${e.u}，${e.inf ? '通膨' : '收縮'}。1 至 4 收縮，5、6 通膨。` ],
  od: e => [ '', e.a ? `派行動順序牌，照上個週期名次：${e.o.map((i, j) => `${j + 1} ${nm(i)}${e.a[i].bk ? `（破產，末世前身家 ${e.a[i].b} 元）` : `（${e.a[i].e} 元）`}`).join('、')}。${e.tie ? '同分的擲骰子分先後。' : ''}` : `擲骰子派行動順序牌：${e.o.map((i, j) => `${j + 1} ${nm(i)}`).join('、')}。` ],
  pk: () => null
 };
 const detail = f => {
  const L = [], A = f.ch.map(e => {
   const o = e.l - f.l0;
   return {
    e,
    at: e.k != 'add' && e.k != 'bd' || e.i == null || f.lg[o]?.w != e.i ? Math.max(0, o) : o + 1
   };
  });
  let j = 0;
  const ev = () => {
   const e = A[j++].e, x = EVT[e.k](e, f);
   x && L.push([ `<li class="ev">${x[0] ? `<span class="ic">${x[0]}</span>` : ''}<div>${x[1]}${x[2] || ''}</div></li>`, '　◇ ' + x[1] ]);
  };
  f.lg.forEach((e, i) => {
   while (j < A.length && A[j].at <= i) ev();
   L.push([ `<li style="--o:${col(e.w)}" class="${e.f || ''}"><b>${nm(e.w)}</b> ${e.t}${e.y ? `<small>${e.y}</small>` : ''}</li>`, `${nm(e.w)} ${e.t}${e.y ? `（${e.y}）` : ''}` ]);
  });
  while (j < A.length) ev();
  const t = f.led ? `<table class="vs"><tr><th></th>${f.led.e ? '<th>生活費</th>' : ''}<th>收租</th><th>付息</th><th>只</th></tr>${G.ps.map((q, i) => {
   const [a, b, c] = f.led.r[i];
   return `<tr><td style="--o:${col(i)}">${q.name}</td>${f.led.e ? `<td>${b}</td>` : ''}<td>${a}</td><td>${c}</td><td><b>${a - b - c >= 0 ? '+' : '−'}${Math.abs(a - b - c)}</b></td></tr>`;
  }).join('')}</table>` : '';
  return {
   h: `${L.length ? `<h2>逐步流程</h2><ul class="log dt2">${L.map(x => x[0]).join('')}</ul>` : ''}${t ? `<h2>收支</h2>${t}` : ''}`,
   t: `【${f.t}】\n${L.map(x => x[1]).join('\n')}${f.led ? `\n收支：${G.ps.map((q, i) => {
    const [a, b, c] = f.led.r[i];
    return `${q.name} 收租${a}${f.led.e ? ` 生活費${b}` : ''} 付息${c}`;
   }).join('；')}` : ''}\n${f.txt.slice(f.txt.lastIndexOf('\n狀態：') + 1)}`
  };
 };
 const snap = () => {
  note();
  if (y.stop == 'reborn') {
   fmark = 0;
   return;
  }
  if (!y.stop || y.stop == 'stock' && !y.nw && !(y.sk || G.pq)) return;
  const c = cn(G.cyc), C = G.crisis, a = C ? [ G.inf ? '付息' : '升息', '清債' ][C.t] : '', t = {
   world: () => '開局 ' + WN[G.w],
   stock: () => y.nw ? '揭曉：' + WN[G.w] : `${c} 轉入存量，立刻緊縮`,
   cut: () => `${c} 存量第 ${G.r} 輪 暴君收割`,
   bail: () => `${c} 借外債救市`,
   half: () => '半場 變天',
   short: () => `${c} ${a}關湊不夠`,
   burst: () => `${c} ${G.era ? '存量' : '增量'}第 ${G.r} 輪 崩盤`,
   round: () => `${c} ${G.era ? '存量' : '增量'}第 ${G.r} 輪`,
   doom: () => `${c} 末世前`,
   kind: () => `${c} ${y.liq ? '清算' : '擲末世骰'}`,
   shock: () => `${c} ${a}關`,
   result: () => `${c} ${a}關湊錢`,
   grabbed: () => `${c} ${GB()}`,
   score: () => `${c} 計分`,
   end: () => '結局'
  }[y.stop]();
  const v = view(), k = mark;
  v.l0 = fmark;
  v.lg = G.log.slice(fmark);
  if (G.ch) {
   v.ch = G.ch.slice(cmk);
   cmk = G.ch.length;
  }
  y.stop == 'round' && (v.led = {
   e: G.era,
   r: G.ps.map(q => [ y.got[q.i], y.live[q.i], y.paid[q.i] ])
  });
  mark = fmark;
  quiet = true;
  oldF = true;
  v.do = panel();
  oldF = false;
  v.dock = panel();
  quiet = false;
  mark = k;
  fmark = G.log.length;
  v.t = t;
  v.nw = y.stop == 'round' || y.stop == 'doom' ? G.ps.map(p => G.net(p) + (p.ab || 0)) : null;
  v.txt = `【${t}】\n${(y.stop == 'round' || y.stop == 'cut') && G.icl && icd9 !== G.icl && (icd9 = G.icl) ? `景氣卡：利率${ICT(G.icl.d)}，房價${PCT(G.icl.e)}。${ICX(G.icl)}\n` : ''}${plain(v.do)}\n狀態：${G.ps.map(p => `${p.name} ${G.era == 2 && y.stop != 'doom' ? `現金${p.c}` : `現金${p.c} 身家${G.net(p)}`} 房子${p.b.length} 債${debt(p)}${p.neg ? ` 負資產${p.neg}` : ''}${p.fz ? ` 凍結債${p.fz}` : ''} 養老${p.pen}${p.ab ? ` 外面${p.ab}` : ''}${p.out ? ' ' + OUTT() : ''}`).join('；')}。建築：${G.ps.map((p, i) => `${p.name} ${v.ow.filter(o => o[i + 1]).map(o => o[0] + o[i + 1]).join('、') || '沒有'}`).join('；')}${G.era < 2 ? `。房價${G.pr()}，城市庫${G.tre}，紅牌${Math.min(3, G.red)}` : ''}`;
  frames.push(v);
 };
 const chart = () => {
  const n = frames.length, mx = Math.max(20, ...frames.flatMap(f => f.nw || [])), X = i => (i + .5) / n * 100, Y = v => 38 - Math.max(0, v) / mx * 35, F = [ '#2f7a63', '#a55a1e', '#4a3a5e', '#a3261c', '#55748c' ];
  const line = p => {
   let d = '', on = false;
   frames.forEach((f, i) => {
    if (f.nw) {
     d += `${on ? 'L' : 'M'}${X(i).toFixed(2)} ${Y(f.nw[p]).toFixed(2)}`;
     on = true;
    } else on = false;
   });
   return `<path d="${d}" fill="none" stroke="${col(p)}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`;
  };
  return `<svg id="rvc" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="各人身家走勢，點一下跳到那一步">${frames.map((f, i) => `<rect x="${i / n * 100}" width="${100 / n + .1}" height="40" fill="${F[!f.nw || f.e != 2 && f.e != 4 ? f.e : 1]}"/>`).join('')}<rect x="${rv / n * 100}" width="${100 / n}" height="40" fill="#fff" opacity=".35"/>${G.ps.map((_, i) => line(i)).join('')}</svg>`;
 };
 const review = i => {
  rv = Math.max(0, Math.min(frames.length - 1, i));
  const f = frames[rv], n = frames.length;
  paint(f);
  $('dock').innerHTML = `<div class="rv"><p><span>${SZ(f.t, f.w)}</span><span>${rv + 1} / ${n}</span></p>${chart()}<small>${G.ps.map(p => `<span style="--o:${col(p.i)}"><i></i>${p.name}</span>`).join('')}<span>線是身家包括海外的錢，點圖可以跳到那一步</span></small>${f.ch ? `<div class="sg">${[ [ '簡潔', 0 ], [ '詳細，包括抽牌和擲骰子', 1 ] ].map(([t, k]) => `<button data-a='"rd${k}"' aria-pressed="${det == !!k}">${t}</button>`).join('')}</div>` : ''}</div>${f.ch && det ? SZ(detail(f).h, f.w) + "<h2>結果</h2>" + SZ(f.do.replace(/^<ul class="log">[\s\S]*?<\/ul>/, ''), f.w) : SZ(f.dock, f.w)}<div class="row">${btn('rc', det && f.ch ? '複製詳細紀錄' : '複製全局紀錄', '')}${btn('rx', G.over ? '回到結局' : '回到遊戲', '')}</div><div class="row k">${btn('rp', '上一步', '', !rv)}${btn('rn', '下一步', '', rv == n - 1, 'p')}</div>`;
  synX(TE);
 };
 const synX = o => {
  $('dock').querySelectorAll('.sr').forEach(z => {
   z.querySelector('.mo').hidden = !o;
   z.firstChild.setAttribute('aria-expanded', o);
  });
  $('dock').querySelectorAll('.sk').forEach(z => z.hidden = !o);
  $('dock').querySelectorAll('[data-xa]').forEach(z => z.textContent = o ? '全部收起' : '全部展開');
 };
 const unreview = () => {
  rv = -1;
  draw();
  $('dock').scrollTop = 0;
 };
 for (const k of [ 'tb', 'st', 'ru' ]) $(k).onclick = e => {
  const b = e.target.closest('[data-c]');
  b && cur.tc && sheet(SZ(cur.tc[b.dataset.c], cur.w));
 };
 $('own').onclick = () => {
  const o = cur.ow, sum = i => o.reduce((a, x) => a + x[i], 0), c = cur.nm.length + 1, z = k => k || '<span class="n">0</span>';
  sheet(`<h2>全城建築</h2><p>全城 ${[ ...Array(c) ].reduce((a, _, i) => a + sum(i + 1), 0)} 棟房子。同一種最多 3 棟。最後一行是現在每棟收多少。</p><table class="ow"><tr><th></th>${cur.nm.map((n, i) => `<th style="--o:${col(i)}">${n}</th>`).join('')}<th style="--o:${PUB}">外資</th><th>全城</th></tr>${o.map(([n, ...k]) => {
   const t = k.reduce((a, b) => a + b, 0);
   return `<tr><td>${n}</td>${k.map(x => `<td>${z(x)}</td>`).join('')}<td><b>${t}</b><br><small>收 ${G.inc(n)}</small></td></tr>`;
  }).join('')}<tr><td>合計</td>${[ ...Array(c) ].map((_, i) => `<td>${sum(i + 1)}</td>`).join('')}<td>${[ ...Array(c) ].reduce((a, _, i) => a + sum(i + 1), 0)}</td></tr></table>`);
 };
 $('lots').onclick = e => {
  if (matchMedia('(max-width:899px) and (max-height:834px)').matches) return $('own').click();
  const b = e.target.closest('button');
  if (!b) return;
  const n = b.dataset.b;
  sheet(`<h2>${n}</h2><p>屋主：${nm(+b.dataset.o)}${+b.dataset.k ? `，欠債 ${b.dataset.k * 10} 元` : '，沒有欠債'}。現在每次結帳收 <b>${G.inc(n)} 元</b>。</p>${rTab(n)}${FX[n] ? `<p style="margin-top:8px">${FX[n]}。</p>` : ''}`);
 };
 // ── 說明同教學 ──
  const K9 = {};
 const K12 = {};
 const K11 = {};
 const n1 = () => G.ps.filter(q => !q.gone).length;
 const lesson = () => {
  const p = me(), L = [], k = (id, c, t, x) => { !c || seen[id] || L.push([ id, t, x ]); }, turn = y.ask == 'turn', A = y.ask;
  k('goal', A == 'dec' && !G.cyc, '桌面有什麼', `<b>時代牌</b>告訴你現在是增量還是存量，紅牌滿 3 張就翻。<b>危機尺</b>愈高，愈容易擲到紅牌。<b>結帳</b>擲到紅牌那一輪先做：收租、付利息，照那一刻的尺。<b>財赤</b>全城欠下多少張債，愈大愈容易崩盤。<b>終局</b>看養老金：自己過到 ${G.P.goal} 元就是安享晚年，最多的人是盛世贏家。靠海外資金才過線，只算獨善其身，不算贏。${G.w == 2 ? '暴君世界還要打開盒子：私庫比你們任何一個人都多，贏的就是暴君。' : ''}`);
  k('ir', A == 'dec', '景氣卡', '每輪開頭翻一張，<b>利率和房價一起動</b>。利率可以加、減，也可以立刻變 0 元或者 6 元，你的舊債也一樣跟著變。房價可以漲跌 1 至 2 級，創了新高就要翻崩盤卡。翻過的牌看得到，24 張要兩個週期先洗一次。');
  k('rent', turn && G.size() > 0, '八種房子，各看一把尺', '工廠看外資，公寓看房價，商場和倉庫看紅牌，農場看全城有多少棟農場，錢莊看財赤，醫院看危機，電廠看全城樓數。點一下任何一棟房子，就看到它的租金表。');
  k('must', turn && y.mode == 'must', '出了「借」就要借', `蓋房價跟房價。一律借到夠，例如 14 元就借 2 張、20 元，找回 6 元給你。桌布房價尺有得看。每張債，每次結帳照利息尺付利息，現在 ${G.rate()} 元。還債每張 11 元。`);
  k('red', y.stop == 'round' && !y.skip, '結帳怎麼算', '有紅牌那一輪先結帳：逐種房子叫租金，再付利息。結完先拿紅牌、退危機。沒有紅牌的一輪，什麼都不用算。');
  k('city', y.stop == 'round' && G.debtN() > 0, '城市借錢', '城市庫錢不夠發租金、發薪水，就借到夠為止，每張 10 元。城市債也算入財赤，到末世要還。');
  k('left', turn && GN() > 0 && !p.gone, '有人走了', `他帶走自己的錢，帳留給城市。這個週期${E19.XD.slice(0, G.n).map((v, i) => `第 ${i + 1} 個走，城市債加 ${v} 張`).join('；')}。全部由留下的人還。`);
  k('shut', turn && G.era == 1 && G.w == 2, '封鎖了邊境', '錢不准出境。想走只有地下錢莊：先付暴君 20 元乘物價，剩下的只拿得回一半，還有三分之一的機率被抓到，全部沒收。');
  k('burst', y.stop == 'burst', '為什麼沒有人猜得到', '每張崩盤卡寫著不同的數，翻到哪一張沒有人知道；財赤有多大，又要看全桌借了多少。兩樣湊在一起才崩盤。');
  k('no', turn && y.mode == 'no', '這一輪不能借', nb(p) ? '你上次破產，第一輪沒有人肯借錢給你，第二輪起可以借。現在你可以用現金蓋房，或者打工。' : '你可以用現金蓋房、買房，或者打工。');
  k('market', turn && !G.era && G.size() >= G.slots, '空地蓋滿', '不必再表態。每輪都要結帳，也每輪多一張紅牌。');
  k('stock', turn && G.era == 1 && !G.cyc, '存量有什麼不同', `不必表態。結帳要先付生活費，現在 ${G.fee()} 元。有房子的人可以向人加租。打工拿 ${G.wage(p)} 元。`);
  k('resist', A == 'resist', '反抗，還是不反抗', '一直忍到最後，盒子裡的錢多半會比你們任何一個人都多，贏的就是暴君。大家同時翻開。有人反抗就擲兩顆二十面骰，兩顆都達標才成功。成功：反抗的人平分私庫，還拿走沒反抗的人所有現金，那些人的房子也全部沒收。失敗：反抗的人失去所有現金，多抄 1 棟房子，接著人人照暴政尺做。每失敗一次，這個存量之後的反抗就容易 1 點。');
  k('forex', y.stop == 'round' && !y.skip && G.debtN() > 0, '城市的利息付給了誰', '你們的城市沒有自己的錢，城市債是向外資借。每次結帳都要付利息，不夠就再借，越滾越大。');
  k('grade', y.stop == 'doom' && G.cyc == 1, '抄下這個成績', '全桌的帳面現在打分，繁榮和貧富差距一起計。末世之後會用同一把尺再算一次。實體版就要現在抄下，過了算不回來。');
  k('doom', y.stop == 'doom', '記住這個排名', '身家等於現金加房子市價，再減去債務。玩完再來對照。');
  k('fz', y.stop == 'bail' && y.own, '凍結不是取消', '你的債城市沒有幫你還，只是暫時不必理。第二次末世第二關，每一張都要還。');
  k('liq', y.stop == 'kind' && y.liq, '第一次那筆帳，現在才要付', '城市沒有錢，就向有房子的人收房屋稅，每人第一棟免稅。你的凍結債，第二關一起還。');
  k('raise', A == 'raise', '賤賣還債', '賤賣的房子會放在一堆，守得住之後，有現金的人可以照房價買回。賣光還是不夠就是破產，現金被銀行收走。已經轉入養老金的錢不受影響。');
  k('give', A == 'give', '救不救城', `缺口未必是你造成的，但離開的人不用付，留下的人才要填。${G.cyc && FIN() ? `這次守不住，城市就倒：城裡的現金和房子全都沒了，養老金剩${HFs()}。` : '失守的話，城裡的現金歸零，再失去一棟房子。'}大家同時翻開，你不知道其他人肯出多少。`);
  k('short', y.stop == 'short', '為什麼要他多湊一些', '不是罰湊得最少的人，因為窮人可能已經掏空口袋。要手上留下最多現金的人先湊一半，也就是有能力出、卻沒有出的人。');
  k('neg', turn && p.neg, '負資產', '這筆帳凍結到末世第二關，不必付利息。不能借錢，也不能移民。');
  k('bk', y.stop == 'reborn' && p.nb, '破產之後', '養老金和海外資金都沒有動過，還有機會。第一輪沒有人肯借錢給你，你可以用現金蓋房，或者打工。第二輪起可以借。');
  return L[0] || null;
 };
 const ML19 = [ 1, 1, 1, 1, 2, 2, 3, 3, 4, 5, 6, 6 ], FE19 = [ 3, 3, 3, 3, 5, 5, 6, 6, 8, 9, 11, 11 ];
 const RULE12 = () => {
  const n = G.n, H = (t, x) => `<h3>${t}</h3>${x}`, U = (...a) => `<ul>${a.filter(Boolean).map(x => `<li>${x}</li>`).join('')}</ul>`, W = (...a) => `<table class="wt">${a.map(([ x, y ]) => `<tr><td>${x}</td><td>${y}</td></tr>`).join('')}</table>`;
  return `<h2>規則，${n == 3 ? '三人' : '四人'}</h2><p>全部可以在桌上玩。算數看桌布上的尺，隨機靠擲骰子和翻牌。</p>` +
  H('怎麼贏', `<p>生存線：標準局 35 元，長局 85 元。先看養老金本身能不能過線，不夠才加海外資金。由上至下排名。</p><table>${EN.slice(1).map((n, i) => `<tr><td><b>${n}</b></td><td>${EXV()[i + 1]}</td></tr>`).join('')}</table>` + U('目標是守住整個城市，前兩種才算贏。獨善其身等於投降輸一半，城市倒了，最好也只有這個。', '<b>最後是暴君世界：</b>城市守得住，就打開盒子，數私庫。私庫比城裡最有錢的人的養老金還多，贏的就是暴君，沒有盛世贏家，玩家最高排第二。一樣多就算玩家贏。', '<b>暴君封鎖邊境：</b>終局時你還沒脫身，海外資金就凍結，不算。')) +
  H('另一個贏家：城市恩人', '<p>看你肯付出多少，不是看你有多少。</p>' + U('末世每關湊錢，最少 5 元才算，通膨 15 元。湊得比自己留下的多，或者一樣多，得 2 分；湊得比較少，得 1 分。', '暴君世界，每次有參與反抗得 1 分，輸了也算。', '同分時，養老金加海外資金少的人贏，因為他付出得更重。', '沒有人有分，就沒有恩人。')) + rule9() + rule81() +
  H('行動順序牌', '<p>每人面前放一張，1 至 4。行動、收租、問人買房，都由 1 開始。整個週期不變。</p>' + U('<b>第一個週期：</b>擲六面骰，最大的拿 1，一樣大就再擲。', '<b>之後每個週期：</b>照上個週期名次，第一名拿 1。末世之後，比較現金加房子的價值，移民的算帶走的錢。氾濫第一次末世沒有人破產，照末世前身家。', '<b>破產的人：</b>排在沒有破產的人後面，再比末世前身家。同分擲骰子。', '<b>起步錢：</b>開局每人 10 元。之後每個週期，照新的行動順序牌派：前面的人 10 元，尾二 13 元，最後 16 元。')) +
  H('每輪次序', `<ol><li>危機尺升：增量加 1，存量加 2。每個時代第一輪不用升。</li><li>增量有空地：每人蓋著出「借」或「不借」，再一起翻開。</li><li>依次序每人做一個行動。</li><li>增量數一數，這一輪多少人借過錢。沒有人：每人付 2 元給城市庫。2 個或以上：房價升 1 級，危機加 ${n > 3 ? `1；${n - 1} 個或以上，危機改為加 2` : 2}。</li><li>暴君的存量：選是否反抗，再照暴政尺執行。</li><li>這一輪有人照房價買賣過，房價升 1 級。</li><li>擲兩顆二十面骰。</li><li><b>有紅牌先結帳。</b>空地蓋滿的增量，每輪都要結帳。</li><li>拿紅牌，危機退。牛市、天災現在先做。空地蓋滿，多拿 1 張紅牌。</li><li>房價創新高，翻崩盤卡。紅牌夠 3 張，轉時代。</li></ol>`) +
  H('結帳', '<p>照擲骰子那一刻的尺算，拿紅牌之前做。</p><ol><li>存量：每人付生活費給城市庫。</li><li>自由的存量，城市還有舊債：城市庫還 5 元，還夠 10 元減 1 張。暴君：每點動亂，城市庫付 1 元維穩，存量付 2 元。</li>' + '<li>發租金，逐種房子叫。城市庫不夠，就借到夠為止。</li><li>每人付利息。</li><li>城市也付利息：城市債每張也照利率付給外資，但最多 2 元，錢離開城市。不夠就再借。</li></ol>') +
  H('八種房子', `<p>不必乘，不必加。看那把尺的棋子在哪一格，就收多少。</p>${Object.keys(B).map(n => `<p class="rth"><b>${n}</b>${FX[n] ? ` ${FX[n]}。` : ''}</p>${rTab(n)}`).join('')}`) +
  H('房價尺', `<table class="g9"><tr><th>房價</th><th>借幾張</th><th>找回</th><th>生活費</th><th>物價</th></tr>${TR.map((v, i) => `<tr><td>${v}</td><td>${LN19[i]}</td><td>${10 * LN19[i] - v}</td><td>${FE19[i]}</td><td>${ML19[i]}</td></tr>`).join('')}</table><p>自由和暴君最高 56 元，氾濫最高 224 元。物價只在加租，以及暴君世界移民時才用。氾濫的生活費，城市每 5 張債再加 1 元。</p>`) +
  H('房價什麼時候漲跌', W([ '升 1 級', '兩個人或以上借過錢；這一輪有人照房價買賣；轉入存量；氾濫城市要借錢才夠發租金；通膨末世，每一關。' ], [ '景氣卡', '每輪開頭翻一張，照牌漲跌 1 至 2 級，或者不變。' ], [ '升 2 級', '牛市。' ], [ '跌 1 級', '降價求售賣得出；賣房給外資。' ], [ '跌 2 級', '兩顆骰都是紅牌，又還沒轉時代。' ], [ '崩盤', '跌到 14 元，之後在同一個週期，最高回到 20 元。' ], [ '收縮末世', '第一關跌 2 級，最高剩下 14 元；第二關跌到 7 元，已經低於 7 元就不動。' ]) + '<p>一輪之內，所有升幅加起來最多 2 級。通膨末世另計：不管上一輪升了多少，每一關都升 1 級，最高 56 元；這個週期崩盤過，最高 20 元。</p>') +
  H('利率和還債', '<p>每輪開頭翻一張景氣卡，利息尺棋子和房價尺一起動。利率由 0 至 6 元，每個週期重新開始：自由和氾濫由 1 元起，暴君由 2 元起。</p>' + ICTB() + PCTB() + '<p><b>自由：</b>房價升，利率多數一起升，有煞車。<b>氾濫：</b>房價升，利率反而平，沒有煞車。<b>暴君：</b>兩樣沒有什麼關係，猜不到。</p>' + U('人人的債，新的舊的，都照利息尺現在那一格付利息。', '城市債每張最多付 2 元。', '24 張牌用足兩個週期。長局半場洗一次；中途用完就立刻洗。翻過的牌打開放，人人看得到。', '借錢：看房價尺「借幾張」，一次借到夠。多出來的錢，「找回」那行寫著，歸你。', '還債每張 11 元，不算行動，什麼時候還都可以。', '付不出利息，就照房價賣房給銀行，先還那一棟的債，每張 11 元。一棟不夠就再賣。不能借錢付利息。')) +
  H('行動', W([ '做一樣就完', '蓋房、打工、加租、掛牌出售賣得出、降價求售賣得出、移民。' ], [ '不算行動', '還債、買房（每輪一次）、賣給外資。' ], [ '賣不出', '掛牌出售和降價求售沒有人接，也不算行動，可以改做別的。每輪各一次。' ], [ '別人賣房', '別人掛牌出售或者降價求售，你想買就買。不算你的行動，也不算你自己那次買房。照行動順序牌問，誰先答應就賣給誰。' ]) + U('<b>蓋房：</b>房價付給城市庫。用現金或者借錢。出了「借」就一定要借錢蓋。存量還有空地，照樣可以蓋。', '<b>買房：</b>照房價，錢不夠可以借。出了「不借」就不能借；一有紅牌，銀行也不肯借錢買房。屋主可以不賣，要賣就先還清那一棟的債。', '<b>打工：</b>從城市庫拿 1 元，自由的存量拿 2 元。', '<b>加租：</b>存量才有，向一個人收。房子數乘物價，最多算 4 棟。對方不夠現金，有多少就收多少。', '<b>降價求售：</b>便宜一級問其他玩家，賣得出，房價跌 1 級。', '<b>移民：</b>房子要先賣到剩最多 1 棟，外資這一輪還能收才走得了。還清債，交 20 元離境稅入城市庫。氾濫還要把剩下的錢再交三分之一。下個週期回來。', `<b>走了之後這筆帳怎麼算：</b>同一個週期裡面，${E19.XD.slice(0, n).map((v, i) => `第 ${i + 1} 個走，城市債加 ${v} 張`).join('；')}。在暴君世界被抓到，也算走了。下個週期重新數。`)) +
  H('外資', '<p><b>每輪只收一棟房子，全桌計。</b>照低一級的價收，收完房價跌 1 級，外資牌打橫放，下一輪放回直。</p>' + U('增量：紅牌還不夠 3 張都在場。', '存量：自由和氾濫 1 張或以下，暴君 0 張。', '崩盤、緊縮，或者房價只剩 5 元：不在場。')) +
  H('城市借錢', '<p>城市庫錢不夠發租金、發薪水，就借到夠為止，每張 10 元。</p>' + U('<b>氾濫：</b>借錢發租金之後，結完帳房價升 1 級，紅牌減 1 張。每個時代最多減 3 次。', '自由和暴君達到末世清債關，每張還 10 元。氾濫等清算。', '<b>城市債要付利息：</b>每次結帳，每張照利率付給外資，最多 2 元，不夠就再借。這個城市沒有自己的錢，只可以借。', '<b>暴君守不住：</b>還沒還的城市債，全部帶到下個週期、下個世界。')) +
  H('負資產和凍結債', U('<b>負資產：</b>賣光房子都付不齊利息，欠的寫下來。不必付利息，但不能借錢和移民。末世第二關才還。', '<b>凍結債：</b>氾濫第一次末世，大家的債全部凍結，紅籌碼收在自己面前。不必付利息，第二次末世第二關才還，每張 10 元。移民就要立刻還。', '還不出來，欠下的由城市承擔一半。')) +
  H('二十面骰', U('擲到 2 至「危機級數加 1」，就是紅牌。', '擲到 20 是牛市，擲到 1 是天災。', '其他數字，平安。', '兩顆都擲到紅牌、又還沒轉時代：房市重挫，房價跌 2 級。')) +
  H('金籌碼和災籌碼', TKT('金') .replace(/h3/g, 'h4') + TKT('災').replace(/h3/g, 'h4') + `<p>${TKN}</p>`) +
  H('崩盤卡', '<p>房價從 14 元起，每創一次新高，翻一張。跌了再升回，沒超過舊高點不用翻。</p><p><b>財赤 ＝ 全城房貸 ＋ 城市債。</b>達到卡上的數字，就崩盤：房價跌到 14 元，外資立刻離開。一個週期最多崩盤一次。</p><table class="g9"><tr><th>卡，每種 2 張</th><th>自由</th><th>暴君</th><th>氾濫</th></tr>' + E19.BC[0].map((t, i) => `<tr><td>${i + 1}</td><td>${t} 張</td><td>${E19.BC[2][i]} 張</td><td>${E19.BC[1][i]} 張</td></tr>`).join('') + '</table><p>長局由第三週期起，自由和暴君每個數加 10，氾濫加 20。翻了不放回，整疊用完才重洗。</p>') +
  H('哪些擲骰子', W([ '世界', '1、2 暴君，3、4 自由，5、6 氾濫。' ], [ '緊縮', '轉入存量擲一次，擲到 1，紅牌立刻有 1 張，外資走光。' ], [ '末世', '1 至 4 收縮，5、6 通膨。氾濫不必擲。' ], [ '反抗', '兩顆二十面骰，兩顆都達標才成功。' ], [ '地下錢莊', '1、2 被抓到。' ], [ '毀掉哪一棟', '不必擲。將「已蓋」那一疊洗勻抽 1 張，抽到灰色外資房就再抽。' ])) +
  H('暴君', '<p>存量每輪做一次。每人蓋牌選「反抗」或「不反抗」，一起翻開。</p>' + RTT() + U('<b>成功：</b>反抗的人平分私庫，再平分沒反抗的人所有現金。沒反抗的人，房子連債全部沒收，換灰色籌碼。暴君這個存量偷借的城市債取消，動亂減 1，這個存量收完手。', '<b>失敗：</b>反抗的人現金全部入私庫，再抄 1 棟房子。接著人人照暴政尺做，反抗的人也要算。動亂和紅牌各加 1，級數不變。', '<b>越反越容易：</b>這個存量每失敗一次，反抗表往下一行，每顆骰子容易 1 點。每次進入存量，由第一行開始。', '<b>沒有人反抗：</b>照暴政尺執行，之後升 1 級。', '養老金一定不受影響。') + TYT(-1) + U('每人交的錢進私庫。城市債加 1 張，那 10 元也進私庫。', '<b>抄房子：</b>自己選一棟交出，換灰色籌碼，和房價一樣多的錢進私庫。<b>上面的債留下，</b>搬到另一棟房子；沒有房子就變負資產。房子一樣多，就抄現金最多的人。', '每次進入存量，由第 1 級開始。', '維穩錢不夠就暴動，毀掉一棟房子。', '封鎖邊境：想走要賭地下錢莊，先給私庫 20 元乘物價，剩下的拿一半；擲到 1 或 2 就被抓到，全部進私庫。')) +
  H('末世', '<table><tr><th>每人份數</th><th>第一次</th><th>第二次</th></tr><tr><td>自由</td><td>3 元，5 元</td><td>5 元，7 元</td></tr><tr><td>暴君</td><td>2 元，3 元</td><td>3 元，5 元</td></tr></table>' + U('兩個數是升息關和清債關。通膨乘 3。每走兩個人，少一份。上次破產的人不算在內。', '升息關：每張債付 2 元，第二次 3 元，通膨 2 元。清債關：每張還 10 元。不夠就賤賣，還是不夠就破產，欠下的由城市承擔一半。', '清債關再加城市債，每張 10 元。', '每一關，電廠每棟少 3 元，外資房每棟少 2 元，暴君世界外資不分擔。通膨時，兩樣都乘 3。', '先用城市庫填，不夠的話，大家把錢握在拳頭裡，一起打開。第一關多出來的錢留給第二關。', '<b>湊錢之前隨便談，可以說謊。</b>', '<b>湊不夠：</b>手上留下最多現金的人，最少要湊差額的一半，奇數無條件進位，同額就輪到湊得少的人。錢不夠就賣房。還差的，大家再暗中補一次。醫院只算第一次。', '<b>第二關多出來的錢：</b>放進城市庫，帶到下個週期。最後一次末世就由留在城裡的人平分，轉入養老金。', '<b>氾濫第一次，借外債救市：</b>大家的債全部凍結，城市債加人數。每棟倉庫拿 6 元。房子和錢照樣帶下去。之後第二週期，每蓋一棟房子，城市債多 1 張。', '<b>氾濫第二次，清算：</b>城市每張債，第一關要 4 元，第二關要 3 元。每人第一棟房子免稅，其餘每棟交 5 元，外資房也要交。<b>破產欠下的債，城市背四分之三，不算一半。</b>', '守得住：現金最多的人先撿便宜。剩下的現金轉入養老金，通膨只算一半。最後一次末世，無債房每棟算 15 元，剛撿的便宜房算 10 元，通膨算雙倍。', '守不住：現金歸零，再失去一棟房子。最後一次守不住，房子全都沒了，養老金剩一半，氾濫剩兩成。')) +
  H('重生和長局', `<p>債取消，房子全部帶走，連撿便宜買回來的也是。第二週期起，全城可以蓋到 ${Math.min(24, 6 * n)} 棟。<b>長局換世界，每人帶走 2 棟，多出的每棟賣 15 元入養老金，剛撿的便宜房子先算，每棟只當 10 元；離開暴君，要反抗成功過才有錢收，否則充公。</b>賣完，再計失守減半。暴君世界過週期，每人最多留 2 棟，其餘充公；這個週期反抗成功過，就不必充公。破過產的人，下個增量第一輪不能借，第二輪起可以。長局四個週期，半場看條件轉世界，點桌面上的世界牌就看得到。</p>` + U('<b>城市庫怎麼過週期：</b>自由全部留下。氾濫由外資先收帳，只剩四分之一。暴君袋三分之二進私庫，這個週期反抗成功過就袋不到。', '<b>暴君城市債過週期：</b>守得住就清零。守不住，未還的帶一半下去，零頭當 1 張。', '<b>極度氾濫：</b>氾濫清算守得住，但城市債平均每人 7 張或以上，就再借外債。舊的城市債帶四分之一下去。')) +
  H('難度', '<p>數字是電腦對電腦，四人局，每格 8,000 局。</p><table><tr><th></th><th>自由</th><th>氾濫</th><th>暴君</th></tr><tr><td>標準局，守城</td><td>84%</td><td>79%</td><td>72%</td></tr><tr><td>標準局，贏</td><td>50%</td><td>19%</td><td>33%</td></tr><tr><td>長局，守城</td><td>75%</td><td>74%</td><td>74%</td></tr><tr><td>長局，贏</td><td>39%</td><td>33%</td><td>27%</td></tr></table><p>守城：城市熬得過最後一次末世。贏：平均每個人做到盛世贏家或者安享晚年的機會。獨善其身不算贏。</p>');
 };
 const RULE = () => RULE12();
 let back;
 const sheet = h => {
  back = document.activeElement;
  $('shb').innerHTML = typeof G != 'undefined' && G ? FXW(h) : h;
  $('sheet').hidden = false;
  $('sheet').firstElementChild.scrollTop = 0;
  $('shx').focus({
   preventScroll: true
  });
 }, shut = () => {
  $('sheet').hidden = true;
  $('sheet').classList.remove('full');
  $('shx').textContent = '回到遊戲';
  back?.focus?.({
   preventScroll: true
  });
 };
 $('shx').onclick = shut;
 $('sheet').onclick = e => {
  e.target == $('sheet') && shut();
 };
 addEventListener('keydown', e => {
  e.key != 'Escape' || $('sheet').hidden || shut();
 });
 $('ruleb').onclick = () => guide('r');
 $('menub').onclick = () => {
  save();
  home();
 };
 $('revb').onclick = () => rv >= 0 ? unreview() : frames.length && (review(G.over ? 0 : frames.length - 1), 
 $('dock').scrollTop = 0);
 const sv = (k, v) => {
  try {
   localStorage.setItem(k, v ? '1' : '0');
  } catch (e) {}
 };
 $('matb').onclick = () => {
  MM = !MM;
  sv('jqdh-mat', MM);
  pMat(cur);
  $('board').scrollTop = 0;
 };
 $('mi').onclick = e => {
  if (e.target.closest('[data-aid]')) {
   AID = !AID;
   sv('jqdh-aid', AID);
   pMat(cur);
   $('mi').querySelector('button').focus({
    preventScroll: true
   });
  }
 };
 $('mat').onclick = e => {
  const c = e.target.closest('[data-cz]');
  c ? zOpen(c.dataset.cz, $('mat')) : sMat();
 };
 for (const i of [ 'shb', 'dock' ]) $(i).addEventListener('click', e => {
  const c = e.target.closest('[data-cz]');
  if (c) {
   e.stopImmediatePropagation();
   zOpen(c.dataset.cz, c);
  }
 }, true);
 $('mat').onkeydown = e => {
  if (e.key == 'Enter' || e.key == ' ') {
   e.preventDefault();
   sMat();
  }
 };
 $('tipb').onclick = () => {
  coach = !coach;
  if (coach) {
   seen = {};
   tip = lesson();
   tip && (seen[tip[0]] = 1);
  } else tip = null;
  save();
  draw();
 };
 // ── 操作區 ──
  const DC = {
  px: [ '#ffd447', '#1b1a17' ],
  bu: [ '#2a2723', '#ffd447' ],
  sh: [ '#2f6fa8', '#fff' ],
  tax: [ '#d92b1c', '#fff' ],
  cut: [ '#d92b1c', '#fff' ],
  smug: [ '#5b3f8c', '#fff' ]
 }, PIP = [ [], [ 4 ], [ 0, 8 ], [ 0, 4, 8 ], [ 0, 2, 6, 8 ], [ 0, 2, 4, 6, 8 ], [ 0, 2, 3, 5, 6, 8 ] ];
 const die = (n, v, k = "px", cl = "") => {
  const [c, i] = DC[k];
  if (n == 6) return `<svg class="die ${cl}" viewBox="0 0 48 48" role="img" aria-label="六面骰，${v}"><g stroke="#1b1a17" stroke-width="2" stroke-linejoin="round"><path d="M3 12 11 3H45V35L37 45H3Z" fill="${c}"/><path d="M3 12 11 3H45L37 12Z" fill="#fff" fill-opacity=".28"/><path d="M37 12 45 3V35L37 45Z" fill="#000" fill-opacity=".25"/></g>${v == '?' ? `<text x="20" y="29" fill="${i}" font-size="25">？</text>` : PIP[v].map(p => `<circle cx="${10.5 + p % 3 * 9.5}" cy="${19 + Math.floor(p / 3) * 9.5}" r="3.4" fill="${i}"/>`).join('')}</svg>`;
  const P = (R, m, k) => {
   const a = (k * 360 / m - 90) * Math.PI / 180;
   return (24 + R * Math.cos(a)).toFixed(1) + ' ' + (24.5 + R * Math.sin(a)).toFixed(1);
  };
  return `<svg class="die ${cl}" viewBox="0 0 48 48" role="img" aria-label="十二面骰，第 ${v} 級"><g stroke="#1b1a17" stroke-width="1.6" stroke-linejoin="round"><path d="M${[ ...Array(10) ].map((_, k) => P(22.5, 10, k)).join('L')}Z" fill="${c}"/>${[ .16, .3, .38, .2, .04 ].map((o, k) => `<path d="M${P(13.5, 5, k)}L${P(22.5, 10, 2 * k)}L${P(22.5, 10, 2 * k + 1)}L${P(22.5, 10, 2 * k + 2)}L${P(13.5, 5, k + 1)}Z" fill="#000" fill-opacity="${o}"/>`).join('')}</g><text x="24" y="25.5" fill="${i}" font-size="${v > 9 ? 14 : 17}">${v}</text></svg>`;
 };
 const T20 = {
  R: [ '#d92b1c', '#fff' ],
  W: [ '#fffdf4', '#1b1a17' ],
  G: [ '#e0a812', '#1b1a17' ],
  E: [ '#4b4a5c', '#fff' ],
  '': [ '#ffffff22', '#fff9' ]
 };
 const d20 = (v, t, cl = "") => {
  const [c, i] = T20[t];
  return `<svg class="die ${cl}" viewBox="0 0 48 48" role="img" aria-label="二十面骰${v ? `，${v}，${CNM[t]}` : ''}"><g stroke="${t ? '#1b1a17' : '#fff7'}" stroke-width="1.6" stroke-linejoin="round"><path d="M24 2 43.5 13V35L24 46 4.5 35V13Z" fill="${c}"/>${t ? "<path d=\"M24 2 43.5 13 38 32Z\" fill=\"#000\" fill-opacity=\".1\"/><path d=\"M43.5 13V35L38 32Z\" fill=\"#000\" fill-opacity=\".26\"/><path d=\"M10 32 24 46 38 32Z\" fill=\"#000\" fill-opacity=\".32\"/><path d=\"M43.5 35 24 46 38 32Z\" fill=\"#000\" fill-opacity=\".38\"/><path d=\"M4.5 35 24 46 10 32Z\" fill=\"#000\" fill-opacity=\".28\"/><path d=\"M4.5 13V35L10 32Z\" fill=\"#000\" fill-opacity=\".14\"/><path d=\"M24 2 4.5 13 10 32Z\" fill=\"#fff\" fill-opacity=\".2\"/>" : ''}<path d="M24 11 38 32H10Z" fill="${c}"/></g>${v ? `<text x="24" y="26.5" fill="${i}" font-size="${v > 9 ? 16 : 19}">${v}</text>` : ''}</svg>`;
 };
 const ST20 = (k, g, b, rl) => `<div class="s20" aria-label="1 是${b ? '平安' : '天災'}，2 至 ${k + 1} 拿紅牌，20 是${g ? '平安' : '金牌'}，其他平安">${[ ...Array(20) ].map((_, j) => {
  const v = j + 1, t = v == 1 ? b ? 'W' : 'E' : v == 20 ? g ? 'W' : 'G' : v <= k + 1 ? 'R' : 'W';
  return `<i class="${t}${rl && rl.includes(v) ? ' hit' : ''}">${v}</i>`;
 }).join('')}</div>`;
 const P3 = (k, r0, full) => {
  const q = k / 20, z = 3 - r0 - (full ? 1 : 0);
  return z <= 0 ? 1 : z == 1 ? 1 - (1 - q) ** 2 : z == 2 ? q * q : 0;
 };
 // 爆煲卡：每張一句升市時人人講嘅嘢
  const SAY = ['這次不一樣。','專家說還有三成漲幅。','現在不買，以後就買不起了。','供應短缺，再跌也有限。','隔壁阿姨都賺了一間。','銀行說可以再多借一點。','總會有人接手。','政府不會讓它跌。','修正完就是進場時機。','磚頭最實在，不會騙你。','我認識一個仲介，有內部價。','孩子大了，總要有間房子。','租金就夠付房貸，怕什麼。','國外也是這樣漲的。','上次跌完，還不是漲得更高。','手上有間房，睡覺也賺錢。','別想那麼多，先上車再說。','再等半年，頭期款又更貴了。','聽說下個月有大買家進場。','別跟錢過不去。','沒有賣，就不算虧。','大家都這麼做，難道大家都錯？','錯過這次，後悔一輩子。','上班能賺多少？炒房快多了。'];
 const HL = () => [ G.ps.reduce((a, p) => a + debt(p), 0), G.debtN() ], HT = ([a, c]) => `房貸 ${a} 張${c ? `＋城市債 ${c} 張` : ''}`, BCL = () => {
  const L = G.xd && G.xd.length ? G.xd : [ ...Array(24).keys() ];
  return G.bcT().map((t, c) => [ t, L.filter(x => x % 12 == c).length ]);
 };
 const bcH = () => {
  const D = G.hole(), L = BCL(), n = L.reduce((a, x) => a + x[1], 0), k = L.filter(x => x[0] <= D).reduce((a, x) => a + x[1], 0), z = HL();
  return `<h2>財赤：${D} 張</h2><table class="mxt"><tr><td>房貸</td><td>${z[0]} 張</td></tr><tr><td>城市債</td><td>${z[1]} 張</td></tr></table><p>房價每創一次新高，翻一張崩盤卡。<b>財赤達到卡上的數字，就崩盤</b>，房價跌到 14 元。</p><div class="bl">${L.map(([t, c]) => `<span class="${c ? t <= D ? 'x' : '' : 'o'}"><b>${t}</b><small>${c ? `剩 ${c} 張` : '翻完'}</small></span>`).join('')}</div>${G.act ? '<p class="s">第三週期起，卡上的數已經加大了。</p>' : ''}<p>剩下 ${n} 張，${k ? `裡面 <b class="bad">${k} 張一翻就崩盤</b>。` : '現在沒有一張會引發崩盤。'}${HOT() && TR[HI9()] ? `房價一突破 ${TR[HI9()]} 元就要翻。` : G.pop ? '這個週期已經崩盤，不用再翻。' : ''}</p><p class="s">錢莊的租也是看財赤。</p>`;
 };
 const bcs = (L, hide) => L.map((e, i) => hide && e.b ? `<div class="bcd q"><b>？</b><p>房價創新高 ${e.at} 元，翻崩盤卡。現在財赤 ${e.D} 張：房貸 ${e.ph} ＋ 城市債 ${e.cd}。</p></div>` : `<div class="bcd rc${e.b ? ' x' : ''}">${cb('bc|' + e.id)}<p>${e.b ? `<b>財赤 ${e.D} 張</b>，達到 ${e.t} 張就崩盤。<br><small>房貸 ${e.ph} ＋ 城市債 ${e.cd} ＝ 財赤 ${e.D}</small>` : `「${SAY[e.id]}」<br><small>財赤達到 ${e.t} 張才崩盤，現在 ${e.D} 張：房貸 ${e.ph} ＋ 城市債 ${e.cd}。</small>`}</p></div>`).join('');
 const BT = k => `翻${k > 1 ? ` ${k} 張` : ''}崩盤卡`, LCH = k => (G.ch || []).filter(e => e.k == k).pop();
 const vrow = a => `<div class="vt" style="--n:${a.length}">${a.map(([i, t, c], k) => `<div style="--o:${col(i)}"><i class="${c}${quiet ? '' : ' fl'}" style="animation-delay:${k * .12}s">${t}</i>${nm(i)}</div>`).join('')}</div>`;
 const feed = () => {
  if (RS.length && !oldF && G.era < 2) return stL(RS);
  const l = G.log.slice(mark);
  return l.length ? `<ul class="log">${l.map(e => e.go ? `${quiet ? `<li style="--o:${col(e.w)}">${e.t}</li>` : '<b>一起翻牌</b>'}${vrow(e.go.map((g, i) => [ i, g == null ? '走了' : g ? '借' : '不借', g == null ? 'x' : g ? 'y' : '' ]))}` : `<li style="--o:${col(e.w)}" class="${e.f || ''}"><b>${nm(e.w)}</b> ${e.t}${e.y && e.w != cfg.me && coach ? `<small>${e.y}</small>` : !e.y || e.w != cfg.me && e.f != 'no' ? '' : `<small>${e.y}</small>`}</li>`).join('')}</ul>` : '';
 };
 const EVB = (y, p) => [ y.ev == 'bull' ? [ 'good', EV2(y.rl, 20) > E19.EV ? '牛市加倍' : '牛市', `房價升 2 級，每棟房子收 ${EV2(y.rl, 20)} 元` ] : 0, y.d.includes('E') ? [ 'bad', EV2(y.rl, 1) > E19.EV ? '天災加倍' : '天災', `每棟房子付 ${EV2(y.rl, 1)} 元，${DZT(G.dz)}` ] : 0 ].filter(Boolean).map(([ c, t, x ]) => `<p class="evb ${c}"><b>${t}</b>${x}。</p>`).join('') + (y.evm.some(x => x) ? `<p class="evb">${G.ps.filter(q => y.evm[q.i]).map(q => `<span style="--o:${col(q.i)}">${q.name}<b>${y.evm[q.i] > 0 ? '＋' : '−'}${Math.abs(y.evm[q.i])}</b></span>`).join('')}</p>` : '');
 const HGT = () => G.vg ? `剛撿的便宜房子先算，每棟只當 ${E19.HG} 元。` : '', HSL = i => `賣 ${G.hs[i]} 棟${G.arb && G.arb[i] ? `，當中 ${G.arb[i]} 棟是剛撿的便宜房子，每棟 ${E19.HG} 元` : ''}，收 ${G.hp ? G.hp[i] : E19.HB * G.hs[i]} 元`, HPAY = () => G.w != 2 || G.rvn > 0, HTX = () => HPAY() ? `進入下半場，每人帶走 2 棟房子，多出的每棟賣 ${E19.HB} 元，入養老金。${HGT()}` : '進入下半場，每人帶走 2 棟房子。這個暴君世界還沒反抗成功過，多出的全部充公。';
 const HOLE9 = C => {
  const R = (a, b, c) => b ? `<tr><td>${a}</td><td>${c}${b} 元</td></tr>` : '', W = G.ps.map(q => q.i).filter(i => C.bw[i]).sort((a, b) => C.bw[b] - C.bw[a]), z = Math.max(0, C.hole - C.bad);
  return `<h3>缺口從哪裡來</h3><table class="vs"><tr><th>數目</th><th>元</th></tr>${R(C.liq ? '城市要還的債' : '救城開支', C.run, '')}${R('城市債要還', C.cb, '＋')}${R(G.w == 1 ? '破產壞帳，計四分之三' : '破產壞帳，計一半', C.bad, '＋')}${R('電廠幫忙', C.pw, '−')}${R('外資分擔', C.fo, '−')}${R('城市庫出了', C.fund, '−')}<tr><td><b>要大家湊</b></td><td><b class="bad">${C.hole} 元</b></td></tr></table><p>${W.length ? `<b>誰留下壞帳：</b>${W.map(i => `${nm(i)} ${C.bw[i]} 元`).join('，')}。${C.bw[me().i] || MP() ? '' : '你沒有留下壞帳。'}沒有這些壞帳，這一關${z ? `只差 ${z} 元` : '不用湊錢'}。` : '這一關沒有人留下壞帳，是城市自己的帳填不滿。'}${C.t && G.b1 ? `第一關填壞帳，已經用了 ${G.b1} 元。` : ''}</p>`;
 };
 const SAMEW = () => `<p>${G.acts < 2 ? `世界沒有變，從頭到尾都是<b>${WNX()}</b>。` : G.act || y.half ? `下半場是<b>${WNX()}</b>，直到終局也不會再轉。` : `世界沒有變，仍然是<b>${WNX()}</b>。只有第二次末世之後，才會轉一次。`}</p>`;
 const CAR = () => {
  const c = G.car;
  if (!c || !c.a && !c.s) return '';
  return `<p>${c.a ? c.w == 1 ? `城市庫剩下 ${c.a} 元，外資先收帳，帶過來只剩 ${c.k} 元。` : c.o ? `城市庫剩下 ${c.a} 元。反抗成功過，暴君袋不走，全部帶過來。` : c.w == 2 ? `城市庫剩下 ${c.a} 元，暴君拿走三分之二${G.w != 2 || y.half ? '' : '入私庫'}，帶過來只剩 ${c.k} 元。` : `城市庫剩下 ${c.a} 元，全部帶過來。` : ''}${c.s ? `上次多湊了 ${c.s} 元，一起放進城市庫。` : ''}城市開局有 <b>${G.tre}</b> 元。</p>`;
 };
 const next = (t = "繼續") => quiet ? '' : `<div class="row k">${btn('next', t, '', 0, 'p')}</div>`;
 const cards = (list, multi) => `<div class="pick${list[0]?.cd ? ' pc' : ''}">${list.map(({x, i, s, off, cd}) => `<button data-s="${i}"${off ? ' disabled' : ''} aria-pressed="${sel.includes(i)}">${cd ? cardS(x.n, {
  mini: 1
 }) : pic(x.n, off ? '#bbb' : '#8a8371')}<span>${x.n}<small>${s}</small></span></button>`).join('')}</div>`;
 const Bck = btn('back', '返回', '', 0);
 const SK9 = () => {
  const e = !G.pq && LCH('sh');
  return (e ? `<div class="dr">${die(6, e.u, 'sh', quiet ? '' : 'rl')}<p>轉入存量，擲一次緊縮骰，擲到 1 就立刻緊縮。這次擲到 <b>${e.u}</b>。</p></div>` : '') + SK0();
 }, SK0 = () => G.pq ? '<p><b class="bad">已經崩盤了，</b>外資走光。紅牌已經有 2 張，末世很快就來。</p>' : y.sk ? '<p><b class="bad">立刻緊縮！</b>銀行突然收緊，外資走光，想賣房只可以找其他玩家。紅牌已經有 1 張。</p>' : `<p class="s">外資還在場。${G.w == 2 ? '暴君之下，一有紅牌就走。' : '紅牌夠 2 張就走。'}</p>`;
 let soldG = 0;
 const LQV = q => q.c + q.b.filter(x => !x.k).reduce((a, x) => a + G.val(x), 0), MAX9 = () => G.ps.reduce((a, q) => a + (q.gone ? 0 : LQV(q)), 0), NO9 = z => MAX9() < z ? `<p><b class="bad">全城所有現金和無債的房子，加起來最多只有 ${MAX9()} 元，填不滿 ${z} 元。這一關一定會失守。</b></p>` : '', SHR = (p, z) => {
  const al = G.ps.reduce((a, q) => a + LQV(q), 0);
  return Math.max(1, Math.ceil(z * (al ? LQV(p) / al : 1 / G.n)));
 };
 const GT = () => {
  const h = y.two ? 0 : HB(me()), t = num ? num + h : 0, z = G.crisis.hole;
  return `${h ? num ? `你出 ${num} 元，醫院幫你加 ${h} 元，也就是填了 <b>${t}</b> 元。` : `你有醫院，出 1 元也會幫你加 ${h} 元。` : `你填了 <b>${t}</b> 元。`}${t >= z ? `<b class="good">你一個人已經填完${t > z ? `，還多出 ${t - z} 元` : ''}。</b>` : `剩下 ${z - t} 元，要靠其他人。${me().c > num ? y.two ? `湊不夠的話，你留下那 <b class="bad">${me().c - num} 元會清零</b>。` : `湊不夠的話，手上留下最多現金的人最少要再湊差額的一半，然後大家再補一次。你會留下 <b class="bad">${me().c - num} 元</b>。` : ''}`}`;
 };
 const turnPanel = () => {
  const p = me(), v = G.pr(), E = G.era, full = G.size() >= G.slots, must = y.mode == 'must', nl = y.mode == 'no', ok = G.canB(p) && !nl, bk = 10 * G.loan(), lo = G.pr(1), any = p.b.length, dv = debt(p), fo = G.fok(), Q = (q, x) => { const z = G.quote(p, q, x); return z && !(z.k && nl); };
  const oth = G.pub.length + G.ps.some(q => q !== p && q.b.length), canBuy = !y.no.has('buy') && (G.pub.some(x => Q(null, x)) || G.ps.some(q => q !== p && !y.no.has(q.i) && q.b.some(x => Q(q, x)))), sl = c => p.b.some(x => p.c + c >= 11 * x.k);
  const why = p.neg ? '負資產不能借錢' : nb(p) ? '你上個週期破過產，第一輪不能借' : nl ? '你這一輪出了「不借」' : '';
  const pickS = (w, t) => `<div class="pick">${p.b.map((x, i) => `<button data-a='${JSON.stringify({ t, i })}'${p.c + w < 11 * x.k ? ' disabled' : ''}>${pic(x.n, col(p.i))}<span>${x.n}<small>${x.k ? p.c + w < 11 * x.k ? '賣價不夠還債' : `清 ${x.k} 張債 ${11 * x.k} 元，只得 ${w - 11 * x.k} 元` : `只得 ${w} 元`}</small></span></button>`).join('')}</div><div class="row">${Bck}</div>`;
  must && ![ 'repay', 'fsell', 'buy' ].includes(sub) && (sub = 'build');
  if (sub == 'build') {
   const i = sel[0];
   return (must ? feed() : '') + `<h2>蓋哪一棟？</h2><p class="s">${must ? '你出了「借」，這一輪要借 ' + bk + ' 元蓋房。' : v + ' 元會入城市庫。'}先點一張牌，再按下面的按鈕。</p>` + cards(G.disp.map((n, i) => ({ cd: 1, x: { n }, i, s: vals(n, 1) + (G.num(n) ? `<br>全城已有 ${G.num(n)} 棟${(k => k ? `，<b>你有 ${k} 棟</b>` : '')(p.b.filter(x => x.n == n).length)}` : '') + (FX[n] ? '<br>' + FX[n] : '') }))) + `<div class="row bs">${must ? '' : btn({ t: 'build', i, loan: 0 }, `用現金 ${v} 元${i != null ? '，' + G.disp[i] : ''}`, p.c < v ? `你只有 ${p.c} 元` : i == null ? '先點上面一張牌' : `剩 ${p.c - v} 元`, i == null || p.c < v, 'p')}${btn({ t: 'build', i, loan: 1 }, `借 ${bk} 元蓋${i == null ? '房子' : G.disp[i]}`, ok && i == null ? '先點上面一張牌' : ok ? `${bk > v ? `找回 ${bk - v} 元現金。` : ''}多 ${bk / 10} 張債，現在利率每張 ${G.rate()} 元` : why || '不能借', i == null || !ok, 'p')}${must ? (dv && p.c >= 11 ? btn('repay', '先還債', '11 元一張') : '') + (any && fo && sl(lo) ? btn('fsell', '先賣給外資', `${lo} 元一棟`) : '') + (canBuy ? btn('buy', '先買房', `${v} 元`) : '') : Bck}</div>` + VNOTE(1);
  }
  if (sub == 'buy') {
   const L = [ ...G.pub.map((x, i) => ({ x, i, o: -1 })), ...G.ps.filter(q => q !== p).flatMap(q => q.b.map((x, i) => ({ x, i, o: q.i }))) ];
   return `<h2>${v} 元買哪一棟？</h2><p class="s">每輪一次，不算行動。屋主可以拒絕。現金不夠，${nl ? '但你這一輪出了「不借」，所以不能借。' : G.red ? '但已經有紅牌，銀行不肯借錢買房。' : `可以向銀行借 ${bk} 元。`}</p><div class="pick">${L.map(({ x, i, o }) => { let q = G.quote(p, o < 0 ? null : G.ps[o], x); q && q.k && nl && (q = null); const no = y.no.has(o); return `<button data-a='${JSON.stringify({ t: 'buy', o, i })}'${!q || no ? ' disabled' : ''}>${pic(x.n, col(o))}<span>${nm(o)} ${x.n}<small>${no ? '它不肯賣' : `${vals(x.n)}<br>${q ? q.k ? `<b>借 ${10 * q.k} 元</b>，多 ${q.k} 張債${v < 10 * q.k ? `，找回 ${10 * q.k - v} 元` : ''}` : '全部用現金' : '錢不夠'}`}</small></span></button>`; }).join('')}</div><div class="row">${Bck}</div>`;
  }
  if (sub == 'sell') return `<h2>${v} 元賣哪一棟？</h2><p class="s">照行動順序牌逐個問。沒有人接不算行動，可以改做別的，但這一輪不能再掛牌出售。</p>` + pickS(v, 'sell');
  if (sub == 'cut') return `<h2>降到 ${lo} 元賣哪一棟？</h2><p class="s">只問其他玩家。賣得出，房價跌 1 級。沒有人接不算行動，但這一輪不能再降價求售。</p>` + pickS(lo, 'cut');
  if (sub == 'fsell') return `<h2>賣哪一棟給外資？</h2><p class="s">外資照低一級的價收，${lo} 元。<b>每輪全桌只收一棟。</b>收完房價跌 1 級，這一輪沒有人可以再賣給它。不算行動。</p>` + pickS(lo, 'fsell');
  if (sub == 'quit') {
   const x = G.exit(p);
   return `<h2>${x.no ? '賭一把靠地下錢莊離開？' : '收手，移民走？'}</h2><p>${any ? `最後一棟房子以 ${lo} 元賣給外資，` : ''}還清債${p.fz ? `和 ${p.fz} 張凍結債` : ''}，得 ${x.c} 元。${x.no ? '先給暴君' : '先交離境稅'} ${x.f} 元${x.no && x.f > 20 ? '（物價高，貴了）' : ''}${x.no ? '，剩下的再被地下錢莊拿走一半' : x.tx ? `，剩下的再交三分之一，${x.tx} 元` : ''}${x.no ? '' : '，全部入城市庫'}。</p><p>${x.no ? `順利就帶走 <b>${x.got}</b> 元。<b class="bad">有三分之一機會被抓到，一元也沒有。</b>` : `你會帶走 <b>${x.got}</b> 元，城市怎麼都碰不到。`}</p><p>你是這個週期第 <b>${GN() + 1}</b> 個走，城市債會加 <b class="bad">${E19.XD[GN()]}</b> 張，也就是 ${10 * E19.XD[GN()]} 元，由留下的人還。</p><p class="s">走了之後，這個週期不必交稅，不必救城，但也無法撿便宜。${G.cyc && FIN() ? '這個是最後一個週期，走了就等結帳。' : '下個週期你會回來，只拿起步錢。'}</p><p class="s"><b>只靠海外資金過線，等於投降輸一半：沒有徹底輸，但不算贏。</b>${x.no ? '暴君封鎖了邊境，終局時你人要在外面，海外資金才算數。' : ''}</p><div class="row">${btn({ t: 'quit' }, x.no ? '賭一把' : '離開', x.no ? `三分二機會拿到 ${x.got} 元` : `帶走 ${x.got} 元`, 0, 'p')}${Bck}</div>`;
  }
  if (sub == 'hike') {
   const g = HKN(any);
   return `<h2>向誰加租？</h2><p class="s">你有 ${any} 棟房子，${any > 4 ? '最多算 4 棟，' : ''}現在物價 ${G.ml()}，最多收 ${g} 元。它不夠現金，有多少就收多少。</p><div class="pick t">${G.ps.filter(q => q !== p).map(q => btn({ t: 'hike', o: q.i }, q.name, `收 ${Math.min(g, q.c)} 元。它有 ${q.c} 元，${debt(q)} 張債`, !q.c)).join('')}</div><div class="row">${Bck}</div>`;
  }
  if (sub == 'repay') return `<h2>還哪一張？</h2><p class="s">每張付 11 元。還完還可以行動。你有 ${p.c} 元。</p><div class="pick">${p.b.map((x, i) => x.k ? `<button data-a='${JSON.stringify({ t: 'repay', i })}'${p.c < 11 ? ' disabled' : ''}>${pic(x.n, col(p.i))}<span>${x.n}<small>欠 ${x.k} 張，${x.k * 10} 元</small></span></button>` : '').join('')}</div><div class="row">${Bck}</div>`;
  const rent = p.b.reduce((a, x) => a + G.inc(x.n), 0), it = G.interest(p), fe = E ? G.fee() : 0, wk = G.wage(p), x = G.exit(p), o = {
   build: btn('build', '蓋房', full ? '空地蓋滿' : p.c < v && !ok ? `要 ${v} 元，${why || '錢不夠'}` : `${v} 元，剩 ${G.slots - G.size()} 塊地`, full || p.c < v && !ok),
   work: btn({ t: 'work' }, '打工', `從城市庫拿 ${wk} 元`),
   hike: E && any ? btn('hike', '加租', `向一人最多收 ${HKN(any)} 元`) : '',
   sell: btn('sell', '掛牌出售', any ? y.no.has('sell') ? '這一輪沒有人接' : sl(v) ? `${v} 元，問其他玩家` : '賣價不夠還債' : '你還沒有房子', !any || y.no.has('sell') || !sl(v)),
   cut: btn('cut', '降價求售', any ? y.no.has('cut') ? '這一輪沒有人接' : G.price ? sl(lo) ? `${lo} 元，問其他玩家` : '賣價不夠還債' : '房價已經到底' : '你還沒有房子', !any || y.no.has('cut') || !G.price || !sl(lo)),
   quit: btn('quit', x.no ? '靠地下錢莊離開' : '收手移民', p.neg ? '負資產走不了' : !G.liquid() ? '外資不在場，走不了' : any > 1 ? `要先賣到剩 1 棟，你有 ${any} 棟` : any && !fo ? '外資這一輪已經收了一棟' : x.c <= x.f ? x.no ? `不夠 ${x.f} 元給暴君` : `不夠 ${x.f} 元離境稅` : x.no ? `賭能帶走 ${x.got} 元` : `帶走 ${x.got} 元`, p.neg || !G.exitN(p) || x.c <= x.f),
   repay: dv ? btn('repay', '還債', p.c < 11 ? '要 11 元，錢不夠' : '11 元還一張，幾張都可以', p.c < 11) : '',
   fsell: any ? btn('fsell', '賣給外資', !G.liquid() ? '外資不在場' : !fo ? '這一輪已經收了一棟' : sl(lo) ? `${lo} 元，每輪全桌只收一棟` : '賣價不夠還債', !fo || !sl(lo)) : '',
   buy: btn('buy', '買房', y.no.has('buy') ? '這一輪買過' : canBuy ? `${v} 元，每輪一次` : oth ? `要 ${v} 元，錢不夠` : '還沒有房子賣', !canBuy),
   bsell: '' };
  return feed() + `${G.era ? ICL() : ''}<h2>輪到${YOU(p.i)}</h2>${p.neg ? `<p><b class="bad">負資產：欠 ${p.neg} 元，末世第二關才還。</b>不必付利息，可以用現金蓋房、買房，但不能借錢和移民。</p>` : ''}${p.fz ? `<p class="s">你有 ${p.fz} 張凍結債，第二次末世要還 ${10 * p.fz} 元。</p>` : ''}<p class="s">你有 <b>${p.c}</b> 元。這一輪如果擲到紅牌，照現在的尺結帳：${E ? `生活費 −${fe}，` : ''}收租 ＋${rent}，利息 −${it}${E || it ? `，合計 <b>${(z => z < 0 ? '−' + -z : '＋' + z)(rent - it - fe)}</b>` : ''} 元。</p><h3 class="ah">做一樣，這一輪行動就完</h3><div class="acts">${[ o.build, o.work, o.hike, o.sell, o.cut, o.quit ].join('')}</div><h3 class="ah">不算行動，先做也可以</h3><div class="acts">${[ o.repay, o.fsell, o.buy, o.bsell ].join('')}</div><p class="s">掛牌出售、降價求售沒有人接，也不算行動，但每輪各一次。${HOT() ? `<br><b class="bad">${G.price > HI9() ? `房價已經升穿 ${TR[HI9()]} 元。這一輪完，房價還高過那裡，高幾級就翻幾張崩盤卡。` : `房價一突破 ${TR[HI9()]} 元，就要翻崩盤卡。`}</b>` : ''}</p>`;
 };
 const tale = (p, top, R) => {
  // 世界真相：玩嗰陣唔講，完場先揭穿
  const o = G.over, t = G.ps[top.i], by = G.ps.slice().sort((a, b) => b.b.length - a.b.length || b.pt - a.pt), ri = by.indexOf(t) + 1;
  if (G.w == 1) {
   const a = HI(0)[0], cds = c => G.cds[2 * G.act + c];
   return `<h2>假末世和真清算</h2><p>${cn(0)}城市向外資借錢，接手所有的債，城市債達到 ${cds(0) * 10} 元，當時首富是${nm(a.i)}，身家 ${a.w} 元。沒有人出事，所以沒有人學到教訓。到${cn(1)}末世前，城市債是 ${cds(1) * 10} 元。</p><p>清算前首富是<b>${t.name}</b>，帳面 ${top.w} 元。清算之後剩 ${t.b.length} 棟房子，${ri == 1 ? '還是最多。' : ri == G.n ? '<b class="bad">是全桌最少。</b>' : `排第 ${ri}。`}</p>`;
  }
  if (G.w == 2) {
   const T0 = p.rs.t, s = G.ps.reduce((a, q) => a + q.rs.n, 0), h = t.rs.n;
   return `<h2>誰反抗過，誰出賣了大家？</h2><p>暴君出手 ${T0} 次。有人反抗，你卻沒有跟，就算出賣。</p><table class="vs"><tr><th></th><th>反抗</th><th>出賣</th></tr>${G.ps.map(q => `<tr><td style="--o:${col(q.i)}">${q.name}</td><td>${q.rs.y} 次</td><td>${q.rs.n ? `<b class="bad">${q.rs.n} 次</b>` : '0 次'}</td></tr>`).join('')}</table><p>最後一次末世前領先的是<b>${t.name}</b>，出賣過大家 ${h} 次。${o.lost ? '最後一樣一起輸。' : o.win.includes(t.i) ? '這次真是贏到最後。' : '最後沒有贏。'}</p>`;
  }
  return '';
 };
 const WHY = R => {
  const a = R.w, b = G.path[G.rep.indexOf(R) + 1], who = R.bu ? `有 ${R.bu} 個人破產` : '';
  if (a == 0) return b == 0 ? `冬天守得住，${R.bu ? `只有 ${R.bu} 個人破產` : '沒有人破產'}，債也不多。制度沒有改變。` : b == 1 ? `冬天守得住，但${who || `大調整之前，全城欠下 ${R.dbt} 張債`}。城市怕再倒一次，決定以後全數承擔，向外資借。` : '銀行失守，人人的現金全沒了。有個強人站出來，說他可以解決一切。';
  if (a == 1 && b == 1) return `清算守得住，但城市債有 ${R.cd} 張，平均每人 ${Math.floor(R.cd / G.n)} 張，根本未還清。城市只好再借外債撐下去。`;
  if (a == 1) return b == 0 ? '清算守得住。債主不肯再借，城市要重新學會量入為出。' : '清算守不住。城市還不出錢，有個強人站出來，說以後都不用還。';
  return b == 0 ? '反抗成功過，暴君坐不穩。暴君下台。' : b == 1 ? '城市守不住，暴君潛逃，留下一身債。城市只好不停地借。' : '城市守得住，但沒有一次反抗成功。暴君坐得更穩。';
 };
 const OWE = R => {
  const a = R.w, b = G.path[G.rep.indexOf(R) + 1];
  if (a == 1 && b == 1) return `舊債 ${R.cd} 張，帶四分之一過來：城市一開始就欠 <b class="bad">${10 * G.cd}</b> 元。`;
  return b == 1 ? a == 2 ? G.cd ? `暴君偷偷借下的債，全部留下：城市一開始就欠 <b class="bad">${10 * G.cd}</b> 元。` : '這次很幸運，暴君沒有留下債。' : '大家的債已經還清，城市由零開始借。' : b == 0 && a == 1 ? `清算還了一半，城市還欠 <b class="bad">${10 * G.cd}</b> 元舊債。以後存量每次結帳，城市庫先還 5 元，之後才發租金。` : b == 2 ? a == 2 ? `民怨沒有清零，下半場從動亂 ${G.un} 開始。${G.lft ? `暴君留下的城市債帶一半下去，也就是 <b class="bad">${10 * G.lft}</b> 元。` : ''}` : `${a == 1 ? '城市剩下的債，暴君一筆勾銷，全部賴掉。' : ''}動亂從 ${G.un} 開始。` : G.lft ? `暴君走了，但它借下的城市債，有一半，也就是 <b class="bad">${10 * G.lft}</b> 元，要大家還。` : '沒有舊帳要帶。';
 };
 // ── 全枱成績：九宮格，手玩查表都計到 ──
  const GD9 = [ [ [ 3, '一起窮' ], [ 4, '各自苦撐' ], [ 4, '朱門酒肉' ] ], [ [ 1, '小康' ], [ 2, '普通日子' ], [ 3, '貧富懸殊' ] ], [ [ 0, '共同富裕' ], [ 1, '有高有低' ], [ 2, '富豪天堂' ] ] ], GDL = [ '甲', '乙', '丙', '丁', '戊', '廢墟' ], GP3 = [ '低', '中', '高' ], GG3 = [ '小', '中', '大' ];
 const EMP = [ [ 1, '空城，留下的人全部過線', '走的人反而走錯了。留下的人撐過寒冬，重建了城市。' ], [ 2, '空城，有人過線', '潛逃留下一地便宜貨，有人撿到，有人撿不到。' ], [ 4, '空城，沒有人過線', '留下的人，替離開的人買單。' ], [ 4, '換了主人', '城市還在，但原本那群人，一個也沒有留下。' ], [ 5, '棄城', '有錢的人先走，剩下的人守不住。' ] ];
 const CHG = [ [ [ '一路都窮', '寒冬之前就窮，寒冬之後也一樣。' ], [ '熬到翻身', '寒冬之後，撐過絕望，開始重建。榮景還沒完全恢復，但城市活過來了。' ], [ '熬到翻身', '寒冬之後，撐過絕望，重建榮景。不是末世令人發財，是熬到它結束。' ], [ '早有先兆', '末世之前已經撐不住，城市倒下不意外。' ] ], [ [ '外強中乾', '看起來還行，一壓就散。' ], [ '站得穩', '沒有大起，也沒有大跌，撐過寒冬還站在那裡。' ], [ '熬出頭', '末世之前不起眼。撐過寒冬，反而重建出榮景。' ], [ '撐不住', '日子過得去，但沒有人留夠錢過冬。' ] ], [ [ '假繁榮', '帳面風光，打回原形才知道什麼都沒有。' ], [ '縮水', '好景有一部分是吹出來的。' ], [ '真繁榮', '寒冬前後都過線，底子是真的。' ], [ '泡沫', '高點時人人發財，崩完什麼都沒有。' ] ] ];
 const gapOf = t => {
  const M = Math.max(...t), m = Math.min(...t), S = t.reduce((a, b) => a + Math.max(0, b), 0);
  return M <= 0 || m >= M / 2 ? 0 : M > S - M ? 2 : 1;
 }, avgOf = x => x.reduce((a, b) => a + b, 0) / x.length;
 const cell9 = (x, t, L) => {
  const a = avgOf(x), p = a >= L ? 2 : a >= L / 3 ? 1 : 0, g = gapOf(t), [r, n] = GD9[p][g];
  return {
   a,
   p,
   g,
   r,
   n
  };
 };
 // b 末世前，x 城入面每人嘅錢，t 連外國錢，go 邊個走咗，ok 守唔守得住
  const judge = (b, x, t, go, ok, L) => {
  const c = cell9(x, t, L), k = go.filter(Boolean).length, st = x.filter((_, i) => !go[i]), ps = st.filter(v => v >= L).length, em = k > 1 ? ok ? st.length ? ps == st.length ? 0 : ps ? 1 : 2 : 3 : 4 : -1;
  const r = em >= 0 ? EMP[em][0] : ok ? c.r : 5, n = em >= 0 ? EMP[em][1] : ok ? c.n : '城市倒了', v = em >= 0 ? EMP[em].slice(1) : ok && b.p == 2 && c.p == 2 && G.inf ? [ CHG[2][2][0], '寒冬前後都過線。但這次擲到通膨，房價沒有跌，還沒有真正打回原形。' ] : CHG[b.p][ok ? c.p : 3];
  return {
   ...c,
   r,
   n,
   em,
   v,
   ok,
   k,
   fake: r == 5 ? 5 : Math.max(0, r - b.r)
  };
 };
 // ── 末世前後對照：第一個數係末世前嗰格，第二個數係末世後嗰格，0 係冧城 ──
  const T81 = [[["人人都發過財","城市倒下之前，人人都過著好日子。沒有人覺得有問題，才是最大的問題。"],["真金白銀","末世前人人有錢，末世後還是人人有錢。好景撐得過一次末世，才算是真的。"],["開始分隊","全城還是富裕，但有人走在前面，有人落在後面。守住了錢，守不住「大家都一樣」。"],["贏家通吃","平均數還是很好看，但一個人比其他人加起來還多。末世前那種人人有份，沒有了。"],["一起縮水","大家一起從高處回到小康，沒有人被拋下。虧了，但是一起扛。"],["好景有價","富裕變回普通日子，差距也拉開了。原來有些身家是實的，有些是虛的。"],["救生衣只有一件","末世前大家差不多，末世後一個人拿走大半。以為坐在同一條船上，原來救生衣只有一件。"],["同起同落","從人人有錢，變成人人沒錢。帳面最公平的時候，原來連虛的部分也是一起虛。"],["一場歡喜","共同富裕只剩下名字。錢少了大半，剩下的又分得不平均。"],["美夢戳破","人人發財，原來只是帳面。末世一過，全城窮回去，剩下那一點，大部分在一個人手上。"]],[["高台倒塌","有人很有錢，有人普通，看起來很正常。倒下的時候，不分你站在哪一層。"],["富裕又拉近","好景留得住，還分得比之前平均。末世不一定會把人拉開。"],["風雨不改","富裕照舊，高低照舊。末世來過，城市站得住。"],["強者愈強","全城還是有錢，但有一個人把其他人遠遠甩開。守住了繁榮，守不住差距。"],["高處跌下","富裕沒了，差距小了。通常不是低的追上去，是高的跌下來。"],["回到人間","全城從富裕變回普通，有高有低的格局沒有變。好景走了，日子還是要過。"],["蛋糕變小了","全城的錢少了，最大那一份反而比其他人加起來還多。蛋糕愈小，愈看得出誰拿著刀。"],["站回同一條線","本來有高有低，最後一起窮。是公平了，但是窮得公平。"],["矮了一截","差距還在，但整座城市矮了一大截。原來高的那些，一樣少了大半。"],["殘局獨食","全城窮回去，剩下的錢大部分在一個人手上。本來有高有低，變成一個人遠遠高過其他人。"]],[["天堂關門","有人的錢比其他人加起來還多，也保不住城市。一個人的錢，不等於城市的錢。"],["天堂開放","全城還是富裕，但沒有人再獨大。從一個人的天堂，變成大家的。"],["富豪讓位","最大那一份變小了，城市一樣富裕。原來不用靠一個富豪撐著。"],["富豪站穩","末世前後都是富裕，都有一個人拿走大半，不過未必是同一個人。平均數很好看，別以為自己就是平均。"],["富豪買單","富裕回到小康，差距從最大變最小。通常虧得最多的，就是原本最多的那個。"],["天堂打烊","繁榮跌了一級，也沒有人再獨大。原本的平均數，是被一個人拉高的。"],["縮水豪門","城市窮了，還是有一份比其他人加起來還多。末世減了數字，沒有減掉差距。"],["散盡家財","最大那一份散光，全城一起窮。原來整座城市的繁榮，只掛在一個人身上。"],["金玉其外","帳面靠一個人撐起，一壓就穿。剩下的人，各自熬各自的。"],["只剩王位","全城窮回去，還是有一個人拿走大半，不過多半換了人坐。王國沒了，王位還在。"]],[["無聲倒下","日子過得去，大家又差不多，城市一樣倒下。不是只有大起大落才會出事。"],["一起上岸","從小康熬到人人富裕，沒有人被丟下。寒冬之後，重建出真正的榮景。"],["上岸有先後","全城熬到富裕，但有人先上岸，有人還在水邊。"],["升級沒有你","全城升了一級，但大半去了一個人那裡。榮景是有，要問是誰的。"],["平穩過冬","沒有大起，沒有大落，大家還是差不多。平淡，但是一起過了冬。"],["慢慢拉開","日子還過得去，但開始有高有低。末世打不倒城市，卻打散了大家。"],["鄰居發財","全城水準沒有掉級，但有一個人把其他人遠遠甩開。只看平均數，看不到這件事。"],["共度時艱","小康變窮，但是一起窮。沒有人掉隊，也沒有人有多餘的錢幫人。"],["小康散場","本來大家差不多，末世之後人人都窮了，有些人還更窮。"],["中間消失","本來人人都在中間，末世之後中間沒人了。一個人有，其他人剩下很少。"]],[["湊不夠數","人人都有一點，湊來湊去還是不夠救城。普通日子最容易讓人覺得，不用自己出手。"],["苦盡甘來","普通日子變成人人富裕，差距還小了。寒冬熬完，重建的榮景人人有份。"],["水漲船高","全城升到富裕，高低照舊。水是漲了，但不是每條船都一樣高。"],["亂世崛起","全城升到富裕，但大半在一個人手上。同一個末世，有人當成災難，有人當成機會。"],["大家靠近了","水準差不多，但距離拉近了。末世之後，後面的人沒有被甩開。"],["日子照過","和末世之前一樣，有高有低，過得去。沒什麼好說的結局，其實已經不容易。"],["有人撿便宜","水準沒有掉級，但有一個人比其他人加起來還多。看看他進入末世的時候，手上是不是有現金。"],["一起挨窮","普通日子撐不住，全城跌到底。差距小了，因為人人都沒剩下什麼。"],["一刮見底","高低照舊，但整座城市跌了一級。本來就沒什麼厚度，寒風一刮就見底。"],["只剩一份","全城窮了，剩下的大部分在一個人手上。其他人的普通日子，沒有了。"]],[["錢在錯的地方","大半在一個人手上，其他人沒什麼可以湊。城市倒下，未必是沒有錢，可能是錢不在救城的地方。"],["重新洗牌","從一個人獨大，變成人人富裕。寒冬洗掉了舊差距，重建出新榮景。"],["更多人有份","全城升到富裕，沒有人再獨大。榮景重建回來，而且更多人有份。"],["大份照拿","全城升到富裕，大半還是在一個人手上。榮景重建了，格局沒有重建。"],["削平山頭","水準沒有變級，差距從最大變最小。末世做了平時沒有人做到的事。"],["鬆了一些","水準沒有變級，但沒有人再比其他人加起來還多。不算翻身，但是鬆了一口氣。"],["格局不動","水準照舊，差距照舊。末世來了又走，格局動也沒動過。"],["一起躺平","最大那份沒了，其他人也沒有好轉。差距沒了，錢也沒了。"],["沒有人受惠","沒有人再獨大，但全城跟著窮。高的跌下來，不代表低的會升上去。"],["窮上加窮","全城跌到底，還是有一個人拿走大半。末世壓低了全城，壓不低差距。"]],[["無米之炊","人人都沒有錢，想湊也湊不出來。城市不是被末世打倒，是早就空了。"],["齊心翻身","從一起窮，到人人富裕。寒冬之後，熬過絕望，大家一起重建榮景。"],["收成不同","從一起窮走到富裕，有人收成多，有人收成少。榮景重建了，起點一樣，終點不一樣。"],["共富貴難","一起熬窮，榮景重建了，大半卻去了一個人那裡。共患難容易，共富貴難。"],["守到天亮","從一起窮熬到小康，大家還站在一起。榮景還沒回來，但沒有人被丟下。"],["陸續站起來","窮日子熬完，有人先站起來，有人慢一些。城市開始活過來。"],["跑出一個","全城好轉了一些，但主要是一個人跑了出來。其他人還在後面。"],["窮得平等","末世前窮，末世後也窮，大家都差不多。沒有本錢翻身。"],["窮也分高低","本來一起窮，末世之後，連窮也分了高低。"],["同窮不同命","大家從同一條線起步，最後剩下的大部分在一個人手上。"]],[["早就散了","各自熬各自的，湊不出錢守城。末世只不過是最後那一下。"],["谷底重生","從各自熬，變成人人富裕。寒冬之後，熬過絕望，重建的榮景人人有份。"],["熬出榮景","全城從窮變富裕，高低還在。辛苦沒有白費，但收成不是人人一樣。"],["絕處發財","榮景重建了，但一個人比其他人加起來還多。同一個寒冬，有人熬，有人發財。"],["後面追上來","從窮熬到小康，差距還小了。榮景還沒回來，但後面的人沒有再被甩開。"],["重見天日","全城好轉了一些，高低照舊。榮景還沒回來，但最差的那段過去了。"],["好看的平均數","全城平均升了，但大半在一個人手上。只看平均數，會以為人人都好轉。"],["一起見底","還是窮，不過差距小了。通常不是低的升了，是原本撐得住的也跌下來。"],["熬完再熬","末世前熬，末世後還是熬。對窮城來說，末世不是突然發生的事。"],["一點都沒了","全城還是窮，連本來分散的一點點錢，大部分也去了一個人手上。"]],[["朱門失城","全城窮，只有一個人有錢，一樣守不住城市。城沒了，那道門也守不住。"],["天翻地覆","從最差變成最好：窮城變成共同富裕。寒冬之後，熬過絕望，榮景重建回來，人人有份。"],["朱門打開","全城從窮變富裕，也沒有人再獨大。榮景重建了，門開了，裡面還有高低。"],["榮景圍牆","全城富裕了，但還是有一個人拿走大半。榮景重建了，圍牆也重建了。"],["人人有飯吃","從一個人獨大的窮城，熬到人人小康。沒有人大富大貴，但人人有飯吃。"],["門縫透光","全城好轉了一些，也沒有人再獨大。還不算好景，但看得到光。"],["朱門照舊","全城平均好轉了一些，但還是有一個人拿走大半。多出來的錢，其他人未必看得到。"],["朱門倒下","獨大的那份沒了，全城還是窮。推倒最高的那個，不等於大家變高了。"],["酒肉散席","沒有人再獨大，但城市還是窮。最大那份散了，分下來也沒有多少。"],["寒冬也改不了","末世前窮，有人獨大；末世後還是窮，還是有人獨大。整個末世，沒有改變這件事。"]]];
 const WHY9 = [ '桌面上的錢其實足夠，只是沒有人肯拿出來。', '桌面上的錢不夠，加上暴君的私庫才夠。救城的錢，鎖在私庫裡。', '全部湊出來也不夠，這筆帳比全城的錢還大。' ], id9 = c => 3 * (2 - c.p) + c.g + 1;
 const map9 = (b, a) => `<table class="g9 m9"><tr><th></th>${GG3.map(g => `<th>差距${g}</th>`).join('')}</tr>${[ 2, 1, 0 ].map(p => `<tr><th>繁榮${GP3[p]}</th>${[ 0, 1, 2 ].map(g => {
  const k = id9({
   p,
   g
  });
  return `<td class="${k == b ? 'b' : ''}${k == a ? ' a' : ''}"><b>${k}</b>${k == b || k == a ? `<i>${k == b ? '前' : ''}${k == b && k == a ? '、' : ''}${k == a ? '後' : ''}</i>` : ''}</td>`;
 }).join('')}</tr>`).join('')}</table>`;
 const cmp9 = () => {
  if (!PRE) return '';
  const o = G.over, j = fin9(), b = id9(PRE), a = o.lost ? 0 : id9(j), [t, x] = T81[b - 1][a], T = o.tot, ps = G.ps.map((_, i) => i).sort((m, n) => T[n] - T[m] || PRE.t[n] - PRE.t[m]), nm1 = i => i == cfg.me ? '你' : nm(i), tops = v => {
   const M = Math.max(...v);
   return M > 0 ? v.map((z, i) => z == M ? i : -1).filter(i => i >= 0) : [];
  }, A = tops(PRE.t), B = tops(T), N = q => q.map(nm1).join('和');
  return `<h2>末世前後：${b}${a}，${t}</h2><p>${x}${o.lost ? `<br><b>${WHY9[FHW ? FHW.al >= FHW.h ? 0 : FHW.al + FHW.p >= FHW.h ? 1 : 2 : 0]}${FHW ? `要 ${FHW.h} 元，桌面有 ${FHW.al} 元${FHW.p ? `，私庫有 ${FHW.p} 元` : ''}。` : ''}</b>` : ''}</p>${map9(b, a)}<p class="s">${a ? `末世前在 ${b} 號格，末世後在 ${a} 號格，查規則頁第 ${b}${a} 條。` : `末世前在 ${b} 號格，末世後城市倒下，當作 0，查規則頁第 ${b}0 條。`}「末世前」用最高那次計，這一局是${PRE.at}。${j.em >= 0 ? '這次是空城，上面的評級用空城表，這裡照用九宮格對照。' : ''}</p><table class="vs"><tr><th></th><th>${PRE.at}</th><th>終局</th><th>差多少</th></tr>${ps.map(i => `<tr><td style="--o:${col(i)}">${nm1(i)}</td><td>${PRE.t[i]}</td><td>${T[i]}</td><td><b class="${T[i] < PRE.t[i] ? 'bad' : T[i] > PRE.t[i] ? 'good' : ''}">${T[i] > PRE.t[i] ? '+' : ''}${T[i] - PRE.t[i]}</b></td></tr>`).join('')}</table><p>${B.length ? A.length ? A.some(i => B.includes(i)) ? `最有錢的人沒有換，還是${N(A.filter(i => B.includes(i)))}。` : `最有錢的人換了：從${N(A)}，變成${N(B)}。` : `最高那次也沒有人有錢，終局最有錢的是${N(B)}。` : '終局沒有人有錢剩。'}</p><p class="s">包括養老金和海外資金，凍結的在終局不算。</p>`;
 };
 const real9 = () => {
  if (!PRE || PRE.air == null) return '';
  const a = PRE.a, b = a - PRE.air, c = b - 10 * PRE.cd / G.n, F = x => `${x < 0 ? '−' : ''}${Math.abs(R0(x))}`, X = G.tot;
  return `<h2>打回原形，還剩多少？</h2><p>用最高那次計，這一局是${PRE.at}，每人平均：</p><table class="mxt"><tr><td>帳面</td><td><b>${F(a)}</b> 元，當時房價 ${PRE.pr} 元</td></tr><tr><td>${G.inf ? '假如房價跌回 7 元' : '房價只剩 7 元'}</td><td><b class="${b < 0 ? 'bad' : ''}">${F(b)}</b> 元</td></tr><tr><td>再減城市債</td><td><b class="${c < 0 ? 'bad' : ''}">${F(c)}</b> 元</td></tr></table><p>${a <= 0 ? '帳面本身已經是負數，沒有泡沫可以擠了。' : c < 0 ? '減到最後是負數。帳面再漂亮，整座城市其實是欠錢的。' : a > 0 && c < a ? `帳面每 100 元，有 ${Math.min(100, R0(100 * (a - c) / a))} 元是吹出來、借出來的。${G.inf ? '這次擲到通膨，房價沒有跌，所以終局還看不到。' : ''}` : '這次帳面沒有什麼水份，很少見。'}</p><h2>沒有上過桌的那群人</h2><p>這一局全城收了租 <b>${X.r}</b> 元，打工得 <b>${X.w}</b> 元。</p><p>工廠和農場${X.h ? `轉了 <b>${X.h}</b> 次手` : '沒有轉過手'}，裡面工作的那群人，沒有一個上過桌。</p><p class="s">工作的人創造財富，玩遊戲的人只在爭誰收得到。</p>`;
 };
 const rule81 = () => `<h3>末世前後，81 種形勢</h3><p>九宮格每格有個號碼。最高那次那一格做第一個字，終局那一格做第二個字，就是條目號碼。例如由 3 變 5，就查 35。城市倒下當作 0。</p>${map9()}<p>點開最高那次那一格，再找終局那一格：</p>${T81.map((R, i) => `<details class="d81"><summary>${i + 1} 字頭：之前${GD9[2 - Math.floor(i / 3)][i % 3][1]}</summary><table class="mxt">${[ 1, 2, 3, 4, 5, 6, 7, 8, 9, 0 ].map(a => `<tr><td>${i + 1}${a}</td><td><b>${R[a][0]}</b><br>${R[a][1]}</td></tr>`).join('')}</table></details>`).join('')}<p class="s">9 種乘 9 種是 81 種，另外城市倒下有 9 種。由窮變成人人富裕的那幾種，極少見。</p><p><b>城市倒下再加一句，數一數資金缺口出現時，全桌現金加上能賣的房子有多少：</b></p><table class="wt">${WHY9.map((x, i) => `<tr><td>${[ '足夠填補缺口', '加上私庫才夠', '全部加起來也不夠' ][i]}</td><td>${x}</td></tr>`).join('')}</table>`;
 // 記低末世前同半場嘅數。只係睇，唔會郁到對局
  let OWN9 = (p, n = debt(p) + (p.fz || 0)) => n || p.neg ? `<p><b>記住：</b>下一關清債，你自己還要還 <b class="bad">${10 * n + (p.neg || 0)}</b> 元。</p>` : '', PRE = null, DM9 = null, REC = [], SN9 = null, CUR = [], MID = null, FHW = null, FHX = null;
 const L9 = () => G.act == G.acts - 1 ? G.P.goal : 35, GS = c => `<b class="gr g${c.r}">${GDL[c.r]}</b>`, GL = c => c.r < 5 ? `${GS(c)} ${c.n}` : `${GS(c)}${c.n == '城市倒了' ? '' : ' ' + c.n}`, R0 = x => Math.round(x);
 const pre9 = W9 => {
  const x = G.ps.map((p, i) => W9[i] + p.pen), t = x.map((z, i) => z + G.ps[i].ab);
  return {
   ...cell9(x, t, L9()),
   t,
   pr: G.pr(),
   air: (G.pr() - 7) * G.ps.reduce((a, p) => a + (p.gone ? 0 : p.b.length + 0), 0) / G.n,
   cd: G.debtN(),
   go: G.ps.map(p => !!p.gone)
  };
 };
 const mid9 = () => {
  const x = G.ps.map(p => G.net(p) + p.pen), ok = G.rep[G.rep.length - 1].ok;
  return {
   b: PRE,
   c: cell9(x, x.map((z, i) => z + G.ps[i].ab), 65),
   ok
  };
 };
 const GTX = c => `每人平均 ${R0(c.a)} 元，繁榮${GP3[c.p]}；貧富差距${GG3[c.g]}。`;
 const pre9H = () => PRE && G.cyc == 1 ? `<div class="gbox"><p>末世前結算，全桌帳面成績</p><h3>${GL(DM9)}</h3><p>${GTX(DM9)}</p>${PRE != DM9 ? `<p><b>其實早就見頂：</b>${PRE.at}，每人平均有 ${R0(PRE.a)} 元。</p>` : ''}</div>` : '';
 const fin9 = () => {
  const o = G.over;
  return judge(PRE, G.ps.map(p => p.pen), o.tot, DM9.go, !o.lost, o.goal);
 };
 const curve9 = () => {
  const K = 2 * G.acts - 1, L = CUR.filter(x => x.k == K), f = avgOf(G.over.tot);
  if (L.length < 2) return '';
  const N = L.length + 1, mx = Math.max(10, f, ...L.map(x => x.a)), mn = Math.min(0, f, ...L.map(x => x.a)), X = i => 14 + i * 332 / (N - 1), Yy = v => 128 - (v - mn) / (mx - mn) * 96, tp = L.reduce((a, x, i) => x.a > L[a].a ? i : a, 0), nm9 = x => x.r == 99 ? '末世前' : `${x.e ? '存量' : '增量'}第 ${x.r} 輪`, P = L.map((x, i) => [ X(i), Yy(x.a) ]).concat([ [ X(N - 1), Yy(f) ] ]), bx = L.findIndex(x => x.e), anc = x => x < 70 ? 'start' : x > 290 ? 'end' : 'middle', T9 = (x, y, t, c) => `<text x="${x < 70 ? Math.max(6, x - 8) : x > 290 ? Math.min(354, x + 8) : x}" y="${y}" text-anchor="${anc(x)}" font-size="13" font-weight="700" style="paint-order:stroke" stroke="#fbf9f3" stroke-width="4" stroke-linejoin="round" fill="${c}">${t}</text>`;
  return `<h2>最後一個週期，全桌身家怎麼走</h2><svg class="cv9" viewBox="0 0 360 166" role="img" aria-label="每人平均身家：最高 ${R0(L[tp].a)} 元，終局 ${R0(f)} 元"><rect x="0" y="16" width="${bx < 0 ? 360 : bx ? (X(bx) + X(bx - 1)) / 2 : 0}" height="120" fill="#2f7a63" opacity=".16"/>${bx < 0 ? '' : `<rect x="${bx ? (X(bx) + X(bx - 1)) / 2 : 0}" y="16" width="${(X(L.length - 1) + X(N - 1)) / 2 - (bx ? (X(bx) + X(bx - 1)) / 2 : 0)}" height="120" fill="#a55a1e" opacity=".18"/>`}<rect x="${(X(L.length - 1) + X(N - 1)) / 2}" y="16" width="${360 - (X(L.length - 1) + X(N - 1)) / 2}" height="120" fill="#4a3a5e" opacity=".22"/>${mn < 0 ? `<path d="M0 ${Yy(0)}H360" stroke="currentColor" stroke-dasharray="3 4" opacity=".5"/>` : ''}<path d="M${P.map(p => p.map(z => z.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>${P.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i == tp || i == N - 1 ? 5 : 2.5}" fill="${i == tp ? '#c8321f' : 'currentColor'}"/>`).join('')}${T9(P[tp][0], P[tp][1] - 9, `最高 ${R0(L[tp].a)} 元`, '#c8321f')}${T9(P[N - 1][0], P[N - 1][1] < 40 ? P[N - 1][1] + 20 : P[N - 1][1] - 9, tp == N - 2 && Math.abs(P[tp][1] - P[N - 1][1]) < 18 ? '' : `終局 ${R0(f)} 元`, 'currentColor')}<text x="6" y="154" font-size="12" fill="currentColor">${bx ? '增量' : '存量'}</text>${bx > 0 ? `<text x="${(X(bx) + X(bx - 1)) / 2 + 4}" y="154" font-size="12" fill="currentColor">存量</text>` : ''}<text x="354" y="154" text-anchor="end" font-size="12" fill="currentColor">終局</text></svg><p>每人平均身家，包括養老金和海外資金。<b>${nm9(L[tp])}見頂，每人 ${R0(L[tp].a)} 元；終局只剩 ${R0(f)} 元。</b>${L[tp].a > 0 && f < L[tp].a ? `從頂點跌掉 ${R0(100 * (1 - Math.max(0, f) / L[tp].a))}%。` : ''}</p>`;
 };
 const all9 = () => {
  if (!PRE) return '';
  const j = fin9(), n = G.n, cd = 10 * DM9.cd, q = PRE.a > 0 ? j.a / PRE.a : 0, ho = G.ps.reduce((a, p) => a + (p.ho || 0), 0), up = j.em < 0 && j.ok && j.p > PRE.p;
  return `<h2>全桌成績：${GDL[j.r]}</h2><p>不是算誰贏，是算整個社會。算法在規則頁，玩實體版也查得到。</p><div class="gbox"><p>${WNX()}</p><h3>${j.v[0]}</h3><p>${j.v[1]}</p></div><table class="mxt"><tr><td>最高那次</td><td>${PRE.at}：${GL(PRE)}。${GTX(PRE)}</td></tr>${PRE != DM9 ? `<tr><td>末世前</td><td>${GL(DM9)}。每人平均 ${R0(DM9.a)} 元。</td></tr>` : ''}<tr><td>終局</td><td>${GL(j)}。${j.ok || j.a > 0 ? GTX(j) : '全城一無所有。'}</td></tr><tr><td>剩下</td><td>${q > 1.05 ? `帳面變了 ${q.toFixed(1)} 倍。` : `帳面每 100 元，剩下 <b>${R0(100 * q)}</b> 元。`}${up && ho ? `當中房子佔 ${R0(100 * ho / G.ps.reduce((a, p) => a + p.pen, 0))}%。沒有債，先有得等；有人守城，先等得到。` : ''}</td></tr><tr><td>貧富</td><td>${j.g < PRE.g ? '差距拉近了。' : j.g > PRE.g ? '差距拉大了。' : '差距沒有變。'}</td></tr>${DM9.cd ? `<tr><td>城市債</td><td>末世前沒有算進帳面：欠 ${cd} 元，也就是每人 <b>${R0(cd / n)}</b> 元。</td></tr>` : ''}${j.k > 1 ? `<tr><td>潛逃</td><td>最後一次末世前走了 ${j.k} 個人，用空城表計。</td></tr>` : ''}<tr><td>假象分</td><td><b>${j.fake}</b> 分。${j.fake == 0 ? j.r < PRE.r ? `等級沒有跌，還從${GDL[PRE.r]}升到${GDL[j.r]}。` : '等級沒有跌。' : j.fake == 5 ? '城市倒了，或者棄城，假象分最高。' : `從${GDL[PRE.r]}跌到${GDL[j.r]}，跌了 ${j.fake} 級。`}</td></tr></table>${MID ? `<p class="s">中期評估是${GDL[MID.c.r]}，${MID.c.n}。最後只算落幕那一刻。</p>` : ''}`;
 };
 const mid9H = () => {
  if (!MID || !MID.b) return '';
  const {b, c, ok} = MID;
  return `<div class="gbox"><p>中期評估，只供參考</p><h3>${GDL[b.r]} → ${GDL[c.r]}，${c.n}</h3><p>末世前${b.n}。現在${GTX(c)}${ok ? '' : '上半場守不住城市。'}最後只算落幕那一刻。</p></div>`;
 };
 const rule9 = () => `<h3>全桌成績</h3><p>玩完先做，不影響輸贏，但這張表才是整個遊戲想講的東西。最後一個週期，最多記三次，終局再記一次：</p><ol><li><b>增量完結</b>，房價未動之前。</li><li><b>崩盤</b>，房價未跌之前。沒有崩盤就不用記。</li><li><b>末世前</b>，未擲骰子之前。</li></ol><p><b>三次裡面，用最高的一次當「前」。</b>頂點往往比末世來得早，只看末世前，會看漏。每次都要立刻抄下，過了就算不回來。</p><p>每次這樣計：</p><ol><li><b>抄數字：</b>每人寫下身家加養老金。走了的人當 0 元。終局那次只寫養老金。</li><li><b>繁榮：</b>全桌加起來，查下面的表。</li><li><b>貧富差距：</b>每人加回海外資金。最窮的有最富的一半或以上，是小；最富的比其他人加起來還多，是大；其餘是中。凍結了的海外資金，終局不算。</li><li>繁榮和差距合起來，查九宮格。</li></ol><table class="g9"><tr><th>全桌總數</th><th>繁榮高</th><th>繁榮中</th><th>繁榮低</th></tr>${[ [ 3, 35 ], [ 4, 35 ], [ 3, 85 ], [ 4, 85 ] ].map(([n, L]) => `<tr><th>${n} 人，${L > 35 ? '長局' : '標準局'}</th><td>${n * L} 或以上</td><td>${Math.ceil(n * L / 3)} 至 ${n * L - 1}</td><td>${Math.ceil(n * L / 3) - 1} 或以下</td></tr>`).join('')}</table><p><b>九宮格：</b></p><table class="g9"><tr><th></th>${GG3.map(g => `<th>差距${g}</th>`).join('')}</tr>${[ 2, 1, 0 ].map(p => `<tr><th>繁榮${GP3[p]}</th>${[ 0, 1, 2 ].map(g => {
  const [r, n] = GD9[p][g];
  return `<td><small>${id9({
   p,
   g
  })}</small> ${GS({
   r
  })}<br>${n}</td>`;
 }).join('')}</tr>`).join('')}</table><p>「前」不算城市債，終局才算進去。</p><p><b>前後對照：</b>用兩次的繁榮查，看這個城市發生了什麼。評級跌了多少級，假象分就是多少；城市倒了是 5 分。</p><table class="g9"><tr><th>前＼後</th>${[ '高', '中', '低', '城市倒下' ].map(t => `<th>${t}</th>`).join('')}</tr>${[ 2, 1, 0 ].map(b => `<tr><th>${GP3[b]}</th>${[ 2, 1, 0, 3 ].map(a => `<td>${CHG[b][a][0]}</td>`).join('')}</tr>`).join('')}</table><p><b>空城：</b>最後一次末世之前，有 2 個人或以上移民，就改用這個表。</p><table class="mxt">${EMP.map(([r], i) => `<tr><td>${GS({
  r
 })}</td><td>${[ '留下的人全部過生存線', '留下的人，有人過線，有人沒過', '留下的人沒有一個過線', '所有人都走光，城市還在：換了主人', '城市倒了：棄城' ][i]}</td></tr>`).join('')}</table><p>長局第二個週期完，有一次中期評估，用標準局那一行查，只供參考。</p><p class="s">不同世界不要直接比。</p>`;
 const era4 = () => {
  if (!LG()) return '';
  const R = G.rep[0], [a, b] = G.path;
  return `<h2>社會怎麼變</h2><p><b>${XX() ? '資本氾濫變了極度氾濫' : a == b ? `從頭到尾都是${WN[a]}` : `${WN[a]}變了${WN[b]}`}。</b>半場的時候：${WHY(R)}${b == 2 && G.rvn ? `<b class="good">下半場反抗成功過 ${G.rvn} 次。</b>` : ''}</p>${b == 0 && a == 1 ? `<p>${G.cd ? `終局時，舊債還欠 <b class="bad">${10 * G.cd - (G.paid || 0)}</b> 元，還沒還完，留給下一代。這筆帳不扣你們的分數。` : '終局時，舊債還清光。沒有留下這筆帳給下一代。'}</p>` : ''}\n  <h2>誰看清了形勢？</h2><table class="vs"><tr><th></th><th>暗中態度</th><th>性格</th><th>${G.hum ? '湊錢救城' : '打法'}</th></tr>${G.ps.map(q => `<tr><td style="--o:${col(q.i)}">${q.name}</td><td>${q.me ? MP() ? '自己才知道' : '你自己才知道' : AT[q.at]}</td><td>${q.me ? '' : q.hu ? `<b>${q.hu}</b>` : G.mix ? '<b>精明</b>' : E19.TM[q.tm]}</td><td>${q.hu ? HUT[q.tm] : G.mix && !q.me ? E19.TM[q.tm] : q.me ? `上半場 ${q.old.dc[0][1] + q.old.dc[1][1]} 輪借 ${q.old.dc[0][0] + q.old.dc[1][0]} 輪<br>下半場 ${q.dc[0][1] + q.dc[1][1]} 輪借 ${q.dc[0][0] + q.dc[1][0]} 輪` : q.s0 == q.sty ? `一直${q.sty}` : `${q.s0} → <b>${q.sty}</b>`}</td></tr>`).join('')}</table>\n  <p>${G.lead.length == G.n ? '半場的時候人人一樣多，沒有人領先。' : `半場領先的是${G.lead.map(nm).join('、')}。`}${G.over.lost ? '最後也是一起輸。' : G.lead.length == G.n ? '' : G.lead.some(i => G.over.tot[i] == Math.max(...G.over.tot)) ? '最後還是最有錢的人。' : '但到了最後，最有錢的人換了。'}</p>`;
 };
 const life = (p, D) => {
  // 第二把尺：第二週期交唔交足生活費、有冇破產、末世前有冇債
  const L = G.ps.map(q => {
   const [a, b] = q.lv[1], d = D(q, 1);
   return {
    q,
    a,
    b,
    d,
    k: [ a == b, !q.bust[1], !d ]
   };
  }), m = L[p.i], ok = m.k.every(Boolean), was = p.bust[0], t = (v, s) => `<td><b class="${v ? 'good' : 'bad'}">${v ? '✓' : '✗'}</b> ${s}</td>`, miss = [ m.k[0] ? '' : `有 ${m.b - m.a} 輪交不足生活費`, m.k[1] ? '' : was ? '再次破產' : '破產', m.k[2] ? '' : `帶著 ${m.d} 張債進入末世` ].filter(Boolean);
  return `<h2>過不過到生活？</h2><p><b class="${ok ? 'good' : 'bad'}">${ok ? was ? '你站得回穩。' : '你站得穩。' : was ? '你未站得回穩。' : '你未站得穩。'}</b>${ok ? was ? '輸過一次，沒有再用同一個方法輸，每輪都交得起生活費。' : '每輪交得起生活費，沒有債，沒有破產。' : miss.join('，') + '。'}${ok && G.over.lost ? '可惜整個城市守不住。' : ''}</p><table class="vs"><tr><th>${cn(1)}</th><th>生活費</th><th>末世</th></tr>${L.map(x => `<tr><td style="--o:${col(x.q.i)}">${x.q.name}${x.q.bust[0] ? '<br><small>上次破產</small>' : ''}</td>${t(x.k[0], `${x.b} 輪交足 ${x.a} 輪`)}<td><b class="${x.k[2] ? 'good' : 'bad'}">${x.k[2] ? '✓ 沒有債' : `✗ ${x.d} 張債`}</b><br><b class="${x.k[1] ? 'good' : 'bad'}">${x.k[1] ? '✓ 沒有破產' : '✗ 破產'}</b></td></tr>`).join('')}</table>`;
 };
 const bond9 = p => {
  const T = G.ps.filter(q => q.bs), z = G.pi.reduce((a, b) => a + b, 0);
  return `${z ? `<h2>打開暴君的盒子</h2><p>整場進過私庫 <b>${z}</b> 元：大家交了 ${G.pi[0]} 元${G.pi[4] ? `，偷借城市債 ${G.pi[4]} 元` : ''}${G.pi[5] ? `，抄房子 ${G.pi[5]} 元` : ''}${G.pi[3] ? `，反抗失敗沒收 ${G.pi[3]} 元` : ''}${G.pi[2] ? `，地下錢莊 ${G.pi[2]} 元` : ''}${G.pi[6] ? `，過週期袋走城市庫 ${G.pi[6]} 元` : ''}${G.pi[7] ? `，分剩零頭 ${G.pi[7]} 元` : ''}。</p><p>${G.po[0] ? `反抗搶回 <b class="good">${G.po[0]}</b> 元。` : '一元也沒有搶回。'}${G.po[1] ? `半場暴君下台，帶走了 <b class="bad">${G.po[1]}</b> 元。` : ''}${G.w == 2 ? `終局時盒子裡還有 <b>${G.pool}</b> 元。` : ''}</p>` : ''}`;
 };
 const mx9 = 0;
 // 邊個嘅城：暴君世界打開個盒；自由世界一人獨大
 const own9 = p => {
  const o = G.over, M = Math.max(...G.ps.map(q => q.pen)), W = G.ps.filter(q => q.pen == M), who = W.map(q => q.i == p.i ? '你' : q.name).join('和'), bx = (c, t, x) => `<div class="evb ${c}"><b>${t}</b><div>${x}</div></div>`;
  if (G.w == 2 && G.known) {
   if (o.lost) return o.tp ? bx('bad', '暴君帶走了盒子', `城市倒了，他卻脫身了。盒子裡有 <b>${o.tp}</b> 元${o.tp > Math.max(...o.tot) ? '，比你們任何一個人都多' : ''}。`) : '';
   if (o.ty) return bx('bad', '暴君贏了', `城市守住了，${o.end[p.i] <= 3 ? '你也過了生存線。不過' : '但你沒過生存線。再'}打開盒子，裡面有 <b>${o.tp}</b> 元，比你們任何一個人都多；最有錢的人是${who}，只有 ${M} 元。所以這一局沒有盛世贏家。<strong style="display:block;font-size:18px;margin-top:8px">你守住的，是你家城，還是誰家城？</strong>`);
   return M > 0 ? bx('good', '城市還是你們的', `打開盒子，${o.tp ? `只剩 <b>${o.tp}</b> 元` : '裡面一元也沒有'}。最有錢的${who}有 ${M} 元，沒有輸給暴君。`) : '';
  }
  if (G.w == 0 && !o.lost) {
   const S = o.tot.reduce((a, b) => a + b, 0), X = Math.max(...o.tot), i = o.tot.indexOf(X);
   if (X > S - X) return bx('bad', '一個人的城', `城市守住了。不過數一數，${i == p.i ? '你' : nm(i)}一個人有 <b>${X}</b> 元，其他人加起來只有 ${S - X} 元。<strong style="display:block;font-size:18px;margin-top:8px">${i == p.i ? '他們' : '你'}守住的，是你家城，還是李家城？</strong>`);
  }
  return '';
 };
 const pops9 = p => {
  const L = G.pops || [];
  G.path.includes(1);
  return `<h2>頂點在哪裡</h2>${L.length ? `<ul class="log">${L.map(o => `<li style="--o:var(--red)"><b>${CN[o.cyc]}${o.era ? '存量' : '增量'}第 ${o.r} 輪</b> 房價在 ${o.at} 元崩盤。${o.out[p.i] ? '你早就走了。' : o.loss[p.i] ? `你帳面虧 ${o.loss[p.i]} 元。` : '你沒有房子，沒有虧到。'}</li>`).join('')}</ul>` : '<p>這一場從頭到尾都沒有崩盤過。運氣好，不代表下次也一樣。</p>'}${(() => {
   const Q = G.ch.filter(e => e.k == 'bc'), z = Q.filter(e => !e.b).sort((a, b) => b.D / b.t - a.D / a.t)[0];
   return `<p>這一局翻了 ${Q.length} 張崩盤卡。${z && z.D ? `沒有崩盤的那些，最險的是房價 ${z.at} 元那次：財赤 ${z.D} 張，卡上寫 ${z.t} 張。` : ''}</p>`;
  })()}`;
 };
 const hero9 = p => {
  const o = G.over, H = o.hero, mx = Math.max(1, ...G.ps.map(q => q.gd)), N = H.map(i => i == p.i ? '你' : nm(i)).join('和');
  return H.length ? `<h2>城市恩人：${N}</h2><p>另一個贏家。不是看誰最有錢，是看誰肯為城市付出最多。${o.htie ? '同分，身家少的人得，因為他付出得更重。' : ''}${H.every(i => o.end[i] > 3) ? '<b>救了人，自己就過不了線。</b>' : ''}${H.some(i => o.end[i] == 1) ? '最有錢，又肯出力，很難得。' : ''}</p>${bars(G.ps.slice().sort((a, b) => b.gd - a.gd).map(q => [ q.i, q.gd, `${q.gd} 分` ]), mx)}` : '<h2>這次沒有人出過力</h2><p>沒有一個人拿到城市恩人分。各人自掃門前雪。</p>';
 };
 const end9 = p => {
  const o = G.over, e = o.end[p.i], R = G.ps.slice().sort((a, b) => o.end[a.i] - o.end[b.i] || (o.end[a.i] < 3 ? b.pen - a.pen : o.tot[b.i] - o.tot[a.i])), h = HI(1), top = h[0], ti = R.findIndex(q => q.i == top.i) + 1, D = (q, c) => HI(c).find(z => z.i == q.i).d;
  const when = q => {
   q.outs.slice(-1)[0];
   return q.outs.length ? q.outs.map(x => `第${'一二三四'[x[5] || 0]}週期${[ '增量', '存量' ][x[1]]}第 ${x[2]} 輪，${x.length > 6 ? x[7] ? `持有 ${x[4]} 元，被抓到` : `帶走 ${x[6]} 元` : `持有 ${x[4]} 元走`}`).join('<br>') : q.rpd ? `沒有走，主動還過 ${q.rpd} 張債` : '沒有走，也沒有主動還過債';
  };
  return `${MP() && !quiet ? `<div class="hvs" role="group" aria-label="看誰的結局">${cfg.hm.map(i => `<button data-a='"me${i}"' aria-pressed="${i == p.i}"><i style="background:${col(i)}"></i>${nm(i)}</button>`).join('')}</div>` : ''}<div class="end e${e}"><p>${YOU(p.i)}的結局</p><h2>${EN[e]}</h2><p>${o.ty && e == 2 ? '城市守住。只算養老金，你過了生存線。但錢最多的是暴君。' : EXV()[e]}</p></div>${own9(p)}<p>${o.lost ? `最後一關守不住，城市倒了。${HFs() == '兩成' ? '外資上門收帳。' : ''}養老金剩${HFs()}，${p.sv ? `你由 ${p.sv} 元變 <b>${p.pen}</b> 元` : '但你早就沒有留下錢'}。` : `你有養老金 <b>${p.pen}</b> 元${p.ho ? `，當中 ${p.ho} 元是留下的房子` : ''}。`}${p.ab ? `海外有移民帶走的 <b>${p.ab}</b> 元，${o.fz[p.i] ? '<b class="bad">但暴君封鎖了邊境，你還沒脫身，這筆錢凍結，不算。</b>' : `兩邊合計 <b>${TT(p)}</b> 元。`}` : ''}${e < 3 ? `只算養老金就過了 ${o.goal} 元的生存線。` : e == 3 ? `養老金本身不夠 ${o.goal} 元，加上海外資金才過線。` : `生存線是 ${o.goal} 元，還差 ${o.goal - o.tot[p.i]} 元。`}</p>\n  ${bars(R.map(q => [ q.i, TT(q), `${TL(q)}${o.fz[q.i] ? '（凍結）' : ''}，${EN[o.end[q.i]]}` ]), Math.max(o.goal, ...R.map(TT)))}\n  ${hero9(p)}${curve9()}${all9()}${cmp9()}${real9()}<h2>什麼時候離開，決定輸贏</h2><p>最後一次末世前，城裡帳面最有錢是<b>${top.i == p.i ? '你' : nm(top.i)}</b>，身家 ${top.w} 元，但現金只有 ${top.c} 元，債 ${top.d} 張。${o.end[top.i] >= 4 ? `<b class="bad">最後只剩 ${TT(G.ps[top.i])} 元。</b>` : `最後排第 ${ti}。`}</p><table class="vs"><tr><th></th><th>什麼時候收手</th><th>${LG() ? '第三、四' : '第一、二'}週期帶著多少張債進入末世</th></tr>${G.ps.map(q => `<tr><td style="--o:${col(q.i)}">${q.name}</td><td>${when(q)}</td><td>${D(q, 0)} 張，${D(q, 1)} 張${q.bust[0] || q.bust[1] ? '<br><b class="bad">破過產</b>' : ''}</td></tr>`).join('')}</table>\n  ${bond9(p)}${pops9(p)}${era4()}${tale(p, top, R)}${cfg.hide && !cfg.hum && !LG() ? `<p>對手打法：${G.ps.filter(q => !q.me).map(q => `${q.name}是${q.sty}`).join('，')}。</p>` : ''}${LG() || G.ps.every(q => q.me) ? '' : `<h2>對手的真面目</h2><p>每個電腦開局都暗中抽了一種性格，${G.hum ? '決定它什麼時候借、什麼時候還' : '決定他肯不肯湊錢、敢不敢反抗'}。</p><table class="vs"><tr><th></th><th>性格</th>${G.hum ? '<th>湊錢救城</th>' : ''}</tr>${G.ps.filter(q => !q.me).map(q => `<tr><td style="--o:${col(q.i)}">${q.name}</td><td>${q.hu ? `<b>${q.hu}</b></td><td>${HUT[q.tm]}` : G.mix ? `<b>精明</b></td><td>${E19.TM[q.tm]}` : E19.TM[q.tm]}</td></tr>`).join('')}</table>`}\n  <h2>五種結局</h2><table class="vs">${EN.slice(1).map((n, i) => `<tr><td style="--o:${i + 1 == e ? '#d8432f' : '#d9d4c4'}">${n}</td><td>${EXV()[i + 1]}</td></tr>`).join('')}</table>${quiet ? '' : `<div class="row">${btn('rv0', '從頭回看整局', '回看每輪每人做過什麼', 0, 'p')}${btn('again', MP() ? '同一班人再玩' : '再玩一局', '', 0)}${btn('home', '回到開始頁', '', 0)}${btn('code', '複製紀錄碼', '一段文字，貼在開始頁就能重播整局', 0)}</div>`}`;
 };
 const bars = (rows, max) => `<div class="bars">${rows.map(([i, v, t]) => `<div style="--o:${col(i)}"><span><b>${nm(i)}</b><span>${t}</span></span><i><u style="width:${Math.max(0, Math.min(100, v / (max || 1) * 100))}%"></u></i></div>`).join('')}</div>`;
 const STC = q => G.ord ? `<p>${q ? '這個週期再發錢，照行動順序牌，已經算進手上的現金' : '起步錢照行動順序牌派'}：${G.ord.map((i, j) => `${nm(i)} ${E19.C0 + 3 * Math.max(0, 3 - G.n + j)} 元`).join('，')}。</p>` : '';
 // 第一週期排尾嘅人先見到
 const CHEER = () => G.ord && (cfg.hm || [ cfg.me ]).some(i => !G.ps[i].out && G.ord.indexOf(i) >= G.n - 2) ? '<div class="stl"><section class="sr chr"><p><b>排在後面，不代表你玩得差。</b></p><p>這個城市本來就不公平。有錢的人先走一步，錢也會替他生錢。財富會集中，階層會固化，這正是這個遊戲想讓你看見的事。</p><p>但領先的人也會看錯。他擁有的愈多，要守住的也愈多。</p><p><b>週期未完，位置就未定。</b></p></section></div>' : '';
 const panel = () => {
  const p = me(), n = G.n, C = G.crisis;
  if (y.ask == 'turn') return turnPanel();
  if (y.ask == 'dec') {
   const L = G.last;
   return feed() + `${ICL()}<h2>第 ${G.r} 輪：這一輪借不借？</h2><p class="s">大家同時出牌。${L == null ? '' : L ? `上輪 ${L} 個人借。` : '上輪沒有人借。'}你有 ${p.c} 元，${debt(p)} 張債，剩 ${G.slots - G.size()} 塊空地。</p><div class="row">${btn({
    v: true
   }, '借', `借 ${10 * G.loan()} 元蓋一棟房子${10 * G.loan() > G.pr() ? `，找回 ${10 * G.loan() - G.pr()} 元` : ''}`, 0, 'p')}${btn({
    v: false
   }, '不借', '這一輪不能借錢')}</div><p class="s">沒有人借：每人付 2 元給城市庫。2 個或以上借：房價升一級，危機加 ${n > 3 ? 1 : 2} 級。${n > 3 ? `${n - 1} 個或以上借：房價照升一級，危機改為加 2 級。` : ''}</p>`;
  }
  if (y.ask == 'take') {
   const o = y.o;
   return feed() + `<h2>${y.p.name}${o.cut ? '減價' : ''}掛牌出售：${y.x.n}，${o.pr} 元</h2><p class="s">${vals(y.x.n, 0, '，')}${FX[y.x.n] ? '。' + FX[y.x.n] : ''}。${o.k ? `你要借 ${o.k * 10} 元，也就是多 ${o.k} 張債${o.pr < 10 * o.k ? `，找回 ${10 * o.k - o.pr} 元` : ''}。` : `你用現金付，剩 ${p.c - o.pr} 元。`}在別人回合買，不算你的行動，也不算你自己那次買房。</p><div class="row">${btn({
    v: true
   }, '接手', '', 0, 'p')}${btn({
    v: false
   }, '不接', '', 0)}</div>`;
  }
  if (y.ask == 'sellto') {
   const o = y.o;
   return feed() + `<h2>${y.p.name}想用 ${o.pr} 元買你的${y.x.n}</h2><p class="s">${o.pay ? `你要先清債 ${o.pay} 元，${o.pr < o.pay ? `不夠，要自己補 ${o.pay - o.pr} 元` : `只得 ${o.pr - o.pay} 元`}。` : `你只得 ${o.pr} 元。`}${y.p.name}${o.k ? `要借 ${o.k * 10} 元才買得起。` : '用現金付。'}</p><div class="row">${btn({
    v: true
   }, '賣給它', '', 0, 'p')}${btn({
    v: false
   }, '不賣', '', 0)}</div>`;
  }
  if (y.ask == 'interest') {
   const v = G.pr(), R = 11, nd = y.due - p.c;
   return feed() + `<h2>付不起利息，要賣房</h2><p>利息 <b>${y.due} 元</b>，你手上 <b>${p.c < 0 ? '−' + -p.c : p.c} 元</b>，還差 <b class="bad">${nd} 元</b>。</p>${FM(`賣房收回 ＝ 房價 ${v} 元 − 那一棟的債，每張 ${R} 元`)}<p class="s">不能借錢付利息。賣一棟不夠，就再賣。剩下的錢歸你。賣光還是不夠，欠的就是負資產，末世第二關才還。</p><div class="pick">${p.b.map((x, i) => {
    const z = v - x.k * R;
    return `<button data-a='${JSON.stringify({
     t: 'give',
     i
    })}'>${pic(x.n, col(p.i))}<span>賣${x.n}<small>${v}${x.k ? ` − ${x.k}×${R}` : ''} ＝ <b>${z < 0 ? '−' + -z : z} 元</b><br>${x.k ? `還清 ${x.k} 張債` : '沒有債'}</small></span></button>`;
   }).join('')}</div>`;
  }
  
  if (y.ask == 'resist') {
   const c2 = k => pct(((21 - y.od[k - 1]) / 20) ** 2);
   return feed() + `<h2>暴政尺第 ${y.lv + 1} 級，反不反抗？</h2><p class="s">你有 ${p.c} 元、${p.b.length} 棟房子，暴君私庫<b>${RP()}</b>${G.pool >= 20 ? ' 元' : ''}。大家同時翻開，你不知道其他人怎麼選。</p><div class="row">${btn({ v: true }, '反抗', '失敗就失去所有現金，多抄 1 棟房子', 0, 'p')}${btn({ v: false }, '不反抗', `交 ${y.tx} 元${[ '', '', '，房子最多的人抄 1 棟', '，每人抄 2 棟' ][y.lv]}`)}</div><h3>不反抗，或者反抗失敗，暴君人人照做</h3>${TYT(y.lv)}<h3>反抗，擲兩顆二十面骰</h3>${RTT(y.fc, y.m)}<p class="s">成功機會：${y.od.map((_, i) => `${i + 1} 人 ${c2(i + 1)}`).join('，')}。</p><ul class="s"><li><b>成功：</b>反抗的人平分私庫，再分掉沒反抗的人所有現金。沒反抗的人，房子全部沒收。</li><li><b>失敗：</b>反抗的人失去所有現金，多抄 1 棟房子，再照暴政尺執行。紅牌加 1，暴君的日子短了。這個存量下次反抗，容易 1 點。</li><li><b>沒有人反抗：</b>下一輪升 1 級。</li></ul>`;
  }
  if (y.stop == 'cut') {
   const T = y.lost, R = i => T.filter(z => z.i == i), FD = feed();
   return (oldF ? FD : '') + `<h2 class="${y.ok ? 'good' : 'bad'}">${y.ok ? '反抗成功' : y.k ? `${y.k} 個人反抗，失敗` : '沒有人反抗'}</h2>${vrow(G.ps.map(z => [ z.i, z.gone ? '走了' : y.go[z.i] ? '反抗' : '不反', z.gone ? 'x' : y.go[z.i] ? 'g' : '' ]))}${y.rl ? `<div class="dr d2">${y.rl.map(v => d20(v, v >= y.need ? 'G' : 'R', quiet ? '' : 'rl')).join('')}<p>擲到 ${y.rl.join('、')}。${y.k} 個人反抗，兩顆都要 <b>${y.need}${y.need < 20 ? ' 或以上' : ''}</b>。</p></div>` : ''}<ul class="log">${G.ps.map(z => `<li style="--o:${col(z.i)}"><b>${z.name}</b> ${z.gone ? '已移民' : [ y.got[z.i] ? y.got[z.i] < 0 ? `失去 ${-y.got[z.i]} 元` : `得 ${y.got[z.i]} 元` : '現金不變', ...R(z.i).map(q => q.all ? `${q.n}全部沒收` : `被人抄走${q.n}${q.neg ? `，${q.neg} 元債變負資產` : q.k ? `，${q.k} 張債留下，搬到另一棟房子` : ''}`) ].join('，')}</li>`).join('')}</ul>${y.ok ? `<p>打開私庫，裡面有 <b>${y.pool0}</b> 元，反抗的人平分。${y.cd0 ? `暴君偷借的 ${y.cd0} 張城市債一筆勾銷。` : ''}這個存量，暴君不再出手。</p>` : `${TYT(y.lv)}<p>${y.k ? `反抗的人失去所有現金，多抄 1 棟房子，接著人人照上面做。紅牌和動亂各加 1。${y.fc < 2 ? '這個存量下次反抗，每顆骰子容易 1 點。' : ''}` : `沒有人出聲，暴君坐得更穩。${y.nx > y.lv ? `下一輪升到第 ${y.nx + 1} 級。` : '已經是最高級。'}`}</p><p class="s">城市又多了 1 張債，那 10 元也進了私庫，現在${RP()}${G.pool >= 20 ? ' 元' : ''}。</p>`}${y.k ? '<p class="s">有參與反抗的，每人加 1 分城市恩人分。</p>' : ''}` + (oldF ? '' : FD) + next();
  }
  
  
  if (y.stop == 'bail') return feed() + `<div class="kind inf"><h2>借外債救市</h2><p>末世來臨，城市決定全數承擔，向外資借錢。</p></div><p>${y.own ? `大家合計 <b>${y.own}</b> 張債，全部<b>凍結</b>：不必付利息，第二次末世才還，每張 10 元。救市又借多 ${y.k} 張城市債。` : '大家都沒有欠債，沒什麼要救。'}每棟倉庫拿 6 元。沒有人破產，房子和現金照樣帶下去。</p>${y.own ? bars(G.ps.filter(q => q.fz).sort((a, b) => b.fz - a.fz).map(q => [ q.i, q.fz, `凍結債 ${q.fz} 張，${10 * q.fz} 元` ]), Math.max(...G.ps.map(q => q.fz || 0))) : ''}<p>之後每蓋一棟房子，城市債多 1 張。城市債現在有 <b>${G.cd}</b> 張。</p>` + next('好像什麼事都沒發生過');
  if (y.stop == 'kind' && y.liq) return `<div class="kind"><h2>清算</h2><p>城市不能再借了，所有債現在都要還。</p></div><p>城市欠 <b>${G.cd}</b> 張債。第一關每張付 4 元，第二關每張付 3 元，用房屋稅向有房子的人收：每人第一棟免稅，其餘每棟 5 元。${MP() ? '每人自己的債' : '你自己的債'}，照樣要付息，再還清。${G.ps.some(q => q.fd) ? '<b class="bad">第一次末世凍結了的債，這次第二關要還。</b>' : ''}</p>` + next('面對清算');
  if (y.stop == 'kind') return `<div class="kind${y.inf ? ' inf' : ''}${quiet ? '' : ' fl'}">${cb('f|' + kn(y.inf))}<div class="dr" style="justify-content:center">${die(6, y.u, 'bu', quiet ? '' : 'rl')}</div><h2>${kn(y.inf)}</h2><p>擲末世骰，${y.u}。1 至 4 收縮，5、6 通膨。</p><p>${y.inf ? '錢愈來愈不值錢，房價照升。' : '銀行緊縮，房價急跌。'}</p></div><p>${y.inf ? '每張債還是 10 元，賣一棟房子就還得清。但救城的開支變成三倍，剩下的現金轉入養老金只算一半。無債房就升值。' : '先升息，再要還清所有債。還不了就賤賣，還是不夠就破產。'}</p>` + next('面對' + kn(y.inf));
  if (y.pro) return feed() + `<h2>還${y.fd ? '凍結債' : '負資產'}：要 ${y.owe} 元</h2><p class="s">${y.fd ? '第一次末世凍結了的債，現在要還。' : '之前欠下的，現在要還。'}你有 ${p.c} 元，還差 ${y.owe - p.c} 元，選一棟賤賣。還不清就破產。</p><div class="pick">${p.b.map((x, i) => `<button data-a='${JSON.stringify({
   v: i
  })}'${x.k ? ' disabled' : ''}>${pic(x.n, col(p.i))}<span>${x.n}<small>賣得 ${G.val(x)} 元</small></span></button>`).join('')}</div>`;
  if (y.fine) return feed() + `<h2>最少湊 ${y.owe} 元：賣哪一棟？</h2><p class="s">你手上留下最多現金，最少要湊差額的一半，${y.owe} 元。你有 ${p.c} 元，還差 ${y.owe - p.c} 元。選一棟賤賣，多出來的錢歸你。</p><div class="pick">${p.b.map((x, i) => `<button data-a='${JSON.stringify({
   v: i
  })}'${x.k ? ' disabled' : ''}>${pic(x.n, x.k ? '#bbb' : col(p.i))}<span>${x.n}<small>${x.k ? `欠 ${x.k * 10} 元` : `賣得 ${G.val(x)} 元`}</small></span></button>`).join('')}</div>`;
  if (y.ask == 'raise') return feed() + `<h2>${y.tax ? '房屋稅' : y.t ? '還清所有債' : G.inf ? '付利息' : '升息'}：要 ${y.owe} 元</h2><p class="s">你有 ${p.c} 元，還差 ${y.owe - p.c} 元。選一棟賤賣。${y.tax ? `每棟 ${y.tax} 元，第一棟免稅，現在賣也不會減稅。` : ''}${y.t && !y.tax ? '' : '有債的房子現在賣不到。'}</p><div class="pick">${p.b.map((x, i) => {
   const f = y.t && !y.tax || !x.k;
   return `<button data-a='${JSON.stringify({
    v: i
   })}'${f ? '' : ' disabled'}>${pic(x.n, f ? col(p.i) : '#bbb')}<span>${x.n}<small>${f ? `賣得 ${G.val(x)} 元` : `欠 ${x.k * 10} 元`}</small></span></button>`;
  }).join('')}</div>`;
  if (y.stop == 'shock') return feed() + `<div class="need"><strong>${C.hole}</strong><div><h2>${C.hole ? '銀行還差多少元' : '城市庫填得滿'}</h2><p class="s">${C.t ? '第二關：清債' : '第一關：' + (G.inf ? '付息' : '升息')}。房價${y.from == y.price ? `停在 ${y.price} 元${G.inf ? G.pq ? '（崩盤之後最高 20 元）' : y.price >= 56 ? '（到頂）' : '（上一輪已經升了 2 級）' : ''}` : ` ${y.from} → ${y.price} 元`}</p></div></div><p>${C.liq ? `城市要還 ${C.run} 元，房屋稅每棟 ${C.each} 元` : `救城開支 ${C.run} 元`}${C.bad ? `，加壞帳 ${C.bad} 元` : ''}${C.cb ? `，加城市債要還 ${C.cb} 元` : ''}${C.pw ? `，減電廠 ${C.pw} 元` : ''}${C.fo ? `，減外資分擔 ${C.fo} 元` : ''}，城市庫出了 ${C.fund} 元。${C.hole ? `還差 ${C.hole} 元，要大家湊錢。` : '這一關過了，不用湊錢。'}${C.hole && G.cyc && C.t ? `<b class="bad">${FIN() ? '這次失守，城市就倒。' : '如果守不住，人人現金歸零，進入下半場世界會變。'}</b>` : ''}</p>` + next();
  if (y.ask == 'scrap') {
   const g = sel.reduce((a, i) => a + G.val(p.b[i]), 0);
   return feed() + `${y.two ? `<p><b class="bad">最後一次補錢，還差 ${C.hole} 元。</b>再不夠就失守。</p>${NO9(C.hole)}` : ''}${C.t ? '' : OWN9(p)}<h2>第一步：要不要賣房套現？</h2><p><b>賣房的錢會進你自己的口袋，不會自動湊錢。</b>下一步才選要出多少。</p><p class="s">銀行差 ${C.hole} 元，照大家的現金和房子來算，你那份大約 ${SHR(p, C.hole)} 元。你有 ${p.c} 元。${HB(p) && !y.two ? `醫院會幫你加 ${HB(p)} 元，賣了就沒有。` : ''}${G.cyc && FIN() ? `<br><b>守住的話，留下的房子終局時每棟值 ${G.inf ? 30 : 15} 元養老金。</b>守不住就什麼都沒有。` : ''}</p>${cards(p.b.map((x, i) => ({
    x,
    i,
    s: x.k ? '有債，賣不到' : `賣得 ${G.val(x)} 元`,
    off: !!x.k
   })))}<p>賣完之後，你手上會有 <b>${p.c + g}</b> 元現金，留下 ${p.b.length - sel.length} 棟房子。</p><div class="row">${btn('multi', sel.length ? `賤賣 ${sel.length} 棟` : '一棟也不賣', '', 0, 'p')}</div>`;
  }
  if (y.ask == 'lose') return feed() + `${y.raid ? `<h2>暴君抄家，選一棟交出</h2><p>${{ reb: '反抗失敗，多抄你 1 棟房子。', top: '第 3 級：你房子最多，抄 1 棟。', all: `第 4 級：每人抄 2 棟${y.left > 1 ? `，你還要交 ${y.left} 棟` : '，這棟是最後一棟'}。` }[y.why]}</p><p class="s">房子沒了，上面的債留下，搬到你另一棟房子。沒有第二棟房子，就變負資產。</p>` : '<h2>銀行失守，選一棟失去</h2><p class="s">你的現金已經歸零。</p>'}<div class="pick">${p.b.map((x, i) => `<button data-a='${JSON.stringify({
   v: i
  })}'>${pic(x.n, col(p.i))}<span>${x.n}<small>${x.k ? `欠 ${x.k * 10} 元，${y.raid ? '債留下' : '債會一起取消'}` : '沒有債'}</small></span></button>`).join('')}</div>`;
  if (y.ask == 'give') {
   const h = p.b.some(x => x.n == '醫院');
   return feed() + `${y.two ? `<p><b class="bad">最後一次補錢，還差 ${C.hole} 元。</b>再不夠就失守。</p>${NO9(C.hole)}` : ''}${C.t ? '' : OWN9(p)}<h2>第二步：${y.two ? '補多少元？' : '湊多少元？'}</h2>${soldG ? `<p><b>你剛剛賣房得 ${soldG} 元，已經在你 ${p.c} 元現金裡面，還沒湊出去。</b></p>` : ''}<p class="s">銀行差 ${C.hole} 元，照大家的現金和房子來算，你那份大約 ${SHR(p, C.hole)} 元。不要照人頭平均，窮的人出不起。你有 ${p.c} 元${p.pen ? `，另外養老金 ${p.pen} 元不會動` : ''}。${y.t ? G.cyc && FIN() ? '超過缺口的錢，留在城裡的人平分。' : '超過缺口的錢，放進城市庫，帶到下個週期。' : '超過缺口的錢，會留在城市庫，幫忙填第二關。'}${y.t && G.cyc && FIN() ? `最後一關。守得住，剩下的現金全部入養老金。守不住，城裡的人全沒了，養老金剩${HFs()}。${p.ab ? `外面那 ${p.ab} 元沒事。` : ''}` : y.t ? G.cyc && FIN() ? '最後一關。守得住，剩下的現金全部入養老金。守不住，未收手的人全沒了，養老金和收了手的現金剩' + HFs() + '。' : `守得住，剩下的現金轉入養老金，還可以${GB()}，每棟 ${G.pr()} 元。` : '之後還有清債那一關。'}</p><div class="num"><button data-n="-1" aria-label="少一元">−</button><input type="range" id="gv" min="0" max="${p.c}" value="${num}" aria-label="湊錢金額"><button data-n="1" aria-label="多一元">+</button><strong id="gn">${num}</strong></div><p id="gt">${GT()}</p><div class="row">${btn('give', '湊錢', `剩 <span id="gp">${p.c - num}</span> 元`, 0, 'p')}</div>`;
  }
  if (y.ask == 'grab') return feed() + `<h2>${GB()}：${G.pr()} 元一棟</h2><p class="s">銀行守住了，賤賣和收回來的房子，現在再拿出來賣。你有 ${p.c} 元，輪到你選。${G.cyc && FIN() ? `每棟計 ${G.inf ? 20 : 10} 元養老金。` : G.cyc ? `<b${HPAY() ? '' : ' class="bad"'}>${HTX()}你有 ${p.b.length} 棟。</b>買完剩下的現金轉入養老金。` : G.oust() ? '<b class="good">這個週期反抗成功過，房子不必充公，全部帶進下個週期。</b>買完剩下的現金轉入養老金。' : G.shut() ? `<b class="bad">這次過週期每人最多留 2 棟，其餘充公。你有 ${p.b.length} 棟。</b>買完剩下的現金轉入養老金。` : '買了的全部帶進下個週期。買完剩下的現金轉入養老金。'}</p><div class="pick">${y.pool.map((c, i) => y.pool.indexOf(c) == i ? `<button data-a='${JSON.stringify({
   v: i
  })}'>${pic(c, '#8a8371')}<span>${c}<small>${G.pr()} 元${y.pool.filter(z => z == c).length > 1 ? `，有 ${y.pool.filter(z => z == c).length} 棟` : ''}</small></span></button>` : '').join('')}</div><div class="row">${btn({
   v: -1
  }, '不買了', `留著 ${p.c} 元`)}</div>`;
  if (y.stop == 'grabbed') {
   const o = G.ps.filter(q => y.got[q.i]).sort((a, b) => y.got[b.i] - y.got[a.i]);
   return feed() + `<h2>${GB()}</h2>${o.length ? bars(o.map(q => [ q.i, y.got[q.i], `買了 ${y.got[q.i]} 棟，剩 ${q.c} 元` ]), Math.max(...y.got)) : '<p>沒有人出手。</p>'}<p>${y.left ? `剩下 ${y.left} 棟沒有人買，離開城市。` : '全部都有人接手。'}</p>` + next();
  }
  if (y.ask == 'keep') return `<h2>留下 ${y.keep} 棟進入下個週期</h2><p>${G.cyc ? G.hs ? `進入下半場，每人帶走 ${y.keep} 棟。多出的已經${HSL(p.i)}，入了養老金。` : `進入下半場，每人帶走 ${y.keep} 棟，其餘充公。` : `暴君世界過週期，每人最多留 ${y.keep} 棟，其餘充公。`}</p>${cards(p.b.map((x, i) => ({
   x,
   i,
   s: vals(x.n)
  })))}<div class="row">${btn('multi', `留下這 ${y.keep} 棟`, '', sel.length != y.keep, 'p')}</div>`;
  if (y.stop == 'world') return `<div class="kind${G.w ? ' inf' : ''}">${cb('f|' + [ '自由', '氾濫', '暴君' ][G.w])}<p>${cfg.pick ? MP() ? '這一局世界，大家選' : '這一局世界，你自己選' : `開局擲世界骰，${y.u}`}</p>${cfg.pick ? '' : die(6, y.u, 'sh', 'xl')}<h2>${WN[G.w]}</h2></div><p>${wt(G.w)}</p>${cfg.pick ? '' : '<p class="s">1、2 暴君；3、4 自由；5、6 氾濫。</p>'}<p class="s">人人都知道這一局是什麼世界。${LG() ? '走完兩個週期之後，看結果可能會變。' : '兩個週期都是它。'}知道規則，也不代表逃得掉。</p><p class="s"><b>這座城市：</b>一個虛構小國裡的一座城市。小國沒有自己的錢，不能印鈔票。銀行借給你的錢，和城市欠下的債，都是外資的。付出去的利息，就離開了城市。誰走了，這筆帳就由留下的人還。</p><p>人人起步 ${E19.C0} 元。</p>${ODR()}` + next('開始');
  if (y.stop == 'stock' && y.nw) return `<div class="kind${G.w == 2 ? ' inf' : ''}"><p>${cfg.pick ? MP() ? '大家選的世界，現在才見真章。' : '你選的世界，現在才見真章。' : '它會怎麼做？'}</p><h2>${WN[G.w]}</h2></div><p>${wt(G.w)}${G.w ? '' : '<br>這裡的大調整叫冬天。一樣要還債，但就像四季，撐過去就是春天。'}</p><p class="s">轉入存量時代，房價升一級，現在 ${G.pr()} 元。</p>${SK9()}` + next();
  if (y.stop == 'stock') return `<h2>轉入存量時代</h2><p>空地不再是重點，大家開始爭奪現有的錢。房價升一級，現在 ${G.pr()} 元。</p>${SK9()}` + next();
  if (y.stop == 'round' && !oldF) return `<h2>第 ${G.r} 輪${y.skip ? '，這一輪不必結帳' : '，有結帳'}</h2>${(cfg.hm || [ p.i ]).every(i => G.ps[i].out) ? `<p class="s">${MP() ? '真人全部移民了' : '你已經移民'}，這個週期不用再做任何事。</p>` + (quiet ? '' : `<div class="row">${btn('ff', '快轉去末世', '')}</div>`) : ''}${EVB(y, p)}${stL(RS)}${y.skip ? '' : `<table class="vs"><tr><th>這次結帳</th>${G.era ? '<th>生活費</th>' : ''}<th>租金</th><th>利息</th><th>合計</th></tr>${G.ord.map(j => {
   const q = G.ps[j], a = y.got[j], b = y.live[j], c = y.paid[j], z = a - b - c;
   return `<tr><td style="--o:${col(j)}">${q.name}</td>${G.era ? `<td>${b ? '−' + b : 0}</td>` : ''}<td>${a ? '＋' + a : 0}</td><td>${c ? '−' + c : 0}</td><td><b>${z < 0 ? '−' : z ? '＋' : ''}${Math.abs(z)}</b></td></tr>`;
  }).join('')}</table>`}${PXW() ? `<p class="s">${PXW()}</p>` : ''}<p>紅牌累積 <b>${Math.min(3, G.red)} 張</b>，城市庫 <b>${G.tre} 元</b>，房價 <b>${G.pr()} 元</b>。${y.turn ? `<b class="bad">${G.era ? '末世來臨。' : '增量完結。'}</b>` : ''}</p>` + next(y.hit ? '翻崩盤卡' : y.turn ? G.era ? '進入末世' : '進入存量' : '下一輪');
  if (y.stop == 'round') return feed() + `<h2>第 ${G.r} 輪${y.skip ? '，不必結帳' : '，有結帳'}</h2>${PXW() ? `<p>${PXW()}</p>` : ''}${y.mood == 'stag' ? '<p>整輪沒有人借，每人付 2 元給城市庫。</p>' : ''}${y.skip ? '' : (cfg.hm || [ p.i ]).map(i => `<p>${nm(i)}${G.era ? `付生活費 ${y.live[i]} 元，` : ''}收租 ${y.got[i]} 元，付息 ${y.paid[i]} 元。</p>`).join('')}<p>擲到 ${y.rl.map((v, k) => `${v}（${CNM[y.d[k]]}）`).join('、')}。${y.full ? '空地蓋滿，多加 1 張紅牌。' : ''}紅牌累積 ${Math.min(3, G.red)} 張。${y.turn ? G.era ? '末世來臨。' : '增量完結。' : y.ev == 'crash' ? `房市重挫，房價跌到 ${G.pr()} 元。` : y.ev == 'bull' ? `${EV2(y.rl, 20) > E19.EV ? '兩顆都是 20，牛市加倍' : '牛市'}，房價升到 ${G.pr()} 元，每棟房子收 ${EV2(y.rl, 20)} 元。` : ''}${y.d.includes('E') ? `${EV2(y.rl, 1) > E19.EV ? '兩顆都是 1，天災加倍' : '天災'}，每棟房子付 ${EV2(y.rl, 1)} 元，${DZT(G.dz)}。` : ''}${y.evm.some(x => x) ? `</p><p>${G.ps.filter(q => y.evm[q.i]).map(q => `${q.name}${EVS(y.evm[q.i])}`).join('，')}。` : ''}</p>`;
  if (y.stop == 'burst') {
   const o = G.pop, L = o.loss, k = L[p.i], R = G.ps.slice().sort((a, b) => L[b.i] - L[a.i]);
   return feed() + `<div class="kind inf${quiet ? '' : ' fl'}"><p>音樂停了</p><h2>崩盤</h2><p>一日之內，由 ${y.from} 元跌到 ${y.to} 元。</p></div>${bcs(LCH('bc') ? [ LCH('bc') ] : [])}<p><b>城市欠 ${o.hole} 元，大家口袋裡有 ${o.own} 元。</b>${o.own >= o.hole ? '錢是夠的，但沒有人拿出來。' : '就算大家把錢全部拿出來，也填不滿。'}</p><p>${MP() ? '' : o.out[p.i] ? `<b class="good">你早就收手了</b>，海外握著 ${p.ab} 元看戲。` : k ? `你還有 ${o.b[p.i]} 棟房子，帳面一次虧了 <b class="bad">${k}</b> 元。${o.d[p.i] ? `債還是 ${o.d[p.i]} 張，一元也沒有少。` : p.fz ? `你有 ${p.fz} 張凍結債，遲早要還。房子還可以收租。` : '幸好你沒有債，房子還可以收租。'}` : '你手上沒有房子，沒有虧到。'}</p>${Math.max(...L) ? bars(R.map(q => [ q.i, L[q.i], o.out[q.i] ? '早就走了' : L[q.i] ? `虧 ${L[q.i]} 元，背 ${o.d[q.i]} 張債` : '沒有房子' ]), Math.max(...L)) : ''}<p>外資走光，想賣房只可以找其他玩家。${G.era ? '' : '沒有人再肯蓋房，好景立刻完。'}</p>` + next(y.turn ? G.era ? '進入末世' : '進入存量' : '繼續撐');
  }
  if (y.stop == 'doom') {
   const mx = Math.max(1, ...y.rank.map(r => r.w)), ri = y.rank.findIndex(r => r.i == p.i) + 1;
   return `<h2>末世前，公布身家</h2>${bars(y.rank.map(r => [ r.i, r.w, G.ps[r.i].gone ? `已移民，海外有 ${G.ps[r.i].ab} 元` : `身家 ${r.w} 元，現金 ${r.c} 元` ]), mx)}<p>全城帳面 <b>${y.rank.reduce((a, r) => a + r.w, 0)}</b> 元，真正的現金只有 <b>${y.rank.reduce((a, r) => a + r.c, 0)}</b> 元。${MP() ? '' : `你排第 ${ri}。`}</p>${pre9H()}` + next(G.w == 1 ? '面對末世' : '擲末世骰');
  }
  if (y.stop == 'short') {
   const f = y.f, o = G.ps.filter(q => !q.gone).sort((a, b) => b.c - a.c);
   return feed() + `<h2 class="bad">湊不夠，差 ${y.hole - y.tot} 元</h2><div class="vt" style="--n:${o.length}">${o.map((q, k) => `<div style="--o:${col(q.i)}"><i class="${y.gv[q.i] ? 'g' : 'x'}${quiet ? '' : ' fl'}" style="animation-delay:${k * .15}s">${y.gv[q.i]} 元</i>${nm(q.i)}</div>`).join('')}</div><p>${f ? `<b>${nm(f.i)}手上留下最多現金，最少要湊差額的一半，${Math.ceil((y.hole - y.tot) / 2)} 元。</b>能力越大，責任越大。` : '大家都清光袋，沒有人要多湊。'}還差的，大家再暗中補一次。</p>${bars(o.map(q => [ q.i, q.c, `出了 ${y.gv[q.i]}${y.ef[q.i] > y.gv[q.i] ? "，醫院加 " + (y.ef[q.i] - y.gv[q.i]) : ''}，手上留下 ${q.c}` ]), Math.max(1, ...o.map(q => q.c)))}` + next(f ? '湊一半，再補' : '再補');
  }
  if (y.stop == 'result') {
   const o = G.ps.map(q => q.i).sort((a, b) => y.gv[b] - y.gv[a]);
   return feed() + `<h2 class="${y.ok ? 'good' : 'bad'}">${y.ok ? '守住了' : `失守，差 ${y.hole - y.tot} 元`}</h2>${bars(o.map(i => [ i, y.gv[i], y.g1 ? y.gv[i] ? `共 ${y.gv[i]} 元：先 ${y.g1[i]}${y.fi == i ? `，再湊 ${y.fq}` : ''}${y.two ? "，補 " + (y.gv[i] - y.g1[i] - (y.fi == i ? y.fq : 0)) : ''}` : '沒有出' : `湊了 ${y.gv[i]} 元${y.ef[i] > y.gv[i] ? "，醫院多算 " + (y.ef[i] - y.gv[i]) : ''}` ]), Math.max(1, ...y.gv))}<p class="s">城市恩人分：${y.gdn.some(z => z) ? o.filter(i => y.gdn[i]).map(i => `${nm(i)} 加 ${y.gdn[i]}`).join('，') : '這一關沒有人拿到'}。湊得比自己留下的多，或者一樣多，得 2 分，否則 1 分，最少湊 ${5 * (G.M || 1)} 元。</p><p>合計 ${y.tot} 元，需要 ${y.hole} 元。${y.ok && !C.t && y.tot > y.hole ? `多出的 ${y.tot - y.hole} 元留在城市庫，幫忙填第二關。` : ''}${y.ok && C.t && G.sur && y.tot - y.hole > G.sur ? `多出 ${y.tot - y.hole} 元，先還城市債。` : ''}${y.ok && C.t && G.sur ? G.cyc && FIN() ? `${y.tot - y.hole > G.sur ? '剩下' : '多了的'} ${G.sur} 元，留在城裡的人平分，入養老金。` : `${y.tot - y.hole > G.sur ? '剩下' : '多了的'} ${G.sur} 元放進城市庫，帶到下個週期。` : ''}${!y.ok && G.ps.reduce((a, q) => a + q.c, 0) >= y.hole - y.tot ? `<b class="bad">大家手上還有 ${G.ps.reduce((a, q) => a + q.c, 0)} 元，本來夠填，${y.g1 ? '但怎麼補都不夠' : '不過沒有人知道其他人出了多少'}。</b>` : ''}${y.ok || G.cyc && C.t && FIN() ? '' : '城裡的現金歸零，再失去一棟房子。移民帶走的錢不受影響。'}</p>${y.ok ? '' : HOLE9(C)}` + next();
  }
  if (y.stop == 'score') return feed() + `<h2>${cn(G.cyc)}過了，錢落袋為安</h2><p>剩下的現金轉入養老金${G.inf ? '，通膨只算一半' : ''}。養老金本身達到 ${G.P.goal} 元，就是安享晚年；靠海外資金才達到，只算獨善其身，不算贏。</p>${bars(G.ps.slice().sort((a, b) => TT(b) - TT(a)).map(q => [ q.i, TT(q), q.gone ? `${TL(q)}，這次移民` : `${TL(q)}，這次入 ${q.in}` ]), Math.max(G.P.goal, ...G.ps.map(TT)))}<p class="s">債會取消。${G.cyc ? HTX() : G.oust() ? '這個週期反抗成功過，房子不必充公，全部帶下去。' : G.shut() ? '暴君規矩：每人最多留 2 棟房子，其餘充公。' : '房子全部帶下去，還會開放新土地。'}</p>` + next(G.cyc ? '看看社會怎麼變' : '重生');
  
  if (y.stop == 'half') {
   const R = y.rec, same = R.w == G.w && !XX();
   return `<div class="kind${G.w ? ' inf' : ''}"><p>半場。${same ? '社會沒有變：' : `${WN[R.w]}變了：`}</p><h2>${WNX()}</h2></div><p>${WHY(R)}</p>${same ? '' : `<p>${XX() ? XTT() : wt(G.w)}</p>`}<p>${OWE(R)}${G.w == 1 ? '銀行追著你借錢，之前破產的人也借得到。' : ''}</p>${bars(G.ps.slice().sort((a, b) => TT(b) - TT(a)).map(q => [ q.i, TT(q), TL(q) ]), Math.max(G.P.goal, ...G.ps.map(TT)))}<p>${G.hs ? `<b>每人帶走 2 棟房子，多出的每棟賣 ${E19.HB} 元，入養老金。${HGT()}</b>${G.ps.filter(q => G.hs[q.i]).map(q => `${q.name}${HSL(q.i)}`).join('；') || '這次沒有人有多'}。${R.ok ? '' : '之後再計失守。'}` : '<b class="bad">每人帶走 2 棟房子，多出的全部充公。暴君世界要反抗成功過，才有錢收。</b>'}</p><p class="s">${R.ok ? '養老金照樣保留。' : `城市失守，養老金也只剩${HFs(R.w)}。${HFs(R.w) == '兩成' ? '外資上門收帳。' : ''}移民帶走的錢不受影響。`}債取消。${G.w == 2 && R.w != 2 ? '<b class="bad">暴君一上台就封鎖邊境，錢不准出境。</b>' : ''}</p><p class="s">${G.hum ? G.ps.every(q => q.me) ? '' : '每個電腦對手都有自己性格，終局先揭曉。' : `每個電腦對手開局時都暗中抽了一種態度：${AT.join('、')}。名字代表上半場的打法，下半場未必一樣，終局才揭曉。`}</p>` + next('進入下半場');
  }
  if (y.stop == 'reborn' && y.bail) return `<h2>${cn(1)}開始</h2>${SAMEW()}<p>沒有重新開始這回事。${MP() ? '現金和房子，照帶下來。' : `你帶著 ${p.c} 元和 ${p.b.length} 棟房子${p.fz ? `，另外有 ${p.fz} 張凍結債` : ''}。`}</p>${bars(G.ps.slice().sort((a, b) => G.net(b) - G.net(a)).map(q => [ q.i, G.net(q), `${q.b.length} 棟房子，現金 ${q.c} 元` ]), Math.max(...G.ps.map(q => G.net(q))))}${CAR()}<p class="s">城市開了新地，現在全城 ${G.slots} 塊。每個人都說這次多借一些。</p>${STC(1)}${ODR()}${CHEER()}` + next('開始');
  if (y.stop == 'reborn') return `<h2>${y.half ? CN[2] : cn(1)}開始</h2>${SAMEW()}${y.half ? mid9H() : ''}<p>全城最多蓋 ${G.slots} 棟，現在有 ${G.slots - G.size()} 塊空地。${G.seized && G.seized.some(z => z) ? `<b class="bad">${y.half ? '換世界，' : '暴君'}充公了 ${G.seized.reduce((a, b) => a + b, 0)} 棟房子。</b>` : ''}${y.half && G.hs && G.hs.some(z => z) ? `進入下半場，全城賣了 ${G.hs.reduce((a, b) => a + b, 0)} 棟房子，錢入了養老金。` : ''}${MP() ? '' : p.nb ? `<b class="bad">你上次破產，第一輪無法借錢，第二輪起可以。你有 ${p.c} 元和 ${p.b.length} 棟房子。</b>` : `你有 ${p.c} 元和 ${p.b.length} 棟房子。`}</p>${CAR()}<p class="s">上個週期剩下的現金，已經轉進養老金。${G.ps.some(q => (q.outs.slice(-1)[0] || [])[5] == G.hist.length - 1) ? '上個週期移民的人都回來了，海外的錢照樣留在海外。' : ''}</p>${bars(G.ps.slice().sort((a, b) => G.net(b) - G.net(a)).map(q => [ q.i, G.net(q), `身家 ${G.net(q)}：現金 ${q.c}，房子 ${q.b.length} 棟` ]), Math.max(1, ...G.ps.map(q => G.net(q))))}${G.ps.some(q => q.nb && (q !== p || MP())) ? `<p>${G.ps.filter(q => q.nb && (q !== p || MP())).map(q => q.name).join('、')}上次破產，第一輪無法借。</p>` : ''}${STC()}${ODR()}${y.half ? '' : CHEER()}${y.half ? `<p class="s">${MP() ? '上半場發生過什麼，人人都記得。' : `你記得上半場發生過什麼，${G.ps.length - 1} 個對手都記得。`}</p>` + next('開始') : `<ul class="log">${G.ps.filter(q => !q.me).map(q => `<li style="--o:${col(q.i)}"><b>${q.name}</b> ${y.inf ? q.sty != '穩健' || cfg.hide ? '「上次借了也沒事，這次多借一些。」' : '「早知道我也借，這次不能再錯過。」' : q.bust[0] ? '「上次破產，我怕怕。」' : '「上次收縮時嚇壞了，這次小心一點。」'}</li>`).join('')}</ul>` + next('開始')}`;
  if (y.stop == 'end') return end9(p);
  
  return next();
 };
 $('dock').onclick = e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  if (b.dataset.x) {
   const m = b.parentNode.querySelector('.mo'), o = m.hidden;
   m.hidden = !o;
   b.setAttribute('aria-expanded', o);
   rv < 0 && (OPN[b.dataset.x] = o);
   o && rv < 0 && MM && hzS(b.dataset.x);
   return;
  }
  if (b.dataset.xa) {
   const o = !TE;
   setTE(o);
   OPN = {};
   rv < 0 && o && $('dock').querySelectorAll('[data-x]').forEach(z => OPN[z.dataset.x] = true);
   const t = b.getBoundingClientRect().top;
   synX(o);
   $('dock').scrollTop += b.getBoundingClientRect().top - t;
   return;
  }
  if (b.dataset.n) {
   setNum(num + +b.dataset.n);
   return;
  }
  if (b.dataset.s != null) {
   const i = +b.dataset.s, one = sub == 'build';
   sel = one ? [ i ] : sel.includes(i) ? sel.filter(x => x != i) : y.ask == 'keep' && sel.length >= y.keep ? [ ...sel.slice(1), i ] : [ ...sel, i ];
   const t = $('dock').scrollTop;
   draw();
   $('dock').scrollTop = t;
   $('dock').querySelector(`[data-s="${i}"]`)?.focus({
    preventScroll: true
   });
   return;
  }
  if (!b.dataset.a) return;
  const a = JSON.parse(b.dataset.a);
  if (a == 'rp' || a == 'rn') {
   review(rv + (a == 'rn' ? 1 : -1));
   $('dock').scrollTop = 0;
   return;
  }
  if (a == 'rx') return unreview();
  if (a == 'rd0' || a == 'rd1') {
   det = a == 'rd1';
   review(rv);
   return;
  }
  if (a == 'rv0') {
   review(0);
   $('dock').scrollTop = 0;
   return;
  }
  if (a == 'rc') {
   const T9 = frames.map(f => SZ(det && f.ch ? detail(f).t : f.txt, f.w)).join('\n\n'), no9 = () => {
    b.textContent = '複製不到，請在下面的框裡選取';
    let x = document.querySelector('.cpy');
    x || (x = document.createElement('textarea'), x.className = 'cpy', x.readOnly = true, x.setAttribute('aria-label', '成局紀錄'), (b.closest('.row') || b).after(x));
    x.value = T9;
    x.focus();
    x.select();
   };
   navigator.clipboard ? navigator.clipboard.writeText(T9).then(() => b.textContent = '複製了', no9) : no9();
   return;
  }
  if (a == 'nom') {
   skM = G.act + '-' + G.cyc + '-' + G.era;
   return step(false);
  }
  if (a == 'nob') {
   skB = G.act + '-' + G.cyc + '-' + G.era;
   return step(false);
  }
  if (a == 'ff') {
   for (let i = 0; i < 60; i++) {
    step(1);
    if (y.ask || ![ 'round', 'cut', 'burst', 'stock' ].includes(y.stop)) break;
   }
   return;
  }
  if (a == 'mehold') {
   HOLD = cfg.me;
   CVR = false;
   draw();
   $('dock').scrollTop = 0;
   return;
  }
  if (/^me\d$/.test(a)) {
   cfg.me = +a[2];
   draw();
   return;
  }
  if (a == 'code') return cp9(b, recC(), '紀錄碼');
  if (a == 'next') return step(1);
  a == 'multi' && y.ask == 'scrap' && (soldG = sel.reduce((z, i) => z + G.val(y.p.b[i]), 0));
  if (a == 'multi') return step(sel.slice().sort((x, z) => x - z));
  if (a == 'give') {
   soldG = 0;
   return step(num);
  }
  if (a == 'home') return save(), home();
  if (a == 'again') return begin({
   seed: Math.floor(Math.random() * 4294967295),
   foes: FOE(cfg.foes.length),
   hs: cfg.hs || 1,
   nms: cfg.nms,
   hide: false,
   v: 28.5,
   ...OPT(),
   w: pref.w != 'r' && cfg.pick ? cfg.w : world(),
   long: !!cfg.long,
   pick: !!cfg.pick && pref.w != 'r'
  }, []);
  if (a == 'back' || typeof a == 'string') {
   sub = a == 'back' ? null : a;
   sel = [];
   a != 'back' && (tip = null);
   draw();
   $('dock').scrollTop = 0;
   $('dock').focus({
    preventScroll: true
   });
   return;
  }
  step('v' in a ? a.v : a);
 };
 const setNum = v => {
  setTimeout(() => {
   const e = $('gt');
   e && (e.innerHTML = GT());
  });
  num = Math.max(0, Math.min(me().c, v));
  $('gv').value = num;
  $('gn').textContent = num;
  $('gp').textContent = me().c - num;
 };
 $('dock').oninput = e => {
  e.target.id == 'gv' && setNum(+e.target.value);
 };
 $('dock').addEventListener('click', e => {
  const s = e.target.closest('#rvc');
  if (s) {
   const r = s.getBoundingClientRect();
   review(Math.floor((e.clientX - r.left) / r.width * frames.length));
  }
 });
 // ── 正式卡面 ── 63×88 毫米，全部用程式畫。大卡 viewBox 126×176，桌布上面嘅細卡 100×140
  const INK = '#1b1a17', SER = "font-family=\"'Noto Serif TC','Noto Serif CJK TC',serif\" font-weight=\"900\"", SAN = "font-family=\"'Noto Sans TC','Noto Sans CJK TC',sans-serif\"";
 const AR = (x, y, w, h, f, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`, AP = (d, f, o = "") => `<path d="${d}" fill="${f}" ${o}/>`, AC = (x, y, r, f, o = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`, SK = `stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
 const man = (x, y, c = "#1b1a17", h = c) => AC(x, y - 7.2, 1.9, h) + AP(`M${x - 2.4} ${y}v-3.2a2.4 2.4 0 0 1 4.8 0v3.2z`, c);
 const wins = (x, y, c, r, w, h, gx, gy, f) => Array.from({
  length: c * r
 }, (_, i) => AR(x + i % c * gx, y + Math.floor(i / c) * gy, w, h, f)).join('');
 const bill = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-8" y="-4.500" width="16" height="9" rx="1" fill="#e8f3d8" stroke="#1d5b40" stroke-width="1"/><circle r="2.400" fill="none" stroke="#1d5b40" stroke-width="1"/></g>`;
 const plane = (x, y, r, s, f = "#fffdf4") => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-22 0c0-3 4-4 8-4h22c8 0 14 2 16 4-2 2-8 4-16 4h-22c-4 0-8-1-8-4z" fill="${f}" ${SK}/><path d="M-2 1l-12 14h6l16-14zM-1-3l-8-9h5l13 9zM-20-2l-5-8h5l7 7z" fill="${f}" ${SK}/></g>`;
 const SCN = {
  工廠: () => AR(0, 0, 110, 74, '#f3c98b') + AC(88, 18, 9, '#fff2c9') + AP('M18 16c-6-5 2-11 8-7 3-6 13-5 13 1 7-1 9 7 2 9H22c-3 0-5-1-4-3zM40 9c-3-5 5-9 10-5 5-4 12 0 10 5z', '#fffaf0') + AR(22, 20, 8, 34, '#8c3b2a', SK) + AR(36, 14, 8, 40, '#a5482f', SK) + AR(22, 24, 8, 3, '#fffaf0') + AR(36, 18, 8, 3, '#fffaf0') + AP('M14 62V42l16-10v10l16-10v10l16-10v10l16-10v10l18-10v30z', '#c25a3c', SK) + wins(20, 46, 6, 1, 7, 6, 12, 8, '#ffe08a') + AR(0, 62, 110, 12, '#6b5137') + AR(44, 54, 12, 8, INK) + man(34, 70, '#2f5f8f') + man(50, 71, '#2f5f8f') + man(66, 70, '#2f5f8f') + man(82, 71, '#2f5f8f') + AR(92, 64, 10, 7, '#d9a34a', SK),
  公寓: () => AR(0, 0, 110, 74, '#a9d3cf') + AR(0, 22, 26, 40, '#7fb3ae') + AR(88, 14, 22, 48, '#7fb3ae') + AR(26, 8, 60, 54, '#efe2c0', SK) + [ 0, 1, 2 ].map(i => AR(30, 12 + i * 14, 52, 2, '#c9b283') + wins(33, 15 + i * 14, 4, 1, 8, 8, 12.5, 0, i == 1 ? '#ffe08a' : '#4e7f86') + AR(30, 22 + i * 14, 52, 2.4, '#5d8f5a')).join('') + AP('M34 27h6l-1 6h-4zM46 27h5v7h-5zM58 41h7l-1 6h-5zM70 41h5v6h-5z', '#e2574c') + AR(26, 52, 60, 10, '#7a4a2b', SK) + AR(30, 54, 16, 8, '#ffe08a') + AR(50, 54, 12, 8, '#2d2418') + AR(66, 54, 16, 8, '#ffe08a') + AR(88, 24, 9, 22, '#d92b1c', SK) + AC(92.5, 30, 2.4, '#ffd447') + AC(92.5, 39, 2.4, '#ffd447') + AR(84, 27, 5, 2, INK) + AR(0, 62, 110, 12, '#8b8574') + man(38, 70, '#7a3f6b') + man(56, 71, '#2f5f8f') + man(74, 70, '#5d6b2f'),
  商場: () => AR(0, 0, 110, 74, '#f4b6a6') + AC(18, 16, 8, '#fff2c9') + AR(12, 22, 86, 40, '#e9eef2', SK) + AR(12, 22, 86, 8, '#d9466f', SK) + [ 0, 1, 2, 3, 4, 5 ].map(i => AC(20 + i * 14, 26, 2, '#ffe9a8')).join('') + wins(17, 34, 6, 1, 11, 11, 13.2, 0, '#8cc7e6') + AP('M17 45l11-11h4L20 45zM56 45l11-11h4L60 45z', '#fff', 'opacity=".6"') + [ 0, 1, 2, 3, 4, 5 ].map(i => AP(`M${14 + i * 14} 48h14v5a7 4 0 0 1-14 0z`, i % 2 ? '#fffdf4' : '#e2574c', SK)).join('') + AR(46, 53, 18, 9, '#29465b') + AR(54.5, 53, 1, 9, '#fff') + AP('M40 22V9h30v13', 'none', SK) + AR(42, 7, 26, 11, '#ffd447', SK) + AP('M50 12.500h10M55 9.500v6', 'none', `stroke="${INK}" stroke-width="1.6"`) + AR(0, 62, 110, 12, '#b9a48c') + man(28, 70, '#7a3f6b') + AR(31, 66, 4, 4, '#d9466f') + man(48, 71) + man(78, 70, '#2f5f8f') + AR(81, 66, 4, 4, '#ffd447', SK),
  農場: () => AR(0, 0, 110, 74, '#bfe0ee') + AC(86, 16, 10, '#ffd447') + AP('M0 40c20-12 40-12 60-3s36 4 50-4v41H0z', '#8fbf5e') + AP('M0 52c26-9 60-9 110-3v25H0z', '#6da345') + [ 0, 1, 2, 3, 4, 5, 6 ].map(i => AP(`M${i * 20 - 6} 74c4-9 12-15 24-21`, 'none', 'stroke="#e8c95a" stroke-width="3.2" stroke-dasharray="3 2"')).join('') + AP('M16 44V30l12-10 12 10v14z', '#c4452f', SK) + AP('M13 32l15-13 15 13', 'none', "stroke=\"#fffaf0\" stroke-width=\"2.4\"") + AR(23, 33, 10, 11, '#7a2a1c', SK) + AP('M23 33l10 11M33 33l-10 11', 'none', 'stroke="#fffaf0" stroke-width="1.1"') + AR(44, 24, 9, 20, '#d8d3c4', SK) + AP('M44 24a4.500 5 0 0 1 9 0z', '#a9b7b8', SK) + man(66, 60, '#2f5f8f') + AP('M61 53h10l-2-2.500h-6z', '#e8c95a', SK) + man(84, 64, '#7a3f6b') + AP('M79 57h10l-2-2.500h-6z', '#e8c95a', SK) + AP('M71 60l6-10', 'none', SK),
  錢莊: () => AR(0, 0, 110, 74, '#d8cde6') + AR(4, 30, 18, 32, '#b3a4cb') + AR(88, 24, 18, 38, '#b3a4cb') + AP('M20 26L55 6l35 20z', '#e9dcb4', SK) + AC(55, 19, 5.5, '#e0a812', SK) + AR(53.4, 17.4, 3.2, 3.2, INK) + AR(20, 26, 70, 6, '#d3c08a', SK) + [ 0, 1, 2, 3, 4 ].map(i => AR(25 + i * 13.7, 32, 6, 25, '#fbf3da', SK)).join('') + AR(48, 38, 14, 19, '#5a3d1c', SK) + AR(54.4, 38, 1.2, 19, '#e0a812') + AR(16, 57, 78, 5, '#d3c08a', SK) + AR(0, 62, 110, 12, '#8d8574') + man(34, 71, '#2f5f8f') + man(42, 71, '#7a3f6b') + man(50, 71, '#5d6b2f') + man(58, 71) + bill(76, 67, -8, .7) + bill(83, 68, 10, .7),
  醫院: () => AR(0, 0, 110, 74, '#cfe9e2') + AR(4, 34, 16, 28, '#9fcabf') + AR(92, 28, 14, 34, '#9fcabf') + AR(22, 16, 66, 46, '#fdfdf8', SK) + AR(40, 6, 30, 56, '#fff', SK) + AP('M51.500 11h7v6h6v7h-6v6h-7v-6h-6v-7h6z', '#2c8a63') + wins(26, 22, 2, 3, 5, 7, 7, 12, '#86bcd1') + wins(73, 22, 2, 3, 5, 7, 7, 12, '#86bcd1') + wins(45, 35, 3, 1, 5, 7, 7.5, 0, '#86bcd1') + AP('M42 47h26v4H42z', '#2c8a63', SK) + AR(47, 51, 16, 11, '#4e7f86', SK) + AR(54.5, 51, 1, 11, '#fff') + AR(0, 62, 110, 12, '#a7ada0') + AP('M76 59h14l5 5v6H76z', '#fffdf4', SK) + AR(80, 62, 5, 1.6, '#2c8a63') + AR(81.7, 60.3, 1.6, 5, '#2c8a63') + AC(80, 71, 2.4, INK) + AC(91, 71, 2.4, INK) + man(30, 71, '#fffdf4', '#8a5a3a') + man(38, 71, '#4e9bb5', '#8a5a3a') + man(66, 71, '#fffdf4', '#8a5a3a'),
  倉庫: () => AR(0, 0, 110, 74, '#c9d6dc') + AP('M8 62V30L55 12l47 18v32z', '#5f8196', SK) + AP('M4 31L55 11l51 20', 'none', "stroke=\"#36505f\" stroke-width=\"3\"") + AR(24, 36, 62, 26, '#2c3c46', SK) + [ 0, 1, 2 ].map(i => AR(24, 36 + i * 3, 62, 1.2, '#8fa9b7')).join('') + [ [ 28, 52 ], [ 39, 52 ], [ 33, 42 ], [ 62, 52 ], [ 73, 52 ], [ 67.5, 42 ] ].map(([x, y]) => AR(x, y, 10, 10, '#d9a34a', SK) + AR(x + 3.6, y, 2.8, 10, '#b9802c')).join('') + AR(48, 20, 14, 7, '#ffd447', SK) + AR(0, 62, 110, 12, '#7c7a70') + AR(82, 60, 13, 8, '#e07a1f', SK) + AP('M84 60v-8h7l3 8M80 50v18h-6', 'none', SK) + AC(85, 70, 2.6, INK) + AC(93, 70, 2.6, INK) + AR(70, 60, 8, 7, '#d9a34a', SK) + man(20, 71, '#2f5f8f') + man(54, 71, '#5d6b2f') + AR(56, 63, 5, 5, '#d9a34a', SK),
  電廠: () => AR(0, 0, 110, 74, '#54708c') + AC(20, 14, 6, '#f4efd8') + AP('M20 62c6-14 5-22 2-34h22c-3 12-4 20 2 34zM50 62c6-14 5-22 2-34h22c-3 12-4 20 2 34z', '#e6e3d6', SK) + AP('M22 28c-6-8 4-14 10-9 4-7 15-4 13 3 4 2 2 6-2 6zM52 26c-5-8 5-14 11-9 5-6 15-2 12 5 3 2 1 5-2 5z', '#fffdf4', 'opacity=".92"') + AR(21.5, 33, 22.5, 3, '#d92b1c') + AR(51.5, 33, 22.5, 3, '#d92b1c') + AP('M94 62l5-42 5 42M92 30h14M91 39h16M95 52l8-10M103 52l-8-10', 'none', 'stroke="#fffdf4" stroke-width="1.4"') + AP('M76 40c8 3 12-2 16-10', 'none', 'stroke="#fffdf4" stroke-width="1"') + AP('M38 46h9l-4 7h6L36 66l3.500-9H33z', '#ffd447', SK) + AR(0, 62, 110, 12, '#33424f') + man(16, 71, '#e07a1f', '#ffd447') + man(60, 71, '#e07a1f', '#ffd447') + man(70, 71, '#e07a1f', '#ffd447'),
  增量: () => AR(0, 0, 110, 74, '#9fd6b0') + AC(55, 46, 22, '#ffe9a8') + [ 0, 1, 2, 3, 4, 5, 6, 7, 8 ].map(i => AP('M55 46L52 -8h6z', '#ffe9a8', `opacity=".5" transform="rotate(${i * 20 - 80} 55 46)"`)).join('') + AR(6, 48, 14, 18, '#2c8a63', SK) + AR(22, 40, 14, 26, '#3b9f75', SK) + AR(38, 30, 14, 36, '#2c8a63', SK) + AR(54, 20, 16, 46, '#3b9f75', SK) + wins(9, 51, 2, 2, 3, 4, 5, 7, '#ffe08a') + wins(25, 43, 2, 3, 3, 4, 5, 7, '#ffe08a') + wins(41, 33, 2, 4, 3, 4, 5, 8, '#ffe08a') + wins(57, 24, 3, 5, 2.6, 4, 4, 8, '#ffe08a') + AP('M88 66V8M84 66V12M70 14h36M88 6l16 8M88 6L74 14M84 20l4-6M84 28l4-6M84 36l4-6M84 44l4-6M84 52l4-6', 'none', 'stroke="#b3560f" stroke-width="2"') + AP('M76 14v14', 'none', SK) + AR(71, 28, 10, 6, '#d9a34a', SK) + AR(0, 66, 110, 8, '#6b5137') + man(80, 66, '#2f5f8f') + man(97, 66, '#e07a1f'),
  存量: () => AR(0, 0, 110, 74, '#eda35a') + AC(84, 20, 11, '#ffd98a') + [ [ 0, 26, 16 ], [ 14, 14, 14 ], [ 27, 30, 13 ], [ 39, 8, 15 ], [ 53, 22, 13 ], [ 65, 12, 14 ], [ 78, 30, 14 ], [ 91, 18, 19 ] ].map(([x, y, w], i) => AR(x, y, w, 52 - y + 14, [ '#8d4a1c', '#a85c26', '#7a3d15' ][i % 3], SK) + wins(x + 2.5, y + 4, Math.floor((w - 3) / 4), Math.floor((58 - y) / 7), 2.4, 3.6, 4, 7, i % 2 ? '#ffe08a' : '#4a2610')).join('') + AR(0, 66, 110, 8, '#4a2f1a') + AP('M38 66V50M72 66V50', 'none', SK) + AR(33, 40, 44, 14, '#fffdf4', SK) + `<text x="55" y="50.500" text-anchor="middle" font-size="9.500" ${SER} fill="#b3200f">額滿</text>`,
  末世: () => AR(0, 0, 110, 74, '#2b1d3b') + AC(80, 18, 11, '#d92b1c') + AP('M0 30l18 6 14-9 20 10 18-8 40 12V0H0z', '#3b2850', 'opacity=".7"') + AP('M6 66V40l5-5 4 6 6-3v28zM26 66l4-40 12 3-2 10 6 4-3 23zM54 66V34l6-4 3 8 7-6 2 34zM80 66l-3-24 12-6 4 8 8 2v20z', '#120b1c', 'stroke="#8d6bb3" stroke-width="1.1" stroke-linejoin="round"') + wins(31, 36, 2, 2, 2.4, 3.6, 5, 9, '#d92b1c') + AP('M0 66h110v8H0z', '#120b1c') + AP('M20 66l6 4-3 4M50 66l-4 3 7 5M84 66l5 3-3 5', 'none', 'stroke="#d92b1c" stroke-width="1.4"') + bill(22, 16, 24, .8) + bill(48, 12, -18, .7) + bill(98, 40, 32, .7) + man(64, 66, '#8d6bb3') + man(72, 66, '#8d6bb3') + man(16, 66, '#8d6bb3'),
  自由: () => AR(0, 0, 110, 74, '#9ccbe8') + AP('M8 18c0-6 9-7 11-2 5-3 11 1 8 5H11c-2 0-3-1-3-3zM80 12c0-5 8-6 10-2 5-2 9 2 7 5H83c-2 0-3-1-3-3z', '#fff') + AR(53.5, 14, 3, 40, '#8a6a2a', SK) + AP('M24 22h62', 'none', "stroke=\"#8a6a2a\" stroke-width=\"3\" stroke-linecap=\"round\"") + AC(55, 14, 4, '#e0a812', SK) + AP('M24 22l-11 19h22zM86 22L75 41h22z', 'none', SK) + AP('M11 41h26a13 8 0 0 1-26 0zM73 41h26a13 8 0 0 1-26 0z', '#e0a812', SK) + AR(18, 32, 5, 9, '#c25a3c', SK) + AR(24, 29, 6, 12, '#efe2c0', SK) + bill(86, 38, 0, .8) + bill(86, 34, 6, .8) + AP('M42 58h26l4 5H38z', '#8a6a2a', SK) + AR(0, 63, 110, 11, '#6da345') + man(24, 69) + man(34, 70, '#7a3f6b') + man(76, 70, '#2f5f8f') + man(88, 69, '#b3560f'),
  氾濫: () => AR(0, 0, 110, 74, '#f6e3a0') + AR(16, 20, 16, 40, '#a5482f', SK) + AR(42, 28, 15, 32, '#5f8196', SK) + AR(70, 14, 16, 46, '#c25a3c', SK) + wins(19, 24, 3, 3, 2.6, 4, 4, 8, '#ffe08a') + wins(45, 32, 2, 2, 3, 4, 6, 8, '#ffe08a') + wins(73, 18, 3, 3, 2.6, 4, 4, 8, '#ffe08a') + AP('M0 46c8-7 14-7 20 0s14 7 20 0 14-7 20 0 14 7 20 0 14-7 20 0 8 5 10 3v25H0z', '#3b9f75', SK) + AP('M0 57c8-6 14-6 20 0s14 6 20 0 14-6 20 0 14 6 20 0 14-6 20 0 8 4 10 2v15H0z', '#1f7a55', SK) + [ [ 8, 54, -12 ], [ 27, 49, 14 ], [ 48, 55, -6 ], [ 68, 50, 18 ], [ 90, 53, -14 ], [ 17, 66, 8 ], [ 40, 67, -10 ], [ 62, 65, 12 ], [ 82, 67, -4 ], [ 102, 66, 16 ] ].map(([x, y, r]) => bill(x, y, r, .95)).join('') + bill(38, 14, 20, .8) + bill(62, 9, -16, .8) + bill(97, 20, 12, .8) + man(78, 14, '#1b1a17'),
  暴君: () => AR(0, 0, 110, 74, '#6d1610') + AP('M55 30L-6 -4v26zM55 30L116 -4v26z', '#f2b84b', 'opacity=".22"') + AP('M34 62V38c0-8 8-10 13-11h16c5 1 13 3 13 11v24z', '#1b1a17', SK) + AP('M46 27V15h18v12c-3 5-15 5-18 0z', '#3a332c', SK) + AP('M43 15l-1-11 7 6 6-8 6 8 7-6-1 11z', '#e0a812', SK) + AP('M49 19h4M57 19h4', 'none', 'stroke="#d92b1c" stroke-width="2"') + AC(55, 44, 4, '#e0a812') + AP('M40 40v16M70 40v16', 'none', 'stroke="#e0a812" stroke-width="1.4"') + AR(22, 56, 66, 10, '#8f8468', SK) + `<text x="55" y="64" text-anchor="middle" font-size="7" ${SER} fill="#1b1a17">萬眾一心</text>` + AR(0, 66, 110, 8, '#2d0806') + [ 8, 15, 22, 29, 36, 43, 50, 57, 64, 71, 78, 85, 92, 99 ].map((x, i) => man(x + 2, 74, i % 5 == 3 ? '#f2b84b' : '#a5372c')).join(''),
  冬天: () => AR(0, 0, 110, 74, '#c3d7e4') + AC(86, 16, 8, '#fffaf0') + AP('M0 52c18-10 36-10 54-4s38 3 56-5v31H0z', '#f7fbfd') + AR(38, 30, 18, 28, '#7d93a6', SK) + AR(58, 38, 16, 20, '#93a7b7', SK) + AP('M36 30h22l-3-5H39zM56 38h20l-3-5H59z', '#fff', SK) + wins(42, 35, 2, 3, 3.6, 4.5, 7, 7.5, '#ffe08a') + wins(62, 42, 2, 2, 3.2, 4, 6, 7, '#ffe08a') + AP('M20 62V34M20 50l-9-9M20 44l8-9M20 38l-5-6M92 64V38M92 54l8-9M92 48l-8-8M92 42l5-6', 'none', 'stroke="#5a4636" stroke-width="2.400" stroke-linecap="round"') + [ [ 8, 12 ], [ 22, 20 ], [ 34, 8 ], [ 48, 16 ], [ 62, 10 ], [ 74, 24 ], [ 100, 30 ], [ 12, 30 ], [ 66, 26 ], [ 104, 8 ] ].map(([x, y]) => AC(x, y, 1.5, '#fff')).join('') + man(46, 68, '#7a3f6b') + man(54, 68, '#2f5f8f') + man(80, 66) + AP('M28 72l3-5 3 5zM31 67v-3', '#6da345', SK),
  收縮: () => AR(0, 0, 110, 74, '#2f4a66') + [ 34, 27, 20 ].map((r, i) => AC(55, 38, r, [ '#3d5f80', '#4f7799', '#6a94b5' ][i], SK)).join('') + AC(55, 38, 13, '#d8d3c4', SK) + [ 0, 45, 90, 135 ].map(a => AR(54, 27, 2, 22, INK, `transform="rotate(${a} 55 38)"`)).join('') + AC(55, 38, 4.5, '#e0a812', SK) + AP('M6 38h14M15 33l6 5-6 5M104 38H90M95 33l-6 5 6 5', 'none', 'stroke="#ffd447" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"') + AP('M12 10l4 4M16 10l-4 4M96 14l4 4M100 14l-4 4M20 62l4 4M24 62l-4 4M90 60l4 4M94 60l-4 4', 'none', 'stroke="#cfe6f5" stroke-width="1.4"'),
  通膨: () => AR(0, 0, 110, 74, '#e58a2b') + AP('M55 80L20 -6h14zM55 80L76 -6h14zM55 80L48 -6h12z', '#ffd447', 'opacity=".35"') + [ [ 36, 40, -20 ], [ 50, 34, 8 ], [ 64, 36, -6 ], [ 76, 42, 22 ], [ 42, 30, 14 ], [ 58, 24, -12 ], [ 70, 28, 16 ], [ 48, 20, -4 ], [ 62, 14, 18 ], [ 34, 20, 30 ], [ 80, 18, -24 ], [ 52, 8, 10 ] ].map(([x, y, r]) => bill(x, y, r, 1.05)).join('') + AP('M24 44h62l-9 17H36z', '#7a4a2b', SK) + AP('M86 46l16-5M36 61l-6 9M72 61l4 9', 'none', `stroke="${INK}" stroke-width="2.4" stroke-linecap="round"`) + AC(30, 64, 7, '#d8d3c4', SK) + AC(30, 64, 2, INK) + AR(0, 71, 110, 3, '#7a3d15') + man(98, 71) + AP('M74 66h14v5H74z', '#d9a34a', SK),
  紅牌: () => AR(0, 0, 110, 74, '#d92b1c') + [ 0, 1, 2, 3, 4, 5 ].map(i => AP('M55 40L-10 26v8z', '#ff6a52', `opacity=".45" transform="rotate(${i * 36} 55 40)"`)).join('') + AP('M37 54c5-5 4-12 5-20 1-9 6-14 13-14s12 5 13 14c1 8 0 15 5 20z', '#ffd447', SK) + AR(34, 54, 42, 5, '#e0a812', SK) + AC(55, 63, 4.5, '#7a1009', SK) + AR(53, 14, 4, 6, '#e0a812', SK) + AP('M26 22c-6 8-6 20 0 28M84 22c6 8 6 20 0 28M18 16c-9 12-9 28 0 40M92 16c9 12 9 28 0 40', 'none', 'stroke="#fffdf4" stroke-width="2.6" stroke-linecap="round"'),
  外資在場: () => AR(0, 0, 110, 74, '#8fc3dd') + AC(18, 16, 8, '#fff2c9') + AR(60, 34, 10, 26, '#5f8196', SK) + AR(74, 26, 12, 34, '#4d6c80', SK) + AR(90, 38, 12, 22, '#5f8196', SK) + wins(62, 37, 2, 3, 2.6, 3.6, 4, 7, '#ffe08a') + wins(76, 30, 2, 4, 3, 3.6, 4.5, 7, '#ffe08a') + AR(0, 60, 110, 14, '#5a5f5c') + [ 0, 1, 2, 3, 4 ].map(i => AR(6 + i * 22, 66, 12, 2, '#ffe08a')).join('') + plane(42, 34, 12, 1.15) + bill(20, 48, -10) + bill(34, 54, 8, .8) + bill(8, 56, 16, .7),
  外資走了: () => AR(0, 0, 110, 74, '#9aa3a6') + AP('M0 20c20-6 40-4 60 0s34 4 50-2v-18H0z', '#7e888c') + AR(0, 56, 110, 18, '#5a5f5c') + [ 0, 1, 2, 3, 4 ].map(i => AR(6 + i * 22, 64, 12, 2, '#c9c4b4')).join('') + AR(8, 36, 12, 20, '#6b7478', SK) + AR(24, 42, 12, 14, '#6b7478', SK) + plane(80, 18, -24, .75, '#e9ebea') + AP('M62 26c-14 8-26 12-44 13', 'none', 'stroke="#fff" stroke-width="1.4" stroke-dasharray="4 4"') + AR(50, 52, 9, 7, '#8a6a2a', SK) + AP('M52 52v-3h5v3', 'none', SK) + man(68, 66) + man(76, 66),
  借: () => AR(0, 0, 110, 74, '#f4c5b8') + AP('M0 50l24-6c10-3 16-1 24 2l16 5c5 2 4 8-1 8H42l24 3 24-12c6-3 10 3 5 7L68 74H0z', '#e8a582', SK) + [ [ -16, -4 ], [ -6, -8 ], [ 6, -8 ], [ 16, -3 ] ].map(([r, y], i) => bill(46 + i * 9, 30 + y, r, 1.35)).join('') + AR(0, 46, 10, 28, '#2f5f8f', SK) + AP('M88 34V14M80 22l8-9 8 9', 'none', 'stroke="#b3200f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'),
  不借: () => AR(0, 0, 110, 74, '#cddcc9') + AP('M30 44c0-15 13-22 28-22 17 0 27 8 27 21 0 8-4 13-9 16v8h-9v-5H48v5h-9v-9c-6-3-9-8-9-14z', '#e7a3a8', SK) + AP('M30 38l-7-2v12l8 2M72 23l9-6 1 11', '#e7a3a8', SK) + AC(37, 39, 1.7, INK) + AR(52, 25, 13, 2.6, INK, 'rx="1"') + AC(58, 15, 6, '#e0a812', SK) + AR(56.5, 13.5, 3, 3, INK) + AP('M85 42c6 0 7-6 3-7', 'none', SK) + AR(0, 66, 110, 8, '#8fa88a'),
  提示: () => AR(0, 0, 110, 74, '#fff')
 };
 const scene = (k, x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 110 74" preserveAspectRatio="xMidYMid slice">${SCN[k]()}</svg>`;
 const ROS = (() => {
  let d = '';
  const R = 44, r = 13, p = 27;
  for (let i = 0; i <= 468; i++) {
   const a = i / 468 * Math.PI * 2 * 13, x = (R - r) * Math.cos(a) + p * Math.cos((R - r) / r * a), y = (R - r) * Math.sin(a) - p * Math.sin((R - r) / r * a);
   d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'z';
 })();
 const BK = {
  建築: [ '#17663f', '#bfe3c5' ],
  已蓋: [ '#0f4b36', '#8fc4a3' ],
  崩盤卡: [ '#1b1a17', '#e0a812' ],
  景氣卡: [ '#1f4a63', '#9fd3e8' ],
  末世: [ '#2b1d3b', '#b795dd' ]
 };
 const cBack = (k, n, mini) => {
  const [c, g] = BK[k];
  return mini ? `<rect x="1.500" y="1.500" width="97" height="137" rx="8" fill="${c}" stroke="#fffdf4" stroke-width="3"/><rect x="8" y="8" width="84" height="124" rx="4" fill="none" stroke="${g}" stroke-width="1.500"/><path d="${ROS}" transform="translate(50 51) scale(.62)" fill="none" stroke="${g}" stroke-width="1.100" opacity=".75"/><rect x="8" y="94" width="84" height="38" fill="${c}"/><text x="50" y="${n ? 114 : 120}" text-anchor="middle" font-size="24" ${SER} fill="#fff">${k}</text>${n ? `<text x="50" y="130" text-anchor="middle" font-size="17" ${SAN} fill="#fff">${n}</text>` : ''}` : `<rect x="1" y="1" width="124" height="174" rx="8" fill="${c}" stroke="#fffdf4" stroke-width="2"/><rect x="7" y="7" width="112" height="162" rx="4" fill="none" stroke="${g}" stroke-width="1.200"/><path d="${ROS}" transform="translate(63 70) scale(.86)" fill="none" stroke="${g}" stroke-width=".9" opacity=".85"/><circle cx="63" cy="70" r="13" fill="${c}" stroke="${g}"/><path transform="translate(0 -8)" d="M57 76a6.500 6.500 0 0 1 11-3M69 80a6.500 6.500 0 0 1-11 3M68 69v4.500h-4.500M58 87v-4.500h4.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/><text x="63" y="145" text-anchor="middle" font-size="17" ${SER} fill="#fff">${k}</text><text x="63" y="158" text-anchor="middle" font-size="8" ${SAN} fill="${g}">景氣遁環</text>`;
 };
 const TIN = {
  增量: [ '#17663f', '時代牌' ],
  存量: [ '#a34f10', '時代牌' ],
  末世: [ '#2b1d3b', '時代牌' ],
  自由: [ '#1f5f8d', '世界牌' ],
  氾濫: [ '#7a5d00', '世界牌' ],
  暴君: [ '#8f1d14', '世界牌' ],
  收縮: [ '#24405c', '末世牌' ],
  通膨: [ '#a34f10', '末世牌' ],
  紅牌: [ '#b3200f', '紅牌' ],
  外資在場: [ '#245a75', '外資牌' ],
  外資走了: [ '#4f585b', '外資牌' ],
  借: [ '#b3200f', '表態牌' ],
  不借: [ '#3f6b3c', '表態牌' ]
 };
 const CTX = {
  增量: '全城還有空地。每輪蓋牌表態：借還是不借。',
  存量: '結帳先付生活費，再收租。可以加租。',
  冬天: '一樣要還債，但就像四季，撐過去就是春天。',
  末世: '先升息，再清債。城市的錢不夠，大家一起湊。',
  自由: '市場自己調節。升得慢，跌得也淺。',
  氾濫: '城市不停借外債。房價漲得最瘋，沒有人知道頂點。',
  暴君: '錢和房子都可能被拿走。越忍越兇。',
  收縮: '擲到 1 至 4。現金最值錢，房價急跌。',
  通膨: '擲到 5、6。錢不值錢，救城要湊三倍。',
  外資在場: '每輪收一棟，便宜一級。工廠每棟收 5 元。',
  外資走了: '不收房子，也走不了人。工廠每棟收 2 元。',
  借: '這一輪借錢蓋房。下半部是反抗。',
  不借: '這一輪不借。下半部是不反抗。'
 };
 const wrapT = (s, n) => {
  const o = [];
  let l = '', w = 0;
  for (const c of s) {
   const k = c.charCodeAt(0) < 256 ? .55 : 1;
   if (w + k > n && !'，。、！？」）'.includes(c)) {
    o.push(l);
    l = '';
    w = 0;
   }
   l += c;
   w += k;
  }
  return o.concat(l);
 };
 const lines = (s, x, y, n, fs, lh, f, o = "") => wrapT(s, n).map((l, i) => `<text x="${x}" y="${y + i * lh}" text-anchor="middle" font-size="${fs}" ${SAN} fill="${f}" ${o}>${l}</text>`).join('');
 const frameC = c => `<rect x="1" y="1" width="124" height="174" rx="8" fill="#fbf6e6" stroke="${INK}" stroke-width="1.500"/><rect x="5" y="5" width="116" height="166" rx="5" fill="none" stroke="${c}" stroke-width="1.600"/>`;
 // 正面。t：物業、一般、爆煲卡、提示
  const FXC = { 工廠: '末世賤賣，多得 3 元', 農場: '末世每關，帶來 3 元', 錢莊: '末世付息，少付 2 元', 醫院: '湊錢救城，多算 5 元', 倉庫: '通膨末世每關，得 6 元', 電廠: '末世每關，缺口少 3 元' };
 const PCF = e => e > 0 ? '#1f5f8d' : e < 0 ? '#8a3d00' : '#4f585b', ICC = d => d == 0 ? '#4f585b' : d > 0 && d != -9 ? '#b3200f' : '#17663f';
 const cFace = (k, o = {}) => {
  if (o.ic != null) {
   const C = E19.IC[o.ic];
   if (o.mini) {
    const d = C[o.w][o.e];
    return `<rect x="1.500" y="1.500" width="97" height="137" rx="8" fill="#fbf6e6" stroke="${INK}" stroke-width="2.500"/><rect x="6" y="6" width="88" height="30" rx="3" fill="#1f4a63"/><text x="50" y="28" text-anchor="middle" font-size="20" ${SER} fill="#fff">景氣</text><text x="50" y="64" text-anchor="middle" font-size="22" font-weight="900" ${SAN} fill="${ICC(d)}">息 ${ICS(d)}</text><text x="50" y="93" text-anchor="middle" font-size="22" font-weight="900" ${SAN} fill="${PCF(E19.PC[o.ic][o.w][o.e])}">價 ${PCS(E19.PC[o.ic][o.w][o.e])}</text><rect x="6" y="102" width="88" height="31" rx="3" fill="${[ '#1f5f8d', '#7a5d00', '#8f1d14' ][o.w]}"/><text x="50" y="124" text-anchor="middle" font-size="18" font-weight="700" ${SAN} fill="#fff">${o.e ? '存量' : '增量'}</text>`;
   }
   return frameC('#1f4a63') + `<rect x="9" y="9" width="108" height="28" rx="3" fill="#1f4a63"/><text x="63" y="30" text-anchor="middle" font-size="19" ${SER} fill="#fff">景氣卡</text>${[ '增量', '存量' ].map((z, e) => `<text x="${62 + e * 38}" y="50" text-anchor="middle" font-size="11.500" font-weight="700" ${SAN} fill="${INK}">${z}</text>`).join('')}${[ [ '自由', '#1f5f8d' ], [ '氾濫', '#7a5d00' ], [ '暴君', '#8f1d14' ] ].map(([ n, f ], w) => `<rect x="9" y="${55 + w * 33}" width="32" height="31" rx="3" fill="${f}"/><text x="25" y="${75 + w * 33}" text-anchor="middle" font-size="12" font-weight="700" ${SAN} fill="#fff">${n}</text>${[ 0, 1 ].map(e => `<rect x="${43 + e * 38}" y="${55 + w * 33}" width="36" height="31" rx="3" fill="#fff" stroke="${f}"/><text x="${61 + e * 38}" y="${68 + w * 33}" text-anchor="middle" font-size="10.500" font-weight="900" ${SAN} fill="${ICC(C[w][e])}">息 ${ICS(C[w][e])}</text><text x="${61 + e * 38}" y="${81 + w * 33}" text-anchor="middle" font-size="10.500" font-weight="900" ${SAN} fill="${PCF(E19.PC[o.ic][w][e])}">價 ${PCS(E19.PC[o.ic][w][e])}</text>`).join('')}`).join('')}<text x="63" y="167" text-anchor="middle" font-size="8.500" ${SAN} fill="${INK}">息 ＝ 利率　價 ＝ 房價</text>`;
  }
  const P = B[k], c = P ? '#17663f' : (TIN[k] || [ INK ])[0];
  const RN = k == '紅牌' ? +o.no || 1 : -1;
  if (o.mini) {

   if (P) return `<rect x="1.500" y="1.500" width="97" height="137" rx="8" fill="#fbf6e6" stroke="${INK}" stroke-width="2.500"/>${scene(k, 6, 6, 88, 62)}<rect x="6" y="6" width="88" height="62" fill="none" stroke="${INK}" stroke-width="1.500"/><text x="50" y="96" text-anchor="middle" font-size="28" ${SER} fill="${INK}">${k}</text><rect x="6" y="106" width="88" height="27" rx="3" fill="#2c8a63"/><text x="50" y="126" text-anchor="middle" font-size="${k == '電廠' ? 16 : 19}" font-weight="700" ${SAN} fill="#fff">看${{ 農場數目: '農場數' }[GNM[k]] || GNM[k]}</text>`;
   if (o.bc) return `<rect x="1.500" y="1.500" width="97" height="137" rx="8" fill="${o.pop ? '#b3200f' : INK}" stroke="#fffdf4" stroke-width="3"/><rect x="8" y="8" width="84" height="124" rx="4" fill="none" stroke="#e0a812" stroke-width="1.500"/><text x="50" y="${o.pop ? 74 : 78}" text-anchor="middle" font-size="${o.pop ? 46 : 50}" ${SER} fill="#ffd447">${o.pop ? '崩' : o.t}</text><text x="50" y="118" text-anchor="middle" font-size="19" font-weight="700" ${SAN} fill="#fff">${o.sub}</text>`;
   const T1 = o.nm || (k.startsWith('外資') ? k.slice(2) : k);
   return `<rect x="1.500" y="1.500" width="97" height="137" rx="8" fill="#fbf6e6" stroke="${INK}" stroke-width="2.500"/>${scene(SCN[o.nm] ? o.nm : k, 6, 6, 88, 84)}<rect x="6" y="6" width="88" height="84" fill="none" stroke="${INK}" stroke-width="1.500"/><rect x="6" y="94" width="88" height="39" rx="3" fill="${c}"/><text x="50" y="124" text-anchor="middle" font-size="${T1.length > 2 ? 25 : 29}" ${SER} fill="#fff">${k.startsWith('外資') ? '外資' : T1}</text>${k.startsWith('外資') ? `<rect x="52" y="8" width="40" height="24" rx="3" fill="${c}"/><text x="72" y="26" text-anchor="middle" font-size="18" font-weight="700" ${SAN} fill="#fff">${T1}</text>` : ''}`;
  }
  if (RN >= 0) return frameC(c) + `<rect x="9" y="9" width="108" height="30" rx="3" fill="${c}"/><text x="63" y="31" text-anchor="middle" font-size="19" ${SER} fill="#fff">紅牌 ${RN}</text>${RN == 3 ? scene('紅牌', 9, 44, 108, 74) + `<rect x="9" y="44" width="108" height="74" fill="none" stroke="${INK}" stroke-width="1.200"/>` + lines('時代完結。增量轉存量，存量轉末世。', 63, 138, 9.4, 11, 14, INK) : `${scene('紅牌', 9, 44, 108, 62)}<rect x="9" y="44" width="108" height="62" fill="none" stroke="${INK}" stroke-width="1.200"/><text x="63" y="118" text-anchor="middle" font-size="9.500" ${SAN} fill="${INK}">每棟房子收租</text>${[ [ '商場', [ 8, 5, 2 ][RN] ], [ '倉庫', [ 2, 5, 8 ][RN] ] ].map(([n, v], i) => `<rect x="${9 + i * 55}" y="123" width="53" height="${40}" rx="3" fill="#2c8a63"/><text x="${35.5 + i * 55}" y="136" text-anchor="middle" font-size="10.500" ${SAN} fill="#fff">${n}</text><text x="${35.5 + i * 55}" y="157" text-anchor="middle" font-size="20" font-weight="700" ${SAN} fill="#fff">${v}</text>`).join('')}`}`;
  if (o.bc) {
   const N = o.n;
   return `<rect x="1" y="1" width="124" height="174" rx="8" fill="${INK}" stroke="#fffdf4" stroke-width="2"/><rect x="6" y="6" width="114" height="164" rx="4" fill="none" stroke="#e0a812" stroke-width="1.200"/><text x="63" y="24" text-anchor="middle" font-size="12" ${SER} fill="#ffd447">崩盤卡</text><path d="M16 33h94a5 5 0 0 1 5 5v62a5 5 0 0 1-5 5H54l-13 13 2-13H16a5 5 0 0 1-5-5V38a5 5 0 0 1 5-5z" fill="#fbf6e6"/>${(w => w.map((l, i) => `<text x="63" y="${72 - 8.5 * (w.length - 1) + i * 17}" text-anchor="middle" font-size="13.500" ${SER} fill="${INK}">${l}</text>`).join(''))(wrapT(SAY[o.id], 7.2))}${[ [ '自由', '#6fb6e6' ], [ '氾濫', '#ffd447' ], [ '暴君', '#ff8a7c' ] ].map(([n, f], i) => `<text x="${25 + i * 38}" y="134" text-anchor="middle" font-size="9.500" ${SAN} fill="${f}">${n}</text><text x="${25 + i * 38}" y="156" text-anchor="middle" font-size="20" font-weight="700" ${SAN} fill="#fff">${N[i]}</text>`).join('')}<path d="M44 125v34M82 125v34" stroke="#e0a812" stroke-width=".8"/>`;
  }
  if (P) return frameC(c) + `<text x="13" y="26" font-size="19" ${SER} fill="${INK}">${k}</text><circle cx="109" cy="19" r="8.500" fill="${c}"/><text x="109" y="23.500" text-anchor="middle" font-size="12.500" font-weight="700" ${SAN} fill="#fff">${o.no || 1}</text>${scene(k, 9, 33, 108, 70)}<rect x="9" y="33" width="108" height="70" fill="none" stroke="${INK}" stroke-width="1.200"/><rect x="9" y="103" width="108" height="14" fill="#2c8a63"/><text x="63" y="113.500" text-anchor="middle" font-size="10" font-weight="700" ${SAN} fill="#fff">看${GNM[k]}，每棟收</text>${(L => { const w = 108 / L.length; return L.map(([a, v], i) => `<rect x="${9 + i * w}" y="117" width="${w}" height="30" fill="${i % 2 ? '#e6efe4' : '#f3f1df'}" stroke="#2c8a63" stroke-width=".6"/><text x="${9 + (i + .5) * w}" y="126.500" text-anchor="middle" font-size="${L.length > 4 ? 8 : 9}" ${SAN} fill="${INK}">${L.length > 4 ? a.split('、')[0].replace(' 起', '') + (i ? '' : ' 起') : a}</text><text x="${9 + (i + .5) * w}" y="143" text-anchor="middle" font-size="15" font-weight="700" ${SAN} fill="#17663f">${v}</text>`).join(''); })(RTB[k])}${lines(FXC[k] || '', 63, 158, 11, 9.4, 10.6, INK)}`;
  return frameC(c) + `${scene(SCN[o.nm] ? o.nm : k, 9, 9, 108, 92)}<rect x="9" y="9" width="108" height="92" fill="none" stroke="${INK}" stroke-width="1.200"/><rect x="9" y="104" width="108" height="26" rx="3" fill="${c}"/><text x="63" y="124" text-anchor="middle" font-size="20" ${SER} fill="#fff">${o.nm || k}</text>${lines(CTX[o.nm] || CTX[k] || '', 63, 143, 10.4, 9.8, 12, INK)}<text x="63" y="168.500" text-anchor="middle" font-size="6.500" ${SAN} fill="${c}">${TIN[k][1]}</text>`;
 };
 const cardS = (k, o = {}) => `<svg class="cd" viewBox="0 0 ${o.mini ? '100 140' : '126 176'}" role="img" aria-label="${o.lab || k}">${o.back ? cBack(k, o.n, o.mini) : cFace(k, o)}</svg>`;
 // 桌布上面放一張卡
  const cardAt = (x, y, w, k, o = {}) => `<g class="cz" ${o.z ? `data-cz="${o.z}"` : ''}><svg x="${x}" y="${y}" width="${w}" height="${w * 1.4}" viewBox="0 0 100 140">${o.back ? cBack(k, o.n, 1) : cFace(k, {
  ...o,
  mini: 1
 })}</svg></g>`;
 const czF = z => {
  const [t, k, n, m] = z.split('|');
  return t == 'tk' ? `<div class="tkz">${TKT(k)}<p>${TKN}</p></div>` : t == 'b' ? cardS(k, {
   back: 1
  }) : t == 'ic' ? cardS('景氣卡', {
   ic: +k
  }) : t == 'bc' ? cardS('崩盤卡', {
   bc: 1,
   id: +k,
   n: [ 0, 1, 2 ].map(w => E19.BC[w][k % 12])
  }) : cardS(k, {
   no: n || 1,
   nm: m
  });
 };
 const ZM = document.createElement('div');
 ZM.id = 'zoom';
 ZM.hidden = true;
 ZM.setAttribute('role', 'dialog');
 ZM.setAttribute('aria-modal', 'true');
 ZM.setAttribute('aria-label', '放大看');
 document.body.append(ZM);
 let zF = null;
 const zClose = () => {
  ZM.hidden = true;
  zF?.focus?.({
   preventScroll: true
  });
 }, zOpen = (z, f) => {
  zF = f;
  ZM.innerHTML = `<div>${czF(z)}<button>收起</button></div>`;
  ZM.hidden = false;
  ZM.querySelector('button').focus();
 };
 ZM.onclick = zClose;
 document.addEventListener('keydown', e => {
  if (!ZM.hidden && (e.key == 'Escape' || e.key == 'Tab')) {
   e.preventDefault();
   e.stopImmediatePropagation();
   e.key == 'Escape' && zClose();
  }
 }, true);
 const cb = (z, h) => `<button class="cb" data-cz="${z}" aria-label="放大看">${h || czF(z)}</button>`;
 // ── 讀本：教學、規則、盒裝內容。入局前後都睇到 ──
  const atHome = () => $('game').hidden;
 const withG = (f, force) => {
  if (!force && !atHome() && G) return f();
  const o = [ cfg, g, G, y ], w = pref.w == 'r' ? 0 : +pref.w;
  cfg = {
   me: 0,
   col: [ 0, 1, 2, 3 ],
   v: 28.5,
   w,
   long: pref.long,
   ...OPT(),
   foes: T.slice(0, pref.n - 1)
  };
  try {
   g = newGame({
    seed: 1,
    players: [ {
     name: '你'
    }, ...T.slice(0, pref.n - 1).map(t => ({
     name: t,
     sty: t
    })) ],
    w,
    long: !!pref.long,
    hard: !!cfg.hard,
    hum: !!cfg.hum
   });
   G = g.G;
   y = {
    stop: 'none'
   };
   return f();
  } finally {
   [cfg, g, G, y] = o;
  }
 };
 const PGN = i => FLW[i].length - 1, RGP = [ [ '先看這幾樣', [ '怎麼贏', '行動順序牌', '每輪次序', '結帳', '行動', '末世' ] ], [ '房子、租和債', [ '八種房子', '房價尺', '房價什麼時候漲跌', '利率和還債', '外資', '城市借錢', '負資產和凍結債' ] ], [ '擲骰子、崩盤和暴君', [ '二十面骰', '金籌碼和災籌碼', '崩盤卡', '暴君', '哪些擲骰子' ] ], [ '終局怎麼算', [ '另一個贏家：城市恩人', '全桌成績', '末世前後，81 種形勢' ] ], [ '長局和難度', [ '重生和長局', '難度' ] ] ];
 const chap = h => {
  const [top, ...xs] = h.split('<h3>'), it = xs.map(x => {
   const i = x.indexOf('</h3>');
   return [ x.slice(0, i), x.slice(i + 5) ];
  }).filter(x => x[0] != '桌面要放什麼'), D = x => `<details class="ch"><summary>${x[0]}</summary><div>${x[1]}</div></details>`, used = new Set, gs = RGP.map(([t, n]) => [ t, n.map(k => it.find(x => x[0] == k)).filter(Boolean) ]);
  gs.forEach(z => z[1].forEach(x => used.add(x)));
  const rest = it.filter(x => !used.has(x));
  rest.length && gs.push([ '其他', rest ]);
  return top.replace(/<h2>.*?<\/h2>/, '') + "<button class=\"lnk\" data-o=\"1\">全部打開</button>" + gs.filter(z => z[1].length).map(([t, L]) => `<h4>${t}</h4>${L.map(D).join('')}`).join('');
 };
 const gRule = () => withG(() => {
  const h = FXW(RULE());
  return `<p>${atHome() ? `依你目前選的玩法寫成：${pref.n == 3 ? '三人' : '四人'}，${pref.long ? '長局' : '標準局'}。` : '依這一局的玩法寫成。'}點標題就打開。</p>` + chap(h);
 });
 const mini = (v, s, c = "") => `<span class="tc ${c}"><b>${v}</b><small>${s}</small></span>`;
 const FLW = [["開局",["外","這座城市","開始之前，先知道這件事","存量","#一個虛構小國裡的一座城市","-小國沒有自己的錢，不能印鈔票。","-銀行借給你的錢，是外資的。","-城市欠下的債，也是向外資借的。","-付出去的利息，離開了城市，不會回來。","-誰走了，帳就由留下的人還。",">記住這件事，就可以開始擺桌子。"],["","開局 1","四頁擺好，就可以開始玩","","!mat1","*鋪桌布。時代牌放「增量」，外資牌放「在場」。","*景氣卡洗勻，蓋著放在利息尺旁邊。","*崩盤卡洗勻，蓋著放。","*建築牌洗勻，蓋著放，翻開 4 張。","-土地格留空。「已蓋」和「翻了」兩格也留空。"],["續","開局 2","放棋子和骰子","","!mat2","*十二面骰轉到 3，放在房價 10 元。旁邊放一顆棋子，記新高。","*危機尺：棋子放 3。","*全城樓數：棋子放 0。","*金、災籌碼，正面向上。","*城市債、財赤的骰子全部轉到 0。"],["續","開局 3","每人拿自己的東西","","!hand","*選一種顏色，拿 30 顆屋主籌碼。灰色留給外資。","*拿 10 元現金。","*拿「借」「不借」各 1 張，身份牌 1 張。","*其餘鈔票和紅籌碼放在旁邊，就是銀行。誰方便誰拿。"],["續","開局 4","擲世界，馬上開始","","C暴君,自由,氾濫","T擲到 1、2|3、4|5、6","T暴君|自由|氾濫","*擲六面骰，翻出世界牌。","*每人拿一本那個世界的手冊。","*動亂尺：暴君放 1，其他放 0。","*利息尺：棋子放 1 元，暴君放 2 元。","*每人擲六面骰，由大到小，拿行動順序牌 1 至 4。一樣大就再擲。",">擺好了。打開世界手冊，邊玩邊看，不用先看完。"]],["自由",["封面","自由世界","擲到 3、4 用這本。邊玩邊看","自由"],["","開始之前","只看這兩頁，就開始玩","",">守住城市，存夠 35 元養老金。長局 85 元。","*由「增量 1」開始，做完一頁翻一頁。","*每章最後會告訴你翻去哪裡，到了再看。","#桌布上的房價尺，看棋子那一格","!ruler","|房價|蓋一棟、買一棟的價錢","|借幾張|借錢蓋一棟，要背幾張債","|找回|借錢之後，銀行找回你多少","|生活費|存量時代才付","|物價|加租才用"],["外","租金表","八種房子，各看一把尺","","T房子|看哪裡|每棟收","T工廠|外資牌|在場 5，走了 2","T公寓|房價尺|2 至 14","T商場|紅牌|8，5，2","T倉庫|紅牌|2，5，8","T農場|全城有幾座農場|6，4，2","T錢莊|財赤|2 至 11","T醫院|危機尺|2 至 9","T電廠|全城樓數|3 至 9","-商場、倉庫：沒有紅牌、1 張、2 張。","-農場：1 座、2 座、3 座。","-數字印在桌布和牌上。看到幾多就收幾多，不用乘。"],["","增量 1","先表態，再做行動","增量","*危機尺升 1 級。第一輪不用升。","*翻一張景氣卡，看「自由」那一行的「增量」，利率、房價一起動，看第 5 頁。","*每人蓋一張牌，一起翻開。","C借,不借","T這一輪要借錢蓋房|這一輪不借錢","-沒有空地，就不用表態。","*照行動順序牌，由 1 開始，每人做一個行動。","|出「借」|一定要借錢蓋房，看第 11 頁","|出「不借」|選別的行動，看下一頁"],["外","景氣卡","每一輪翻一張，兩把尺一起動","借","T卡上寫|怎麼做","T息 +1、+2|利息尺棋子往下 1 格、2 格，變貴","T息 −1、−2|利息尺棋子往上 1 格、2 格，變便宜","T息 變0、變6|棋子馬上放到 0 元、6 元","T價 ▲1、▲2|房價升 1 級、2 級","T價 ▼1、▼2|房價跌 1 級、2 級","T不變|不動","-舊債、新債，全部照現在的利率付利息。","-房價創新高，這輪最後要翻崩盤卡。","-翻過的打開放，人人可以看。","-24 張用足兩個週期才洗。中途用完，馬上洗。"],["外","景氣卡張數","這個世界，24 張裡面有幾張","借","#息：利率","T時代|變 0|減|不變|加|變 6","T增量|1|4|12|6|1","T存量|1|4|6|10|3","#價：房價","T時代|升 2|升 1|不變|跌 1|跌 2","T增量|0|6|14|4|0","T存量|0|4|15|5|0"],["外","行動 1","選一樣做，做完就輪到下一位","","A工廠|蓋房|付房價給城市庫，看第 10 頁","A倉庫|打工|由城市庫拿 1 元，存量拿 2 元","A錢莊|加租，存量才有|向一個人收：房子數（最多 4）× 物價","A商場|掛牌出售|照房價問其他人。賣得出就完","A外資走了|降價求售|便宜一級問其他人。賣得出就完，房價跌 1 級","A外資在場|移民|離開城市，看第 12 頁"],["外","行動 2","這些不算行動，可以先做，再選一樣","","A農場|還債|每張 11 元。還幾張都可以，剛借的也可以","A公寓|買房|自己的回合一次，照房價付。屋主可以不賣；要賣，先還清那一棟的債。錢不夠可以借，看第 11 頁","A外資在場|賣給外資|看下一頁","#掛牌、降價，賣不出去","-不算行動，可以改做別的。每輪各一次。","#輪到別人，他掛牌或降價","-想買就買，幾棟都可以。","-不算你的行動，也不佔你那一次買房。","-照行動順序牌問，先答應的先買。"],["外","賣給外資","外資每輪只收一棟，全桌計","外資在場","*看外資牌：「在場」，而且沒有打橫，才可以賣。","*拿錢：房價低一級的那個數。先還那一棟的債，每張 11 元。","*那一格換上灰色籌碼。","*房價跌 1 級。","*外資牌打橫放。這一輪，誰都不能再賣給外資。","-下一輪開始，外資牌放直。","#外資什麼時候離場","-增量：紅牌滿 3 張。","-存量：有 2 張紅牌。","-緊縮、崩盤，或者房價只有 5 元。"],["外","蓋房","用現金，或者借錢","工廠","*選 1 張翻開的建築牌，把房價付給城市庫。","*在同一種建築的空格，放自己的籌碼。","*那張牌放去「已蓋」，再翻 1 張補上。","*全城樓數，棋子前進 1 格。","!build","|付現金|自己付全部房價","|借錢|看下一頁","=借 10 元 ＝ 1 張債 ＝ 1 顆紅籌碼","-每張債，財赤加 1。"],["外","借錢","要借，就照「借幾張」一次借足","借","T房價|向銀行借|找回你","T5 元|10 元，1 張|5 元","T7 元|10 元，1 張|3 元","T10 元|10 元，1 張|沒有","T14 元|20 元，2 張|6 元","T20 元|20 元，2 張|沒有","T28 元|30 元，3 張|2 元","T40 元|40 元，4 張|沒有","T56 元|60 元，6 張|4 元","-一律借到夠。找回的錢歸你。","#借錢買別人的房子","-做法一樣。這一輪出了「不借」就不可以。","-有紅牌之後，銀行不肯借錢給人買房，只借錢蓋房。","-借的錢不能用來付利息。"],["外","移民","想走才看","外資在場","*房子先賣到剩最多 1 棟。外資每輪只收 1 棟。","*最後一棟賣給外資，還清債。","*付 20 元離境稅給城市庫。","*餘下的寫在成績紙的「海外資金」。","*身份牌翻到「已移民」。城市債要加，看第 13 頁。","-這個週期不再行動，下個週期回來。","-外資不在場，就走不了。"],["外","移民 2","誰走了，帳由留下的人還","外資走了","*數一數，這個週期你是第幾個走。","T第幾個走|1|2|3|4","T城市債加|2 張|4 張|6 張|8 張","-三人局最多到第 3 個。","-例：前面有 2 個人走了，你是第 3 個，加 6 張，就是多 60 元。","-前面的人加過的，不用再加。","-下個週期由第 1 個重新數。",">走的人帶走自己的錢，債留給城市。"],["續","增量 2","人人做完行動，數一數，再擲骰","","*這一輪，幾個人借過錢？","|沒有人|每人付 2 元給城市庫","|4 人局，2 人|房價升 1 級，危機升 1 級","|只差 1 人，或全部人|房價升 1 級，危機升 2 級","*這一輪有人照房價買賣過：房價升 1 級。","-房價一輪最多升 2 級，最高 56 元。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","=紅牌：擲到 2，至「危機級數 ＋ 1」","|有紅牌|先結帳，看第 15 頁","|空地用完了|每一輪都要結帳","|都不是|不用結帳，翻到第 18 頁"],["外","結帳 1","有紅牌才做。照桌布現在的數字","錢莊","*存量：每人付生活費給城市庫。不夠，就付到 0 元。","*存量，而且城市還有舊債：城市庫還 5 元，還滿 10 元減 1 張。","*派租金，逐種叫。例如：「工廠，每棟 5 元。」","-叫到哪種，有的人就去城市庫拿。數字看第 3 頁。","*城市庫不夠：城市借到夠為止，每張 10 元，加在城市債。"],["外","結帳 2","付利息","借","*每人付利息：看利息尺棋子那一行，橫著找你有幾張債。","-超過 10 張就分開看，例如 23 張 ＝ 10 張、10 張、3 張。","=例：利率 3 元，欠 12 張：30 ＋ 6 ＝ 36 元","*城市也付利息：城市債有幾張，照同一行付給外資（放回銀行）。不夠就再借。","-城市最多照 2 元那一行付。",">付完利息。增量翻到第 18 頁，存量翻到第 22 頁。"],["外","結帳 3","有人付不出利息才看","錢莊","#付不出，就要賣房","-照房價賣給銀行，換灰色籌碼。先還那一棟的債，每張 11 元。","-不夠就再賣，剩下的錢歸你。不能借錢付。","=房價 14，欠 1 張：14 − 11 ＝ 收回 3 元","-賣光也不夠，欠的寫在成績紙，破產籌碼翻「負資產」：不用付利息，但不能借錢和移民，末世第二關才還。","-城市付不出，不用賣，再借就可以。"],["續","增量 3","現在才動棋子","","*照骰子做。其他數字，平安。","Dr|2 起|危機|每顆拿 1 張紅牌，放在紅牌位，危機退 1 級","Dg|20|牛市|房價升 2 級。每棟房子拿 5 元。每個時代一次，用過翻面","De|1|天災|每棟房子付 5 元，不夠就交出全部現金。城市庫再出 10 元，不夠就倒一棟房子。每個時代一次，用過翻面","-這些錢都和銀行收付。兩顆都是 20，或兩顆都是 1，每棟改為 10 元。","-兩顆都是紅牌：房價跌 2 級。","-紅牌滿 3 張，牛市和跌價都不算。","*空地用完了：多拿 1 張紅牌。","*房價創新高：看下一頁。","|紅牌未滿 3 張|翻回第 4 頁，再玩一輪","|紅牌滿 3 張|翻到第 20 頁"],["外","崩盤","房價創新高才看","末世","*算財赤，在桌布轉好骰子。","=財赤 ＝ 全城紅籌碼 ＋ 城市債","*房價每高一級，翻一張崩盤卡，只看「自由」的數字。","|財赤未到那個數|沒有事，繼續玩","|財赤到了那個數|崩盤","-長局第三週期起，卡上的數字加 10。","#崩盤了","*最後一個週期：跌價之前，先把每人「身家 ＋ 養老金」寫在成績紙。","-房價跌到 14 元，這個週期最高只到 20 元。","-外資牌翻到「走了」。","|還在增量|馬上翻到第 20 頁","|已經是存量|紅牌補到 2 張，繼續"],["","轉入存量","換時代，只做一次","存量","*最後一個週期：先把每人「身家 ＋ 養老金」寫在成績紙。剛剛崩盤的，已經寫過。","*時代牌換成「存量」。","*紅牌全部拿走。危機棋子放 4。","*金、災籌碼翻回正面。","*房價升 1 級。","*擲一顆六面骰。","|擲到 1|緊縮：拿 1 張紅牌，外資離場","|其他|沒有事","-增量崩盤過：不用看骰子，直接拿 2 張紅牌，外資離場。"],["","存量 1","不用表態，直接做行動","","*危機尺升 2 級。第一輪不用升。","*翻一張景氣卡，看「自由」那一行的「存量」，利率、房價一起動。","*照行動順序牌，由 1 開始，每人做一個行動。","-和增量一樣，看第 7、8 頁。","|蓋房|還有空地就可以，借不借隨你","|加租|現在可以做","*有人照房價買賣過：房價升 1 級。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","|有紅牌|先結帳，看第 15 頁","|沒有|不用結帳，看下一頁"],["續","存量 2","現在才動棋子","","*照骰子做，和增量一樣。","|2 起|每顆拿 1 張紅牌，危機退 1 級","|20|牛市，每個時代一次","|1|天災，每個時代一次","-詳細看第 18 頁。不用看空地。","*房價創新高：看第 19 頁。","|紅牌未滿 3 張|翻回第 21 頁，再玩一輪","|紅牌滿 3 張|翻到第 23 頁"],["","末世 1","先看清楚這是什麼末世","末世","*時代牌換成「末世」。","*每人把身家寫在成績紙，分順序牌用。最後一次末世改寫：身家 ＋ 養老金，移民的寫 0。","=身家：現金 ＋ 房子 × 房價 − 債 × 10","*擲一顆六面骰。","C收縮,通膨","T1 至 4|5、6","|收縮|房價跌 2 級，最高剩 14 元","|通膨|房價升 1 級","-通膨最高 56 元。這個週期崩盤過，最高 20 元。"],["續","末世 2","第一關，升息","","*農場每棟拿 3 元。通膨：倉庫每棟拿 6 元。","*每張債付利息，每棟錢莊少付 2 元。","T第一次|第二次|通膨","T2 元|3 元|2 元","#付不出","-先賣沒有債的房子，照房價，工廠多 3 元。","-還是不夠，就破產：現金和有債的房子全部交出。","=破產欠款：債 × 10 − 交出的房子 × 房價 − 交出的現金"],["續","末世 3","城市要多少錢","醫院","*把這些加起來，再減，城市庫先付。","|加|每人份數 × 份","|加|破產欠款 ÷ 2，零頭進 1","|減|電廠 × 3，外資房 × 2","T每人份數|第一關|第二關","T第一次末世|3 元|5 元","T第二次末世|5 元|7 元","=份：人數 − 移民人數 ÷ 2，零頭不要","-第二次末世，再減去上次破產的人數。",">通膨：份數、電廠、外資房，全部乘 3。","|夠|過關，翻到第 27 頁","|不夠|看下一頁"],["續","末世 4","大家湊錢，守住城市","","!fist","*不夠：每人把錢握在拳頭裡，一起打開。可以先賣房。","-有醫院的人，第一次湊錢多算 5 元，通膨 15 元。","*還是不夠：手上現金最多的人，先湊差額的一半。再不夠，大家再握拳湊一次。","*記恩人分：湊得不少於自己留下的，2 分；少過，1 分。最少湊 5 元，通膨 15 元。","|湊夠|過關。多的放進城市庫","|湊不夠|失守。人人現金歸零，再失去一棟房子"],["續","末世 5","第二關，清債","","*房價再變。","|收縮|跌到 7 元，低過就不動","|通膨|再升 1 級","*農場、倉庫再拿一次。","*每張債還 10 元，負資產也要還。付不出，照第一關處理。","*翻回第 25 頁，再算錢、湊錢。這次再加：城市債 × 10。","-多出來的錢，留在旁邊。","*守住了，撿便宜：賤賣出來的房子，現金最多的人先挑，每次一棟，照房價付，輪到沒有人買。","*分行動順序牌，最多的拿 1。最後一次不用。","=現金 ＋ 房子 × 房價，移民的算帶走的錢","-破產的排在後面，比末世前身家。同分擲骰。"],["續","週期結束","還有下一個週期嗎","","*現金寫進養老金，通膨先除以 2。",">最後一次末世：玩完了，現在打開「結算」。","#還有下一個週期","*債取消。紅牌、灰色籌碼收走。","*房子和城市庫留下，多出來的錢放進城市庫。","*城市債轉回 0。","*照新的行動順序牌，每人拿起步錢：前面的人 10 元，尾二 13 元，最後 16 元。","-上次破產的人，增量第一輪不能借，第二輪起可以。破產籌碼留在面前，第二次末世要數。","*照開局重新擺好，全城樓數重新數一次。翻過的崩盤卡、景氣卡不洗回。","*全城最多可以蓋：4 人 24 棟，3 人 18 棟。",">看下一頁，再翻回第 4 頁。長局第二次末世之後，先看「長局」。"],["外","第一週期排在最後","輪到第二週期，先看這一頁","農場","#排在最後，不代表你玩得差","-這個城市本來就不公平。有錢的人先走一步，錢也會替他生錢。","-財富會集中，階層會固化。這正是這個遊戲想讓你看見的事。","-但領先的人也會看錯。他擁有的越多，要守住的也越多。",">週期未完，位置就未定。","#起步錢","T行動順序|前面的人|尾二|最後","T現金|10 元|13 元|16 元"]],["氾濫",["封面","氾濫世界","擲到 5、6 用這本。邊玩邊看","氾濫"],["","開始之前","只看這兩頁，就開始玩","",">守住城市，存夠 35 元養老金。長局 85 元。","*由「增量 1」開始，做完一頁翻一頁。","*每章最後會告訴你翻去哪裡，到了再看。","#桌布上的房價尺，看棋子那一格","!ruler","|房價|蓋一棟、買一棟的價錢","|借幾張|借錢蓋一棟，要背幾張債","|找回|借錢之後，銀行找回你多少","|生活費|存量時代才付","|物價|加租才用"],["外","租金表","八種房子，各看一把尺","","T房子|看哪裡|每棟收","T工廠|外資牌|在場 5，走了 2","T公寓|房價尺|2 至 14","T商場|紅牌|8，5，2","T倉庫|紅牌|2，5，8","T農場|全城有幾座農場|6，4，2","T錢莊|財赤|2 至 11","T醫院|危機尺|2 至 9","T電廠|全城樓數|3 至 9","-商場、倉庫：沒有紅牌、1 張、2 張。","-農場：1 座、2 座、3 座。","-數字印在桌布和牌上。看到幾多就收幾多，不用乘。"],["","增量 1","先表態，再做行動","增量","*危機尺升 1 級。第一輪不用升。","*翻一張景氣卡，看「氾濫」那一行的「增量」，利率、房價一起動，看第 5 頁。","*每人蓋一張牌，一起翻開。","C借,不借","T這一輪要借錢蓋房|這一輪不借錢","-沒有空地，就不用表態。","*照行動順序牌，由 1 開始，每人做一個行動。","|出「借」|一定要借錢蓋房，看第 11 頁","|出「不借」|選別的行動，看下一頁"],["外","景氣卡","每一輪翻一張，兩把尺一起動","借","T卡上寫|怎麼做","T息 +1、+2|利息尺棋子往下 1 格、2 格，變貴","T息 −1、−2|利息尺棋子往上 1 格、2 格，變便宜","T息 變0、變6|棋子馬上放到 0 元、6 元","T價 ▲1、▲2|房價升 1 級、2 級","T價 ▼1、▼2|房價跌 1 級、2 級","T不變|不動","-舊債、新債，全部照現在的利率付利息。","-房價創新高，這輪最後要翻崩盤卡。","-翻過的打開放，人人可以看。","-24 張用足兩個週期才洗。中途用完，馬上洗。"],["外","景氣卡張數","這個世界，24 張裡面有幾張","借","#息：利率","T時代|變 0|減|不變|加|變 6","T增量|3|8|11|1|1","T存量|1|3|3|13|4","#價：房價","T時代|升 2|升 1|不變|跌 1|跌 2","T增量|3|9|11|1|0","T存量|3|8|11|1|1"],["外","行動 1","選一樣做，做完就輪到下一位","","A工廠|蓋房|付房價給城市庫，看第 10 頁","A倉庫|打工|由城市庫拿 1 元","A錢莊|加租，存量才有|向一個人收：房子數（最多 4）× 物價","A商場|掛牌出售|照房價問其他人。賣得出就完","A外資走了|降價求售|便宜一級問其他人。賣得出就完，房價跌 1 級","A外資在場|移民|離開城市，看第 13 頁"],["外","行動 2","這些不算行動，可以先做，再選一樣","","A農場|還債|每張 11 元。還幾張都可以，剛借的也可以","A公寓|買房|自己的回合一次，照房價付。屋主可以不賣；要賣，先還清那一棟的債。錢不夠可以借，看第 12 頁","A外資在場|賣給外資|看下一頁","#掛牌、降價，賣不出去","-不算行動，可以改做別的。每輪各一次。","#輪到別人，他掛牌或降價","-想買就買，幾棟都可以。","-不算你的行動，也不佔你那一次買房。","-照行動順序牌問，先答應的先買。"],["外","賣給外資","外資每輪只收一棟，全桌計","外資在場","*看外資牌：「在場」，而且沒有打橫，才可以賣。","*拿錢：房價低一級的那個數。先還那一棟的債，每張 11 元。","*那一格換上灰色籌碼。","*房價跌 1 級。","*外資牌打橫放。這一輪，誰都不能再賣給外資。","-下一輪開始，外資牌放直。","#外資什麼時候離場","-增量：紅牌滿 3 張。","-存量：有 2 張紅牌。","-緊縮、崩盤，或者房價只有 5 元。"],["外","蓋房","用現金，或者借錢","工廠","*選 1 張翻開的建築牌，把房價付給城市庫。","*在同一種建築的空格，放自己的籌碼。","*那張牌放去「已蓋」，再翻 1 張補上。","*全城樓數，棋子前進 1 格。","!build","|付現金|自己付全部房價","|借錢|看下一頁","=借 10 元 ＝ 1 張債 ＝ 1 顆紅籌碼","-每張債，財赤加 1。",">第二週期起，每蓋一棟，城市債多 1 張。"],["外","借錢","要借，就照「借幾張」一次借足","","T房價|向銀行借|找回你","T5 元|10 元，1 張|5 元","T7 元|10 元，1 張|3 元","T10 元|10 元，1 張|沒有","T14 元|20 元，2 張|6 元","T20 元|20 元，2 張|沒有","T28 元|30 元，3 張|2 元","T40 元|40 元，4 張|沒有","T56 元|60 元，6 張|4 元","T80 元|80 元，8 張|沒有","T112 元|120 元，12 張|8 元","T160 元|160 元，16 張|沒有","T224 元|230 元，23 張|6 元","-一律借到夠。找回的錢歸你。"],["外","借錢 2","借錢買別人的房子","借","-做法一樣。這一輪出了「不借」就不可以。","-有紅牌之後，銀行不肯借錢給人買房，只借錢蓋房。","-借的錢不能用來付利息。"],["外","移民","想走才看","外資在場","*房子先賣到剩最多 1 棟。外資每輪只收 1 棟。","*最後一棟賣給外資，還清債。","*第二週期：有凍結債，也要還，每張 10 元。","*付 20 元離境稅給城市庫。","*剩下的錢，再交三分之一給城市庫。","T剩下|3|6|9|30|60|90|300","T交|1|2|3|10|20|30|100","-有零頭，多交 1 元。47 元：10 ＋ 3 ＋ 2 ＋ 1 ＝ 16 元。","*餘下的寫在成績紙的「海外資金」。","*身份牌翻到「已移民」。城市債要加，看第 14 頁。","-這個週期不再行動，下個週期回來。","-外資不在場，就走不了。"],["外","移民 2","誰走了，帳由留下的人還","外資走了","*數一數，這個週期你是第幾個走。","T第幾個走|1|2|3|4","T城市債加|2 張|4 張|6 張|8 張","-三人局最多到第 3 個。","-例：前面有 2 個人走了，你是第 3 個，加 6 張，就是多 60 元。","-前面的人加過的，不用再加。","-城市債多了，存量的生活費也會貴。","-下個週期由第 1 個重新數。",">走的人帶走自己的錢，債留給城市。"],["續","增量 2","人人做完行動，數一數，再擲骰","","*這一輪，幾個人借過錢？","|沒有人|每人付 2 元給城市庫","|4 人局，2 人|房價升 1 級，危機升 1 級","|只差 1 人，或全部人|房價升 1 級，危機升 2 級","*這一輪有人照房價買賣過：房價升 1 級。","-房價一輪最多升 2 級，最高 224 元。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","=紅牌：擲到 2，至「危機級數 ＋ 1」","|有紅牌|先結帳，看第 16 頁","|空地用完了|每一輪都要結帳","|都不是|不用結帳，翻到第 19 頁"],["外","結帳 1","有紅牌才做。照桌布現在的數字","錢莊","*存量：每人付生活費給城市庫。不夠，就付到 0 元。","=生活費 ＋ 城市債 ÷ 5，零頭不要","*派租金，逐種叫。例如：「工廠，每棟 5 元。」","-叫到哪種，有的人就去城市庫拿。數字看第 3 頁。","*城市庫不夠：城市借到夠為止，每張 10 元，加在城市債。","-借過：結完帳，房價升 1 級，紅牌減 1 張。每個時代最多減 3 次。"],["外","結帳 2","付利息","借","*每人付利息：看利息尺棋子那一行，橫著找你有幾張債。","-超過 10 張就分開看，例如 23 張 ＝ 10 張、10 張、3 張。","=例：利率 3 元，欠 12 張：30 ＋ 6 ＝ 36 元","*城市也付利息：城市債有幾張，照同一行付給外資（放回銀行）。不夠就再借。","-城市最多照 2 元那一行付。",">付完利息。增量翻到第 19 頁，存量翻到第 23 頁。"],["外","結帳 3","有人付不出利息才看","錢莊","#付不出，就要賣房","-照房價賣給銀行，換灰色籌碼。先還那一棟的債，每張 11 元。","-不夠就再賣，剩下的錢歸你。不能借錢付。","=房價 14，欠 1 張：14 − 11 ＝ 收回 3 元","-賣光也不夠，欠的寫在成績紙，破產籌碼翻「負資產」：不用付利息，但不能借錢和移民，末世第二關才還。","-城市付不出，不用賣，再借就可以。"],["續","增量 3","現在才動棋子","","*照骰子做。其他數字，平安。","Dr|2 起|危機|每顆拿 1 張紅牌，放在紅牌位，危機退 1 級","Dg|20|牛市|房價升 2 級。每棟房子拿 5 元。每個時代一次，用過翻面","De|1|天災|每棟房子付 5 元，不夠就交出全部現金。城市庫再出 10 元，不夠就借。每個時代一次，用過翻面","-這些錢都和銀行收付。兩顆都是 20，或兩顆都是 1，每棟改為 10 元。","-兩顆都是紅牌：房價跌 2 級。","-紅牌滿 3 張，牛市和跌價都不算。","*空地用完了：多拿 1 張紅牌。","*房價創新高：看下一頁。","|紅牌未滿 3 張|翻回第 4 頁，再玩一輪","|紅牌滿 3 張|翻到第 21 頁"],["外","崩盤","房價創新高才看","末世","*算財赤，在桌布轉好骰子。","=財赤 ＝ 全城紅籌碼 ＋ 城市債","*房價每高一級，翻一張崩盤卡，只看「氾濫」的數字。","|財赤未到那個數|沒有事，繼續玩","|財赤到了那個數|崩盤","-長局第三週期起，卡上的數字加 20。","#崩盤了","*最後一個週期：跌價之前，先把每人「身家 ＋ 養老金」寫在成績紙。","-房價跌到 14 元，這個週期最高只到 20 元。","-外資牌翻到「走了」。","|還在增量|馬上翻到第 21 頁","|已經是存量|紅牌補到 2 張，繼續"],["","轉入存量","換時代，只做一次","存量","*最後一個週期：先把每人「身家 ＋ 養老金」寫在成績紙。剛剛崩盤的，已經寫過。","*時代牌換成「存量」。","*紅牌全部拿走。危機棋子放 4。","*金、災籌碼翻回正面。","*房價升 1 級。","*擲一顆六面骰。","|擲到 1|緊縮：拿 1 張紅牌，外資離場","|其他|沒有事","-增量崩盤過：不用看骰子，直接拿 2 張紅牌，外資離場。"],["","存量 1","不用表態，直接做行動","","*危機尺升 2 級。第一輪不用升。","*翻一張景氣卡，看「氾濫」那一行的「存量」，利率、房價一起動。","*照行動順序牌，由 1 開始，每人做一個行動。","-和增量一樣，看第 7、8 頁。","|蓋房|還有空地就可以，借不借隨你","|加租|現在可以做","*有人照房價買賣過：房價升 1 級。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","|有紅牌|先結帳，看第 16 頁","|沒有|不用結帳，看下一頁"],["續","存量 2","現在才動棋子","","*照骰子做，和增量一樣。","|2 起|每顆拿 1 張紅牌，危機退 1 級","|20|牛市，每個時代一次","|1|天災，每個時代一次","-詳細看第 19 頁。不用看空地。","*房價創新高：看第 20 頁。","|紅牌未滿 3 張|翻回第 22 頁，再玩一輪","|紅牌滿 3 張|第一次，翻到第 24 頁。第二次，翻到第 27 頁"],["","第一次末世 1","借外債救市","通膨","-不擲末世骰，不湊錢，沒有人破產。","*負資產每 10 元，變 1 張城市債。","*重新分行動順序牌：身家最高拿 1，移民的算帶走的錢。同分擲骰。","=身家：現金 ＋ 房子 × 房價 − 債 × 10","*全城的紅籌碼，由屋主收在面前，翻成「凍結債」。不用付利息，第二次末世才還，每張 10 元。","*城市債加上人數。全城都沒有債，就不用加。","*每棟倉庫，拿 6 元。現金和房子，全部留在手上。","*移民的人回來，現金由 0 開始。","*每人拿起步錢：前面的人 10 元，尾二 13 元，最後 16 元。"],["續","第一次末世 2","擺好第二週期","","!flood","*房價不變，最高 40 元。崩盤過的，回到崩盤前的房價，最高也是 40 元。","*外資先收數：城市庫剩四分之一，零頭不要。","*空地增加人數 × 2，全城最多 24 棟。","*時代牌換回「增量」，外資牌換回「在場」。危機放 3，金、災籌碼翻回。利息尺棋子放回 1 元，景氣卡不用洗。","*紅牌、灰色籌碼收走，全城樓數重新數一次。沒有屋主的建築牌，洗回牌堆，翻開 4 張。",">看下一頁，再翻回第 4 頁，開始第二週期。"],["外","第一週期排在最後","輪到第二週期，先看這一頁","農場","#排在最後，不代表你玩得差","-這個城市本來就不公平。有錢的人先走一步，錢也會替他生錢。","-財富會集中，階層會固化。這正是這個遊戲想讓你看見的事。","-但領先的人也會看錯。他擁有的越多，要守住的也越多。",">週期未完，位置就未定。","#起步錢","T行動順序|前面的人|尾二|最後","T現金|10 元|13 元|16 元"],["","第二次末世 1","清算來了","末世","*時代牌換成「末世」。","*每人把身家寫在成績紙，分順序牌用。最後一次末世改寫：身家 ＋ 養老金，移民的寫 0。","=身家：現金 ＋ 房子 × 房價 − 債 × 10","*房價跌 2 級，最高剩 14 元。","*農場每棟拿 3 元。","*交房屋稅給城市庫：第一棟免稅，其餘每棟 5 元。城市沒有債就不用交。"],["續","第二次末世 2","第一關，升息","","*每張債付利息 3 元，每棟錢莊少付 2 元。凍結債不用付。","#付不出","-先賣沒有債的房子，照房價，工廠多 3 元。","-還是不夠，就破產：現金和有債的房子全部交出。","=破產欠款：債 × 10 − 交出的房子 × 房價 − 交出的現金","#城市要的錢","*算好，城市庫先付。夠了就過關，翻到第 30 頁。","=城市債 × 4 ＋ 破產欠款 × 四分之三 − 外資房 × 5 − 電廠 × 3","-四分之三：除以 4，再乘 3，零頭進 1。例如 29 元，算 22 元。"],["續","第二次末世 3","大家湊錢，守住城市","","!fist","*不夠：每人把錢握在拳頭裡，一起打開。可以先賣房。","-有醫院的人，第一次湊錢多算 5 元。","*還是不夠：手上現金最多的人，先湊差額的一半。再不夠，大家再握拳湊一次。","*記恩人分：湊得不少於自己留下的，2 分；少過，1 分。最少湊 5 元才算。","|湊夠|過關。多的放進城市庫","|湊不夠|失守。人人現金歸零，再失去一棟房子"],["續","第二次末世 4","第二關，清債","","*房價跌到 7 元，已經低過就不動。農場再拿一次，房屋稅再交一次。","*每張債還 10 元。凍結債、負資產也要還。付不出，照第一關處理。","*再算城市要的錢，這次改為：城市債 × 3，其餘一樣。不夠就再湊。多出來的錢，留在旁邊。","*守住了，撿便宜：賤賣出來的房子，現金最多的人先挑，每次一棟，照房價付，輪到沒有人買。","*剩下的現金，寫進養老金。",">玩完了，現在才打開「結算」。長局只玩到一半，就先看「長局」。"]],["暴君",["封面","暴君世界","擲到 1、2 用這本。邊玩邊看","暴君"],["","開始之前","只看這兩頁，就開始玩","",">守住城市，存夠 35 元養老金。長局 85 元。","*由「增量 1」開始，做完一頁翻一頁。","*每章最後會告訴你翻去哪裡，到了再看。","#桌布上的房價尺，看棋子那一格","!ruler","|房價|蓋一棟、買一棟的價錢","|借幾張|借錢蓋一棟，要背幾張債","|找回|借錢之後，銀行找回你多少","|生活費|存量時代才付","|物價|加租和移民才用"],["外","租金表","八種房子，各看一把尺","","T房子|看哪裡|每棟收","T工廠|外資牌|在場 5，走了 2","T公寓|房價尺|2 至 14","T商場|紅牌|8，5，2","T倉庫|紅牌|2，5，8","T農場|全城有幾座農場|6，4，2","T錢莊|財赤|2 至 11","T醫院|危機尺|2 至 9","T電廠|全城樓數|3 至 9","-商場、倉庫：沒有紅牌、1 張、2 張。","-農場：1 座、2 座、3 座。","-數字印在桌布和牌上。看到幾多就收幾多，不用乘。"],["","增量 1","先表態，再做行動","增量","*危機尺升 1 級。第一輪不用升。","*翻一張景氣卡，看「暴君」那一行的「增量」，利率、房價一起動，看第 5 頁。","*每人蓋一張牌，一起翻開。","C借,不借","T這一輪要借錢蓋房|這一輪不借錢","-沒有空地，就不用表態。","*照行動順序牌，由 1 開始，每人做一個行動。","|出「借」|一定要借錢蓋房，看第 11 頁","|出「不借」|選別的行動，看下一頁"],["外","景氣卡","每一輪翻一張，兩把尺一起動","借","T卡上寫|怎麼做","T息 +1、+2|利息尺棋子往下 1 格、2 格，變貴","T息 −1、−2|利息尺棋子往上 1 格、2 格，變便宜","T息 變0、變6|棋子馬上放到 0 元、6 元","T價 ▲1、▲2|房價升 1 級、2 級","T價 ▼1、▼2|房價跌 1 級、2 級","T不變|不動","-舊債、新債，全部照現在的利率付利息。","-房價創新高，這輪最後要翻崩盤卡。","-翻過的打開放，人人可以看。","-24 張用足兩個週期才洗。中途用完，馬上洗。"],["外","景氣卡張數","這個世界，24 張裡面有幾張","借","#息：利率","T時代|變 0|減|不變|加|變 6","T增量|3|5|8|7|1","T存量|3|5|6|8|2","#價：房價","T時代|升 2|升 1|不變|跌 1|跌 2","T增量|2|4|13|3|2","T存量|2|4|12|4|2"],["外","行動 1","選一樣做，做完就輪到下一位","","A工廠|蓋房|付房價給城市庫，看第 10 頁","A倉庫|打工|由城市庫拿 1 元","A錢莊|加租，存量才有|向一個人收：房子數（最多 4）× 物價","A商場|掛牌出售|照房價問其他人。賣得出就完","A外資走了|降價求售|便宜一級問其他人。賣得出就完，房價跌 1 級","A外資在場|移民|離開城市，看第 12 頁"],["外","行動 2","這些不算行動，可以先做，再選一樣","","A農場|還債|每張 11 元。還幾張都可以，剛借的也可以","A公寓|買房|自己的回合一次，照房價付。屋主可以不賣；要賣，先還清那一棟的債。錢不夠可以借，看第 11 頁","A外資在場|賣給外資|看下一頁","#掛牌、降價，賣不出去","-不算行動，可以改做別的。每輪各一次。","#輪到別人，他掛牌或降價","-想買就買，幾棟都可以。","-不算你的行動，也不佔你那一次買房。","-照行動順序牌問，先答應的先買。"],["外","賣給外資","外資每輪只收一棟，全桌計","外資在場","*看外資牌：「在場」，而且沒有打橫，才可以賣。","*拿錢：房價低一級的那個數。先還那一棟的債，每張 11 元。","*那一格換上灰色籌碼。","*房價跌 1 級。","*外資牌打橫放。這一輪，誰都不能再賣給外資。","-下一輪開始，外資牌放直。","#外資什麼時候離場","-增量：紅牌滿 3 張。","-存量：有 1 張紅牌。","-緊縮、崩盤，或者房價只有 5 元。"],["外","蓋房","用現金，或者借錢","工廠","*選 1 張翻開的建築牌，把房價付給城市庫。","*在同一種建築的空格，放自己的籌碼。","*那張牌放去「已蓋」，再翻 1 張補上。","*全城樓數，棋子前進 1 格。","!build","|付現金|自己付全部房價","|借錢|看下一頁","=借 10 元 ＝ 1 張債 ＝ 1 顆紅籌碼","-每張債，財赤加 1。"],["外","借錢","要借，就照「借幾張」一次借足","借","T房價|向銀行借|找回你","T5 元|10 元，1 張|5 元","T7 元|10 元，1 張|3 元","T10 元|10 元，1 張|沒有","T14 元|20 元，2 張|6 元","T20 元|20 元，2 張|沒有","T28 元|30 元，3 張|2 元","T40 元|40 元，4 張|沒有","T56 元|60 元，6 張|4 元","-一律借到夠。找回的錢歸你。","#借錢買別人的房子","-做法一樣。這一輪出了「不借」就不可以。","-有紅牌之後，銀行不肯借錢給人買房，只借錢蓋房。","-借的錢不能用來付利息。"],["外","移民","想走才看，要靠地下錢莊","外資走了","*房子先賣到剩最多 1 棟。外資每輪只收 1 棟。","*最後一棟賣給外資，還清債。","*先付錢給私庫。","=20 元 × 物價","*擲六面骰。","|1、2|被抓到，剩下的錢全部進私庫","|3 至 6|帶走一半，記作「海外資金」。另一半進私庫","*身份牌翻到「已移民」。城市債要加，看第 13 頁。","-這個週期不再行動，下個週期回來。",">外資不在場，走不了。完場時還在城裡，海外資金不算。"],["外","移民 2","誰走了，帳由留下的人還","外資走了","*數一數，這個週期你是第幾個走。","T第幾個走|1|2|3|4","T城市債加|2 張|4 張|6 張|8 張","-三人局最多到第 3 個。","-例：前面有 2 個人走了，你是第 3 個，加 6 張，就是多 60 元。","-前面的人加過的，不用再加。","-被抓到也算走，一樣要加。","-下個週期由第 1 個重新數。",">走的人帶走自己的錢，債留給城市。"],["續","增量 2","人人做完行動，數一數，再擲骰","","*這一輪，幾個人借過錢？","|沒有人|每人付 2 元給城市庫","|4 人局，2 人|房價升 1 級，危機升 1 級","|只差 1 人，或全部人|房價升 1 級，危機升 2 級","*這一輪有人照房價買賣過：房價升 1 級。","-房價一輪最多升 2 級，最高 56 元。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","=紅牌：擲到 2，至「危機級數 ＋ 1」","|有紅牌|先結帳，看第 15 頁","|空地用完了|每一輪都要結帳","|都不是|不用結帳，翻到第 18 頁"],["外","結帳 1","有紅牌才做。照桌布現在的數字","錢莊","*存量：每人付生活費給城市庫。不夠，就付到 0 元。","*維穩：每點動亂，城市庫付 1 元，存量付 2 元。不夠就暴動，看第 29 頁。","*派租金，逐種叫。例如：「工廠，每棟 5 元。」","-叫到哪種，有的人就去城市庫拿。數字看第 3 頁。","*城市庫不夠：城市借到夠為止，每張 10 元，加在城市債。"],["外","結帳 2","付利息","借","*每人付利息：看利息尺棋子那一行，橫著找你有幾張債。","-超過 10 張就分開看，例如 23 張 ＝ 10 張、10 張、3 張。","=例：利率 3 元，欠 12 張：30 ＋ 6 ＝ 36 元","*城市也付利息：城市債有幾張，照同一行付給外資（放回銀行）。不夠就再借。","-城市最多照 2 元那一行付。",">付完利息。增量翻到第 18 頁，存量翻到第 22 頁。"],["外","結帳 3","有人付不出利息才看","錢莊","#付不出，就要賣房","-照房價賣給銀行，換灰色籌碼。先還那一棟的債，每張 11 元。","-不夠就再賣，剩下的錢歸你。不能借錢付。","=房價 14，欠 1 張：14 − 11 ＝ 收回 3 元","-賣光也不夠，欠的寫在成績紙，破產籌碼翻「負資產」：不用付利息，但不能借錢和移民，末世第二關才還。","-城市付不出，不用賣，再借就可以。"],["續","增量 3","現在才動棋子","","*照骰子做。其他數字，平安。","Dr|2 起|危機|每顆拿 1 張紅牌，放在紅牌位，危機退 1 級","Dg|20|牛市|房價升 2 級。每棟房子拿 5 元。每個時代一次，用過翻面","De|1|天災|每棟房子付 5 元，不夠就交出全部現金。城市庫再出 10 元，不夠就倒一棟房子。每個時代一次，用過翻面","-這些錢都和銀行收付。兩顆都是 20，或兩顆都是 1，每棟改為 10 元。","-兩顆都是紅牌：房價跌 2 級。","-紅牌滿 3 張，牛市和跌價都不算。","*空地用完了：多拿 1 張紅牌。","*房價創新高：看下一頁。","|紅牌未滿 3 張|翻回第 4 頁，再玩一輪","|紅牌滿 3 張|翻到第 20 頁"],["外","崩盤","房價創新高才看","末世","*算財赤，在桌布轉好骰子。","=財赤 ＝ 全城紅籌碼 ＋ 城市債","*房價每高一級，翻一張崩盤卡，只看「暴君」的數字。","|財赤未到那個數|沒有事，繼續玩","|財赤到了那個數|崩盤","-長局第三週期起，卡上的數字加 10。","#崩盤了","*最後一個週期：跌價之前，先把每人「身家 ＋ 養老金」寫在成績紙。","-房價跌到 14 元，這個週期最高只到 20 元。","-外資牌翻到「走了」。","|還在增量|馬上翻到第 20 頁","|已經是存量|紅牌補到 2 張，繼續"],["","轉入存量","換時代，只做一次","存量","*最後一個週期：先把每人「身家 ＋ 養老金」寫在成績紙。剛剛崩盤的，已經寫過。","*時代牌換成「存量」。","*紅牌全部拿走。危機棋子放 4。","*金、災籌碼翻回正面。","*暴政尺：棋子放第 1 級。反抗表：棋子放「敗 0 次」。","*私庫蓋上的紅籌碼收走。","*房價升 1 級。","*擲一顆六面骰。","|擲到 1|緊縮：拿 1 張紅牌，外資離場","|其他|沒有事","-增量崩盤過：不用看骰子，直接拿 2 張紅牌，外資離場。"],["","存量 1","不用表態，直接做行動","","*危機尺升 2 級。第一輪不用升。","*翻一張景氣卡，看「暴君」那一行的「存量」，利率、房價一起動。","*照行動順序牌，由 1 開始，每人做一個行動。","-和增量一樣，看第 7、8 頁。","|蓋房|還有空地就可以，借不借隨你","|加租|現在可以做","*反抗，還是忍耐？看第 23 頁。","*有人照房價買賣過：房價升 1 級。","*擲兩顆二十面骰，逐顆看。先不要動棋子。","|有紅牌|先結帳，看第 15 頁","|沒有|不用結帳，看下一頁"],["續","存量 2","現在才動棋子","","*照骰子做，和增量一樣。","|2 起|每顆拿 1 張紅牌，危機退 1 級","|20|牛市，每個時代一次","|1|天災，每個時代一次","-詳細看第 18 頁。不用看空地。","*房價創新高：看第 19 頁。","|紅牌未滿 3 張|翻回第 21 頁，再玩一輪","|紅牌滿 3 張|翻到第 30 頁"],["外","反抗","存量每輪一次","暴君","*每人蓋一張牌，一起翻開。","C借,不借","T反抗|不反抗","|沒有人反抗|看第 27 頁","|有人反抗|擲兩顆二十面骰","|要擲多少|看第 24 頁，桌布上也有","|兩顆都達到|成功，看第 25 頁","|有一顆不到|失敗，看第 26 頁","#恩人分","-每次反抗，成功失敗都記 1 分。"],["續","反抗表","兩顆骰子都要達到","暴君","#四人局","T失敗過|1 人反|2 人|3 人|4 人","T0 次|20|16 起|12 起|8 起","T1 次|19 起|15 起|11 起|7 起","T2 次|18 起|14 起|10 起|6 起","#三人局","T失敗過|1 人反|2 人|3 人","T0 次|20|14 起|8 起","T1 次|19 起|13 起|7 起","T2 次|18 起|12 起|6 起","-只算這個存量失敗的次數。進入新的存量，由 0 次開始。"],["外","反抗成功","兩顆骰子都達標才看","自由","*反抗的人平分私庫。沒反抗的人交出所有現金，也由他們平分。","*沒反抗的人，房子連債全部沒收，換灰色籌碼。","*私庫蓋上有幾顆紅籌碼，城市債就減幾張。動亂減 1。","-這個存量，暴君不再出手。"],["外","反抗失敗","有一顆骰子不到","紅牌","*反抗的人，現金全部進私庫。","*反抗的人，再抄 1 棟房子，看第 28 頁。","*動亂、紅牌各加 1。","*反抗表：棋子往下一行。","*然後，每個人照暴政尺做，看第 27 頁。反抗的人也要。"],["外","暴政","沒有人反抗，或反抗失敗","","#每個人照暴政尺那一格","T級|每人交|城市債|抄房子","T1|1 元|加 1 張|沒有","T2|2 元|加 1 張|沒有","T3|3 元|加 1 張|最多房子的人 1 棟","T4|4 元|加 1 張|每人 2 棟","-交的錢進私庫。借來的 10 元也進私庫，蓋上放 1 顆紅籌碼。","-沒有錢，就不用交。","#沒有人反抗","*做完，暴政尺升 1 級，最高 4 級。"],["外","抄房子","反抗失敗，或暴政尺第 3 級起","紅牌","*自己選一棟交出，換灰色籌碼。","*由銀行拿房價那麼多錢，放進私庫。","*上面的債留下，搬到你另一棟房子。","-沒有別的房子：寫在成績紙，破產籌碼翻「負資產」。","-房子一樣多，抄現金最多的人。","#養老金","-暴君碰不到。","#私庫","-放在有蓋的盒子裡，不讓人看。反抗成功才打開。"],["外","動亂和私庫","維穩錢不夠才看","外資走了","#暴動","*把「已蓋」那一疊洗勻，抽一張。","*燒掉那一棟，上面的債取消。抽到灰色就再抽。","*全城樓數，棋子退 1 格。","#動亂尺什麼時候動","|反抗成功|減 1 點","|反抗失敗|加 1 點","|沒有人反抗|不動"],["","末世 1","先看清楚這是什麼末世","末世","*時代牌換成「末世」。","*每人把身家寫在成績紙，分順序牌用。最後一次末世改寫：身家 ＋ 養老金，移民的寫 0。","=身家：現金 ＋ 房子 × 房價 − 債 × 10","*擲一顆六面骰。","C收縮,通膨","T1 至 4|5、6","|收縮|房價跌 2 級，最高剩 14 元","|通膨|房價升 1 級","-通膨最高 56 元。這個週期崩盤過，最高 20 元。"],["續","末世 2","第一關，升息","","*農場每棟拿 3 元。通膨：倉庫每棟拿 6 元。","*每張債付利息，每棟錢莊少付 2 元。","T第一次|第二次|通膨","T2 元|3 元|2 元","#付不出","-先賣沒有債的房子，照房價，工廠多 3 元。","-還是不夠，就破產：現金和有債的房子全部交出。","=破產欠款：債 × 10 − 交出的房子 × 房價 − 交出的現金"],["續","末世 3","城市要多少錢","醫院","*把這些加起來，再減，城市庫先付。","|加|每人份數 × 份","|加|破產欠款 ÷ 2，零頭進 1","|減|電廠 × 3","T每人份數|第一關|第二關","T第一次末世|2 元|3 元","T第二次末世|3 元|5 元","=份：人數 − 移民人數 ÷ 2，零頭不要","-第二次末世，再減去上次破產的人數。",">通膨：份數、電廠，全部乘 3。","|夠|過關，翻到第 34 頁","|不夠|看下一頁"],["續","末世 4","大家湊錢，守住城市","","!fist","*不夠：每人把錢握在拳頭裡，一起打開。可以先賣房。","-有醫院的人，第一次湊錢多算 5 元，通膨 15 元。","*還是不夠：手上現金最多的人，先湊差額的一半。再不夠，大家再握拳湊一次。","*記恩人分：湊得不少於自己留下的，2 分；少過，1 分。最少湊 5 元，通膨 15 元。","|湊夠|過關。多的放進城市庫","|湊不夠|失守。人人現金歸零，再失去一棟房子"],["續","末世 5","第二關，清債","","*房價再變。","|收縮|跌到 7 元，低過就不動","|通膨|再升 1 級","*農場、倉庫再拿一次。","*每張債還 10 元，負資產也要還。付不出，照第一關處理。","*翻回第 32 頁，再算錢、湊錢。這次再加：城市債 × 10。","-多出來的錢，留在旁邊。","*守住了，撿便宜：賤賣出來的房子，現金最多的人先挑，每次一棟，照房價付，輪到沒有人買。","*分行動順序牌，最多的拿 1。最後一次不用。","=現金 ＋ 房子 × 房價，移民的算帶走的錢","-破產的排在後面，比末世前身家。同分擲骰。"],["續","週期結束","還有下一個週期嗎","","*現金寫進養老金，通膨先除以 2。",">最後一次末世：玩完了，現在打開「結算」。","#還有下一個週期","*債取消。紅牌、灰色籌碼收走。","*每人最多留 2 棟房子。城市庫三分之二進私庫。多出來的錢放進城市庫。","-這個週期反抗成功過，房子和城市庫都不用交。","*守住了：城市債轉回 0。失守：剩一半，零頭進 1。","*照新的行動順序牌，每人拿起步錢：前面的人 10 元，尾二 13 元，最後 16 元。","-上次破產的人，增量第一輪不能借，第二輪起可以。破產籌碼留在面前，第二次末世要數。","*照開局重新擺好，全城樓數重新數一次。翻過的崩盤卡、景氣卡不洗回。","*全城最多可以蓋：4 人 24 棟，3 人 18 棟。",">看下一頁，再翻回第 4 頁。長局第二次末世之後，先看「長局」。"],["外","第一週期排在最後","輪到第二週期，先看這一頁","農場","#排在最後，不代表你玩得差","-這個城市本來就不公平。有錢的人先走一步，錢也會替他生錢。","-財富會集中，階層會固化。這正是這個遊戲想讓你看見的事。","-但領先的人也會看錯。他擁有的越多，要守住的也越多。",">週期未完，位置就未定。","#起步錢","T行動順序|前面的人|尾二|最後","T現金|10 元|13 元|16 元"]],["結算",["封面","玩完才打開","五頁算好誰贏，城市變成怎樣","末世"],["","算養老金","最後一次加減","農場","#城市守住了，每人加","|每棟房子|15 元","|最後才撿的便宜房子|10 元","|第二關多出來的錢|留在城裡的人平分","-通膨：房子的錢乘 2。","#城市倒了，不加，還要減","|自由、暴君|養老金只剩一半","|氾濫|養老金只剩五分之一","#海外資金","-另外計，不受影響。","-暴君世界：完場時還沒移民的人，海外資金全部凍結，不算。"],["","暴君的盒子","最後是暴君世界，而且城市守住了，才看這頁","暴君","*打開盒子，數一數私庫有多少錢。","*找出養老金最多的人，不算海外資金。","|私庫比較多|暴君贏了。沒有盛世贏家，玩家最高排第 2","|一樣多，或比較少|照下一頁排名","=例：私庫 187 元，最有錢的人 71 元，暴君贏",">你守住的，是你家城，還是誰家城？"],["","誰贏","第 1、第 2 才算贏","","|1 盛世贏家|城市守住，養老金過線，而且最多","|2 安享晚年|城市守住，養老金過線","|3 獨善其身|加上海外資金，才過線：投降輸一半","|4 繁榮與你無關|城市守住，但你沒過線","|5 同歸於盡|城市倒了，你也沒過線","=過線：標準局 35 元，長局 85 元","-城市倒了，就沒有第 1 和第 2。暴君贏了，沒有第 1。","#城市恩人","-恩人分最多的人，是城市恩人。同分，養老金加海外資金少的人贏。"],["","這座城市","全桌一起看","存量","*全桌養老金加起來，比較記下幾次裡最高的一次。","T繁榮|低|中|高","T標準 4 人|46 或以下|47 至 139|140 起","T標準 3 人|34 或以下|35 至 104|105 起","T長局 4 人|113 或以下|114 至 339|340 起","T長局 3 人|84 或以下|85 至 254|255 起","*看貧富差距。","|小|最窮的，有最富的一半或以上","|大|最富的一個，多過其他人加起來","|中|兩樣都不是",">查對照冊，看你們的結局。"]],["長局",["封面","玩長局才拿出來","第二次末世之後看","自由"],["","長局 1","第二次末世之後，社會會變","","T現在|發生什麼|變成","T自由|失守|暴君","T自由|守住，2 人破產，或末世前全城每人平均 3 張債|氾濫","T氾濫|守住，城市債每人少過 7 張|自由","T氾濫|守住，每人 7 張或以上|極度氾濫","T氾濫|失守|暴君","T暴君|反抗成功過|自由","T暴君|沒成功過，失守|氾濫",">其他情況，世界不變。換了世界，就換手冊。"],["","長局 2","帶什麼到新世界","","#城市債","|自由變氾濫|債已還清，由 0 開始","|離開暴君|失守：還沒還的剩一半，零頭進 1。守住：0 張","|氾濫變自由|剩一半，零頭進 1","|極度氾濫|剩四分之一，零頭進 1","#動亂","|新變成暴君|由 2 點起","|繼續是暴君|除以 3，四捨五入，最少 1 點","#城市庫","-離開氾濫：剩四分之一。"],["續","長局 3","房子和養老金","","*每人選 2 棟房子帶走，其餘離開城市，換灰色籌碼。","|離開自由、氾濫|離開的房子，每棟 15 元","|離開暴君，反抗成功過|離開的房子，每棟 15 元","|離開暴君，沒成功過|沒收，沒有錢","-剛撿的便宜房子先算。撿了幾棟，就有幾棟只收 10 元。","*銀行付錢，寫進養老金。","=例：有 5 棟，當中 1 棟剛撿，帶走 2 棟：10 ＋ 15 ＋ 15 ＝ 40 元","#然後，看第二次末世","|守住|養老金不變","|自由、暴君失守|養老金剩一半，零頭不要","|氾濫失守|養老金剩五分之一，零頭不要","-海外資金不受影響。","-沒有換世界，也照樣做這一頁。"],["","長局 4","新週期的起步錢","自由","*照新的行動順序牌拿：","T前面的人|尾二|最後","T10 元|13 元|16 元","-上次破產的人，增量第一輪不能借。進入氾濫，第一輪也可以借。","#崩盤卡","-由第三週期起，卡上的數字加大。","T自由|氾濫|暴君","T加 10|加 20|加 10","#其餘照平常","-景氣卡全部洗勻。利息尺棋子放 1 元，暴君放 2 元。","-債取消，房價回到 10 元。","-灰色籌碼收走。沒有屋主的建築牌，洗回牌堆，再翻開 4 張。"]]];
 const BKC = {
  開局: '#17513d',
  結算: '#4a2a66',
  長局: '#6b3a12',
  自由: '#1f5f8d',
  氾濫: '#7a5d00',
  暴君: '#8f1d14'
 }, bkSc = (k, cl = "") => `<svg class="${cl}" viewBox="0 0 110 74" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN[k]()}</svg>`;
 const bkDie = (n, c, f) => `<svg class="bd" viewBox="0 0 40 44" aria-hidden="true"><path d="M20 2l17 10v20L20 42 3 32V12z" fill="${c}" stroke="#1b1a17" stroke-width="2" stroke-linejoin="round"/><path d="M20 9l11 19H9z" fill="none" stroke="${f}" stroke-opacity=".45" stroke-width="1.2"/><text x="20" y="28" text-anchor="middle" font-size="${n.length > 2 ? 12 : 17}" font-weight="900" fill="${f}">${n}</text></svg>`;
 const bkMat = k => {
  const st = {
   ...MEX,
   e: 0,
   t: '增量',
   w: 0,
   wt: '自由',
   liq: true,
   bc: 0,
   bl: null,
   price: 2,
   pm: 2,
   k: 3,
   red: 0,
   slots: 16,
   un: 0,
   tre: 0,
   cd: 0,
   hole: 0,
   disp: [ '工廠', '農場', '商場', '錢莊' ],
   rt8: null,
   rt: 0,
   dm: '',
   b: [ [], [], [], [] ],
   pub: [],
   gu: false,
   bu: false,
   pool: 0,
   ps: MEX.ps.map(p => ({
    ...p,
    bo: 0
   }))
  };
  let m = matSVG(st, 'bk').replace(/ data-cz="[^"]*"/g, '');
  const [y, H] = k == 1 ? [ 29, 319 ] : [ 343, 208 ];
  m = m.replace(/viewBox="[^"]*"/, `viewBox="4 ${y} 352 ${k == 1 ? 156 : H}"`);
  return m;
 };
 const bkMat1 = () => {
  const m = bkMat(1), i = m.lastIndexOf('</g></svg>'), z = (x, y, s) => `<rect x="${x - 1}" y="${y - 1}" width="52" height="72" rx="4" fill="#0f4b36" stroke="#fff" stroke-dasharray="4 3"/><text x="${x + 25}" y="${y + 39}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${s}</text>`;
  return m.slice(0, i) + z(69, 34, '稍後擲') + z(297, 110, '已蓋') + '</g></svg>';
 };
 const bkChips = (x, y, c, n) => Array.from({
  length: n
 }, (_, i) => `<path d="M${x - 11} ${y - i * 3.6}v3.6a11 3.6 0 0 0 22 0v-3.6z" fill="${c}" stroke="#1b1a17" stroke-width=".9"/><ellipse cx="${x}" cy="${y - i * 3.6}" rx="11" ry="3.600" fill="${c}" stroke="#1b1a17" stroke-width=".9"/>`).join('');
 const bkIm = {
  mat1: () => bkMat1(),
  mat2: () => bkMat(2),
  hand: () => {
   const L = (x, s) => `<text x="${x}" y="98" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff" font-family="'Noto Sans TC','Noto Sans CJK TC',sans-serif">${s}</text>`;
   return `<svg viewBox="0 0 330 108" aria-hidden="true"><rect width="330" height="108" rx="8" fill="#17513d"/>${bkChips(32, 72, '#ffd447', 12)}${bkChips(58, 76, '#ffd447', 10)}${L(45, '屋主籌碼')}${bill(116, 70, -8, 1.9)}${bill(122, 58, 6, 1.9)}${bill(117, 46, -4, 1.9)}${L(119, '3 元')}${cardAt(160, 14, 46, '借')}${cardAt(212, 14, 46, '不借')}${L(208, '表態牌')}<g><rect x="272" y="14" width="46" height="64.400" rx="4" fill="#fbf6e6" stroke="#1b1a17"/><circle cx="295" cy="34" r="8" fill="#17663f"/><path d="M281 58a14 13 0 0 1 28 0z" fill="#17663f"/><text x="295" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1b1a17" font-family="'Noto Sans TC','Noto Sans CJK TC',sans-serif">在城</text></g>${L(295, '身份牌')}</svg>`;
  },
  ruler: () => bkMat(2).replace(/viewBox="[^"]*"/, 'viewBox="4 345 222 98"'),
  build: () => {
   const L = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="14" font-weight="700" fill="#fff" font-family="'Noto Sans TC','Noto Sans CJK TC',sans-serif">${s}</text>`;
   return `<svg viewBox="0 0 330 84" aria-hidden="true"><rect width="330" height="84" rx="8" fill="#17513d"/>${cardAt(16, 8, 48, '工廠')}<path d="M78 42h26m-9-8l9 8-9 8" fill="none" stroke="#ffd447" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="122" y="10" width="62" height="64" rx="6" fill="#0f4b36" stroke="#fff" stroke-dasharray="4 3"/><g transform="translate(153 56) scale(1.700)">${bkChips(0, 0, '#d92b1c', 1)}${bkChips(0, -3.6, '#ffd447', 1)}</g>${L(198, 43, '上面：屋主籌碼', 'start')}${L(198, 64, '下面：1 張債', 'start')}</svg>`;
  },
  fist: () => {
   const H = (x, y, r, c, b) => `<g transform="translate(${x} ${y}) rotate(${r})">${bill(0, -9, -14, 1.2)}${bill(4, -8, 12, 1.2)}<rect x="-13" y="-6" width="26" height="21" rx="7" fill="${c}" stroke="#1b1a17" stroke-width="1.600"/><path d="M-6.500-5v9M0-5v9M6.500-5v9" stroke="#1b1a17" stroke-width="1.300"/><rect x="-9" y="14" width="18" height="26" fill="${b}" stroke="#1b1a17" stroke-width="1.600"/></g>`;
   return `<svg viewBox="0 0 330 74" aria-hidden="true"><rect width="330" height="74" rx="8" fill="#2b1d3b"/><g transform="translate(129 6)"><path d="M4 26L36 6l32 20z" fill="#e9dcb4" stroke="#1b1a17" stroke-width="1.500"/><rect x="8" y="26" width="56" height="34" fill="#d3c08a" stroke="#1b1a17" stroke-width="1.500"/><path d="M16 30v26M27 30v26M45 30v26M56 30v26" stroke="#fbf3da" stroke-width="5"/><rect x="31" y="40" width="10" height="20" fill="#5a3d1c"/></g>${H(34, 42, 28, '#e8a582', '#ffd447')}${H(88, 48, 14, '#c98863', '#5aa9e6')}${H(242, 48, -14, '#f0bd97', '#ef6b5b')}${H(296, 42, -28, '#a86a48', '#b48be0')}</svg>`;
  },
  flood: () => `<svg viewBox="0 18 110 26" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCN['氾濫']()}</svg>`
 };
 const bkPg = (b, i, n0) => {
  const p = b[i], [kd, t, sb, sc, ...L] = p, c = BKC[b[0]];
  if (kd == '封面') return [ `<section class="pg cv" style="--k:${c}"><div class="cvs">${sc == '共用' ? [ '增量', '存量', '末世' ].map(k => bkSc(k)).join('') : bkSc(sc)}</div><div class="cvt"><small>景氣遁環</small><h4>${t}</h4><p>${sb}</p></div></section>`, 0 ];
  let x = '', n = n0, o = '';
  const E = {
   o: '</ol>',
   u: '</ul>',
   d: '</dl>',
   t: '</table>'
  }, sw = m => {
   if (o == m) return;
   x += E[o] || '';
   o = m;
   x += {
    o: '<ol>',
    u: '<ul>',
    d: '<dl>',
    t: '<table>'
   }[m] || '';
  };
  let th = 0;
  for (const l of L) {
   const a = l[0], q = l.slice(1);
   a != 'T' && (th = 0);
   if (a == '*') {
    sw('o');
    n++;
    x += `<li><i>${n}</i><span>${q}</span></li>`;
   } else if (a == '◇') {
    sw('o');
    x += `<li class="av"><i></i><span>${q}</span></li>`;
   } else if (a == '-') {
    sw('u');
    x += `<li>${q}</li>`;
   } else if (a == '#') {
    sw('');
    x += `<h5>${q}</h5>`;
   } else if (a == '=') {
    sw('');
    x += `<p class="fo">${q}</p>`;
   } else if (a == '>') {
    sw('');
    x += `<p class="go">${q}</p>`;
   } else if (a == '|') {
    sw('d');
    const [y, z] = q.split('|');
    x += `<div><dt>${y}</dt><dd>${z}</dd></div>`;
   } else if (a == 'T') {
    sw('t');
    x += `<tr>${q.split('|').map(z => th ? `<td>${z}</td>` : `<th>${z}</th>`).join('')}</tr>`;
    th = 1;
   } else if (a == 'C') {
    sw('');
    x += `<div class="cr">${q.split(',').map(k => cardS(k, {
     mini: 1
    })).join('')}</div>`;
   } else if (a == '!') {
    sw('');
    x += `<div class="im">${bkIm[q]()}</div>`;
   } else if (a == 'A') {
    sw('');
    const [k, y, z] = q.split('|');
    x += `<div class="ac">${bkSc(k)}<div><b>${y}</b>${z}</div></div>`;
   } else if (a == 'D') {
    sw('');
    const [k, m, y, z] = q.split('|'), g = {
     r: [ '#d92b1c', '#fff' ],
     g: [ '#e0a812', '#1b1a17' ],
     e: [ '#4b4a5c', '#fff' ],
     n: [ '#fffdf4', '#1b1a17' ]
    }[k];
    x += `<div class="ac di">${bkDie(m, ...g)}<div><b>${y}</b>${z}</div></div>`;
   }
  }
  sw('');
  return [ `<section class="pg" style="--k:${c}"><header${sc ? ' class="sc"' : ''}><div><h4>${t}</h4><p>${sb}</p></div>${sc ? bkSc(sc) : ''}</header><div class="pb">${x}</div><footer class="${i % 2 ? '' : 'rt'}"><b>${i}</b><span>${b[0]}${/^(開|結|長)/.test(b[0]) ? '' : '手冊'}</span></footer></section>`, n ];
 };
 const bkAll = b => {
  let n = 0;
  return b.slice(1).map((p, j) => {
   const [h, m] = bkPg(b, j + 1, p[0] == '續' ? n : 0);
   p[0] != '外' && (n = m);
   return h;
  });
 };
 let fcw = '開局';
 const gFlow = () => {
  if (!atHome() && G && !gFlow.o) {
   fcw = [ '自由', '氾濫', '暴君' ][G.w];
   gFlow.o = 1;
  }
  const P = bkAll(FLW.find(b => b[0] == fcw));
  return `<p class="fln">${{
   開局: '跟著擺好，馬上開始玩。後面的內容，走到再看。',
   結算: '玩完才打開。還沒玩過，不用看。',
   長局: '玩長局才用，第二次末世之後看。'
  }[fcw] || '邊玩邊翻。每章最後一頁會告訴你，要翻回哪一頁，還是去下一章。'}</p>\n<div class="mt2 flw" role="group" aria-label="選一本手冊">${[ '開局', '自由', '氾濫', '暴君', '結算', '長局' ].map(k => `<button data-fw="${k}" aria-pressed="${k == fcw}">${k}</button>`).join('')}</div>\n<div class="bkv" id="bkv" tabindex="0" role="region" aria-label="${fcw}手冊">${P.map(p => `<div class="pw">${p}</div>`).join('')}</div>\n<div class="bkn"><button data-bk="-1" aria-label="上一頁">上一頁</button><b id="bkp" aria-live="polite">1／${P.length}</b><button data-bk="1" aria-label="下一頁">下一頁</button></div>`;
 };
 document.addEventListener('scroll', e => {
  const v = e.target;
  if (v.id != 'bkv') return;
  const w = v.firstElementChild.offsetWidth, q = document.getElementById('bkp');
  q && (q.textContent = `${Math.min(v.children.length, Math.round(v.scrollLeft / w) + 1)}／${v.children.length}`);
 }, true);
 const TKR = () => ({
  金: [ '擲到 20，牛市', [ '<b>房價升 2 級。</b>和這一輪其他漲幅加起來，最多 2 級。', '<b>每棟房子收 5 元，</b>由銀行給。房子愈多，收得愈多。', '<b>兩顆都是 20，</b>每棟房子收 10 元。', '房價創了新高，立刻翻崩盤卡。所以牛市也可能引發崩盤。', '如果這一輪紅牌夠 3 張，要轉時代，牛市就不生效。' ] ],
  災: [ '擲到 1，天災', [ '<b>每棟房子付 5 元修房子，</b>交給銀行。不夠就交出手上所有的錢，不必賣房。', '<b>兩顆都是 1，</b>每棟房子付 10 元。', '<b>之後，城市庫出 10 元救災。</b>', '<b>自由、暴君：</b>城市庫不夠 10 元，就有多少出多少，再倒一棟房子。把「已蓋」那一疊洗勻，抽一張，抽中哪一棟就倒哪一棟，上面的債一起取消。抽到灰色外資房就再抽。', '<b>氾濫：</b>城市庫不夠，城市就借到夠為止，每張 10 元。不會倒房子，但城市債多了。', '就算這一輪轉時代，天災仍然生效。' ] ]
 });
 const TKT = k => withG(() => {
  const [t, L] = TKR()[k];
  return `<h3 class="tkh"><i class="ct" style="background:${k == '金' ? '#e0a812' : '#4b4a5c'};color:${k == '金' ? '#1b1a17' : '#fff'}">${k}</i>${t}</h3><ul>${L.map(x => `<li>${x}</li>`).join('')}</ul>`;
 }), TKN = '出過就把籌碼翻面。同一個時代再擲到，當作平安。轉時代時，兩顆都翻回正面。';
 const gTut = () => withG(() => {
  const L = G.acts > 1, n = G.n, gl = G.P.goal, S = [ [ '這座城市', '一個虛構小國裡的一座城市。小國沒有自己的錢，不能印鈔票。銀行借給你的錢，城市欠下的債，全部是外資的。付出去的利息，就離開了城市。誰走了，這筆帳就由留下的人還。' ], [ '你是誰', `你和 ${n - 1} 個對手在同一座城市。每人 10 元，沒有房子。第一棟房子剛好 10 元，想快一點就要借。城市有自己的口袋，叫<b>城市庫</b>，發錢、付租金都從那裡出。` ], [ '開局擲世界', '一顆六面骰決定這一局用哪一套規則。1、2 是暴君，3、4 是自由，5、6 是氾濫。人人都看得到。', `<div class="mrow">${mini('暴', '1、2', 'w2')}${mini('自', '3、4', 'w0')}${mini('氾', '5、6', 'w1')}</div>` ], [ '怎樣才算贏', `撐過${L ? '四' : '兩'}次末世，養老金有 <b>${gl} 元</b>，就算存活。城市守得住，你又最多，就是盛世贏家。在暴君世界還要跟盒子比，盒子裡的錢比你多，贏的就是暴君。養老金要到末世之後才存得到，中間的身家只是數字。` ], [ '每輪先翻一張景氣卡', '一張牌動兩把尺：利率和房價。利率可以加減，也可以立刻變 0 元或者 6 元，你所有的債都跟著變。房價可以漲跌 1 至 2 級。利率低、房價又漲，最引人借錢；一反轉，才知道怕。' ], [ '增量：借還是不借', '每人蓋著出一張牌，一起翻。借的人多，房價會升，危機尺也會升。沒有人借，每人付 2 元給城市庫。', `<div class="mrow">${mini('借', '蓋房', 'kb1')}${mini('不借', '其他', 'kb0')}</div>` ], [ '輪流做一個行動', '蓋房、打工、掛牌出售，做一樣就完。還債、買房、賣給外資不算行動，可以先做。出了「借」就要借錢蓋房。房子分八種，每種看一把尺收租。' ], [ '擲兩顆二十面骰', '擲到「2 至危機級數加 1」就是紅牌。例如危機 5 級，2 至 6 也是。', ST20(5, 0, 0) ], [ '有紅牌，先結帳', '逐種房子叫租金，由城市庫發，再付利息。城市自己欠下的債，一樣要付利息。看棋子在哪一格就收多少，不必乘。結完先拿紅牌。沒有紅牌的一輪，不必結帳。' ], [ '擲到 20 是牛市，擲到 1 是天災', '牛市：房價升 2 級，每棟房子收 5 元。天災：每棟房子付 5 元修房子，城市庫再出 10 元救災，錢不夠就毀掉一棟房子，氾濫世界就借錢撐住。兩顆都是 20，或者都是 1，收付加倍。兩者每個時代各一次，出過就把籌碼翻面。', "<div class=\"mrow\"><i class=\"ct\" style=\"background:#e0a812\">金</i><i class=\"ct\" style=\"background:#4b4a5c;color:#fff\">災</i></div>" ], [ '房價創新高，翻崩盤卡', '從 14 元起，每次創新高翻一張。卡上有一個數字，全城欠下的債達到那個數字，就崩盤，房價立刻跌到 14 元。沒有人知道下一張是多少。' ], [ '紅牌滿 3 張：存量', '危機升得快了。結帳要先付生活費，有房子的人可以向人加租。房價愈高，生活費愈貴，薪水卻沒有漲過。' ], [ '走，還是留', "外資還在場，每輪肯收一棟房子。你可以賣房還債，或者全部賣掉移民。留得久賺得多，也可能走不掉。只靠海外資金過線，等於投降輸一半，不算贏。" ], [ '再滿 3 張：末世', '先升息，再清債。城市的錢不夠，大家就把錢握在拳頭裡，一起打開。湊得夠就守得住；湊不夠，手上現金最多的人要先補一半。' ], [ L ? '重生，再來三次' : '重生，再來一次', '債取消，房子帶走。氾濫世界第一次只凍結，晚一點還是要還。上次受過傷的人會少借一些，上次被救過的人會多借一些。' ], [ '最後攤開來看', '最旺那一刻和終局，用同一張表算一次全桌有多少錢、貧富差多遠。兩個成績一比，就知道那些好景有多少是真的。' ] ];
  return `<ol class="tut">${S.map(([t, x, z]) => `<li><b>${t}</b><p>${x}</p>${z || ''}</li>`).join('')}</ol>\n<h4>示範：第一輪怎麼走</h4><p>四人局，自由世界，房價 10 元，危機 3 級。</p><table class="wt"><tr><td>出牌</td><td>你、建設、進取出「借」，穩健出「不借」。</td></tr><tr><td>行動</td><td>你借 10 元蓋公寓，公寓那一格放你的顏色，下面疊 1 顆紅籌碼。建設和進取都借錢蓋了一棟。穩健打工，拿 1 元。城市庫有 29 元。</td></tr><tr><td>房價</td><td>三個人借，房價升到 14 元，危機加 2，達到 5 級。</td></tr><tr><td>擲骰子</td><td>擲到 7 和 11，沒有紅牌，不必結帳。</td></tr><tr><td>崩盤卡</td><td>14 元是新高，翻一張，卡上寫 13 張。全城 3 張債，財赤 3 張，沒事。</td></tr><tr><td>第二輪</td><td>擲到 4，是紅牌，先結帳：公寓看房價，14 元收 4 元。利息尺在 1 元，你有 1 張債，付 1 元利息。之後先拿紅牌，危機退 1 級。</td></tr></table>\n${atHome() ? '<button class="gob" data-go="1">入局，程式邊玩邊教</button>' : '<div class="mt2" role="group" aria-label="局內提示"><button data-co="1" aria-pressed="${coach}">局內提示：開</button><button data-co="0" aria-pressed="${!coach}">關</button></div><div class="mt2" role="group" aria-label="教學展開"><button data-te="1" aria-pressed="${TE}">教學：全部展開</button><button data-te="0" aria-pressed="${!TE}">教學：全部收起</button></div>'}`;
 });
 // 桌布。st 係枱面狀態：局內由 mtS() 即時砌，盒裝內容用一局真實例子 MEX
  const MEX = { e: 1, t: "存量", w: 1, wt: "氾濫", liq: true, bc: 6, bl: 16, price: 7, pm: 7, k: 4, red: 1, slots: 16, un: 0, tre: 26, cd: 2, hole: 15, rt: 2, ic: 4, il: 14,
  disp: [], b: [ [ [ "工廠", 0 ], [ "倉庫", 0 ], [ "電廠", 0 ] ], [ [ "商場", 1 ], [ "電廠", 1 ], [ "錢莊", 2 ], [ "工廠", 2 ], [ "商場", 5 ], [ "醫院", 0 ] ], [ [ "錢莊", 0 ], [ "公寓", 0 ], [ "工廠", 0 ] ], [ [ "農場", 0 ], [ "農場", 2 ], [ "電廠", 0 ] ] ],
  pub: [ "倉庫" ], gu: false, bu: false, adv: 1, dm: "", pool: "盒子",
  rt8: { 工廠: 5, 公寓: 7, 商場: 5, 農場: 4, 錢莊: 7, 醫院: 3, 倉庫: 5, 電廠: 7 },
  ps: [ { n: "黃", c: 0, bo: 1 }, { n: "藍", c: 1, bo: 0 }, { n: "紅", c: 2, bo: 1 }, { n: "紫", c: 3, bo: 0 } ] };
 const mxC = st => {
  if (st.cells) return st.cells;
  const C = {};
  st.b.forEach((L, p) => L.forEach(([n, k]) => (C[n] = C[n] || []).push([ COL[st.ps[p].c], k ])));
  st.pub.forEach(n => (C[n] = C[n] || []).push([ PUB, 0 ]));
  return C;
 };
 // 打橫睇嘅一疊籌碼：物主嗰粒喺最頂，下面一粒紅籌碼就係一張債。疊得高就畫薄啲，粒數照足
  const stack = (cx, by, top, k) => {
  const H = Math.min(4.6, 24.5 / (k || 1));
  let s = '', yy = by;
  const cp = (c, h, w) => {
   yy -= h;
   const e = Math.min(2.6, h + .6);
   s += `<path d="M${cx - 9.5} ${yy.toFixed(2)}v${h.toFixed(2)}a9.5 ${e} 0 0 0 19 0v-${h.toFixed(2)}z" fill="${c}" stroke="#1b1a17" stroke-width="${w}"/><ellipse cx="${cx}" cy="${yy.toFixed(2)}" rx="9.5" ry="${e}" fill="${c}" stroke="#1b1a17" stroke-width="${w}"/>`;
  };
  for (let i = 0; i < k; i++) cp(k > 8 && i % 2 ? '#ff8a7c' : '#f0331f', H, k > 8 ? .35 : .8);
  cp(top, 7.5, .8);
  return s + (k ? `<text x="${cx}" y="${(yy - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700">${k}</text>` : '');
 };
 const LN19 = TR.map(v => Math.max(1, Math.ceil(v / 10))), GA19 = { 公寓: [ 2, 2, 4, 4, 5, 5, 7, 7, 10, 10, 14, 14 ] };
 const MDY = 421, mxw = (s, a = '') => `<div class="mw"><div class="mxb"><button data-mx="0" aria-pressed="true">左半邊：牌、房子</button><button data-mx="1" aria-pressed="false">右半邊：尺、城市</button></div><div class="mx"><div class="mxi">${s}<i></i><i></i></div></div>${a}</div>`, mxS = (e, k, b) => {
  const x = e.querySelector('.mx');
  x && x.scrollTo({ left: k * x.scrollWidth / 2, behavior: b && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'auto' });
 };
 document.addEventListener('scroll', e => {
  const x = e.target;
  if (!x.classList || !x.classList.contains('mx')) return;
  const k = +(x.scrollLeft > x.scrollWidth / 4);
  x.parentNode.querySelectorAll('[data-mx]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mx == k));
 }, true);
 document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-mx]');
  if (!b) return;
  e.stopPropagation();
  mxS(b.closest('.mw'), +b.dataset.mx, 1);
 }, true);
 const matSVG = (st, cl = "") => {
  const t = (x, y, s, o = "") => `<text x="${x}" y="${y}" ${o}>${s}</text>`, m = 'text-anchor="middle"', sl = (x, y, w, h, s, s2 = "", f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f || '#0003'}" stroke="#fff" ${f ? '' : 'stroke-dasharray="4 3"'}/>` + t(x + w / 2, y + h / 2 + (s2 !== '' ? -2 : 4), s, m + ' font-weight="700"') + (s2 !== '' ? t(x + w / 2, y + h / 2 + 14, s2, m + ' font-size="11"') : ''), no = (x, y, k) => cl ? '' : `<circle cx="${x}" cy="${y}" r="8" fill="#fff"/>` + t(x, y + 4, k, m + ' fill="#1b1a17" font-size="11" font-weight="700"'), pw = (x, y, c = "#fffdf4") => `<path d="M${x - 6} ${y + 7}h12l-3.500-8a4.500 4.500 0 1 0-5 0z" fill="${c}" stroke="#1b1a17" stroke-width="1.300"/>`, d12 = (x, y, k, c, r = 9) => `<path d="M${[ 0, 1, 2, 3, 4 ].map(i => {
   const a = -Math.PI / 2 + i * Math.PI * .4;
   return (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1);
  }).join('L')}z" fill="${c}" stroke="#1b1a17"/>` + t(x, y + 3.8, k, m + ' font-size="10.5" font-weight="700" fill="#1b1a17"'), d10 = (x, y, k) => `<path d="M${x} ${y - 11}L${x + 8.5} ${y + 2}L${x} ${y + 11}L${x - 8.5} ${y + 2}z" fill="#fffdf4" stroke="#1b1a17"/>` + t(x, y + 5, k, m + ' font-size="12.5" font-weight="700" fill="#1b1a17"');
  const rent = GA19.公寓, now = (n, i) => st && st.rt8 ? st.rt8[n] : null, strip = (x, y, w, L, c) => L.map(([a, k, v]) => `<rect x="${x + a * w}" y="${y}" width="${k * w}" height="15" fill="#2c8a63" stroke="#fff8"/>` + t(x + (a + k / 2) * w, y + 12, v, m + ' font-size="12" font-weight="700"')).join('');
  let h = '';
  const cs = (x, y, a, b, z) => z ? z[1].side ? `<g transform="translate(${x + 25} ${y + 35}) rotate(90) scale(.74) translate(${-x - 25} ${-y - 35})">${cardAt(x, y, 50, z[0], z[1])}</g>` : cardAt(x, y, 50, z[0], z[1]) : sl(x, y, 50, 70, a, b), wk = st && [ '自由', '氾濫', '暴君' ][st.w], ek = st && [ '增量', '存量', '末世' ][st.e], lq = st && (st.liq ? '外資在場' : '外資走了');
  [ [ '時代', '牌', st && [ ek, {
   nm: st.t != ek ? st.t : '',
   z: `f|${ek}|1|${st.t != ek ? st.t : ''}`
  } ] ], [ '世界', '牌', st && [ wk, {
   nm: st.wt != wk ? st.wt : '',
   z: `f|${wk}`
  } ] ], [ '外資', '牌', st && [ lq, {
   z: `f|${lq}`,
   side: st.fu
  } ] ], [ '末世', '擲六面骰', st && SCN[st.dm] && [ st.dm, {
   z: `f|${st.dm}`
  } ] ], [ '崩盤卡', '牌堆', st && [ '崩盤卡', {
   back: 1,
   n: '剩 ' + (24 - st.bc),
   z: 'b|崩盤卡'
  } ] ], [ '崩盤卡', '翻了', st && st.bc && st.bl != null && [ '崩盤卡', {
   bc: 1,
   t: st.bn || E19.BC[st.w][st.bl % 12],
   pop: st.pop,
   sub: st.pop ? '崩盤' : '翻了 ' + st.bc,
   z: `bc|${st.bl}`
  } ] ] ].forEach(([a, b, z], i) => h += cs(12 + i * 57, 34, a, b, z));
  h += no(12, 34, 1);
  h += cs(12, 110, '建築', '牌堆', st && [ '建築', {
   back: 1,
   z: 'b|建築'
  } ]);
  for (let i = 0; i < 4; i++) h += cs(69 + i * 57, 110, '可以蓋', st ? '' : i + 1, st && st.disp[i] && [ st.disp[i], {
   z: `f|${st.disp[i]}`
  } ]);
  h += cs(297, 110, '已蓋', '牌堆', st && [ '已蓋', {
   back: 1,
   z: 'b|已蓋'
  } ]) + no(12, 110, 2);
  const C = st ? mxC(st) : {};
  Object.keys(B).forEach((n, i) => {
   const x = 12 + i % 4 * 84.7, y = 188 + Math.floor(i / 4) * 78, o3 = C[n] || [];
   h += `<rect x="${x}" y="${y}" width="82" height="74" rx="4" fill="#0f4b36" stroke="#fff"/>` + t(x + (i || cl ? 5 : 14), y + 14, n, 'font-weight="700"') + t(x + 78, y + 14, now(n) != null ? `收 ${now(n)} 元` : `看${{ 農場數目: '棟數', 全城樓數: '房子數' }[GNM[n]] || GNM[n]}`, 'text-anchor="end" font-size="11.5"' + (now(n) != null ? ' font-weight="700" fill="#ffd447"' : ''));
   for (let q = 0; q < 3; q++) {
    const cx = x + 3 + q * 25.5, o = o3[q];
    h += `<rect x="${cx}" y="${y + 19}" width="24.500" height="52" rx="3" fill="#fff2" stroke="#fff8"/>` + (o ? stack(cx + 12.2, y + 66, o[0], o[1]) : t(cx + 12.2, y + 49, n == '農場' ? '收' + [ 6, 4, 2 ][q] : q + 1, m + ` font-size="${n == '農場' ? 11 : 12}" fill="#fffc"`));
   }
  });
  h += no(14, 190, 3);
  const y0 = 362, cw = 24.5, x0 = 54;
  const RW = [ TR, LN19, TR.map((v, i) => 10 * LN19[i] - v), FE19, ML19, rent ], py = cl == 'bk' ? 13.2 : 15.6, yb = 5 * py + 1;
  h += [ '房價', '借幾張', '找回', '生活費', '物價', '公寓租' ].map((s, j) => t(x0 - 4, y0 + py - 2.6 + j * py, s, (s.length > 2 ? 'textLength="38" lengthAdjust="spacingAndGlyphs" ' : '') + 'text-anchor="end" font-size="12"')).join('');
  TR.forEach((v, i) => {
   h += `<rect x="${x0 + i * cw}" y="${y0}" width="${cw}" height="${yb}" fill="${i < 3 ? '#fff2' : '#d92b1c55'}" stroke="#fff8"/><rect x="${x0 + i * cw}" y="${y0 + yb}" width="${cw}" height="${py - .6}" fill="#2c8a63" stroke="#fff8"/>` + RW.map((L, j) => t(x0 + cw * (i + .5), y0 + py - 2.6 + j * py + (j == 5 ? .8 : 0), L[i], m + (j && j < 5 ? ' font-size="12"' : ' font-weight="700" font-size="12.5"'))).join('');
  });
  h += no(12, 360, 4);
  if (st) {
   const X = i => x0 + cw * (i + .5), q = st.pm != null && st.pm >= st.price;
   h += `<rect x="${x0 + st.price * cw}" y="${y0}" width="${cw}" height="${6 * py}" fill="none" stroke="#ffd447" stroke-width="3"/>` + (q ? pw(X(st.pm) + (st.pm == st.price ? 8 : 0), y0 - 8) : '') + d12(X(st.price) - (q && st.pm == st.price ? 5 : 0), y0 - 8, st.price + 1, '#ffd447');
  }
  const hL = h, W2 = cl != 'bk';
  W2 && (h = '');
  const y1 = 460;
  h += t(12, y1 - 5, '危機尺', 'font-size="12"') + t(310, y1 - 5, cl ? '' : '增量由 3 起，存量由 4 起', 'text-anchor="end" font-size="11"') + strip(12, y1 + 22, 17.5, [ [ 0, 3, '醫院 2' ], [ 3, 2, 3 ], [ 5, 2, 5 ], [ 7, 2, 7 ], [ 9, 8, 9 ] ]);
  for (let i = 0; i < 17; i++) h += `<rect x="${12 + i * 17.5}" y="${y1}" width="17.5" height="22" fill="${i == 2 ? '#2c8a63' : i == 3 ? '#c9701f' : '#fff2'}" stroke="#fff8"/>` + (st && st.k == i + 1 ? pw(12 + 17.5 * (i + .5), y1 + 12) : t(12 + 17.5 * (i + .5), y1 + 15, i + 1, m + ' font-size="12"'));
  h += no(58, y1 - 9, 5);
  const go = (x, y, s, f, c, off) => `<g class="cz" data-cz="tk|${s}"${off ? ' opacity=".35"' : ''}><circle cx="${x}" cy="${y}" r="10" fill="${f}" stroke="#fff"/>${t(x, y + 4, s, m + ` font-size="11" fill="${c}" font-weight="700"`)}</g>`;
  h += go(325, y1 - 2, '金', '#e0a812', '#1b1a17', st && st.gu) + go(339, y1 + 14, '災', '#4b4a5c', '#fff', st && st.bu);
  const y2 = 517, bt = st ? Object.values(C).flat().filter(Boolean).length : 0, w2 = 13.44;
  h += t(12, y2 - 5, '全城樓數', 'font-size="12"') + t(348, y2 - 5, st ? `最多 ${st.slots} 棟` : '蓋一棟，行一格', 'text-anchor="end" font-size="11"') + strip(12, y2 + 22, w2, [ [ 0, 5, '電廠 3' ], [ 5, 4, 5 ], [ 9, 4, 6 ], [ 13, 4, 7 ], [ 17, 4, 8 ], [ 21, 4, 9 ] ]);
  for (let i = 0; i < 25; i++) h += `<rect x="${12 + i * w2}" y="${y2}" width="${w2}" height="22" fill="${st && i > st.slots ? '#0006' : i % 4 == 0 ? '#fff5' : '#fff2'}" stroke="#fff8"/>` + (st && bt == i ? pw(12 + w2 * (i + .5), y2 + 12) : t(12 + w2 * (i + .5), y2 + 15, i, m + ' font-size="11"'));
  h += no(70, y2 - 9, 6);
  const y3 = 576, d3 = v => st ? String(Math.min(999, v)).padStart(3, '0') : '000', hd = d3(st && st.hole), cb = d3(st && st.cd);
  const rd = st ? Math.min(3, st.red) : 0;
  h += `<rect x="12" y="${y3}" width="44.300" height="62" rx="4" fill="#0f4b36" stroke="#fff" stroke-dasharray="4 3"/>` + (rd ? '' : [ '沒有紅牌', '商場 8', '倉庫 2' ].map((z, j) => t(34, y3 + 18 + j * 17, z, m + ` font-size="${j ? 12 : 11}"${j ? ' font-weight="700"' : ''}`)).join(''));
  for (let i = 0; i < 3; i++) h += i < rd ? cardAt(24 + i * 14.5, y3, 44.3, '紅牌', { no: i + 1, z: `f|紅牌|${i + 1}` }) : '';
  rd < 3 && st && (h += t(rd ? 85 : 80, y3 + 28, `紅牌`, m + ' font-size="12" opacity="' + (rd == 2 ? 0 : 1) + '"') + t(rd ? 85 : 80, y3 + 44, `${rd}/3`, m + ' font-size="12" opacity="' + (rd == 2 ? 0 : 1) + '"'));
  h += t(12, y3 - 5, st ? '紅牌，夠 3 張轉' : '3 張紅牌位', 'font-size="11.5" font-weight="700" fill="#ffd447"');
  h += no(12, y3, 8) + sl(107, y3, 64, 62, '城市庫', st ? st.tre + ' 元' : '放鈔票', '#0f4b36') + no(107, y3, 9) + `<rect x="176" y="${y3}" width="58" height="62" rx="4" fill="#1b1a17" stroke="#fff"/>` + t(205, y3 + 17, '城市債', m + ' font-weight="700"') + [ 0, 1, 2 ].map(i => d10(188 + i * 17, y3 + 40, cb[i])).join('') + no(176, y3, 10) + `<rect x="239" y="${y3}" width="62" height="62" rx="4" fill="#1b1a17" stroke="#fff"/>` + t(270, y3 + 17, '財赤', m + ' font-weight="700"') + [ 0, 1, 2 ].map(i => d10(252 + i * 18, y3 + 40, hd[i])).join('') + no(239, y3, 11) + sl(306, y3, 42, 62, '私庫', st ? st.pool : '盒子') + no(306, y3, 12);
  const y5 = 657, HX = [ [ '0 起', 2 ], [ 3, 3 ], [ 6, 5 ], [ 10, 7 ], [ 20, 9 ], [ 40, 11 ] ], hi5 = st ? HX.reduce((a, z, i) => st.hole >= (i ? z[0] : 0) ? i : a, 0) : -1;
  h += t(12, y5 - 5, '財赤達到', 'font-size="12"') + HX.map(([a, v], i) => `<rect x="${12 + i * 33}" y="${y5}" width="33" height="17" fill="#fff2" stroke="${i == hi5 ? '#ffd447' : '#fff8'}"/>` + t(28.5 + i * 33, y5 + 13, a, m + ' font-size="12"') + strip(12 + i * 33, y5 + 17, 33, [ [ 0, 1, i ? v : '錢莊 ' + v ] ])).join('');
  h += t(224, y5 - 5, '動亂', 'font-size="12"');
  for (let i = 0; i < 9; i++) h += `<rect x="${224 + i * 13.8}" y="${y5}" width="13.8" height="22" fill="${i ? '#b3261a66' : '#fff2'}" stroke="#fff8"/>` + (st && Math.min(8, st.un) == i ? pw(224 + 13.8 * (i + .5), y5 + 12) : t(224 + 13.8 * (i + .5), y5 + 15, i, m + ' font-size="11"'));
  h += no(260, y5 - 9, 7);
  const y6 = 706, c6 = 44, TY6 = E19.TY;
  h += t(12, y6 - 5, '暴政尺', 'font-size="12"') + TY6.map((z, i) => `<rect x="${12 + i * c6}" y="${y6}" width="${c6}" height="84" fill="${[ '#fff2', '#b3261a44', '#b3261a88', '#b3261acc' ][i]}" stroke="${st && st.lv === i ? '#ffd447' : '#fff8'}" stroke-width="${st && st.lv === i ? 3 : 1}"/>` + t(12 + c6 * (i + .5), y6 + 18, `${i + 1} 級`, m + ' font-size="13" font-weight="700"') + t(12 + c6 * (i + .5), y6 + 38, `交 ${z.tx} 元`, m + ' font-size="12"') + (z.a || z.r ? t(12 + c6 * (i + .5), y6 + 57, z.a ? '每人' : '房子最多', m + ' font-size="10.5"') + t(12 + c6 * (i + .5), y6 + 74, `抄 ${z.a || z.r} 棟`, m + ' font-size="12" font-weight="700"') : t(12 + c6 * (i + .5), y6 + 66, '不抄房子', m + ' font-size="10.5"'))).join('') + t(100, y6 - 5, '每級城市債 +1', 'font-size="11"');
  const RTS = st ? [ st.ps.length ] : [ 4, 3 ], rh = st ? 21 : 12, rf = st ? 14 : 10;
  h += t(192, y6 - 5, '反抗，兩顆都要', 'font-size="12"') + (st ? '' : t(348, y6 - 5, '四人/三人', 'text-anchor="end" font-size="11"'));
  {
   const L4 = E19.RT[RTS[0]], xl = st ? 42 : 34, w6 = (156 - xl) / L4[0].length, row = (q, y, a, L, on) => `<rect x="192" y="${y}" width="156" height="21" fill="${q % 2 ? '#fff1' : '#fff3'}" stroke="#fff6"/>` + t(195, y + 15, a, `font-size="${st ? 11.5 : 10}"`) + L.map((s, i) => t(192 + xl + w6 * (i + .5), y + 15.500, s, m + ` font-size="${q ? rf : 12}"${q ? ' font-weight="700"' : ''}`)).join('') + (on ? `<rect x="192" y="${y}" width="156" height="21" fill="none" stroke="#ffd447" stroke-width="3"/>` : '');
   const pv = v => v < 20 ? v + '+' : v;
   h += row(0, y6, '', L4[0].map((_, i) => i + 1 + ' 人')) + [ 0, 1, 2 ].map(f => row(f + 1, y6 + 21 * (f + 1), `敗 ${f} 次`, L4[f].map((v, i) => st ? pv(v) : i && i < 3 ? `${v}/${E19.RT[3][f][i]}` : pv(v)), st && st.fc === f)).join('');
  }
  h += no(60, y6 - 9, 14);
  const y7 = 814, w7 = 24.8, q7 = 15.5;
  h += t(62, y7 - 5, '利息尺：看棋子那一行，城市最多照 2 元', 'font-size="12"') + no(12, y7 - 9, 15) + (st && st.ic != null ? cardAt(12, y7, 44.3, '景氣卡', { ic: st.ic, w: st.w, e: Math.min(1, st.e), z: `ic|${st.ic}` }) + t(34, y7 + 78, '牌堆', m + ' font-size="12"') + t(34, y7 + 94, `剩 ${st.il}`, m + ' font-size="13" font-weight="700"') : sl(12, y7, 44.3, 62, '景氣', '牌堆', '#0f4b36')) + t(81, y7 + 11.5, '幾張', m + ' font-size="12"') + [ ...Array(10) ].map((_, i) => t(100 + w7 * (i + .5), y7 + 11.5, i + 1, m + ' font-size="12"')).join('') + [ 0, 1, 2, 3, 4, 5, 6 ].map(v => { const yy = y7 + q7 * (v + 1), on = st && st.rt === v; return `<rect x="62" y="${yy}" width="286" height="${q7}" fill="${on ? '#ffd44755' : v % 2 ? '#fff1' : '#fff3'}" stroke="#fff6"/>` + t(on ? 88 : 81, yy + 12, `${v} 元`, m + ' font-size="12" font-weight="700"') + [ ...Array(10) ].map((_, i) => t(100 + w7 * (i + .5), yy + 12, v * (i + 1), m + ` font-size="12"${on ? ' font-weight="700"' : ''}`)).join('') + (on ? `<rect x="62" y="${yy}" width="286" height="${q7}" fill="none" stroke="#ffd447" stroke-width="2.500"/>` + pw(69, yy + 8) : ''); }).join('');
  const y4 = W2 ? 480 : 956, P = st ? st.ps : [ 0, 1, 2, 3 ].map(i => ({
   n: [ '黃', '藍', '紅', '紫' ][i],
   c: i
  })), pw4 = 60;
  const mg9 = [ '第幾個走', '城市債加' ].map((z, j) => t(12, y4 + 14 + j * 19, z, 'font-size="13"')).join('') + E19.XD.slice(0, P.length).map((v, i) => `<rect x="${88 + i * (pw4 + 5)}" y="${y4}" width="${pw4}" height="40" rx="4" fill="#b3261a55" stroke="${st && st.gn === i ? '#ffd447' : '#fff8'}" stroke-width="${st && st.gn === i ? 3 : 1}"/>` + t(88 + i * (pw4 + 5) + pw4 / 2, y4 + 15, i + 1, m + ' font-size="13"') + t(88 + i * (pw4 + 5) + pw4 / 2, y4 + 33, `${v} 張`, m + ' font-size="14" font-weight="700"')).join('') + no(74, y4 + 10, 13);
  W2 || (h += mg9);
  const H = W2 ? 528 : 1006, WW = W2 ? 720 : 360;
  W2 && (h = hL + mg9 + `<path d="M360 12V${H - 12}" stroke="#ffd447" stroke-dasharray="2 6" opacity=".7"/><g transform="translate(360,${-MDY})">${h}</g>`);
  return `<svg class="mat ${cl}" viewBox="0 0 ${WW} ${H}" role="img" aria-label="桌布${st ? `：${st.t}，房價 ${TR[st.price]} 元，危機 ${st.k} 級，紅牌 ${Math.min(3, st.red)} 張，城市庫 ${st.tre} 元，城市債 ${st.cd} 張，財赤 ${st.hole} 張，利率 ${st.rt} 元` : '，十五個位置'}"><rect width="${WW}" height="${H}" rx="8" fill="#17513d"/><rect x="4" y="4" width="${WW - 8}" height="${H - 8}" rx="6" fill="none" stroke="#ffd447" stroke-width="1.5"/><g fill="#fff" font-size="13" font-family="'Noto Sans TC','Noto Sans CJK TC',sans-serif">${t(180, 24, '景氣遁環', 'text-anchor="middle" font-size="17" font-weight="900" fill="#ffd447"')}${cl == 'lv' ? t(346, 23, '點看全圖', 'text-anchor="end" font-size="11"') : ''}${h}</g></svg>`;
 };
 const lg5 = st => {
  const C = Object.values(mxC(st)).flat(), q = c => C.filter(x => x && x[0] == c).length;
  return `<ul class="lg5">${st.ps.map(p => `<li><i style="background:${COL[p.c]}"></i>${p.n}，${q(COL[p.c])} 棟</li>`).join('')}<li><i style="background:${PUB}"></i>外資，${q(PUB)} 棟</li></ul>`;
 };
 const chipK = () => "<ul class=\"lg5 ck\"><li><i style=\"background:#f0331f\"></i>一顆紅籌碼就是一張債，10 元</li></ul>";
 const matEx = () => mxw(matSVG(MEX)) + lg5(MEX) + chipK() + "<p>例子：氾濫世界，存量，房價 56 元，紅牌 1 張。籌碼是從側面看：最上面那顆是屋主，下面紅色是債，一顆一張，一張 10 元。</p><ul><li>黃色數字是現在每棟收多少。公寓看房價，56 元收 7 元。全城有 2 棟農場，每棟收 4 元。</li><li>藍有 6 棟房子，欠 11 張債。利息尺棋子在 2 元，10 張是 20 元，再加 1 張 2 元，一共付 22 元。</li><li>財赤：房貸 13 張，城市債 2 張，一共 15 張，三顆骰子就是 015。錢莊看財赤，過了 10 張，收 7 元。</li></ul>";
 let MC = {};
 const cellsOf = () => {
  MC.g !== G && (MC = {
   g: G,
   c: {}
  });
  const L = [ ...G.ps.flatMap(p => p.b.map(x => [ x, col(p.i), x.k ])), ...G.pub.map(x => [ x, PUB, 0 ]) ], o = {};
  for (const n of Object.keys(B)) {
   const a = MC.c[n] = MC.c[n] || [ null, null, null ], me = L.filter(z => z[0].n == n);
   a.forEach((x, i) => {
    x && !me.some(z => z[0] === x) && (a[i] = null);
   });
   for (const z of me) if (!a.includes(z[0])) {
    const i = a.indexOf(null);
    a[i < 0 ? a.length : i] = z[0];
   }
   o[n] = a.map(x => x ? me.find(z => z[0] === x).slice(1) : null);
  }
  return o;
 };
 const mtS = (v, ow, HF) => {
  const E = v.e > 1 ? 2 : v.e, C = G.crisis;
  return {
   e: E,
   t: HF ? '半場' : [ '增量', '存量', v.e == 4 ? '冬天' : '末世' ][E],
   w: ow,
   wt: XX() && !HF ? '極氾濫' : [ '自由', '氾濫', '暴君' ][ow],
   liq: G.liquid(),
   dm: E == 2 && C && G.w != 1 ? kn(G.inf) : '',
   fu: G.liquid() && !G.fok(),
   rt8: E == 2 ? null : Object.fromEntries(Object.keys(B).map(n => [ n, G.inc(n) ])),
   bc: 24 - G.xn(),
   bl: (L => L ? L.id : null)(G.ch.filter(e => e.k == 'bc').pop()),
   pop: !!G.pop,
   bn: (L => L && L.n)(G.ch.filter(e => e.k == 'bc').pop()),
   price: G.price,
   pm: G.pm,
   k: G.k,
   red: G.red,
   slots: G.slots,
   un: G.un || 0,
   lv: ow == 2 && E == 1 && !G.free ? G.lv : null,
   fc: ow == 2 && E == 1 && !G.free ? Math.min(2, G.fc) : null,
   tre: G.tre,
   rt: G.rate(),
   ic: G.icl ? G.icl.i : null,
   il: (G.icd || []).length,
   cd: G.debtN(),
   hole: G.hole(),
   disp: E < 2 && G.size() < G.slots ? G.disp.slice() : [],
   gu: G.gu,
   bu: G.bu,
   pool: ow == 2 ? '有錢' : '盒子',
   gn: GN(),
   cells: cellsOf(),
   pub: [],
   ps: G.ps.map(p => ({
    n: p.name,
    c: cfg.col[p.i],
    bo: p.bo
   })),
   mi: cfg.me,
   me: G.ps[cfg.me].gone ? null : G.ps[cfg.me].c
  };
 };
 const gKit = () => withG(() => {
  const dot = (c, s, k) => `<li><i class="ct" style="background:${c[0]};color:${c[1] || '#1b1a17'}">${s}</i><span>${k}</span></li>`;
  return `<p>一盒齊全，三至四人玩，不用電腦，也不用主持人。</p>\n<table class="box"><tr><th>紙牌</th><td><b>100</b> 張</td></tr><tr><th>流程手冊</th><td><b>15</b> 本，每人持有一本</td></tr><tr><th>骰子</th><td><b>10</b> 顆</td></tr><tr><th>棋子</th><td><b>7</b> 顆</td></tr><tr><th>籌碼</th><td><b>346</b> 顆</td></tr><tr><th>鈔票</th><td><b>170</b> 張</td></tr><tr><th>桌布</th><td><b>1</b> 張，90 × 62 厘米，打橫，中間對摺</td></tr><tr><th>其他</th><td>有蓋的盒子 1 個<br>成績紙 1 疊<br>對照冊 1 本</td></tr></table>\n<h4>紙牌，100 張</h4><table class="box q"><tr><th>建築牌</th><td>24</td><td>八種，每種 3 張</td></tr><tr><th>崩盤卡</th><td>24</td><td>十二種數字，每種 2 張</td></tr><tr><th>表態牌</th><td>8</td><td>每人「借」和「不借」各 1 張，反抗也用它</td></tr><tr><th>末世牌</th><td>2</td><td>收縮、通膨各 1 張，擲完骰翻出對應那張</td></tr><tr><th>身份牌</th><td>4</td><td>每人 1 張，一面「在城裡」，一面「已移民」</td></tr><tr><th>行動順序牌</th><td>4</td><td>1 至 4，三人玩就收起 4</td></tr><tr><th>時代牌</th><td>3</td><td>增量、存量、末世</td></tr><tr><th>世界牌</th><td>3</td><td>自由、氾濫、暴君</td></tr><tr><th>景氣卡</th><td>24</td><td>一張印完三個世界，增量存量各一格，每格寫著利率和房價怎麼動。每輪翻一張</td></tr><tr><th>紅牌</th><td>3</td><td>編號 1 至 3，順次序放上去。最面那張寫著商場和倉庫收多少</td></tr><tr><th>外資牌</th><td>1</td><td>一面在場，一面走了。這一輪收了房子就打橫放</td></tr></table>\n<p class="cap">建築牌，每款有 1、2、3 號各一張，對應桌布上的格子。每款看一把尺，牌上寫好什麼時候收多少，不用算。</p><div class="kg">${Object.keys(B).map((n, i) => cb(`f|${n}|${i % 3 + 1}`)).join('')}</div>\n<p class="cap">崩盤卡，每張都有一句房市上漲時人人會說的話。下面三個數字，是財赤達到多少張就崩盤。</p><div class="kg">${[ 0, 5, 11 ].map(i => cb('bc|' + i)).join('')}</div><details class="ch"><summary>看全部 24 張崩盤卡</summary><div class="kg">${SAY.map((_, i) => cb('bc|' + i)).join('')}</div></details>\n<p class="cap">景氣卡。每輪翻一張，看自己世界那一行，利息尺和房價尺一起動</p><div class="kg">${[ 4, 13, 14 ].map(i => cb('ic|' + i)).join('')}</div>${ICTB()}${PCTB()}<details class="ch"><summary>看全部 24 張景氣卡</summary><div class="kg">${E19.IC.map((_, i) => cb('ic|' + i)).join('')}</div></details>\n<p class="cap">三張紅牌。滿 3 張就進入下一個時代</p><div class="kg">${[ 'f|紅牌|1', 'f|紅牌|2', 'f|紅牌|3' ].map(k => cb(k)).join('')}</div>\n<p class="cap">時代、世界、末世、外資、表態</p><div class="kg">${[ '增量', '存量', '末世', '自由', '氾濫', '暴君', '收縮', '通膨', '外資在場', '外資走了', '借', '不借' ].map(k => cb('f|' + k)).join('')}</div>\n<p class="cap">行動順序牌，放在自己面前，不用換位置</p><div class="ocs">${[ 1, 2, 3, 4 ].map(i => `<i><b>${i}</b><small>行動順序</small></i>`).join('')}</div>\n<p class="cap">牌背，要蓋著放的三疊</p><div class="kg">${[ '建築', '崩盤卡', '景氣卡' ].map(k => cb('b|' + k)).join('')}</div>\n<h4>流程手冊，15 本</h4><p>A6 大小，105 × 148 毫米。每人手上只有一本，就是擲到的那個世界。邊玩邊翻，不必事先看完。</p><table class="box q"><tr><th>開局</th><td>1 份</td><td>${PGN(0)} 頁。看背景，擺桌子，擲世界，馬上開始</td></tr><tr><th>自由</th><td>4 本</td><td>${PGN(1)} 頁，每人一本</td></tr><tr><th>氾濫</th><td>4 本</td><td>${PGN(2)} 頁，每人一本</td></tr><tr><th>暴君</th><td>4 本</td><td>${PGN(3)} 頁，每人一本</td></tr><tr><th>結算</th><td>1 份</td><td>${PGN(4)} 頁。玩完先打開</td></tr><tr><th>長局</th><td>1 份</td><td>${PGN(5)} 頁。玩長局先用</td></tr></table><button class="gob" data-gk="f">翻開流程手冊</button>\n<h4>骰子，10 顆</h4><ul class="di"><li>${d20(8, 'W')}${d20(4, 'R')}<span><b>二十面，2 顆。</b>每輪一起擲，看會不會拿到紅牌。反抗暴君也用它。</span></li><li>${die(6, 5, 'sh')}<span><b>六面，1 顆。</b>定世界、緊縮、末世、地下錢莊。</span></li><li>${die(12, 3)}<span><b>十二面，1 顆。</b>不用擲，在房價尺上移動，順便轉面。3 代表第三級，10 元。</span></li><li><span class="d3"><i>0</i><i>4</i><i>2</i></span><span><b>十面，6 顆。</b>不用擲，三顆排出城市債，三顆排出財赤：百位、十位、個位。042 就是 42 張。</span></li></ul>\n<h4>棋子和籌碼</h4><ul class="tkl">${dot([ '#fffdf4' ], '7', '<b>棋子，7 顆。</b>危機、全城樓數、動亂、暴政尺、反抗表、房價新高、利息尺各一顆。')}<li><span class="c5">${[ ...COL, PUB ].map(c => `<i class="ct" style="background:${c}">30</i>`).join('')}</span></li><li><span><b>屋主籌碼，150 顆。</b>四個玩家各一種顏色，灰色是外資，每種顏色 30 顆。放在建築格，就知道誰有幾棟。屋主那顆永遠疊在最上面。</span></li>${dot([ '#f0331f', '#fff' ], '150', '<b>債籌碼，150 顆。</b>一顆就是一張債，10 元。借幾張，就在那一棟的屋主籌碼下面疊幾顆；還一張，拿走一顆。')}${dot([ '#8d1a10', '#fff' ], '40', '<b>五張債籌碼，40 顆。</b>一顆代替 5 顆紅籌碼，50 元。房價高、借得多才用。')}${dot([ '#4b4a5c', '#fff' ], '4', '<b>破產籌碼，4 顆。</b>一面是破過產，一面是負資產。破過產那面，下個週期增量第一輪不能借；留到第二次末世，因為要數有多少人。')}${dot([ '#e0a812' ], '2', '<b>金籌碼、災籌碼，各 1 顆。</b>讓大家知道，這個時代的牛市和天災出過了沒有。')}</ul>\n<div class="tk2">${TKT('金')}${TKT('災')}<p>${TKN}</p></div>\n<p>為什麼要 30 顆：全城最多 24 塊地，就算一個人擁有全部 24 棟，還有 6 顆備用。</p>\n<h4>鈔票，170 張</h4><div class="nt5">${[ [ 1, 50 ], [ 5, 25 ], [ 10, 50 ], [ 50, 15 ], [ 100, 20 ], [ 500, 10 ] ].map(([v, q], i) => `<span class="n${i}"><b>${v} 元</b>${q} 張</span>`).join('')}</div><p>夠不夠用，是測試過的：電腦對玩 9,000 局，標準局和長局，從來沒有不夠找零。長局的氾濫世界金額會很大，用紙寫下來就行。</p>\n<h4>桌布</h4><div class="mt2" role="group" aria-label="桌布"><button data-mt="1" aria-pressed="true">玩到一半</button><button data-mt="0" aria-pressed="false">空桌</button></div><div id="mtb">${matEx()}</div><p>左半邊是 1 至 4 和 13，右半邊是其餘。</p><ol class="ml"><li>時代、世界、外資、末世，以及崩盤卡疊</li><li>建築牌堆，翻開 4 張讓大家選。蓋了的那張放到「已蓋」，再補一張</li><li><b>建築格：</b>八種房子，每種 3 格，剛剛好 24 塊地。誰蓋的就放誰的顏色</li><li>房價尺，十二面骰放在這裡。最下面一行是公寓的租。紅色那幾級，創新高就要翻崩盤卡</li><li>危機尺，最下面一行是醫院的租。旁邊放金籌碼和災籌碼。遊戲中點一下籌碼，就會看到說明</li><li>全城樓數，蓋一棟，前進一格。最下面一行是電廠的租</li><li>動亂，暴君用</li><li>紅牌位，夠 3 張轉時代。商場和倉庫的租，看最面那張紅牌；沒有紅牌就看桌布印那兩個數</li><li>城市庫，放鈔票</li><li>城市債，三顆十面骰</li><li>財赤，三顆十面骰。下面那行是錢莊的租</li><li>私庫，暴君用，放在盒子裡，不讓人看</li><li><b>移民表：</b>有人移民，數一數他是這個週期第幾個走，照表加城市債</li><li>暴政尺和反抗表，暴君用。暴政尺棋子在哪一格就照那一格做；反抗表棋子由「敗 0 次」起，每失敗一次往下一行。寫著兩個數的格，左邊四人局，右邊三人局。每借 1 張債，在私庫的蓋子上放 1 顆紅籌碼，記住這個存量偷借了多少</li><li>利息尺和景氣卡疊。翻了牌，房價尺照動，棋子移到新利率那一行，橫著看就知道幾張債付多少元；超過 10 張就分開看，例如 23 張 ＝ 10 張、10 張、3 張。城市債一樣，但最多照 2 元那一行</li></ol>\n<h4>建築格怎麼用</h4><ul><li><b>蓋房：</b>牌上寫幾號，就在那一格放一顆自己顏色的籌碼。借了錢，就在自己那顆下面疊上同樣張數的債籌碼。</li><li><b>賣給對手：</b>拿走自己那顆，換成他的。舊債要先還清，新債另外放。</li><li><b>賣給外資，或者被銀行收走：</b>換灰色。</li><li><b>天災、暴動毀掉房子：</b>把「已蓋」那一疊洗勻，抽一張，抽中幾號就毀掉哪一格。抽到灰色就再抽。全城樓數退一格。</li><li><b>結帳：</b>逐種房子叫租金。看那把尺的棋子在哪一格，下面那行就是每棟收多少。</li><li><b>新週期：</b>灰色全部收走，沒有人擁有的牌洗回建築牌堆。</li></ul>\n<h4>房價尺六行怎麼看</h4><table class="wt"><tr><td>房價</td><td>蓋、買、賣一棟房子要多少錢。</td></tr><tr><td>借幾張</td><td>借錢蓋房或者買房，就是借這麼多張，每張 10 元。</td></tr><tr><td>找回</td><td>借了之後，銀行找回你多少元。</td></tr><tr><td>生活費</td><td>存量結帳，每人付多少元。</td></tr><tr><td>物價</td><td>加租的時候，房子數乘它。</td></tr><tr><td>公寓租</td><td>每棟公寓收多少元。</td></tr></table><p>例如骰子在 14 元：蓋一棟要 14 元，銀行借 2 張，也就是 20 元，找回 6 元給你。不必自己出錢也蓋得起，但你那顆下面就墊住 2 顆紅籌碼。達到 40 元，就墊住 4 顆。房價愈高，借得愈盡。</p><p>自己面前只放鈔票、表態牌、身份牌和手冊。銀行的錢留在盒子裡，誰方便誰拿，不用專人當銀行。</p>\n<h4>開局怎麼擺</h4><ol><li>每人選一種顏色，拿走全部那 30 顆籌碼，再拿 10 元、「借」和「不借」各 1 張、身份牌 1 張。灰色留給外資。</li><li>時代牌翻「增量」。外資牌翻「在場」。金、災籌碼正面向上。</li><li>十二面骰轉到 3，放在 10 元。新高棋子也放在 10 元。</li><li>危機放在 3 級。全城樓數放 0。第一個週期全城最多蓋 16 棟，三人 12 棟。景氣卡洗勻，蓋著放在利息尺旁邊；棋子放 1 元，暴君放 2 元。紅牌放在一邊。</li><li>建築牌洗勻，翻 4 張。崩盤卡洗勻，蓋著放。末世牌放在一邊。</li><li>擲六面骰定世界，翻世界牌，每人拿那個世界的手冊。暴君的動亂從 1 開始，其他從 0 開始；暴政尺入存量先放第 1 級，反抗表放敗 0 次。城市債和財赤都排成 000。</li><li>人人擲一次六面骰，由大到小，拿行動順序牌 1 至 4。一樣大就再擲。</li></ol>\n<h4>成績紙寫什麼</h4><table class="g9"><tr><th></th><th>增量完結</th><th>崩盤前</th><th>末世前</th><th>養老金</th><th>海外資金</th><th>恩人分</th></tr>${[ '甲', '乙', '丙', ...pref.n > 3 ? [ '丁' ] : [] ].map(x => `<tr><td>${x}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</table><p>養老金和海外資金寫下來就可以，鈔票交回銀行，因為那些錢不會再在桌面上使用。</p>\n<h4>對照冊有些什麼</h4><p>末世每人份數、全桌成績表、九宮格、空城表、末世前後 81 種形勢。內容和「規則」那一頁一樣。</p>`;
 }, true);
 const guide = k => {
  const f = {
   t: gTut,
   r: gRule,
   f: gFlow,
   k: gKit
  }[k], h = `<div class="gt" role="tablist">${[ [ 't', '教學' ], [ 'r', '規則' ], [ 'f', '流程手冊' ], [ 'k', '盒裝內容' ] ].map(([i, n]) => `<button role="tab" data-gk="${i}" aria-selected="${i == k}">${n}</button>`).join('')}</div><div class="gb">${f()}</div>`;
  $('sheet').hidden && sheet('');
  $('sheet').classList.add('full');
  $('shb').innerHTML = h;
  $('shx').textContent = atHome() ? '回到開始頁' : '回到遊戲';
  $('sheet').firstElementChild.scrollTop = 0;
 };
 $('shb').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.gk) return guide(b.dataset.gk);
  if (b.dataset.te) {
   setTE(b.dataset.te == '1');
   $('shb').querySelectorAll('[data-te]').forEach(x => x.setAttribute('aria-pressed', x.dataset.te == '1' == TE));
   return;
  }
  if (b.dataset.fw) {
   fcw = b.dataset.fw;
   return guide('f');
  }
  if (b.dataset.bk) {
   const v = document.getElementById('bkv'), w = v.firstElementChild.offsetWidth;
   v.scrollTo({
    left: (Math.round(v.scrollLeft / w) + +b.dataset.bk) * w,
    behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'
   });
   return;
  }
  if (b.dataset.o) {
   const o = b.dataset.o == '1';
   $('shb').querySelectorAll('.gb>details').forEach(d => d.open = o);
   b.dataset.o = o ? '0' : '1';
   b.textContent = o ? '全部收起' : '全部打開';
  }
  if (b.dataset.co) {
   coach != (b.dataset.co == '1') && $('tipb').click();
   $('shb').querySelectorAll('[data-co]').forEach(x => x.setAttribute('aria-pressed', x.dataset.co == '1' == coach));
   return;
  }
  if (b.dataset.mt) {
   $('mtb').innerHTML = b.dataset.mt == '1' ? matEx() : mxw(matSVG());
   $('shb').querySelectorAll('[data-mt]').forEach(x => x.setAttribute('aria-pressed', x == b));
  }
  if (b.dataset.go) {
   shut();
   coach = true;
   seen = {};
   $('start').click();
  }
 });
 $('gds').onclick = e => {
  const k = e.target.closest('button')?.dataset.gk;
  k && guide(k);
 };
 const boot = d => {
  const s = load();
  s.pref && (pref = {
   ...pref,
   ...s.pref
  });
  seen = s.seen || {};
  coach = s.coach !== false;
  d?.cfg && d.play ? begin(d.cfg, d.ans) : home();
 };
 window.claude?.hot?.snapshot?.(() => ({
  play: !$('game').hidden && !!G,
  cfg,
  ans
 }));
 window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}