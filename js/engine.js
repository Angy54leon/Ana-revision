'use strict';
/* ====== Moteur d'apprentissage : leçons + exercices + re-test automatique des erreurs ====== */
const DB = { concepts: {}, modules: [], gens: {}, pool: {}, pages: {} };
const KEY = 'anaRev_v1';
let S = load();
function fresh() { return { stats: {}, done: {}, weak: {}, lessonPos: {} }; }
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { return fresh(); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

function concept(id, name, rappel) { DB.concepts[id] = { id, name, rappel }; }
function gen(c, fn) { (DB.gens[c] = DB.gens[c] || []).push(fn); }
function reg(q) {
  if (!DB.concepts[q.c]) console.warn('Concept manquant :', q.c, q);
  (DB.pool[q.c] = DB.pool[q.c] || []).push(q);
}
function addModule(m) {
  m.qs = m.qs || [];
  const mi = DB.modules.length;
  m.qs.forEach((q, i) => { q.id = m.id + '_q' + i; q._m = mi; reg(q); });
  (m.lessons || []).forEach((l, i) => { if (l.check) { l.check.id = m.id + '_l' + i; l.check._m = mi; reg(l.check); } });
  DB.modules.push(m);
}
function page(id, title, html) { DB.pages[id] = { title, html }; }

/* ---------- petits outils ---------- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function fmt(x, d = 2) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).replace('.', ','); }
function fmtS(x, d = 2) { return String(+x.toFixed(d)).replace('.', ','); }
function parseNum(s) { if (s == null) return NaN; s = String(s).trim().replace(/\s/g, '').replace(',', '.').replace('%', ''); return s === '' ? NaN : Number(s); }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- dessins SVG (spectres) ---------- */
function pascal(n) { let r = [1]; for (let i = 0; i < n; i++) { const nr = [1]; for (let j = 1; j < r.length; j++) nr.push(r[j - 1] + r[j]); nr.push(1); r = nr; } return r; }
/* multiplet de n raies (triangle de Pascal) */
function MULT(n, label) {
  const p = pascal(n - 1), mx = Math.max(...p), W = 200, Hh = 90, gap = 18;
  const x0 = W / 2 - gap * (n - 1) / 2;
  let s = `<svg class="spec" viewBox="0 0 ${W} ${Hh + 22}" width="${W}">`;
  s += `<line x1="10" y1="${Hh}" x2="${W - 10}" y2="${Hh}" stroke="#999"/>`;
  p.forEach((v, i) => { const x = x0 + i * gap; s += `<line x1="${x}" y1="${Hh}" x2="${x}" y2="${Hh - 75 * v / mx}" stroke="#6d4aff" stroke-width="3"/>`; });
  if (label) s += `<text x="${W / 2}" y="${Hh + 17}" font-size="12" text-anchor="middle" fill="#555">${label}</text>`;
  return s + '</svg>';
}
/* doublet de doublets : J1 grand, J2 petit */
function DD(j1, j2, label) {
  const W = 220, Hh = 90, sc = 5, c = W / 2;
  const xs = [-j1 / 2 - j2 / 2, -j1 / 2 + j2 / 2, j1 / 2 - j2 / 2, j1 / 2 + j2 / 2].map(v => c + v * sc);
  let s = `<svg class="spec" viewBox="0 0 ${W} ${Hh + 22}" width="${W}"><line x1="10" y1="${Hh}" x2="${W - 10}" y2="${Hh}" stroke="#999"/>`;
  xs.forEach(x => s += `<line x1="${x}" y1="${Hh}" x2="${x}" y2="${Hh - 70}" stroke="#6d4aff" stroke-width="3"/>`);
  if (label) s += `<text x="${c}" y="${Hh + 17}" font-size="12" text-anchor="middle" fill="#555">${label}</text>`;
  return s + '</svg>';
}
/* mini-spectre 1H : peaks = [{d:ppm, n:nb raies, h:hauteur 0-1, lab:'texte', br:true (large)}] */
function SPEC(peaks, o = {}) {
  const max = o.max ?? 11, min = o.min ?? 0, W = 640, Hh = 150, L = 20, R = 620;
  const X = d => L + (max - d) / (max - min) * (R - L);
  let s = `<svg class="spec" viewBox="0 0 ${W} ${Hh + 40}">`;
  s += `<line x1="${L}" y1="${Hh}" x2="${R}" y2="${Hh}" stroke="#888"/>`;
  for (let d = Math.ceil(min); d <= max; d++) { const x = X(d); s += `<line x1="${x}" y1="${Hh}" x2="${x}" y2="${Hh + 5}" stroke="#888"/><text x="${x}" y="${Hh + 19}" font-size="12" text-anchor="middle" fill="#666">${d}</text>`; }
  s += `<text x="${R}" y="${Hh + 35}" font-size="12" text-anchor="end" fill="#666">δ (ppm)</text>`;
  peaks.forEach(p => {
    const x = X(p.d), h = (p.h ?? 0.8) * 110;
    if (p.br) { s += `<path d="M${x - 9},${Hh} Q${x},${Hh - h * 0.9} ${x + 9},${Hh}" fill="none" stroke="#6d4aff" stroke-width="2.5"/>`; }
    else {
      const n = p.n || 1, pa = pascal(n - 1), mx = Math.max(...pa), g = 4.2, x0 = x - g * (n - 1) / 2;
      pa.forEach((v, i) => { const xx = x0 + i * g; s += `<line x1="${xx}" y1="${Hh}" x2="${xx}" y2="${Hh - h * v / mx}" stroke="#6d4aff" stroke-width="2"/>`; });
    }
    if (p.lab) s += `<text x="${x}" y="${Hh - h - 6}" font-size="12" text-anchor="middle" fill="#e0465d" font-weight="700">${p.lab}</text>`;
  });
  return s + '</svg>';
}
/* mini-spectre 13C : peaks = [{d, h, s: +1 / -1 / 0 (DEPT)}] */
function SPEC13(peaks, o = {}) {
  const max = o.max ?? 220, min = o.min ?? 0, W = 640, mid = o.dept ? 95 : 150, Hh = o.dept ? 190 : 150, L = 20, R = 620;
  const X = d => L + (max - d) / (max - min) * (R - L);
  let s = `<svg class="spec" viewBox="0 0 ${W} ${Hh + 40}">`;
  const base = o.dept ? mid : Hh;
  s += `<line x1="${L}" y1="${base}" x2="${R}" y2="${base}" stroke="#888"/>`;
  for (let d = min; d <= max; d += 20) { const x = X(d); s += `<line x1="${x}" y1="${Hh + 2}" x2="${x}" y2="${Hh + 6}" stroke="#888"/><text x="${x}" y="${Hh + 20}" font-size="12" text-anchor="middle" fill="#666">${d}</text>`; }
  s += `<line x1="${L}" y1="${Hh + 2}" x2="${R}" y2="${Hh + 2}" stroke="#bbb"/><text x="${R}" y="${Hh + 36}" font-size="12" text-anchor="end" fill="#666">δ (ppm)</text>`;
  peaks.forEach(p => {
    const x = X(p.d), h = (p.h ?? 0.8) * (o.dept ? 75 : 120);
    if (o.dept) {
      if (p.s === 0) { s += `<text x="${x}" y="${base - 4}" font-size="11" text-anchor="middle" fill="#aaa">(absent)</text>`; }
      else { const y2 = p.s > 0 ? base - h : base + h; s += `<line x1="${x}" y1="${base}" x2="${x}" y2="${y2}" stroke="${p.s > 0 ? '#14a06b' : '#e0465d'}" stroke-width="3"/>`; }
    } else s += `<line x1="${x}" y1="${Hh}" x2="${x}" y2="${Hh - h}" stroke="#6d4aff" stroke-width="2.5"/>`;
    if (p.lab) s += `<text x="${x}" y="${o.dept ? (p.s < 0 ? base + h + 14 : base - h - 6) : Hh - h - 6}" font-size="12" text-anchor="middle" fill="#333" font-weight="700">${p.lab}</text>`;
  });
  return s + '</svg>';
}

/* ---------- navigation ---------- */
const $app = () => document.getElementById('app');
function H(html) { $app().innerHTML = html; window.scrollTo(0, 0); }
function topbar(title, back) { return `<div class="top"><button class="back" onclick="${back || 'home()'}">← Retour</button><div class="ttl">${title}</div></div>`; }
const EXAMS = {
  rmn: { name: 'IE2 · RMN', when: 'demain 8h30 – 10h00', cls: '', tag: '' },
  fx: { name: 'IE3 · FX – SAA', when: 'demain 10h15 – 11h45', cls: 'fx', tag: 'fx' },
  ch: { name: 'Bonus · Chromatographie (poly « Méthodes séparatives »)', when: 'seulement si ton prof l’a annoncé', cls: 'ch', tag: 'ch' }
};
function modStatus(m) {
  if (S.done[m.id]) return '✅';
  if (S.lessonPos[m.id] != null) return '⏳';
  return '⚪';
}
function examProgress(ex) { const ms = DB.modules.filter(m => m.exam === ex); const d = ms.filter(m => S.done[m.id]).length; return [d, ms.length]; }

function home() {
  P = null;
  const weakN = Object.keys(S.weak).length;
  const nextM = DB.modules.find(m => !S.done[m.id] && m.exam !== 'ch');
  let h = `<div class="card hero"><h1>Coucou Ana 👋🧪</h1>
  <p>Ce site est fait <b>juste pour toi</b>, pour réussir tes deux évaluations de demain.</p>
  <p>Comment ça marche : <b>1)</b> une petite leçon expliquée très simplement → <b>2)</b> des exercices variés → <b>3)</b> si tu te trompes, je t’explique en détail et <b>je te redonne un autre exercice sur le même point</b> jusqu’à ce que ce soit acquis. 💪</p>
  ${nextM ? `<button class="btn big" style="background:#fff;color:#6d4aff" onclick="openModule('${nextM.id}')">▶️ Continuer : ${nextM.emoji} ${nextM.title}</button>` : `<p><b>🎉 Tous les modules principaux sont faits !</b> Termine par tes points faibles et les fiches mémo.</p>`}
  </div>`;
  h += `<div class="card"><h2>🗓️ Ton plan pour les 4 heures</h2>
  <table class="t plan"><tr><td>0h00 → 2h15</td><td><b>RMN</b> : modules 1 à 11 dans l’ordre (les 2 derniers = les annales corrigées pas à pas). C’est l’examen de 8h30 et le plus gros morceau.</td></tr>
  <tr><td>2h15 → 2h25</td><td>☕ Pause (vraiment : bois de l’eau, bouge).</td></tr>
  <tr><td>2h25 → 3h45</td><td><b>FX – SAA</b> : modules F1 à S4.</td></tr>
  <tr><td>3h45 → 4h00</td><td>🎯 <b>Mes points faibles</b> + relire les <b>fiches mémo</b>.</td></tr></table>
  <div class="box warn small"><b>Si tu prends du retard</b> : priorité RMN aux modules 2, 3, 5, 7, 9, 10, 11 ; en FX-SAA aux modules F1, F2, S1, S2, S3. Les fiches mémo résument tout le reste.</div>
  <p class="small">Ne cherche pas à aller vite : une erreur = une chance de comprendre. Le site garde ta progression même si tu fermes la page.</p></div>`;
  if (weakN) h += `<div class="card" style="border:2px solid #f3a9b6"><h2>🎯 Mes points faibles (${weakN})</h2><p>Les notions où tu t’es trompée. Le site te réentraîne dessus avec de nouveaux exercices.</p><button class="btn" onclick="weakView()">Voir et réviser mes points faibles</button></div>`;
  ['rmn', 'fx', 'ch'].forEach(ex => {
    const E = EXAMS[ex], [d, n] = examProgress(ex);
    h += `<div class="card exam ${E.cls}"><h2>${E.name}</h2><p class="small">${E.when}</p><div class="bar"><i style="width:${n ? 100 * d / n : 0}%"></i></div><p class="small">${d}/${n} modules terminés</p>`;
    DB.modules.filter(m => m.exam === ex).forEach(m => {
      h += `<div class="mod" onclick="openModule('${m.id}')"><div class="em">${m.emoji}</div><div class="info"><b>${m.title}</b><small>⏱ ${m.time} · ${m.sub || ''}</small></div><div class="st">${modStatus(m)}</div></div>`;
    });
    h += `</div>`;
  });
  h += `<div class="card"><h2>📄 Fiches & conseils</h2>
  ${Object.entries(DB.pages).map(([id, p]) => `<button class="btn sec" onclick="pageView('${id}')">${p.title}</button>`).join('')}
  </div>
  <div class="foot">Progression sauvegardée sur cet appareil. <a href="#" onclick="if(this.dataset.ok){S=fresh();save();home();}else{this.dataset.ok=1;this.textContent='Clique encore pour tout effacer';}return false;">Réinitialiser</a></div>`;
  H(h);
}
function pageView(id) { const p = DB.pages[id]; H(topbar(p.title) + `<div class="card lesson">${p.html}</div><button class="btn big" onclick="home()">← Retour à l’accueil</button>`); }

/* ---------- leçons ---------- */
function openModule(id) {
  const m = DB.modules.find(x => x.id === id);
  if (!m.lessons || !m.lessons.length) return startModulePractice(m);
  lessonView(m, S.done[m.id] ? 0 : (S.lessonPos[m.id] || 0));
}
function lessonView(m, i) {
  S.lessonPos[m.id] = i; save();
  const L = m.lessons[i], n = m.lessons.length;
  let h = topbar(`${m.emoji} ${m.title}`);
  h += `<div class="dots">${m.lessons.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>`;
  h += `<div class="card lesson"><span class="tag ${EXAMS[m.exam].tag}">Leçon ${i + 1}/${n}</span><h2>${L.t}</h2>${L.h}</div>`;
  if (L.check) h += `<div class="card"><span class="tag">🧩 Mini-vérif</span><div id="chk"></div></div>`;
  h += `<div style="display:flex;gap:8px;flex-wrap:wrap">`;
  if (i > 0) h += `<button class="btn ghost" onclick="lessonView(DB.modules.find(x=>x.id==='${m.id}'),${i - 1})">← Précédent</button>`;
  if (i < n - 1) h += `<button class="btn" style="flex:1" onclick="lessonView(DB.modules.find(x=>x.id==='${m.id}'),${i + 1})">Suivant →</button>`;
  else h += `<button class="btn ok" style="flex:1" onclick="startModulePractice(DB.modules.find(x=>x.id==='${m.id}'))">🎯 Passer aux exercices</button>`;
  h += `</div><p class="small center" style="margin-top:14px"><a href="#" onclick="startModulePractice(DB.modules.find(x=>x.id==='${m.id}'));return false;">Je connais déjà → aller directement aux exercices</a></p>`;
  H(h);
  if (L.check) lessonCheck(L.check, document.getElementById('chk'));
}
function lessonCheck(q, el) {
  renderQ(q, el, (ok) => {
    if (!ok) {
      const nq = altQ(q.c, new Set([q.id]));
      el.insertAdjacentHTML('beforeend', `<button class="btn sec" id="rtry">🔁 Réessayer avec une autre question</button>`);
      document.getElementById('rtry').onclick = () => lessonCheck(nq || q, el);
    }
  }, { inline: true });
}

/* ---------- moteur d'exercices ---------- */
let P = null;
function mkGen(c) { const q = pick(DB.gens[c])(); q.c = q.c || c; q.id = 'g_' + c + '_' + Math.random().toString(36).slice(2); q.gen = true; return q; }
function altQ(c, exclude, seen) {
  exclude = exclude || new Set(); seen = seen || (P ? P.seen : new Set());
  let pool = (DB.pool[c] || []).filter(q => !exclude.has(q.id));
  if (P && P.modIdx != null) { const early = pool.filter(q => (q._m || 0) <= P.modIdx); if (early.length) pool = early; }
  const unseen = pool.filter(q => !seen.has(q.id));
  const gens = DB.gens[c] || [];
  if (gens.length && (!unseen.length || Math.random() < 0.45)) return mkGen(c);
  if (unseen.length) return pick(unseen);
  if (gens.length) return mkGen(c);
  if (pool.length) { const la = P ? P.lastAt : {}; return pool.slice().sort((a, b) => (la[a.id] || 0) - (la[b.id] || 0))[0]; }
  return (DB.pool[c] || [])[0] || null;
}
function startModulePractice(m) {
  startPractice(`${m.emoji} ${m.title}`, m.qs.slice(), { modId: m.id, modIdx: DB.modules.indexOf(m) });
}
function startPractice(title, queue, opts = {}) {
  P = { title, queue: queue.filter(Boolean), n: 0, ok: 0, ko: 0, err: {}, streak: {}, touched: new Set(), seen: new Set(), lastAt: {}, modId: opts.modId, modIdx: opts.modIdx, errList: [] };
  nextQ();
}
function needOf(c) { return P.err[c] ? 2 : 1; }
function nextQ() {
  if (!P.queue.length) {
    for (const c of P.touched) {
      if ((P.streak[c] || 0) < needOf(c)) { const q = altQ(c, new Set([P.lastId])); if (q) { q._retry = 'final'; P.queue.push(q); } }
    }
    if (!P.queue.length) return finishPractice();
  }
  let q = P.queue.shift();
  if (typeof q === 'function') q = q();
  P.cur = q;
  const total = P.n + P.queue.length + 1;
  const pending = [...P.touched].filter(c => (P.streak[c] || 0) < needOf(c) && P.err[c]);
  let h = topbar(P.title);
  h += `<div class="meta"><span>Question ${P.n + 1}</span><span>✅ ${P.ok} · ❌ ${P.ko}</span><span>${pending.length ? '🔁 ' + pending.length + ' point(s) à consolider' : ''}</span></div>`;
  h += `<div class="bar"><i style="width:${100 * P.n / total}%"></i></div>`;
  h += `<div class="card q">`;
  if (q._retry === true) h += `<div class="retry">🔁 On revérifie tout de suite ce point avec un <b>autre</b> exercice : <i>${DB.concepts[q.c]?.name || ''}</i></div>`;
  else if (q._retry === 'later') h += `<div class="retry">🔁 Petit retour sur un point où tu t’étais trompée : <i>${DB.concepts[q.c]?.name || ''}</i></div>`;
  else if (q._retry === 'final') h += `<div class="retry">🎯 Dernière vérification avant de valider : <i>${DB.concepts[q.c]?.name || ''}</i></div>`;
  h += `<div id="qz"></div></div>`;
  H(h);
  renderQ(q, document.getElementById('qz'), (ok) => onAnswered(q, ok));
}
function onAnswered(q, ok) {
  const c = q.c; P.n++; P.seen.add(q.id); P.lastAt[q.id] = P.n; P.lastId = q.id; P.touched.add(c);
  const st = S.stats[c] = S.stats[c] || { ok: 0, ko: 0, streak: 0 };
  if (ok) {
    P.ok++; st.ok++; st.streak++; P.streak[c] = (P.streak[c] || 0) + 1;
    if (S.weak[c] && st.streak >= 2) { S.weak[c]--; if (S.weak[c] <= 0) delete S.weak[c]; }
  } else {
    P.ko++; st.ko++; st.streak = 0; P.streak[c] = 0; P.err[c] = true; S.weak[c] = Math.min((S.weak[c] || 0) + 1, 3);
    P.errList.push(c);
    const ex = new Set([q.id]);
    const a1 = altQ(c, ex); if (a1) { a1._retry = true; ex.add(a1.id); P.queue.unshift(a1); }
    const already = P.queue.filter(x => x && x.c === c && x._retry === 'later').length;
    if (!already) { const a2 = altQ(c, ex); if (a2 && a2.id !== a1?.id) { a2._retry = 'later'; P.queue.splice(Math.min(4, P.queue.length), 0, a2); } }
  }
  save();
}
function finishPractice() {
  if (P.modId) S.done[P.modId] = true; save();
  const m = P.modId ? DB.modules.find(x => x.id === P.modId) : null;
  const idx = m ? DB.modules.indexOf(m) : -1;
  const nxt = idx >= 0 ? DB.modules.slice(idx + 1).find(x => !S.done[x.id] && x.exam === m.exam) || DB.modules.slice(idx + 1).find(x => !S.done[x.id]) : null;
  const pct = P.n ? Math.round(100 * P.ok / P.n) : 100;
  let h = topbar(P.title);
  h += `<div class="card center"><div class="confetti">🎉</div><h2>Bravo, c’est maîtrisé !</h2>
  <p>${P.n} questions · ${P.ok} justes du premier coup ou après correction (${pct} %).</p>
  <p class="small">Chaque point où tu t’étais trompée a été revérifié avec d’autres exercices jusqu’à réussite. 👏</p>`;
  const cs = [...P.touched];
  h += `<div class="stars">${cs.map(c => `<span class="${P.err[c] ? 'w' : 'm'}">${P.err[c] ? '🔁' : '⭐'} ${DB.concepts[c]?.name || c}</span>`).join('')}</div>
  <p class="small">⭐ = réussi direct · 🔁 = erreur puis corrigé (reste dans « Mes points faibles » tant que pas réussi 2 fois de suite)</p></div>`;
  if (nxt) h += `<button class="btn big" onclick="openModule('${nxt.id}')">➡️ Module suivant : ${nxt.emoji} ${nxt.title}</button>`;
  h += `<button class="btn big sec" onclick="home()">🏠 Accueil</button>`;
  if (m) h += `<button class="btn big ghost" onclick="startModulePractice(DB.modules.find(x=>x.id==='${m.id}'))">🔄 Refaire les exercices de ce module</button>`;
  P = null; H(h);
}
function weakView() {
  const ws = Object.entries(S.weak).sort((a, b) => b[1] - a[1]);
  let h = topbar('🎯 Mes points faibles');
  if (!ws.length) { h += `<div class="card center"><div class="confetti">🌟</div><h2>Aucun point faible en ce moment !</h2><p>Tout ce que tu as raté a été corrigé et réussi plusieurs fois.</p></div>`; return H(h + `<button class="btn big" onclick="home()">Accueil</button>`); }
  h += `<div class="card"><p>Voici les notions à consolider. Lis le petit rappel, puis lance l’entraînement : chaque notion revient avec <b>des exercices différents</b>.</p></div>`;
  ws.forEach(([c, n]) => { const C = DB.concepts[c]; if (!C) return; h += `<div class="card"><b>${'🔴'.repeat(n)} ${C.name}</b><div class="box key" style="margin-top:8px">${C.rappel}</div></div>`; });
  h += `<button class="btn big" onclick="weakPractice()">💪 M’entraîner sur mes points faibles</button>`;
  H(h);
}
function weakPractice() {
  const cs = Object.keys(S.weak).filter(c => DB.concepts[c]);
  const seen = new Set(), qs = [];
  cs.forEach(c => { for (let k = 0; k < 2; k++) { const q = altQ(c, new Set(), seen); if (q) { seen.add(q.id); qs.push(q); } } });
  startPractice('🎯 Mes points faibles', shuffle(qs));
}

/* ---------- rendu d'une question ---------- */
function renderQ(q, el, cb, opts = {}) {
  let h = `<div class="qtxt">${q.q}</div><div id="ia"></div>`;
  if (q.hint) h += `<button class="btn ghost" id="hb" style="font-size:.9rem;padding:8px 12px">💡 Un indice ?</button><div id="hi"></div>`;
  h += `<div id="fb"></div>`;
  el.innerHTML = h;
  const ia = el.querySelector('#ia'), fbEl = el.querySelector('#fb');
  if (q.hint) el.querySelector('#hb').onclick = (e) => { el.querySelector('#hi').innerHTML = `<div class="hint">💡 ${q.hint}</div>`; e.target.remove(); };
  let done = false;
  const finish = (ok, goodTxt) => {
    if (done) return; done = true;
    ia.querySelectorAll('button,input,select').forEach(x => x.disabled = true);
    const C = DB.concepts[q.c];
    let f = `<div class="fb ${ok ? 'good' : 'bad'}">`;
    if (ok) {
      f += `<h3>✅ ${pick(['Bravo !', 'Parfait !', 'Exactement !', 'Yes, c’est ça !', 'Super, bien joué !'])}</h3>`;
      if (q.exp) f += `<details><summary>Voir l’explication (pour bien ancrer)</summary><div style="margin-top:8px">${q.exp}</div></details>`;
    } else {
      f += `<h3>❌ Pas grave, on comprend ensemble 🤝</h3>`;
      if (goodTxt) f += `<p><b>La bonne réponse :</b> ${goodTxt}</p>`;
      if (q.exp) f += `<div><b>👉 Explication pas à pas :</b><div style="margin-top:6px">${q.exp}</div></div>`;
      if (C && C.rappel) f += `<div class="rap"><b>🧠 Le point de cours en très simple — ${C.name}</b><div style="margin-top:6px">${C.rappel}</div></div>`;
      if (!opts.inline) f += `<p class="small" style="margin-top:10px">➡️ Je vais te redonner un <b>autre</b> exercice sur ce point juste après, puis encore un peu plus tard, pour être sûre que c’est compris.</p>`;
    }
    f += `</div>`;
    if (!opts.inline) f += `<button class="btn big" id="cont" style="margin-top:12px">Continuer →</button>`;
    fbEl.innerHTML = f;
    if (opts.inline) { cb(ok); }
    else { const b = el.querySelector('#cont'); b.onclick = () => { cb(ok); nextQ(); }; setTimeout(() => fbEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }
  };
  const t = q.type || 'qcm';
  if (t === 'qcm' || t === 'vf') {
    const opts2 = t === 'vf' ? ['Vrai', 'Faux'] : q.opts;
    const ans = t === 'vf' ? (q.a ? 0 : 1) : q.a;
    const order = (t === 'vf' || q.noshuf) ? opts2.map((_, i) => i) : shuffle(opts2.map((_, i) => i));
    order.forEach(i => {
      const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = opts2[i];
      b.onclick = () => { const ok = i === ans; b.classList.add(ok ? 'good' : 'bad'); if (!ok) [...ia.children].forEach(x => { if (x._i === ans) x.classList.add('good'); }); finish(ok, opts2[ans]); };
      b._i = i; ia.appendChild(b);
    });
  } else if (t === 'multi') {
    const order = q.noshuf ? q.opts.map((_, i) => i) : shuffle(q.opts.map((_, i) => i));
    const sel = new Set();
    ia.insertAdjacentHTML('beforeend', `<p class="small">Plusieurs réponses possibles — coche tout ce qui est juste.</p>`);
    order.forEach(i => { const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = '☐ ' + q.opts[i]; b._i = i; b.onclick = () => { if (sel.has(i)) { sel.delete(i); b.classList.remove('sel'); b.innerHTML = '☐ ' + q.opts[i]; } else { sel.add(i); b.classList.add('sel'); b.innerHTML = '☑ ' + q.opts[i]; } }; ia.appendChild(b); });
    const v = document.createElement('button'); v.className = 'btn'; v.textContent = 'Valider'; ia.appendChild(v);
    v.onclick = () => { const good = new Set(q.a); const ok = good.size === sel.size && [...sel].every(x => good.has(x)); [...ia.querySelectorAll('.opt')].forEach(b => { if (good.has(b._i)) b.classList.add('good'); else if (sel.has(b._i)) b.classList.add('bad'); }); finish(ok, q.a.map(i => q.opts[i]).join(' ; ')); };
  } else if (t === 'num') {
    ia.innerHTML = `<input class="num" inputmode="decimal" placeholder="ta réponse"><span class="unit">${q.unit || ''}</span> <button class="btn">Valider</button>`;
    const inp = ia.querySelector('input'), b = ia.querySelector('button');
    const go = () => { const v = parseNum(inp.value); if (isNaN(v)) { inp.style.borderColor = '#e0465d'; inp.placeholder = 'écris un nombre'; return; } const tol = q.tol != null ? q.tol : Math.abs(q.a) * 0.03 + 1e-9; const ok = Math.abs(v - q.a) <= tol; inp.style.borderColor = ok ? '#14a06b' : '#e0465d'; finish(ok, `${q.show || fmtS(q.a, 3)} ${q.unit || ''}`); };
    b.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  } else if (t === 'match') {
    const rights = shuffle([...new Set(q.pairs.map(p => p[1].trim()))]);
    q.pairs.forEach((p, i) => { ia.insertAdjacentHTML('beforeend', `<div class="row" data-i="${i}"><div class="lft">${p[0]}</div><select class="sel"><option value="">— choisir —</option>${rights.map(r => `<option>${esc(r)}</option>`).join('')}</select></div>`); });
    const v = document.createElement('button'); v.className = 'btn'; v.textContent = 'Valider'; ia.appendChild(v);
    v.onclick = () => {
      const rows = [...ia.querySelectorAll('.row')]; if (rows.some(r => !r.querySelector('select').value)) { warnMsg(ia, 'Associe chaque ligne avant de valider 🙂'); return; }
      let ok = true; rows.forEach((r, i) => { const g = r.querySelector('select').value.trim() === q.pairs[i][1].trim(); r.classList.add(g ? 'good' : 'bad'); if (!g) ok = false; });
      finish(ok, '<br>' + q.pairs.map(p => `• ${p[0]} → <b>${p[1]}</b>`).join('<br>'));
    };
  } else if (t === 'order') {
    const items = shuffle(q.items.map((x, i) => i)); const seq = [];
    ia.innerHTML = `<p class="small">Touche les étapes dans le bon ordre.</p><div class="seq" id="sq"></div><div class="chips" id="pool"></div><button class="btn ghost" id="clr">Effacer</button> <button class="btn" id="vld">Valider</button>`;
    const pool = ia.querySelector('#pool'), sq = ia.querySelector('#sq');
    const draw = () => { pool.innerHTML = ''; items.forEach(i => { const b = document.createElement('button'); b.className = 'chip' + (seq.includes(i) ? ' used' : ''); b.innerHTML = q.items[i]; b.disabled = seq.includes(i) || done; b.onclick = () => { seq.push(i); draw(); }; pool.appendChild(b); }); sq.innerHTML = seq.map((i, k) => `<span class="chip">${k + 1}. ${q.items[i]}</span>`).join(' '); };
    draw();
    ia.querySelector('#clr').onclick = () => { seq.length = 0; draw(); };
    ia.querySelector('#vld').onclick = () => { if (seq.length < q.items.length) { warnMsg(ia, 'Place toutes les étapes 🙂'); return; } const ok = seq.every((x, k) => x === k); finish(ok, '<br>' + q.items.map((x, k) => `${k + 1}. ${x}`).join('<br>')); };
  }
}
function warnMsg(el, t) { let w = el.querySelector('.hint.w'); if (!w) { w = document.createElement('div'); w.className = 'hint w'; el.appendChild(w); } w.textContent = t; }
function start() { home(); }
