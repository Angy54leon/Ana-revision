/* =================== IE2 : RMN =================== */

/* ---------- Concepts (chaque concept a un rappel ultra simple) ---------- */
concept('r.base', 'Principe de la RMN', `Les noyaux d’hydrogène (H) sont comme de <b>minuscules aimants</b>. On les met dans un très gros aimant et on leur envoie des ondes radio : chaque H « répond » à une fréquence un peu différente selon <b>ce qu’il a autour de lui</b>. Le spectre, c’est la liste de toutes ces réponses → ça permet de reconstruire la molécule, comme un puzzle.`);
concept('r.deblind', 'Blindage / déblindage', `Chaque H porte un petit <b>manteau d’électrons</b> qui le protège (= blindage). Si un atome « gourmand en électrons » (O, N, Cl, F, C=O…) est à côté, il <b>lui vole son manteau</b> → le H est <b>déblindé</b> → son signal part <b>vers la GAUCHE</b> (δ plus grand). Le TMS (0 ppm) est tout à droite : c’est le H le plus « protégé ».`);
concept('r.solv', 'Solvant deutéré (CDCl₃)', `On dissout l’échantillon dans un solvant où les H sont remplacés par des <b>D (deutérium)</b>, invisibles en RMN ¹H. Sinon le solvant écraserait tout. Il reste un petit pic résiduel : <b>CDCl₃ → 7,26 ppm en ¹H</b> et <b>77,16 ppm en ¹³C</b> (triplet). Ces pics ne font PAS partie de ta molécule.`);
concept('r.ppm_hz', 'Conversion ppm ↔ Hz', `<span class="formula">ν (Hz) = δ (ppm) × fréquence du spectro (MHz)</span><br>Exemple : 2,00 ppm sur un appareil 400 MHz → 2,00 × 400 = <b>800 Hz</b>.<br>Et pour retrouver la fréquence de l’appareil : <b>Hz ÷ ppm</b> (ex : 2886 Hz ÷ 9,62 ppm = 300 MHz).`);
concept('r.ni', 'Nombre d’insaturations', `<span class="formula">Nᵢ = c − (h + x)/2 + n/2 + 1</span><br>c = nb de C, h = nb de H, x = nb d’halogènes (F, Cl, Br, I), n = nb de N. <b>L’oxygène ne compte pas !</b><br>Chaque <b>double liaison</b> (C=C ou C=O) = 1, chaque <b>cycle</b> = 1, une <b>triple liaison</b> = 2, un <b>benzène</b> = 4 (3 C=C + 1 cycle).`);
concept('r.equiv', 'H équivalents → nombre de signaux', `Des H qui ont <b>exactement le même entourage</b> sont « jumeaux » : ils donnent <b>un seul signal</b>. Les 3 H d’un CH₃ sont toujours jumeaux. Les 2 CH₃ d’un isopropyle (CH₃)₂CH– sont jumeaux entre eux (6 H, 1 signal).<br>Nombre de signaux = nombre de <b>sortes</b> de H.`);
concept('r.integ', 'Intégration', `La courbe d’intégration (l’« escalier ») : la <b>hauteur de chaque marche</b> est proportionnelle au <b>nombre de H</b> du signal.<br>Méthode : 1) divise toutes les hauteurs par la plus petite, 2) arrondis, 3) vérifie que la somme = nombre de H de la formule brute.`);
concept('r.zones1H', 'Zones de δ en ¹H', `De droite à gauche :<br>• <b>0,9–1,5</b> : CH₃/CH₂ « normaux » (alkyles)<br>• <b>2,0–2,5</b> : H à côté d’un C=O (ex : CH₃–C=O ≈ 2,0)<br>• <b>3,3–4,5</b> : H sur un C lié à un O (O–CH₃ ≈ 3,7 ; O–CH₂ d’ester ≈ 4,1)<br>• <b>4,5–6,5</b> : alcènes (C=C–H)<br>• <b>6,5–8</b> : aromatiques (benzène)<br>• <b>9–10</b> : aldéhyde (–CHO)<br>• <b>10–13</b> : acide (–COOH)<br>• OH / NH : n’importe où (1–5), souvent un <b>singulet large</b>.`);
concept('r.nplus1', 'Règle du n+1 (multiplicité)', `Un H « entend » les H portés par les <b>carbones voisins</b>. S’il a <b>n voisins</b>, son signal se coupe en <b>n+1 pics</b>.<br>0 voisin → singulet (s) · 1 → doublet (d) · 2 → triplet (t) · 3 → quadruplet (q) · 4 → quintuplet · 5 → sextuplet · 6 → heptuplet (septuplet).<br>⚠️ Les H d’un même groupe ne se « voient » pas entre eux, et le H d’un OH ne couple en général avec personne.`);
concept('r.Jcalc', 'Calcul d’une constante de couplage J', `J = <b>écart entre deux pics voisins</b> d’un multiplet, <b>en Hz</b>.<br>Si on te donne les Hz : J = différence directe (ex : 847,72 − 840,58 = 7,14 Hz).<br>Si on te donne des ppm : J = Δδ (ppm) × fréquence (MHz).<br>💡 Deux H qui couplent ensemble ont <b>le même J</b> : c’est comme ça qu’on trouve qui est voisin de qui !`);
concept('r.Jtype', 'Types de couplage (²J, ³J…) et valeurs', `Le petit chiffre = <b>nombre de liaisons</b> entre les deux H.<br>• <b>²J</b> (géminal) : 2 H sur le même C. Sur un alcène =CH₂ : 0–3 Hz.<br>• <b>³J</b> (vicinal) : H sur 2 C voisins. Chaîne normale : 6–8 Hz.<br>• Alcène : <b>³J cis = 6–11 Hz</b>, <b>³J trans = 12–19 Hz</b> (trans = plus grand).<br>• Aromatique : ortho 6–10, méta 1–3, para 0–3 Hz.<br>Au-delà de 3 liaisons simples : pas de couplage.`);
concept('r.dd', 'Doublet de doublets (dd)', `Quand un H a <b>2 voisins différents</b> (avec 2 J différents), son signal = <b>4 pics de même hauteur</b> = doublet de doublets.<br>Avec les 4 fréquences rangées f1 > f2 > f3 > f4 : <b>petit J = f1 − f2</b> et <b>grand J = f1 − f3</b>.<br>Typique du groupe vinyle CH₂=CH– : les 3 H sont des dd.`);
concept('r.exch', 'Les H mobiles (OH, NH, COOH)', `Les H portés par O ou N sont « mobiles » : ils s’échangent sans arrêt. Résultat : un <b>singulet souvent large</b>, à une position variable (OH d’alcool 1–5 ppm, COOH 9–13 ppm), et ils <b>ne couplent pas</b> avec leurs voisins. Dans un calcul quantitatif, <b>on évite de les utiliser</b>.`);
concept('r.shoolery', 'Règle de Shoolery (CH₂ et CH)', `Pour un <b>CH₂</b> entre R₁ et R₂ : <span class="formula">δ = 1,25 + I₁ + I₂</span><br>Pour un <b>CH</b> avec R₁, R₂, R₃ : <span class="formula">δ = 1,50 + I₁ + I₂ + I₃</span><br>Les I sont dans le tableau des tables de corrélation (ex : alkyle 0 ; OCOR 2,70 ; OH 1,70 ; OR 1,50 ; COOR′ 0,70 ; Cl 2,00 ; C₆H₅ 1,30).`);
concept('r.matter', 'Matter-Tobey (H d’alcène)', `<span class="formula">δ(C=C–H) = 5,25 + I<sub>gem</sub> + I<sub>cis</sub> + I<sub>trans</sub></span><br>Regarde le H dont tu calcules δ : <b>gem</b> = substituant sur le <b>même C</b> que lui ; <b>cis</b> = sur l’autre C, <b>du même côté</b> ; <b>trans</b> = sur l’autre C, <b>de l’autre côté</b>. Un H comme substituant vaut 0.`);
concept('r.tables', 'Lire les tables M–X', `Dans les tables de corrélation : <b>trait plein ▮ = CH₃</b>, <b>rond vide ○ = CH₂</b>, <b>rond plein ● = CH</b>.<br>Ligne « M–X » : le H est sur le C <b>directement lié</b> à X (ex : M–OC(=O)R : CH₃ ≈ 3,6 ; CH₂ ≈ 4,1).<br>Ligne « M–C–X » : X est <b>un carbone plus loin</b> (ex : M–C–OC(=O)R : CH₃ ≈ 1,3).`);
concept('r.c13zones', 'Zones de δ en ¹³C', `• <b>0–40</b> : CH₃, CH₂ alkyles<br>• <b>50–90</b> : C lié à O (C–O ≈ 50–70), N, Cl…<br>• <b>100–150</b> : C=C et aromatiques<br>• <b>160–185</b> : C=O d’acide / <b>ester</b> / amide<br>• <b>190–220</b> : C=O d’<b>aldéhyde</b> / <b>cétone</b><br>• 77,16 = CDCl₃ (le solvant, 3 petits pics).`);
concept('r.c13dec', 'Spectre ¹³C totalement découplé', `Chaque <b>sorte de carbone</b> donne <b>un seul trait</b> (pas de multiplet). Donc <b>nombre de traits = nombre de C différents</b>. Si tu as moins de traits que de C dans la formule → il y a des C <b>équivalents</b> (symétrie). Les hauteurs ne servent pas à compter.`);
concept('r.c13part', '¹³C partiellement couplé', `Ici chaque carbone est coupé par <b>ses propres H</b> (ceux qu’il porte), règle du n+1 :<br><b>q</b> (quadruplet) = <b>CH₃</b> · <b>t</b> (triplet) = <b>CH₂</b> · <b>d</b> (doublet) = <b>CH</b> · <b>s</b> (singulet) = <b>C sans H</b> (quaternaire, C=O d’ester…).`);
concept('r.dept', 'DEPT 135', `Comme un « filtre » qui trie les carbones :<br>• <b>CH et CH₃ → pics vers le HAUT (+)</b><br>• <b>CH₂ → pics vers le BAS (−)</b><br>• <b>C sans H → ABSENTS</b> (on les repère en comparant avec le ¹³C normal).<br>Moyen mnémo : « les CH₂ ont la tête en bas ».`);
concept('r.hsqc', 'HSQC (RMN 2D)', `Une carte avec le ¹H sur un axe et le ¹³C sur l’autre. Chaque <b>tache</b> veut dire : <b>« ce H est accroché directement à ce C »</b> (couplage ¹J C–H). Ça permet de relier les attributions ¹H et ¹³C. Un C sans H (C=O d’ester) n’a pas de tache.`);
concept('r.fluor', 'RMN avec du fluor (¹⁹F)', `Le ¹⁹F se comporte comme un H : <b>il couple et suit la règle n+1</b>. « Découplé du proton » enlève les couplages avec H mais <b>PAS ceux avec F</b>.<br>• CF₃ en ¹³C → <b>quadruplet</b> (3 F), ¹J(C–F) énorme ≈ 250–290 Hz<br>• CH₂ à côté d’un CF₃ → quadruplet avec ²J(C–F) ≈ 30–40 Hz<br>⚠️ Pour J en ¹³C : Δppm × <b>fréquence du ¹³C</b> (125 MHz sur un appareil 500 MHz), pas celle du ¹H !`);
concept('r.quanti', 'Analyse quantitative d’un mélange', `L’aire d’un signal ∝ (nb de molécules) × (nb de H du signal).<br>1) Pour chaque molécule, prends un signal « propre » : <b>x = intégrale ÷ nb de H</b> (∝ nb de moles).<br>2) <b>%mol A = x<sub>A</sub> / (x<sub>A</sub> + x<sub>B</sub>)</b><br>3) Masse : <b>%m A = x<sub>A</sub>·M<sub>A</sub> / (x<sub>A</sub>·M<sub>A</sub> + x<sub>B</sub>·M<sub>B</sub>)</b><br>Si deux signaux se superposent : soustrais la part connue.`);
concept('r.method', 'Démarche d’élucidation', `1) Nᵢ (insaturations) → 2) ¹³C : nb de C différents + zones (C=O ? C=C ? C–O ?) → 3) DEPT / partiellement couplé : CH₃, CH₂, CH, C → 4) ¹H : intégrations (nb de H), δ (environnement), multiplicités (voisins) → 5) assembler les morceaux → 6) vérifier formule brute, Nᵢ, tous les signaux → 7) attribuer + δ théoriques.`);

/* ---------- Générateurs (exercices infinis pour re-tester) ---------- */
const FORMULES = [
  ['C<sub>5</sub>H<sub>8</sub>O<sub>3</sub>', 5, 8, 0, 0], ['C<sub>5</sub>H<sub>8</sub>O<sub>2</sub>', 5, 8, 0, 0], ['C<sub>6</sub>H<sub>6</sub>', 6, 6, 0, 0], ['C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>', 4, 8, 0, 0],
  ['C<sub>7</sub>H<sub>8</sub>', 7, 8, 0, 0], ['C<sub>3</sub>H<sub>8</sub>O', 3, 8, 0, 0], ['C<sub>2</sub>H<sub>2</sub>ClF<sub>3</sub>', 2, 2, 4, 0], ['C<sub>4</sub>H<sub>9</sub>Br', 4, 9, 1, 0],
  ['C<sub>8</sub>H<sub>8</sub>O<sub>2</sub>', 8, 8, 0, 0], ['C<sub>3</sub>H<sub>3</sub>N', 3, 3, 0, 1], ['C<sub>6</sub>H<sub>12</sub>O', 6, 12, 0, 0], ['C<sub>7</sub>H<sub>6</sub>O', 7, 6, 0, 0],
  ['C<sub>5</sub>H<sub>5</sub>N', 5, 5, 0, 1], ['C<sub>4</sub>H<sub>6</sub>', 4, 6, 0, 0], ['C<sub>3</sub>H<sub>5</sub>Cl', 3, 5, 1, 0], ['C<sub>6</sub>H<sub>7</sub>N', 6, 7, 0, 1], ['C<sub>9</sub>H<sub>10</sub>O<sub>2</sub>', 9, 10, 0, 0]
];
gen('r.ni', () => {
  const [f, c, h, x, n] = pick(FORMULES); const ni = c - (h + x) / 2 + n / 2 + 1;
  return { type: 'num', q: `Calcule le nombre d’insaturations et/ou de cycles de <b>${f}</b>.`, a: ni, tol: 0.01, unit: '',
    hint: 'Nᵢ = c − (h + x)/2 + n/2 + 1, et l’oxygène ne compte pas.',
    exp: `c = ${c}, h = ${h}, x (halogènes) = ${x}, n (azote) = ${n}. L’oxygène, on l’ignore.<br>Nᵢ = ${c} − (${h} + ${x})/2 + ${n}/2 + 1 = ${c} − ${fmtS((h + x) / 2)} + ${fmtS(n / 2)} + 1 = <b>${fmtS(ni)}</b>.` };
});
gen('r.ppm_hz', () => {
  const f = pick([200, 300, 400, 500]), d = rnd(80, 1000) / 100;
  if (Math.random() < 0.5) return { type: 'num', q: `Un signal est à <b>${fmtS(d)} ppm</b> sur un spectromètre <b>${f} MHz</b>. À quelle fréquence (en Hz) est-il ?`, a: d * f, tol: 1, unit: 'Hz', exp: `ν = δ × fréquence = ${fmtS(d)} × ${f} = <b>${fmtS(d * f)} Hz</b>.` };
  return { type: 'num', q: `Un pic est relevé à <b>${fmtS(d * f, 2)} Hz</b> et à <b>${fmtS(d)} ppm</b>. Quelle est la fréquence du spectromètre ?`, a: f, tol: 3, unit: 'MHz', exp: `Fréquence = Hz ÷ ppm = ${fmtS(d * f, 2)} ÷ ${fmtS(d)} = <b>${f} MHz</b>.` };
});
const NOMS = ['singulet', 'doublet', 'triplet', 'quadruplet', 'quintuplet', 'sextuplet', 'heptuplet (septuplet)'];
gen('r.nplus1', () => {
  const n = rnd(0, 6);
  if (Math.random() < 0.5) return { type: 'qcm', q: `Un H a <b>${n} H voisin${n > 1 ? 's' : ''}</b> (sur le ou les carbones d’à côté, tous équivalents). Quelle est l’allure de son signal ?`, opts: NOMS, a: n, noshuf: true, exp: `Règle du n+1 : ${n} voisin(s) → ${n}+1 = <b>${n + 1} pic(s)</b> → <b>${NOMS[n]}</b>.` };
  return { type: 'num', q: `Voici un signal :<br>${MULT(n + 1)}<br>Combien ce H a-t-il de H voisins ?`, a: n, tol: 0.01, exp: `Je compte <b>${n + 1} pics</b>. Règle du n+1 : nb de pics = n + 1 → n = ${n + 1} − 1 = <b>${n}</b> voisin(s). C’est un ${NOMS[n]}.` };
});
gen('r.Jcalc', () => {
  const f = pick([200, 300, 400, 500]), J = rnd(15, 170) / 10, d = rnd(100, 700) / 100, n = rnd(2, 4);
  const lines = []; for (let i = 0; i < n; i++) lines.push(d * f + (n - 1) / 2 * J - i * J);
  if (Math.random() < 0.5) return { type: 'num', q: `Un ${NOMS[n - 1]} a ses pics à : <b>${lines.map(x => fmt(x, 2)).join(' ; ')} Hz</b>. Calcule J.`, a: J, tol: 0.15, unit: 'Hz', exp: `J = écart entre 2 pics voisins = ${fmt(lines[0], 2)} − ${fmt(lines[1], 2)} = <b>${fmt(J, 1)} Hz</b>.` };
  return { type: 'num', q: `Spectromètre <b>${f} MHz</b>. Un ${NOMS[n - 1]} a ses pics à : <b>${lines.map(x => fmt(x / f, 4)).join(' ; ')} ppm</b>. Calcule J.`, a: J, tol: 0.3, unit: 'Hz', hint: 'Fais l’écart en ppm entre 2 pics voisins, puis multiplie par la fréquence.', exp: `Écart en ppm : ${fmt(lines[0] / f, 4)} − ${fmt(lines[1] / f, 4)} = ${fmt(J / f, 4)} ppm.<br>J = ${fmt(J / f, 4)} × ${f} = <b>≈ ${fmt(J, 1)} Hz</b>.` };
});
gen('r.integ', () => {
  const nb = rnd(3, 4), hs = []; const unit = rnd(40, 160);
  for (let i = 0; i < nb; i++) hs.push(pick([1, 2, 3, 2, 3, 6]));
  const tot = hs.reduce((a, b) => a + b, 0), k = rnd(0, nb - 1);
  const meas = hs.map(h => Math.round(h * unit * (0.97 + Math.random() * 0.06)));
  return { type: 'num', q: `Une molécule a <b>${tot} H</b>. Son spectre ¹H montre ${nb} signaux de hauteurs d’intégration : <b>${meas.join(' ; ')}</b>.<br>Combien de H représente le signal n°${k + 1} (hauteur ${meas[k]}) ?`, a: hs[k], tol: 0.01, hint: 'Divise chaque hauteur par la plus petite, ou calcule la hauteur pour 1 H : somme des hauteurs ÷ nombre total de H.',
    exp: `Somme des hauteurs = ${meas.reduce((a, b) => a + b, 0)} pour ${tot} H → 1 H ≈ ${fmt(meas.reduce((a, b) => a + b, 0) / tot, 1)}.<br>Signal ${k + 1} : ${meas[k]} ÷ ${fmt(meas.reduce((a, b) => a + b, 0) / tot, 1)} ≈ <b>${hs[k]} H</b>.` };
});
gen('r.c13part', () => {
  const t = rnd(0, 3), T = ['CH₃', 'CH₂', 'CH', 'C (sans H)'], M = ['quadruplet', 'triplet', 'doublet', 'singulet'];
  if (Math.random() < 0.5) return { type: 'qcm', q: `En ¹³C <b>partiellement couplé</b>, un carbone apparaît en <b>${M[t]}</b>. C’est un…`, opts: T, a: t, noshuf: true, exp: `Le carbone est coupé par <b>ses propres H</b> (n+1). ${M[t]} = ${4 - t} pic(s) → ${3 - t} H portés → <b>${T[t]}</b>.` };
  return { type: 'qcm', q: `En ¹³C <b>partiellement couplé</b>, quelle allure aura un <b>${T[t]}</b> ?`, opts: M, a: t, noshuf: true, exp: `${T[t]} porte ${3 - t} H → n+1 = ${4 - t} pic(s) → <b>${M[t]}</b>.` };
});
gen('r.dept', () => {
  const t = rnd(0, 3), T = ['CH₃', 'CH₂', 'CH', 'C quaternaire (ou C=O sans H)'], R = ['positif (vers le haut)', 'négatif (vers le bas)', 'absent'];
  const ans = [0, 1, 0, 2][t];
  return { type: 'qcm', q: `En <b>DEPT 135</b>, comment apparaît un <b>${T[t]}</b> ?`, opts: R, a: ans, noshuf: true, exp: `DEPT 135 : CH et CH₃ en haut (+), CH₂ en bas (−), C sans H absent. Donc ${T[t]} → <b>${R[ans]}</b>.` };
});
gen('r.quanti', () => {
  const nA = rnd(20, 80) / 100, nB = 1 - nA, k = rnd(200, 600);
  const iA = Math.round(3 * nA * k), iB = Math.round(2 * nB * k);
  const xA = iA / 3, xB = iB / 2, pA = 100 * xA / (xA + xB);
  return { type: 'num', q: `Mélange de A et B. Signal propre de A : <b>CH₃ singulet (3 H)</b>, intégrale <b>${iA}</b>. Signal propre de B : <b>CH₂ (2 H)</b>, intégrale <b>${iB}</b>.<br>Calcule le <b>pourcentage molaire de A</b>.`, a: pA, tol: 0.6, unit: '%', hint: 'Divise chaque intégrale par son nombre de H, puis fais la proportion.',
    exp: `x<sub>A</sub> = ${iA} ÷ 3 = ${fmt(xA, 1)} · x<sub>B</sub> = ${iB} ÷ 2 = ${fmt(xB, 1)}.<br>%mol A = ${fmt(xA, 1)} ÷ (${fmt(xA, 1)} + ${fmt(xB, 1)}) × 100 = <b>${fmt(pA, 1)} %</b>.` };
});
gen('r.quanti', () => {
  const xA = rnd(30, 70), xB = 100 - xA, MA = pick([60.1, 46.07, 88.11, 74.12]), MB = pick([88.11, 58.08, 32.04, 102.13]);
  const pm = 100 * xA * MA / (xA * MA + xB * MB);
  return { type: 'num', q: `Un mélange contient <b>${xA} % molaire de A</b> (M = ${fmtS(MA)} g/mol) et <b>${xB} % molaire de B</b> (M = ${fmtS(MB)} g/mol). Calcule le <b>pourcentage massique de A</b>.`, a: pm, tol: 0.6, unit: '%',
    exp: `Pour 100 mol : m<sub>A</sub> = ${xA} × ${fmtS(MA)} = ${fmt(xA * MA, 1)} g ; m<sub>B</sub> = ${xB} × ${fmtS(MB)} = ${fmt(xB * MB, 1)} g.<br>%m A = ${fmt(xA * MA, 1)} ÷ (${fmt(xA * MA, 1)} + ${fmt(xB * MB, 1)}) × 100 = <b>${fmt(pm, 1)} %</b>.` };
});
const SHO = [['alkyle (R)', 0], ['OCOR (ester côté O)', 2.70], ['OH', 1.70], ['OR (éther)', 1.50], ['COOR′ (ester côté C=O)', 0.70], ['Cl', 2.00], ['Br', 1.90], ['C₆H₅ (phényle)', 1.30], ['COR (cétone)', 1.20], ['C=C', 0.80], ['NH₂', 1.00], ['C≡N', 1.20]];
gen('r.shoolery', () => {
  const a = pick(SHO), b = pick(SHO); const d = 1.25 + a[1] + b[1];
  return { type: 'num', q: `Avec la règle de Shoolery, calcule δ du <b>CH₂</b> situé entre <b>${a[0]}</b> et <b>${b[0]}</b>.<br><span class="small">Incréments : ${a[0]} = ${fmtS(a[1])} ; ${b[0]} = ${fmtS(b[1])}</span>`, a: d, tol: 0.02, unit: 'ppm', exp: `CH₂ → δ = 1,25 + I₁ + I₂ = 1,25 + ${fmtS(a[1])} + ${fmtS(b[1])} = <b>${fmtS(d)} ppm</b>.` };
});
const MT = [['COOR (isolé)', 0.80, 1.18, 0.55], ['OR (aliphatique)', 1.22, -1.07, -1.21], ['Cl', 1.08, 0.18, 0.13], ['CHO', 1.02, 0.95, 1.17], ['Aryle', 1.38, 0.36, -0.07], ['Alkyle', 0.45, -0.22, -0.28], ['C≡N', 0.27, 0.75, 0.55], ['COR (isolé)', 1.10, 1.12, 0.87]];
gen('r.matter', () => {
  const s = pick(MT), pos = rnd(0, 2), P = ['gem (sur le même C que le H)', 'cis (autre C, même côté)', 'trans (autre C, côté opposé)'];
  const d = 5.25 + s[1 + pos];
  return { type: 'num', q: `Alcène monosubstitué CH₂=CH–X avec <b>X = ${s[0]}</b>. Calcule δ du H qui est en position <b>${P[pos]}</b> par rapport à X (Matter-Tobey).<br><span class="small">Incréments de ${s[0]} : gem ${fmtS(s[1])} ; cis ${fmtS(s[2])} ; trans ${fmtS(s[3])}. Les autres substituants sont des H (0).</span>`, a: d, tol: 0.02, unit: 'ppm', exp: `δ = 5,25 + I(${P[pos].split(' ')[0]}) = 5,25 + (${fmtS(s[1 + pos])}) = <b>${fmtS(d)} ppm</b>. (Les deux autres positions sont occupées par des H → 0.)` };
});

/* ---------- MODULE 1 : bases ---------- */
addModule({
  id: 'r1', exam: 'rmn', emoji: '🧲', title: '1. Les bases : lire l’axe d’un spectre', time: '10 min', sub: 'ppm, blindage, solvant, Hz',
  lessons: [
    { t: 'La RMN, c’est quoi ? 🤔', h: `<p>Imagine que chaque atome d’<b>hydrogène</b> (H) d’une molécule est une <b>petite boussole</b>.</p>
      <p>On met la molécule dans un <b>énorme aimant</b>, puis on envoie des <b>ondes radio</b>. Chaque H « répond » à une fréquence un peu différente selon <b>ce qu’il a autour de lui</b> (ses voisins, un O à côté, une double liaison…).</p>
      <div class="box idea">🎵 Pense à une chorale : chaque H chante une note. Le <b>spectre</b>, c’est l’enregistrement de toutes les notes. En l’écoutant bien, on devine <b>qui</b> chante et <b>où il est placé</b> dans la molécule.</div>
      <p>Il y a deux RMN à connaître :</p>
      <table class="t"><tr><th>RMN ¹H</th><th>RMN ¹³C</th></tr><tr><td>On écoute les <b>H</b>. Très riche : position, nombre de H, voisins.</td><td>On écoute les <b>carbones</b>. Donne le squelette : combien de C différents, quels types (C=O, C=C…).</td></tr></table>
      <div class="box key">🎯 But à l’examen : à partir des spectres, retrouver <b>la formule développée</b> d’une molécule, ou calculer la <b>composition d’un mélange</b>.</div>`,
      check: { c: 'r.base', type: 'qcm', q: 'À quoi sert principalement la RMN en chimie analytique ?', opts: ['Trouver la structure d’une molécule (et doser des mélanges)', 'Mesurer la masse d’un échantillon', 'Mesurer le pH', 'Faire chauffer la molécule'], a: 0, exp: 'La RMN « écoute » chaque H (ou C) et nous dit son environnement → on reconstruit la structure. Avec les intégrations, on peut aussi doser un mélange.' } },
    { t: 'L’axe en ppm se lit de DROITE à GAUCHE ⬅️', h: `<p>L’axe horizontal s’appelle <b>δ (delta)</b>, en <b>ppm</b>. Il va de 0 (à droite) vers 12 (à gauche) pour le ¹H.</p>
      ${SPEC([{ d: 0, n: 1, h: .5, lab: 'TMS (0)' }, { d: 1.2, n: 3, h: .7, lab: 'CH₃' }, { d: 4.1, n: 4, h: .5, lab: 'O–CH₂' }, { d: 9.7, n: 1, h: .4, lab: 'CHO' }])}
      <div class="box idea">🧥 <b>Le manteau d’électrons.</b> Chaque H est protégé par un petit manteau d’électrons = il est <b>blindé</b>.<br>Si un atome <b>gourmand en électrons</b> (O, N, Cl, F, C=O) est juste à côté, il <b>tire le manteau</b> vers lui. Le H a « froid » → il est <b>déblindé</b> → son signal part <b>vers la gauche</b> (δ plus grand).</div>
      <p>• Le <b>TMS</b> (tétraméthylsilane) sert de référence : il est à <b>0 ppm</b>, tout à droite.<br>• Plus il y a d’atomes gourmands proches, plus on va à gauche.</p>
      <div class="box ex">Exemple : un CH₃ tout seul dans une chaîne → ≈ 0,9 ppm. Un CH₃ collé à un O (O–CH₃) → ≈ 3,7 ppm. L’O a « volé le manteau ».</div>`,
      check: { c: 'r.deblind', type: 'qcm', q: 'Lequel de ces H sort le plus à GAUCHE (δ le plus grand) ?', opts: ['Le H d’un CH₃ collé à un oxygène (O–CH₃)', 'Le H d’un CH₃ d’une chaîne carbonée (CH₃–CH₂–)', 'Le TMS'], a: 0, exp: 'L’oxygène est très électronégatif : il « vole » les électrons du CH₃ → H déblindé → signal vers la gauche (≈ 3,7 ppm contre ≈ 0,9 ppm pour un CH₃ normal, et 0 pour le TMS).' } },
    { t: 'Le solvant et la fréquence de l’appareil', h: `<p>Pour faire le spectre, on dissout la molécule dans un solvant <b>deutéré</b> : ses H sont remplacés par des D (deutérium), qui sont <b>invisibles</b> en RMN ¹H. Sinon on ne verrait que le solvant !</p>
      <div class="box key">Le plus utilisé : <b>CDCl₃</b>. Il en reste un tout petit peu non deutéré → petit pic à <b>7,26 ppm</b> (¹H) et <b>77,16 ppm</b> en ¹³C (en forme de 3 pics). <b>Ne l’attribue jamais à ta molécule</b> 😉</div>
      <p>Sur les spectres, on lit souvent « 400 MHz » : c’est la <b>fréquence de l’appareil</b>. Elle sert à convertir les ppm en Hz :</p>
      <p class="center"><span class="formula">ν (Hz) = δ (ppm) × fréquence (MHz)</span></p>
      <div class="box ex"><b>Exemple de l’annale 2023 :</b> le pic à 2,10 ppm est noté 421,27 Hz. Donc fréquence = 421,27 ÷ 2,10 ≈ <b>200 MHz</b>.<br><b>Remarque annale 2021 :</b> le titre dit « 400 MHz » mais le tableau donne 6,5088 ppm ↔ 1302,616 Hz (rapport = 200). Pas de panique : pour calculer les J, <b>utilise directement les différences de Hz du tableau</b>, c’est toujours juste.</div>
      <p class="small">💡 Le plus simple à l’examen : si on te donne les valeurs en Hz, calcule les J directement en Hz (différences), pas besoin de la fréquence.</p>`,
      check: { c: 'r.ppm_hz', type: 'num', q: 'Un pic est à 3,00 ppm sur un spectromètre 300 MHz. Sa fréquence en Hz ?', a: 900, tol: 1, unit: 'Hz', exp: 'ν = 3,00 × 300 = 900 Hz.' } }
  ],
  qs: [
    { c: 'r.base', type: 'qcm', q: 'Où se trouve le signal du TMS (la référence) sur un spectre RMN ?', opts: ['À 0 ppm, tout à droite', 'À 12 ppm, tout à gauche', 'Au milieu, à 5 ppm', 'Il n’apparaît jamais'], a: 0, exp: 'Le TMS est la référence : on a décidé que son signal est à 0 ppm. Il est à droite car ses H sont très protégés (blindés).' },
    { c: 'r.deblind', type: 'vf', q: 'Plus un H est déblindé, plus son δ est petit.', a: false, exp: 'C’est l’inverse ! Déblindé = il a perdu son « manteau » d’électrons = il part vers la <b>gauche</b> = δ <b>grand</b>.' },
    { c: 'r.deblind', type: 'qcm', q: 'Pourquoi le CH₂ de CH₃–CH₂–Cl sort-il vers 3,5 ppm alors qu’un CH₂ d’alcane sort vers 1,3 ppm ?', opts: ['Le chlore est électronégatif : il attire les électrons, le CH₂ est déblindé', 'Le chlore est lourd donc il ralentit le signal', 'Parce que le CH₂ a plus de voisins', 'À cause du solvant'], a: 0, exp: 'Le Cl est un atome « gourmand en électrons » : il tire le manteau d’électrons du CH₂ voisin → déblindage → δ plus grand (vers la gauche).' },
    { c: 'r.solv', type: 'qcm', q: 'Dans un spectre ¹H fait dans CDCl₃, tu vois un petit singulet à 7,26 ppm. C’est…', opts: ['Le pic résiduel du solvant (CHCl₃)', 'Un H aromatique de ta molécule', 'Un aldéhyde', 'Le TMS'], a: 0, exp: 'CDCl₃ contient toujours un peu de CHCl₃ non deutéré → pic à 7,26 ppm. Ce n’est pas ta molécule.' },
    { c: 'r.solv', type: 'qcm', q: 'Sur un spectre ¹³C dans CDCl₃, il y a 3 petits pics serrés autour de 77,16 ppm. C’est…', opts: ['Le solvant CDCl₃', 'Un carbone C–O de ta molécule', 'Un CH₃', 'Un C=O'], a: 0, exp: 'C’est le carbone du CDCl₃ (77,16 ppm). Il fait 3 pics car il est couplé à un deutérium (on verra pourquoi au module fluor).' },
    { c: 'r.ppm_hz', type: 'num', q: 'Annale 2023 : le pic à 9,62 ppm correspond à 2886,0 Hz. Quelle est la fréquence du spectromètre ?', a: 300, tol: 2, unit: 'MHz', exp: 'Fréquence = Hz ÷ ppm = 2886,0 ÷ 9,62 = <b>300 MHz</b>.' },
    { c: 'r.ppm_hz', type: 'num', q: 'Un signal est à 1,32 ppm sur un appareil 200 MHz. En Hz ?', a: 264, tol: 1, unit: 'Hz', exp: '1,32 × 200 = <b>264 Hz</b> (c’est bien le 264,19 Hz de l’annale 2023 !).' },
    { c: 'r.solv', type: 'vf', q: 'On utilise un solvant deutéré pour que les H du solvant ne cachent pas les signaux de la molécule.', a: true, exp: 'Exact : le D (deutérium) ne se voit pas en RMN ¹H. Le solvant devient presque invisible.' }
  ]
});

/* ---------- MODULE 2 : insaturations ---------- */
addModule({
  id: 'r2', exam: 'rmn', emoji: '🔢', title: '2. Le nombre d’insaturations', time: '8 min', sub: 'toujours la 1ʳᵉ question',
  lessons: [
    { t: 'La formule magique (elle est dans tes tables !)', h: `<p>C’est <b>toujours la première question</b> de l’examen. Elle te dit combien il y a de <b>doubles liaisons + cycles</b> dans la molécule.</p>
      <p class="center"><span class="formula">Nᵢ = c − (h + x)/2 + n/2 + 1</span></p>
      <table class="t"><tr><th>lettre</th><th>c’est quoi</th></tr><tr><td>c</td><td>nombre de C</td></tr><tr><td>h</td><td>nombre de H</td></tr><tr><td>x</td><td>nombre d’halogènes (F, Cl, Br, I) — ils comptent comme des H</td></tr><tr><td>n</td><td>nombre de N</td></tr><tr><td>O</td><td><b>NE COMPTE PAS</b> 🙅‍♀️</td></tr></table>
      <div class="box ex"><b>Annale 2021 : C₅H₈O₃</b><br>Nᵢ = 5 − 8/2 + 0 + 1 = 5 − 4 + 1 = <b>2</b><br><b>Annale 2023 : C₅H₈O₂</b> → 5 − 4 + 1 = <b>2</b><br><b>CF₃CH₂Cl = C₂H₂ClF₃</b> → x = 4 halogènes → 2 − (2+4)/2 + 1 = 2 − 3 + 1 = <b>0</b></div>`,
      check: { c: 'r.ni', type: 'num', q: 'Calcule Nᵢ pour C₄H₈O.', a: 1, tol: 0.01, exp: 'Nᵢ = 4 − 8/2 + 1 = 4 − 4 + 1 = 1. (L’oxygène ne compte pas.)' } },
    { t: 'Que veut dire le résultat ?', h: `<table class="t"><tr><th>Ce qu’on a</th><th>vaut</th></tr><tr><td>1 double liaison (C=C ou C=O)</td><td>1</td></tr><tr><td>1 cycle</td><td>1</td></tr><tr><td>1 triple liaison (C≡C, C≡N)</td><td>2</td></tr><tr><td>1 benzène (cycle + 3 C=C)</td><td><b>4</b></td></tr></table>
      <div class="box idea">🧩 Nᵢ = 2 avec 2 oxygènes et un signal ¹³C vers 165–200 ppm → probablement <b>un C=O + un C=C</b> (c’est le cas des deux annales !).<br>Nᵢ ≥ 4 et des H vers 7–8 ppm → pense <b>benzène</b>.<br>Nᵢ = 0 → aucune double liaison, aucun cycle.</div>
      <p>À l’examen, écris : « Nᵢ = 2 : soit 2 doubles liaisons, soit 1 double liaison + 1 cycle, soit 2 cycles, soit 1 triple liaison. » Puis les spectres te diront laquelle.</p>`,
      check: { c: 'r.ni', type: 'qcm', q: 'Nᵢ = 4 et des signaux ¹H entre 7 et 8 ppm. Que suspectes-tu ?', opts: ['Un cycle benzénique', '4 C=O', 'Une chaîne sans double liaison', 'Un alcool'], a: 0, exp: 'Un benzène compte pour 4 (1 cycle + 3 C=C), et ses H sortent entre 6,5 et 8 ppm.' } }
  ],
  qs: [
    { c: 'r.ni', type: 'num', q: 'Calcule Nᵢ pour <b>C₅H₈O₃</b> (annale 2021).', a: 2, tol: 0.01, exp: 'c = 5, h = 8, pas d’halogène ni d’azote. Nᵢ = 5 − 8/2 + 1 = 5 − 4 + 1 = <b>2</b>. Les 3 O ne comptent pas.' },
    { c: 'r.ni', type: 'qcm', q: 'Dans la formule de Nᵢ, que fait-on des atomes d’oxygène ?', opts: ['On les ignore', 'On les compte comme des H', 'On les compte comme des C', 'On les divise par 2'], a: 0, exp: 'L’oxygène (comme le soufre) n’intervient pas : il fait 2 liaisons et s’insère dans la chaîne sans changer le compte.' },
    { c: 'r.ni', type: 'qcm', q: 'Les halogènes (Cl, F, Br, I) dans la formule de Nᵢ…', opts: ['comptent comme des H', 'ne comptent pas', 'comptent comme des C', 'comptent comme des N'], a: 0, exp: 'Un halogène fait 1 seule liaison, comme un H → on l’ajoute à h : (h + x)/2.' },
    { c: 'r.ni', type: 'num', q: 'Calcule Nᵢ pour <b>C₇H₆O</b> (benzaldéhyde).', a: 5, tol: 0.01, exp: 'Nᵢ = 7 − 6/2 + 1 = 7 − 3 + 1 = <b>5</b> → benzène (4) + C=O (1). Logique !' },
    { c: 'r.ni', type: 'vf', q: 'Un cycle benzénique compte pour 3 insaturations.', a: false, exp: 'Il compte pour <b>4</b> : 3 doubles liaisons C=C + 1 cycle.' },
    { c: 'r.ni', type: 'num', q: 'Calcule Nᵢ pour <b>C₃H₃N</b> (acrylonitrile CH₂=CH–C≡N).', a: 3, tol: 0.01, exp: 'Nᵢ = 3 − 3/2 + 1/2 + 1 = 3 − 1,5 + 0,5 + 1 = <b>3</b> → C=C (1) + C≡N (2). ✔️' }
  ]
});

/* ---------- MODULE 3 : nombre de signaux & intégration ---------- */
addModule({
  id: 'r3', exam: 'rmn', emoji: '📊', title: '3. Spectre ¹H : nombre de signaux et intégration', time: '12 min', sub: 'combien de sortes de H, combien de H',
  lessons: [
    { t: 'Les 4 infos d’un spectre ¹H 🗝️', h: `<p>Un spectre ¹H te donne <b>4 informations</b>. Retiens ce tableau, c’est la base de tout :</p>
      <table class="t"><tr><th>Ce que tu regardes</th><th>Ce que ça t’apprend</th></tr>
      <tr><td>1. Le <b>nombre de signaux</b></td><td>Combien de <b>sortes</b> de H différents</td></tr>
      <tr><td>2. La <b>position δ</b> (ppm)</td><td><b>Où</b> est le H (à côté d’un O ? d’un C=O ? sur un C=C ?)</td></tr>
      <tr><td>3. L’<b>intégration</b> (escalier)</td><td><b>Combien</b> de H dans ce signal</td></tr>
      <tr><td>4. La <b>multiplicité</b> (s, d, t, q…)</td><td>Combien de H <b>voisins</b></td></tr></table>
      <div class="box idea">🕵️ Tu es détective : chaque info est un indice. Ensemble, elles donnent le coupable (la molécule).</div>` },
    { t: 'Des H « jumeaux » = 1 seul signal', h: `<p>Deux H qui ont <b>exactement le même entourage</b> sont <b>équivalents</b> : ils donnent <b>le même signal</b>.</p>
      <div class="box ex"><b>Éthanol CH₃–CH₂–OH</b> → 3 sortes de H : CH₃ (3 H), CH₂ (2 H), OH (1 H) → <b>3 signaux</b>.<br>
      <b>Isopropanol (CH₃)₂CH–OH</b> → les 2 CH₃ sont jumeaux → CH₃ (6 H), CH (1 H), OH (1 H) → <b>3 signaux</b>.<br>
      <b>Acétate d’éthyle CH₃–C(=O)–O–CH₂–CH₃</b> → CH₃ côté C=O, CH₂, CH₃ côté éthyle → <b>3 signaux</b>.<br>
      <b>Acétone CH₃–C(=O)–CH₃</b> → les 2 CH₃ sont symétriques → <b>1 seul signal</b> (6 H).</div>
      <div class="box warn">⚠️ Sur un alcène =CH₂, les 2 H ne sont <b>pas</b> forcément jumeaux (l’un est côté cis, l’autre côté trans) → 2 signaux différents (comme dans l’annale 2021 : 5,87 et 6,46 ppm).</div>`,
      check: { c: 'r.equiv', type: 'num', q: 'Combien de signaux en RMN ¹H pour le propanoate de méthyle CH₃–CH₂–C(=O)–O–CH₃ ?', a: 3, tol: 0.01, exp: 'CH₃ (de l’éthyle), CH₂, O–CH₃ → 3 sortes de H → 3 signaux.' } },
    { t: 'L’intégration : compter les H 🧮', h: `<p>Au-dessus de chaque signal, il y a une marche d’escalier (ou un nombre). <b>La hauteur de la marche est proportionnelle au nombre de H.</b></p>
      <div class="box key"><b>Méthode en 3 étapes</b><br>1) Divise toutes les hauteurs par la <b>plus petite</b>.<br>2) Arrondis (si tu obtiens 1,5 → multiplie tout par 2).<br>3) <b>Vérifie</b> : la somme doit faire le nombre de H de la formule brute.</div>
      <div class="box ex"><b>Annale 2021 (C₅H₈O₃)</b> : hauteurs 106 ; 104 ; 105 ; 208 ; 212 ; 106.<br>Plus petite ≈ 104 → 1 ; 1 ; 1 ; 2 ; 2 ; 1 → total <b>8 H</b> = les 8 H de C₅H₈O₃ ✔️</div>
      <div class="box ex"><b>Autre méthode</b> : somme des hauteurs ÷ nombre total de H = hauteur pour 1 H.<br>(106+104+105+208+212+106) = 841 ; 841 ÷ 8 = 105 par H. Puis 208 ÷ 105 ≈ 2 H. ✔️</div>`,
      check: { c: 'r.integ', type: 'qcm', q: 'Intégrations : 50 ; 100 ; 150. Formule : 6 H. Répartition ?', opts: ['1 H ; 2 H ; 3 H', '2 H ; 2 H ; 2 H', '1 H ; 1 H ; 4 H', '3 H ; 2 H ; 1 H'], a: 0, noshuf: true, exp: 'On divise par 50 → 1 ; 2 ; 3 → total 6 H ✔️' } }
  ],
  qs: [
    { c: 'r.equiv', type: 'num', q: 'Combien de signaux en ¹H pour l’acétone CH₃–C(=O)–CH₃ ?', a: 1, tol: 0.01, exp: 'Les deux CH₃ sont placés symétriquement de chaque côté du C=O : ils ont exactement le même entourage → <b>1 seul signal</b> (6 H).' },
    { c: 'r.equiv', type: 'num', q: 'Combien de signaux en ¹H pour le propan-1-ol CH₃–CH₂–CH₂–OH ?', a: 4, tol: 0.01, exp: 'CH₃ ; CH₂ du milieu ; CH₂ collé à OH ; OH → les 2 CH₂ ne sont pas jumeaux (l’un touche l’O, l’autre non) → <b>4 signaux</b>.' },
    { c: 'r.equiv', type: 'qcm', q: 'Isopropanol (CH₃)₂CH–OH : combien de H dans le signal des CH₃ ?', opts: ['6', '3', '2', '1'], a: 0, noshuf: true, exp: 'Les 2 CH₃ sont équivalents (tous deux attachés au même CH) → un seul signal de 3 + 3 = <b>6 H</b>.' },
    { c: 'r.integ', type: 'qcm', q: 'Annale 2023, exo 2 (C₅H₈O₂) : intégrations 1 ; 1 ; 1 ; 2 ; 3. Ça fait bien le compte ?', opts: ['Oui : 1+1+1+2+3 = 8 H, comme dans C₅H₈O₂', 'Non, il manque des H', 'Non, il y a trop de H', 'On ne peut pas savoir'], a: 0, exp: '1+1+1+2+3 = 8 = le nombre de H de C₅H₈O₂. Toujours faire cette vérification !' },
    { c: 'r.integ', type: 'num', q: 'Molécule à 10 H. Intégrations : 22 ; 44 ; 66 ; 88. Combien de H dans le signal d’intégration 88 ?', a: 4, tol: 0.01, exp: 'On divise par 22 → 1 ; 2 ; 3 ; 4 → total 10 ✔️. Le signal de 88 = <b>4 H</b>.' },
    { c: 'r.integ', type: 'vf', q: 'Un signal plus haut (pic plus grand) a forcément plus de H : je compte avec la hauteur des pics.', a: false, exp: 'Non ! On compte avec la <b>courbe d’intégration</b> (l’aire = la marche d’escalier), pas avec la hauteur des pics. Un multiplet étalé a des pics plus petits mais peut avoir beaucoup de H.' },
    { c: 'r.equiv', type: 'qcm', q: 'Dans le groupe vinyle CH₂=CH–COOR, les 2 H du CH₂ donnent…', opts: ['2 signaux différents (l’un cis, l’autre trans par rapport au COOR)', '1 seul signal de 2 H', 'Aucun signal', '1 signal de 3 H avec le CH'], a: 0, exp: 'Un des H du =CH₂ est du même côté que le COOR (cis), l’autre du côté opposé (trans). Entourages différents → 2 signaux. C’est exactement 5,87 et 6,46 ppm dans l’annale 2021.' }
  ]
});

/* ---------- MODULE 4 : déplacement chimique ---------- */
addModule({
  id: 'r4', exam: 'rmn', emoji: '🗺️', title: '4. Le déplacement chimique : la carte des zones', time: '12 min', sub: 'où sort chaque type de H',
  lessons: [
    { t: 'La carte à connaître (tu l’as dans tes tables)', h: `${SPEC([{ d: 0.9, n: 3, h: .5, lab: 'CH₃' }, { d: 2.1, n: 1, h: .6, lab: 'CH₃C=O' }, { d: 3.7, n: 1, h: .6, lab: 'OCH₃' }, { d: 5.5, n: 2, h: .5, lab: 'C=CH' }, { d: 7.3, n: 2, h: .5, lab: 'Ar–H' }, { d: 9.7, n: 1, h: .4, lab: 'CHO' }])}
      <table class="t"><tr><th>δ (ppm)</th><th>Type de H</th><th>Exemple des annales</th></tr>
      <tr><td>0,9 – 1,5</td><td>CH₃, CH₂ « normaux »</td><td>CH₃ de l’éthyle ≈ 1,2–1,4</td></tr>
      <tr><td>2,0 – 2,5</td><td>H à côté d’un C=O</td><td>CH₃–C(=O)– ≈ 2,0–2,1</td></tr>
      <tr><td>3,3 – 4,5</td><td>H sur un C lié à O</td><td>O–CH₃ ≈ 3,7 ; O–CH₂ d’ester ≈ 4,1–4,3</td></tr>
      <tr><td>4,5 – 6,5</td><td>alcènes C=C–H</td><td>5,87 / 6,16 / 6,46 (2021)</td></tr>
      <tr><td>6,5 – 8</td><td>aromatiques</td><td>benzène ≈ 7,3</td></tr>
      <tr><td>9 – 10</td><td>aldéhyde –CHO</td><td>9,62 (2023)</td></tr>
      <tr><td>10 – 13</td><td>acide –COOH</td><td></td></tr>
      <tr><td>1 – 5 (variable)</td><td>OH, NH : singulet <b>large</b></td><td>OH à 2,37 (2021), 1,80 (2023)</td></tr></table>
      <div class="box idea">🧠 Astuce mémoire : « <b>Alkyle 1, Cétone 2, Oxygène 4, Alcène 5-6, Benzène 7, Aldéhyde 10</b> »</div>`,
      check: { c: 'r.zones1H', type: 'qcm', q: 'Un singulet d’1 H à 9,62 ppm, c’est typiquement…', opts: ['Un aldéhyde –CHO', 'Un CH₃', 'Un H aromatique', 'Un OH'], a: 0, exp: 'Entre 9 et 10 ppm → aldéhyde. C’est le cas de l’annale 2023 exo 2.' } },
    { t: 'Les H « mobiles » : OH, NH, COOH', h: `<p>Le H d’un OH (alcool) est spécial : il <b>saute</b> d’une molécule à l’autre en permanence.</p>
      <div class="box key">Conséquences :<br>• signal en <b>singulet</b>, souvent <b>large</b> (une petite bosse) ;<br>• position <b>variable</b> (1 à 5 ppm pour un alcool) ;<br>• il <b>ne couple pas</b> avec ses voisins (et ses voisins ne le « voient » pas) ;<br>• en analyse quantitative, on <b>évite</b> de l’utiliser (intégration peu fiable).</div>
      ${SPEC([{ d: 2.37, br: true, h: .35, lab: 'OH (2,37) bosse large' }, { d: 3.87, n: 3, h: .6, lab: 'CH₂–OH' }, { d: 4.31, n: 3, h: .6, lab: 'CH₂–O–C=O' }], { max: 7 })}
      <p class="small">Annale 2021 : la bosse à 2,37 ppm (1 H) = le OH.</p>` },
    { t: 'Utiliser les tables « M–X » 📖', h: `<p>À l’examen, <b>les tables sont fournies</b> : pas besoin de tout connaître par cœur, il faut savoir les <b>lire</b>.</p>
      <div class="box key"><b>Légende</b> : trait plein ▮ = <b>CH₃</b> · rond vide ○ = <b>CH₂</b> · rond plein ● = <b>CH</b></div>
      <p>• Table « <b>M–X</b> » : le H est sur le carbone <b>directement collé</b> à X.<br>• Table « <b>M–C–X</b> » : X est <b>un carbone plus loin</b> (effet plus faible).</p>
      <div class="box ex"><b>Acétate d’éthyle CH₃–C(=O)–O–CH₂–CH₃</b><br>• CH₃–C(=O)OR → ligne M–C(=O)OR, trait ▮ ≈ <b>2,0</b><br>• O–CH₂ → ligne M–OC(=O)R, rond vide ○ ≈ <b>4,1</b><br>• CH₃ de l’éthyle → ligne M–C–OC(=O)R (l’ester est 1 C plus loin), ▮ ≈ <b>1,3</b></div>
      <div class="box ex"><b>Propanoate de méthyle CH₃–CH₂–C(=O)–O–CH₃</b><br>• O–CH₃ → M–OC(=O)R, ▮ ≈ <b>3,6–3,7</b><br>• CH₂–C(=O) → M–C(=O)OR, ○ ≈ <b>2,2–2,3</b><br>• CH₃ → M–C–C(=O)OR, ▮ ≈ <b>1,1</b></div>`,
      check: { c: 'r.tables', type: 'qcm', q: 'Dans les tables, un rond vide ○ correspond à…', opts: ['un CH₂', 'un CH₃', 'un CH', 'un OH'], a: 0, exp: 'Trait plein = CH₃, rond vide = CH₂, rond plein = CH.' } }
  ],
  qs: [
    { c: 'r.zones1H', type: 'match', q: 'Associe chaque type de H à sa zone (ppm) :', pairs: [['CH₃ d’une chaîne alkyle', '0,9 – 1,5'], ['CH₃ collé à un C=O', '2,0 – 2,5'], ['H sur un C lié à un O', '3,3 – 4,5'], ['H d’alcène C=C–H', '4,5 – 6,5'], ['H aromatique', '6,5 – 8'], ['H d’aldéhyde', '9 – 10']], exp: 'Plus le H est entouré d’atomes « gourmands » (O, C=O) ou de doubles liaisons, plus il va à gauche.' },
    { c: 'r.zones1H', type: 'qcm', q: 'Dans l’acétate d’éthyle, un singulet de 3 H à 2,0 ppm correspond à…', opts: ['CH₃–C(=O) (le méthyle côté carbonyle)', 'CH₃ de l’éthyle', 'O–CH₂', 'Un OH'], a: 0, exp: 'Singulet (pas de voisins : le C=O n’a pas de H) + 2,0 ppm (zone « à côté d’un C=O ») → CH₃–C(=O).' },
    { c: 'r.zones1H', type: 'qcm', q: 'Un singulet de 3 H à 3,7 ppm dans un ester, c’est…', opts: ['O–CH₃', 'CH₃–C=O', 'CH₃ d’alkyle', 'un aldéhyde'], a: 0, exp: 'Zone 3,3–4,5 = H sur un C lié à O. Singulet de 3 H → un CH₃ sans voisin → O–CH₃ (ex : propanoate de méthyle).' },
    { c: 'r.exch', type: 'qcm', q: 'Annale 2021 : une petite bosse large, 1 H, à 2,37 ppm, molécule avec un alcool. C’est…', opts: ['Le H du OH', 'Un CH₃', 'Un H d’alcène', 'Le solvant'], a: 0, exp: 'Singulet large + 1 H + position « bizarre » (pas dans une zone classique) + il y a un alcool → H mobile du OH.' },
    { c: 'r.exch', type: 'vf', q: 'Le H d’un OH d’alcool apparaît en général en singulet (souvent large) et ne couple pas avec ses voisins.', a: true, exp: 'Oui, car il s’échange très vite entre molécules : les voisins « n’ont pas le temps » de le sentir.' },
    { c: 'r.deblind', type: 'order', q: 'Range ces H du plus à DROITE (δ petit) au plus à GAUCHE (δ grand) :', items: ['CH₃–CH₂ (alkyle)', 'CH₃–C(=O)', 'O–CH₃', 'C=C–H', 'Ar–H (benzène)', 'CHO'], exp: '≈ 0,9 → 2,1 → 3,7 → 5,5 → 7,3 → 9,7 ppm.' },
    { c: 'r.tables', type: 'qcm', q: 'Pour le CH₃ de l’éthyle dans CH₃–CH₂–O–C(=O)–CH₃, quelle ligne des tables utiliser ?', opts: ['M–C–OC(=O)R (l’ester est un carbone plus loin)', 'M–OC(=O)R', 'M–C(=O)OR', 'M–OH'], a: 0, exp: 'Le CH₃ n’est pas collé à l’O : il y a le CH₂ entre les deux. Donc l’ester est « un carbone plus loin » → table M–C–X → ≈ 1,3 ppm.' },
    { c: 'r.tables', type: 'qcm', q: 'Dans les tables, quelle est la valeur approximative d’un O–CH₂ d’ester (ligne M–OC(=O)R, rond vide) ?', opts: ['≈ 4,1 ppm', '≈ 1,3 ppm', '≈ 2,2 ppm', '≈ 7,3 ppm'], a: 0, exp: 'Ligne M–OC(=O)R : CH₃ ≈ 3,6 ; CH₂ ≈ 4,1 ; CH ≈ 4,9. Un CH₂ collé à l’O d’un ester sort vers 4,1 ppm.' },
    { c: 'r.zones1H', type: 'qcm', q: 'Annale 2023 exo 1 : un quadruplet de 2 H à 4,1–4,2 ppm dans l’acétate d’éthyle, c’est…', opts: ['O–CH₂ de l’éthyle', 'CH₃–C=O', 'CH de l’isopropanol', 'OH'], a: 0, exp: '4,1 ppm = C lié à O. 2 H = un CH₂. Quadruplet = 3 voisins (le CH₃) → O–CH₂–CH₃.' }
  ]
});

/* ---------- MODULE 5 : multiplicité & J ---------- */
addModule({
  id: 'r5', exam: 'rmn', emoji: '🔱', title: '5. Multiplicité (n+1) et constantes de couplage J', time: '20 min', sub: 'LE point clé des annales',
  lessons: [
    { t: 'La règle du n+1 👂', h: `<p>Un H « <b>entend</b> » les H qui sont sur le ou les <b>carbones juste à côté</b>. Chaque voisin dédouble son signal.</p>
      <div class="box key"><b>n voisins → n + 1 pics</b></div>
      <div class="grid2"><div>${MULT(1, 'singulet (0 voisin)')}${MULT(2, 'doublet (1 voisin)')}${MULT(3, 'triplet (2 voisins)')}</div><div>${MULT(4, 'quadruplet (3 voisins)')}${MULT(5, 'quintuplet (4)')}${MULT(7, 'heptuplet (6 voisins)')}</div></div>
      <p class="small">Les hauteurs suivent le triangle de Pascal : 1:1 / 1:2:1 / 1:3:3:1…</p>
      <div class="box ex"><b>Groupe éthyle –CH₂–CH₃</b> : le CH₃ a 2 voisins (le CH₂) → <b>triplet</b> ; le CH₂ a 3 voisins (le CH₃) → <b>quadruplet</b>.<br><b>Groupe isopropyle (CH₃)₂CH–</b> : les CH₃ ont 1 voisin → <b>doublet</b> ; le CH a 6 voisins → <b>heptuplet</b> (septuplet).</div>`,
      check: { c: 'r.nplus1', type: 'qcm', q: 'Le CH₂ de CH₃–CH₂–O– a combien de pics ?', opts: ['4 (quadruplet)', '3 (triplet)', '2 (doublet)', '1 (singulet)'], a: 0, noshuf: true, exp: 'Voisins = les 3 H du CH₃ (de l’autre côté c’est un O, sans H) → 3 + 1 = 4 → quadruplet.' } },
    { t: 'Les pièges du n+1 ⚠️', h: `<div class="box warn"><b>Piège 1</b> : les H d’un même groupe ne se voient pas entre eux. Un CH₃ ne se dédouble pas tout seul.</div>
      <div class="box warn"><b>Piège 2</b> : un O, un C=O ou un C sans H entre deux groupes <b>coupe la communication</b>.<br>Ex : CH₃–C(=O)–O–CH₂ : le CH₃ n’a <b>aucun voisin</b> (le C=O n’a pas de H) → <b>singulet</b>. Le O–CH₃ d’un ester → <b>singulet</b>.</div>
      <div class="box warn"><b>Piège 3</b> : le H d’un OH ne couple (presque) jamais → singulet large, et il ne compte pas comme voisin.</div>
      <div class="box ex">Annale 2021, partie B : acétate d’éthyle → CH₃CO <b>s</b> ; OCH₂ <b>q</b> ; CH₃ <b>t</b>. Propanoate de méthyle → CH₃ <b>t</b> ; CH₂ <b>q</b> ; OCH₃ <b>s</b>.</div>`,
      check: { c: 'r.nplus1', type: 'qcm', q: 'Le CH₃ de CH₃–C(=O)–O–CH₂–CH₃ (côté C=O) apparaît en…', opts: ['singulet', 'triplet', 'quadruplet', 'doublet'], a: 0, exp: 'Son seul voisin est le carbone du C=O, qui ne porte aucun H → 0 voisin → singulet.' } },
    { t: 'La constante de couplage J (en Hz) 📏', h: `<p><b>J</b> = l’<b>écart entre deux pics voisins</b> d’un multiplet. Il se donne en <b>Hz</b>.</p>
      ${MULT(4, 'J = écart entre 2 pics voisins')}
      <div class="box key"><b>Si on te donne les Hz</b> → J = simple soustraction.<br><b>Si on te donne les ppm</b> → J = Δppm × fréquence (MHz).</div>
      <div class="box ex"><b>Annale 2023 exo 1</b> (quadruplet) : 847,72 ; 840,58 ; 833,43 ; 826,29 Hz<br>J = 847,72 − 840,58 = <b>7,14 Hz</b> (et 840,58 − 833,43 = 7,15 : pareil ✔️)<br>Le triplet à 1,32 ppm : 271,32 ; 264,19 ; 257,02 Hz → J = <b>7,1 Hz</b> → même J → ils sont voisins : c’est l’éthyle de l’acétate d’éthyle ! 🎯<br>Septuplet à 4,02 : J = 823,04 − 816,91 = <b>6,1 Hz</b> ; doublet à 1,21 : 244,30 − 238,17 = <b>6,1 Hz</b> → l’isopropyle.</div>
      <div class="box idea">🔑 <b>Deux groupes qui couplent ensemble ont le MÊME J.</b> C’est comme une poignée de main : la même pour les deux.</div>`,
      check: { c: 'r.Jcalc', type: 'num', q: 'Un doublet a ses pics à 244,30 Hz et 238,17 Hz. J = ?', a: 6.13, tol: 0.05, unit: 'Hz', exp: 'J = 244,30 − 238,17 = 6,13 Hz ≈ 6,1 Hz.' } },
    { t: 'Le nom du couplage : ²J, ³J, ⁴J', h: `<p>Le petit chiffre en haut = <b>nombre de liaisons</b> entre les 2 H qui se parlent. On écrit par exemple <b>³J<sub>H2–H3</sub></b>.</p>
      <table class="t"><tr><th>Type</th><th>Situation</th><th>Valeur</th></tr>
      <tr><td>²J géminal</td><td>2 H sur le <b>même</b> C (ex : =CH₂)</td><td>alcène : 0–3 Hz</td></tr>
      <tr><td>³J vicinal</td><td>H sur 2 C voisins (H–C–C–H)</td><td>chaîne : 6–8 Hz</td></tr>
      <tr><td>³J <b>cis</b></td><td>alcène, H du même côté</td><td><b>6–11 Hz</b></td></tr>
      <tr><td>³J <b>trans</b></td><td>alcène, H opposés</td><td><b>12–19 Hz</b></td></tr>
      <tr><td>⁴J</td><td>4 liaisons (allylique, méta)</td><td>0–3 Hz</td></tr></table>
      <div class="box idea">🧠 « <b>Trans = Très grand</b> » (12–19 Hz). Cis = moyen (6–11). Géminal = minuscule (0–3).</div>
      <div class="box ex">Annale 2023 exo 2 : J = 10,8 Hz entre les deux H de la C=C → dans la zone <b>cis</b> (6–11) → les 2 H sont du même côté → isomère <b>Z</b>.</div>` },
    { t: 'Le doublet de doublets (dd) — annale 2021 🎯', h: `<p>Quand un H a <b>2 voisins différents</b> avec 2 J différents → <b>4 pics de même hauteur</b> = <b>doublet de doublets</b>.</p>
      ${DD(10.3, 4, 'dd : J grand = 10,3 Hz ; J petit = 1,6 Hz')}
      <div class="box key">Range les 4 fréquences : f1 &gt; f2 &gt; f3 &gt; f4<br><b>petit J = f1 − f2</b> · <b>grand J = f1 − f3</b></div>
      <div class="box ex"><b>Signal à 5,87 ppm (annale 2021)</b> : 1181,876 ; 1180,255 ; 1171,582 ; 1169,962 Hz<br>• petit J = 1181,876 − 1180,255 = <b>1,6 Hz</b> → ²J géminal (avec l’autre H du =CH₂)<br>• grand J = 1181,876 − 1171,582 = <b>10,3 Hz</b> → ³J <b>cis</b> (avec le H du =CH–)<br>Les 3 H du groupe vinyle CH₂=CH– sont tous des dd :<br>• 6,46 : J = 17,2 (trans) et 1,6 (gem)<br>• 6,16 : J = 17,2 (trans) et 10,3 (cis)<br>• 5,87 : J = 10,3 (cis) et 1,6 (gem)</div>`,
      check: { c: 'r.dd', type: 'qcm', q: 'Un signal fait 4 pics de même hauteur. C’est…', opts: ['Un doublet de doublets (2 voisins différents)', 'Un quadruplet (3 voisins équivalents)', 'Deux singulets', 'Un triplet'], a: 0, exp: 'Un quadruplet aurait des hauteurs 1:3:3:1. Quatre pics égaux = doublet de doublets.' } }
  ],
  qs: [
    { c: 'r.nplus1', type: 'qcm', q: `Voici un signal :<br>${MULT(3)}<br>Combien de H voisins ?`, opts: ['2', '3', '1', '4'], a: 0, noshuf: true, exp: '3 pics (1:2:1) = triplet → n + 1 = 3 → n = <b>2</b> voisins.' },
    { c: 'r.nplus1', type: 'qcm', q: 'Dans l’isopropanol (CH₃)₂CH–OH, le H du CH apparaît en…', opts: ['heptuplet (septuplet)', 'triplet', 'doublet', 'sextuplet'], a: 0, exp: 'Le CH a 6 voisins (les 2 CH₃ = 6 H, équivalents). Le OH ne couple pas. 6 + 1 = 7 → heptuplet. Annale 2023 : à 4,02 ppm.' },
    { c: 'r.nplus1', type: 'qcm', q: 'Et les CH₃ de l’isopropanol ?', opts: ['doublet', 'singulet', 'triplet', 'heptuplet'], a: 0, exp: 'Chaque CH₃ a 1 seul voisin : le H du CH → 1 + 1 = 2 → doublet (annale 2023 : 1,21 ppm, 6 H).' },
    { c: 'r.nplus1', type: 'match', q: 'Propanoate de méthyle CH₃–CH₂–C(=O)–O–CH₃ : associe chaque groupe à sa multiplicité.', pairs: [['CH₃ (de CH₃–CH₂)', 'triplet'], ['CH₂', 'quadruplet'], ['O–CH₃', 'singulet']], exp: 'CH₃ : 2 voisins (CH₂) → t. CH₂ : 3 voisins (CH₃), le C=O n’a pas de H → q. O–CH₃ : l’O n’a pas de H → 0 voisin → s.' },
    { c: 'r.Jcalc', type: 'num', q: 'Annale 2023 : septuplet de l’isopropanol, pics à 823,04 ; 816,91 ; 810,78 ; 804,65 ; 798,53 ; 792,41 ; 786,32 Hz. Calcule J.', a: 6.12, tol: 0.08, unit: 'Hz', exp: 'J = 823,04 − 816,91 = <b>6,13 Hz</b> (≈ 6,1 Hz). Tu peux aussi faire (823,04 − 786,32) ÷ 6 = 6,12 Hz (écart total ÷ nombre d’intervalles).' },
    { c: 'r.Jcalc', type: 'qcm', q: 'Un quadruplet a J = 7,1 Hz. Quel signal du même spectre est son voisin ?', opts: ['Le triplet qui a aussi J = 7,1 Hz', 'Le doublet à J = 6,1 Hz', 'Le singulet', 'N’importe lequel'], a: 0, exp: 'Deux groupes qui couplent ensemble partagent le même J. Quadruplet (CH₂) + triplet (CH₃) de même J = un groupe éthyle.' },
    { c: 'r.Jtype', type: 'match', q: 'Associe chaque couplage d’alcène à sa valeur :', pairs: [['³J trans', '12 – 19 Hz'], ['³J cis', '6 – 11 Hz'], ['²J géminal', '0 – 3 Hz']], exp: 'Trans = très grand ; cis = moyen ; géminal (même carbone) = tout petit.' },
    { c: 'r.Jtype', type: 'qcm', q: 'Deux H d’une C=C couplent avec J = 16 Hz. Ils sont…', opts: ['trans (de part et d’autre)', 'cis (même côté)', 'sur le même carbone', 'pas voisins'], a: 0, exp: '16 Hz est dans 12–19 Hz → trans.' },
    { c: 'r.Jtype', type: 'qcm', q: 'Comment noter le couplage entre deux H portés par deux carbones voisins (H–C–C–H) ?', opts: ['³J (3 liaisons)', '²J', '¹J', '⁴J'], a: 0, exp: 'On compte les liaisons : H–C (1), C–C (2), C–H (3) → ³J (vicinal).' },
    { c: 'r.dd', type: 'num', q: 'dd à 6,46 ppm (annale 2021) : 1302,616 ; 1300,994 ; 1285,377 ; 1283,757 Hz. Calcule le <b>grand</b> J.', a: 17.24, tol: 0.1, unit: 'Hz', hint: 'grand J = f1 − f3', exp: 'grand J = 1302,616 − 1285,377 = <b>17,24 Hz</b> → trans (12–19). Petit J = 1302,616 − 1300,994 = 1,6 Hz → géminal.' },
    { c: 'r.dd', type: 'num', q: 'dd à 6,16 ppm : 1247,646 ; 1237,349 ; 1230,402 ; 1220,109 Hz. Calcule le <b>petit</b> J.', a: 10.3, tol: 0.1, unit: 'Hz', exp: 'petit J = f1 − f2 = 1247,646 − 1237,349 = <b>10,3 Hz</b> (cis). Grand J = f1 − f3 = 1247,646 − 1230,402 = 17,2 Hz (trans). Ce H (=CH–) a un voisin cis et un voisin trans.' },
    { c: 'r.dd', type: 'qcm', q: `À quoi ressemble un doublet de doublets ?`, opts: [DD(10, 4), MULT(4), MULT(3)], a: 0, exp: 'dd = 4 pics de même hauteur (un doublet, dont chaque branche est re-dédoublée). Le 1:3:3:1 est un quadruplet.' },
    { c: 'r.Jtype', type: 'qcm', q: 'Annale 2023 exo 2 : les deux H de la C=C couplent avec J = 10,8 Hz. Stéréochimie ?', opts: ['Z (H cis, du même côté)', 'E (H trans)', 'On ne peut rien dire', 'Les H sont sur le même carbone'], a: 0, exp: '10,8 Hz est dans la zone cis (6–11 Hz), pas trans (12–19). Les 2 H sont du même côté → les 2 substituants (CHO et OEt) aussi → isomère <b>Z</b>.' }
  ]
});

/* ---------- MODULE 6 : δ théoriques ---------- */
addModule({
  id: 'r6', exam: 'rmn', emoji: '🧮', title: '6. Calculer les δ théoriques (Shoolery, Matter-Tobey)', time: '15 min', sub: 'la colonne « δ théorique » des tableaux',
  lessons: [
    { t: 'Pourquoi calculer ?', h: `<p>À l’examen, il y a toujours une colonne <b>« δ théorique »</b> à remplir. On compare la valeur calculée avec la valeur observée pour <b>prouver</b> l’attribution.</p>
      <div class="box key">3 outils (dans tes tables) :<br>• <b>CH₃</b> → lire la table M–X (trait ▮)<br>• <b>CH₂ et CH</b> → <b>Shoolery</b> (ou table M–X)<br>• <b>H d’alcène</b> → <b>Matter-Tobey</b></div>
      <p class="small">Pas de panique si le calcul ne tombe pas pile : ± 0,3 ppm c’est très bien.</p>` },
    { t: 'Shoolery : CH₂ et CH', h: `<p class="center"><span class="formula">CH₂ : δ = 1,25 + I₁ + I₂</span> &nbsp; <span class="formula">CH : δ = 1,50 + I₁ + I₂ + I₃</span></p>
      <table class="t"><tr><th>Groupe voisin</th><th>I</th><th>Groupe voisin</th><th>I</th></tr>
      <tr><td>Alkyle (R)</td><td>0,00</td><td>OH</td><td>1,70</td></tr><tr><td>HOCH₂–</td><td>0,30</td><td>OR</td><td>1,50</td></tr>
      <tr><td>C=C</td><td>0,80</td><td>OCOR</td><td>2,70</td></tr><tr><td>C₆H₅</td><td>1,30</td><td>Cl</td><td>2,00</td></tr>
      <tr><td>COR, CHO</td><td>1,20</td><td>COOR′</td><td>0,70</td></tr></table>
      <div class="box ex"><b>Exemple 1 (annale 2021)</b> : HO–CH₂–<u>CH₂</u>–O–C(=O)–CH=CH₂<br>Le CH₂ souligné a pour voisins : <b>OCOR</b> (2,70) et <b>HOCH₂–</b> (0,30)<br>δ = 1,25 + 2,70 + 0,30 = <b>4,25 ppm</b> (observé : 4,31 ✔️)</div>
      <div class="box ex"><b>Exemple 2</b> : CH₃–<u>CH₂</u>–C(=O)–O–CH₃ (propanoate de méthyle)<br>Voisins : alkyle (CH₃) = 0 et COOR′ = 0,70 → δ = 1,25 + 0 + 0,70 = <b>1,95 ppm</b></div>
      <div class="box ex"><b>Exemple 3</b> : le CH₂ de l’acétate d’éthyle CH₃–<u>CH₂</u>–O–C(=O)CH₃<br>Voisins : alkyle 0 et OCOR 2,70 → 1,25 + 2,70 = <b>3,95 ppm</b> (observé ≈ 4,1)</div>
      <div class="box warn">⚠️ Le piège : <b>OCOR</b> (le CH₂ est collé à l’O de l’ester → 2,70) ≠ <b>COOR′</b> (le CH₂ est collé au C=O de l’ester → 0,70). Regarde bien de quel côté de l’ester tu es !</div>`,
      check: { c: 'r.shoolery', type: 'num', q: 'δ du CH₂ dans Cl–CH₂–CH₃ (voisins : Cl = 2,00 et alkyle = 0) ?', a: 3.25, tol: 0.02, unit: 'ppm', exp: '1,25 + 2,00 + 0 = 3,25 ppm.' } },
    { t: 'Matter-Tobey : les H d’alcène', h: `<p class="center"><span class="formula">δ = 5,25 + I<sub>gem</sub> + I<sub>cis</sub> + I<sub>trans</sub></span></p>
      <p>Pour le H que tu étudies, regarde les 3 autres places autour de la double liaison :</p>
      <div class="box key">• <b>gem</b> = sur le <b>même carbone</b> que ton H<br>• <b>cis</b> = sur l’<b>autre</b> carbone, <b>même côté</b> que ton H<br>• <b>trans</b> = sur l’<b>autre</b> carbone, <b>côté opposé</b><br>Si c’est un H → 0.</div>
      <div class="box ex"><b>Annale 2021 : CH₂=CH–COOR (COOR isolé : gem 0,80 ; cis 1,18 ; trans 0,55)</b><br>
      • H sur le même C que COOR (=CH–) : 5,25 + 0,80 = <b>6,05</b> (obs. 6,16)<br>
      • H du CH₂ du même côté que COOR : 5,25 + 1,18 = <b>6,43</b> (obs. 6,46)<br>
      • H du CH₂ opposé au COOR : 5,25 + 0,55 = <b>5,80</b> (obs. 5,87)</div>
      <p class="small">Les tables disent : pour CH₂=CH–COOR, utiliser l’incrément « isolé » ; quand l’ester est lui-même conjugué à autre chose (ex : 2 esters sur la même C=C), utiliser « conjugué ».</p>`,
      check: { c: 'r.matter', type: 'num', q: 'CH₂=CH–Cl. δ du H en position <b>gem</b> du Cl (Cl : gem 1,08 ; cis 0,18 ; trans 0,13) ?', a: 6.33, tol: 0.02, unit: 'ppm', exp: '5,25 + 1,08 = 6,33 ppm.' } }
  ],
  qs: [
    { c: 'r.shoolery', type: 'qcm', q: 'Quelle formule pour un CH₂ avec Shoolery ?', opts: ['δ = 1,25 + I₁ + I₂', 'δ = 1,50 + I₁ + I₂ + I₃', 'δ = 5,25 + Igem + Icis + Itrans', 'δ = 7,26 + ΣI'], a: 0, exp: 'CH₂ : base 1,25 + 2 incréments. (1,50 + 3 incréments = CH ; 5,25 = alcènes ; 7,26 = aromatiques.)' },
    { c: 'r.shoolery', type: 'num', q: 'Annale 2023 : CH de l’isopropanol (CH₃)₂CH–OH. Shoolery CH : 1,50 + alkyle (0) + alkyle (0) + OH (1,70). δ ?', a: 3.2, tol: 0.02, unit: 'ppm', exp: '1,50 + 0 + 0 + 1,70 = 3,20 ppm (observé 4,02 : la règle est approximative, ce n’est pas grave).' },
    { c: 'r.shoolery', type: 'qcm', q: 'Pour le CH₂ de CH₃–CH₂–C(=O)–O–CH₃, quel incrément pour l’ester ?', opts: ['COOR′ = 0,70 (le CH₂ touche le C=O)', 'OCOR = 2,70 (le CH₂ touche l’O)', 'OR = 1,50', 'OH = 1,70'], a: 0, exp: 'Le CH₂ est accroché au carbone C=O, pas à l’oxygène → COOR′ (0,70) → δ = 1,25 + 0 + 0,70 = 1,95.' },
    { c: 'r.shoolery', type: 'num', q: 'δ (Shoolery) du O–CH₂ de l’acétate d’éthyle CH₃–CH₂–O–C(=O)–CH₃ ? (alkyle 0 ; OCOR 2,70)', a: 3.95, tol: 0.02, unit: 'ppm', exp: '1,25 + 0 + 2,70 = 3,95 ppm.' },
    { c: 'r.matter', type: 'qcm', q: 'Dans Matter-Tobey, « I<sub>cis</sub> » est l’incrément du substituant…', opts: ['sur l’autre carbone de la C=C, du même côté que le H', 'sur le même carbone que le H', 'sur l’autre carbone, côté opposé', 'deux carbones plus loin'], a: 0, exp: 'cis = de l’autre côté de la double liaison mais du même côté (en haut / en bas) que le H étudié.' },
    { c: 'r.matter', type: 'num', q: 'CH₂=CH–COOR (COOR isolé : gem 0,80 ; cis 1,18 ; trans 0,55). δ du H du CH₂ <b>trans</b> au COOR ?', a: 5.8, tol: 0.02, unit: 'ppm', exp: '5,25 + 0,55 = 5,80 ppm → c’est le signal à 5,87 de l’annale 2021.' },
    { c: 'r.matter', type: 'num', q: 'Même molécule : δ du H du CH₂ <b>cis</b> au COOR ?', a: 6.43, tol: 0.02, unit: 'ppm', exp: '5,25 + 1,18 = 6,43 ppm → signal observé à 6,46.' },
    { c: 'r.tables', type: 'qcm', q: 'Pour trouver le δ théorique d’un CH₃, on utilise surtout…', opts: ['La table M–X (trait plein = CH₃)', 'Matter-Tobey', 'Shoolery', 'La formule de Nᵢ'], a: 0, exp: 'Shoolery ne marche que pour CH₂ et CH. Pour un CH₃, on lit les tables M–X ou M–C–X.' }
  ]
});

/* ---------- MODULE 7 : 13C ---------- */
addModule({
  id: 'r7', exam: 'rmn', emoji: '🦴', title: '7. RMN du carbone ¹³C, DEPT et HSQC', time: '15 min', sub: 'le squelette de la molécule',
  lessons: [
    { t: 'Le ¹³C « totalement découplé »', h: `<p>Ici on écoute les <b>carbones</b>. Version la plus simple : chaque <b>sorte</b> de carbone = <b>1 seul trait</b>.</p>
      ${SPEC13([{ d: 166.6, h: .5, lab: 'C=O' }, { d: 131.3, h: .9, lab: '=CH₂' }, { d: 128.3, h: .85, lab: '=CH' }, { d: 66.1, h: .6, lab: 'OCH₂' }, { d: 60.6, h: .75, lab: 'CH₂OH' }])}
      <p class="small">↑ Spectre de l’annale 2021 : 5 traits = 5 carbones différents (C₅H₈O₃ ✔️).</p>
      <div class="box key">• <b>Nombre de traits = nombre de C différents</b><br>• Moins de traits que de C → symétrie (C équivalents)<br>• La hauteur des traits ne sert <b>pas</b> à compter</div>
      <table class="t"><tr><th>δ (ppm)</th><th>Type de C</th></tr><tr><td>0 – 40</td><td>CH₃, CH₂ alkyles</td></tr><tr><td>50 – 90</td><td>C lié à O (C–O ≈ 50–70), N, halogène</td></tr><tr><td>100 – 150</td><td>C=C, aromatiques</td></tr><tr><td>160 – 185</td><td>C=O acide, <b>ester</b>, amide</td></tr><tr><td>190 – 220</td><td>C=O <b>aldéhyde</b>, cétone</td></tr></table>`,
      check: { c: 'r.c13zones', type: 'qcm', q: 'Un trait à 166 ppm en ¹³C dans une molécule avec 2 ou 3 O, c’est probablement…', opts: ['Un C=O d’ester', 'Un CH₃', 'Un C–O d’alcool', 'Un aldéhyde'], a: 0, exp: '160–185 = C=O d’acide/ester/amide. (Un aldéhyde serait vers 190–200.)' } },
    { t: 'Le ¹³C partiellement couplé : compter les H de chaque C', h: `<p>Ici chaque carbone est coupé <b>uniquement par les H qu’il porte</b> (règle n+1) :</p>
      <table class="t"><tr><th>Allure</th><th>Le C porte</th><th>donc c’est</th></tr><tr><td><b>q</b> quadruplet</td><td>3 H</td><td><b>CH₃</b></td></tr><tr><td><b>t</b> triplet</td><td>2 H</td><td><b>CH₂</b></td></tr><tr><td><b>d</b> doublet</td><td>1 H</td><td><b>CH</b></td></tr><tr><td><b>s</b> singulet</td><td>0 H</td><td><b>C</b> (quaternaire, C=O d’ester…)</td></tr></table>
      <div class="box ex"><b>Annale 2021</b> : 60,63 t → CH₂ ; 66,13 t → CH₂ ; 128,26 d → CH ; 131,31 t → CH₂ ; 166,64 s → C.<br>Total H portés par des C : 2+2+1+2+0 = <b>7 H</b>. Or C₅H₈O₃ a 8 H → il manque <b>1 H qui n’est pas sur un carbone → un OH</b> ! 🕵️‍♀️</div>
      <div class="box idea">Ce petit calcul (somme des H sur les C vs formule brute) est une super astuce pour trouver un OH ou NH.</div>`,
      check: { c: 'r.c13part', type: 'qcm', q: 'En ¹³C partiellement couplé, un carbone apparaît en triplet. C’est un…', opts: ['CH₂', 'CH₃', 'CH', 'C sans H'], a: 0, noshuf: true, exp: 'Triplet = 3 pics = 2 H portés (n+1) → CH₂.' } },
    { t: 'Le DEPT 135 : le « trieur » de carbones', h: `<p>Le DEPT 135 donne la même info que le partiellement couplé, mais plus lisible :</p>
      ${SPEC13([{ d: 192.7, h: .7, s: 1, lab: 'CH +' }, { d: 166.3, h: .7, s: 1, lab: 'CH +' }, { d: 99.3, h: .7, s: 1, lab: 'CH +' }, { d: 66.5, h: .7, s: -1, lab: 'CH₂ −' }, { d: 14.6, h: .7, s: 1, lab: 'CH₃ +' }], { dept: true })}
      <div class="box key">• <b>CH et CH₃ → vers le HAUT (+)</b><br>• <b>CH₂ → vers le BAS (−)</b> (« les CH₂ ont la tête en bas »)<br>• <b>C sans H → ABSENT</b></div>
      <p>Pour distinguer CH₃ et CH (tous les deux +) : regarde le δ (CH₃ souvent &lt; 30 ppm, sauf O–CH₃ ≈ 50–60) et le ¹H.</p>
      <div class="box ex"><b>Annale 2023</b> : 192,68 (+) ; 166,27 (+) ; 99,29 (+) ; 66,47 (−) ; 14,64 (+)<br>→ 66,47 = <b>CH₂</b> (seul négatif, et lié à O). 14,64 = <b>CH₃</b> (zone alkyle). 192,68 = <b>CH</b> d’aldéhyde. 166,27 et 99,29 = <b>CH</b> de la C=C.</div>`,
      check: { c: 'r.dept', type: 'qcm', q: 'En DEPT 135, un pic vers le BAS est un…', opts: ['CH₂', 'CH₃', 'CH', 'C quaternaire'], a: 0, exp: 'Seuls les CH₂ sont négatifs.' } },
    { t: 'La HSQC : qui est accroché à qui ? 🔗', h: `<p>La HSQC est une carte 2D : ¹H sur un axe, ¹³C sur l’autre. Chaque <b>tache</b> dit : <b>« ce H est directement accroché à ce C »</b>.</p>
      <div class="box ex"><b>Annale 2021</b> : tache 3,87 ppm (¹H) ↔ 60,63 ppm (¹³C) et tache 4,31 ↔ 66,13.<br>→ Le CH₂ à 66,13 porte les H à 4,31 (le plus déblindé : collé à l’O de l’ester).<br>→ Le CH₂ à 60,63 porte les H à 3,87 (collé au OH).</div>
      <p class="small">Un C sans H (C=O) n’a aucune tache. Un OH (H sur O) non plus.</p>`,
      check: { c: 'r.hsqc', type: 'qcm', q: 'Une tache HSQC entre 4,31 ppm (¹H) et 66,13 ppm (¹³C) veut dire…', opts: ['Les H à 4,31 sont portés par le carbone à 66,13', 'Les deux sont voisins à 3 liaisons', 'Le C à 66,13 n’a pas de H', 'C’est le solvant'], a: 0, exp: 'HSQC = liaison directe C–H (¹J).' } }
  ],
  qs: [
    { c: 'r.c13dec', type: 'qcm', q: 'Un ¹³C découplé montre 4 traits pour une molécule à 6 C. Conclusion ?', opts: ['Certains C sont équivalents (symétrie)', 'Il y a une erreur', 'Il y a 4 C=O', 'Il manque des H'], a: 0, exp: 'Chaque sorte de C = 1 trait. 4 traits pour 6 C → au moins deux paires de C jumeaux.' },
    { c: 'r.c13zones', type: 'match', q: 'Associe chaque δ (¹³C) à son type de carbone :', pairs: [['14,6 ppm', 'CH₃ alkyle'], ['66 ppm', 'C lié à O'], ['128 ppm', 'C=C'], ['166 ppm', 'C=O d’ester'], ['193 ppm', 'C=O d’aldéhyde']], exp: '0–40 alkyle ; 50–90 C–O ; 100–150 C=C ; 160–185 ester/acide ; 190–220 aldéhyde/cétone.' },
    { c: 'r.c13part', type: 'qcm', q: 'Annale 2021 : 166,64 ppm apparaît en singulet en partiellement couplé. C’est…', opts: ['Le C=O de l’ester (pas de H)', 'Un CH₂', 'Un CH₃', 'Un =CH–'], a: 0, exp: 'Singulet = 0 H porté. Zone 160–185 → C=O d’ester.' },
    { c: 'r.c13part', type: 'qcm', q: 'Annale 2021 : 131,31 ppm en triplet, 128,26 ppm en doublet. Ce sont…', opts: ['131,31 = =CH₂ ; 128,26 = =CH–', '131,31 = =CH– ; 128,26 = =CH₂', 'deux C=O', 'deux CH₃'], a: 0, exp: 'Triplet = 2 H → =CH₂. Doublet = 1 H → =CH–. Les deux sont dans la zone C=C (100–150).' },
    { c: 'r.c13part', type: 'qcm', q: 'Somme des H portés par les C (d’après le partiellement couplé) = 7, formule = C₅H₈O₃. Qu’en déduis-tu ?', opts: ['Il y a 1 H sur un hétéroatome : un OH', 'Il y a une erreur dans la formule', 'Il y a un CH₃ caché', 'Rien'], a: 0, exp: '8 − 7 = 1 H qui n’est pas sur un carbone → sur un O → fonction alcool (OH à 2,37 ppm).' },
    { c: 'r.dept', type: 'qcm', q: 'Un carbone visible en ¹³C découplé mais ABSENT en DEPT 135 est…', opts: ['un C sans H (quaternaire ou C=O d’ester/cétone)', 'un CH₂', 'un CH₃', 'le solvant'], a: 0, exp: 'Le DEPT ne montre que les C qui portent des H. Un C sans H disparaît.' },
    { c: 'r.dept', type: 'qcm', q: 'Annale 2023 : 66,47 ppm est négatif en DEPT 135. C’est…', opts: ['un CH₂ lié à O (O–CH₂)', 'un CH₃', 'un CH de C=C', 'un C=O'], a: 0, exp: 'Négatif = CH₂ ; 66 ppm = C lié à O → O–CH₂ de l’éthoxy.' },
    { c: 'r.dept', type: 'qcm', q: 'Annale 2023 : 192,68 ppm est positif en DEPT 135. C’est…', opts: ['le CH de l’aldéhyde (CHO)', 'un C=O d’ester', 'un CH₂', 'un CH₃'], a: 0, exp: 'Positif = CH ou CH₃. À 192 ppm, c’est un C=O d’aldéhyde : il porte 1 H → CH. (Confirmé par le ¹H à 9,62 ppm.)' },
    { c: 'r.hsqc', type: 'vf', q: 'En HSQC, le carbone du C=O d’un ester donne une tache.', a: false, exp: 'Le C=O d’ester ne porte aucun H → pas de couplage C–H direct → aucune tache.' }
  ]
});

/* ---------- MODULE 8 : fluor ---------- */
addModule({
  id: 'r8', exam: 'rmn', emoji: '🧊', title: '8. Le fluor ¹⁹F et les couplages C–F', time: '10 min', sub: 'annale 2023 exo 3',
  lessons: [
    { t: 'Le fluor se comporte comme un H 👯', h: `<p>Le noyau <b>¹⁹F</b> est « actif » en RMN, exactement comme le ¹H. Donc :</p>
      <div class="box key">• Le F <b>couple</b> avec les H et les C voisins, et suit la <b>règle n+1</b>.<br>• « ¹³C <b>découplé du proton</b> » = on a supprimé les couplages avec les <b>H</b>… <b>mais PAS avec les F</b> ! Donc les C proches d’un F restent coupés.</div>
      <div class="box ex"><b>CF₃–CH₂–Cl</b> (annale 2023) en ¹³C découplé du proton :<br>• <b>CF₃</b> : le C porte 3 F → 3 + 1 = <b>quadruplet</b>, avec un énorme <b>¹J(C–F)</b> (≈ 270–280 Hz)<br>• <b>CH₂Cl</b> : voisin des 3 F (2 liaisons) → <b>quadruplet</b> aussi, avec un plus petit <b>²J(C–F)</b> (≈ 30–40 Hz)<br>• <b>77,16</b> ppm : le solvant CDCl₃</div>
      <p>Comme pour les H : CH₂F → doublet ; CHF₂ → triplet ; CF₃ → quadruplet (en ¹³C découplé ¹H).</p>`,
      check: { c: 'r.fluor', type: 'qcm', q: 'En ¹³C découplé du proton, le carbone d’un groupe CF₃ apparaît en…', opts: ['quadruplet (couplage avec 3 F)', 'singulet (tout est découplé)', 'triplet', 'doublet'], a: 0, exp: 'Le découplage enlève les H, pas les F. 3 F → 3 + 1 = 4 pics.' } },
    { t: 'Calculer J(C–F) : attention à la fréquence ! ⚠️', h: `<p>L’appareil est « 500 MHz » : c’est la fréquence du <b>¹H</b>. Mais chaque noyau a sa propre fréquence :</p>
      <table class="t"><tr><th>Noyau</th><th>¹H</th><th>¹⁹F</th><th>¹³C</th></tr><tr><td>Fréquence</td><td>500 MHz</td><td>471 MHz</td><td><b>125 MHz</b></td></tr></table>
      <div class="box warn">Sur un spectre <b>¹³C</b>, on multiplie par la fréquence du <b>¹³C</b> (125 MHz), pas 500 !</div>
      <div class="box ex">Pics du CF₃ : 127,70 ; 125,48 ; 123,27 ; 121,05 ppm<br>Δ = 127,70 − 125,48 = 2,22 ppm<br><b>¹J(C–F) = 2,22 × 125 ≈ 277 Hz</b> (table : CF₃ ≈ 259–272 Hz ✔️, ordre de grandeur des ¹J(C–F) : 160–290 Hz)<br>Centre du quadruplet : (127,70 + 121,05)/2 ≈ <b>124,4 ppm</b> → c’est le signal « 124,4 » de la question.</div>` },
    { t: 'Prévoir les spectres ¹⁹F et ¹H de CF₃–CH₂–Cl', h: `<div class="box key"><b>RMN ¹⁹F</b> : les 3 F sont équivalents → <b>1 signal</b>. Leurs voisins : les 2 H du CH₂ (3 liaisons F–C–C–H) → 2 + 1 = <b>triplet</b>, couplage <b>³J(H–F)</b> (≈ 8–13 Hz).</div>
      <div class="box key"><b>RMN ¹H</b> : les 2 H sont équivalents → <b>1 signal</b>. Leurs voisins : les 3 F → 3 + 1 = <b>quadruplet</b>, couplage <b>³J(H–F)</b>.</div>
      <div class="box idea">🧠 Pourquoi le solvant CDCl₃ fait <b>3 pics</b> en ¹³C ? Le D (deutérium) a un spin 1 : la règle devient 2n·I + 1 = 2×1×1 + 1 = <b>3 pics</b> (1:1:1).</div>
      <p class="small">Le même J apparaît sur les 2 spectres (¹⁹F triplet et ¹H quadruplet) : c’est le même couplage vu des deux côtés.</p>`,
      check: { c: 'r.fluor', type: 'qcm', q: 'Spectre ¹H de CF₃–CH₂–Cl : allure du signal ?', opts: ['1 quadruplet (couplage ³J H–F avec 3 F)', '1 singulet', '1 triplet', '2 signaux'], a: 0, exp: '2 H équivalents → 1 signal ; 3 F voisins (3 liaisons) → 3 + 1 = quadruplet.' } }
  ],
  qs: [
    { c: 'r.fluor', type: 'qcm', q: 'CF₃CH₂Cl : spectre ¹⁹F (non découplé). Allure ?', opts: ['1 triplet (³J H–F avec les 2 H)', '1 quadruplet', '3 signaux', '1 singulet'], a: 0, exp: '3 F équivalents → 1 signal. 2 H voisins → triplet.' },
    { c: 'r.fluor', type: 'num', q: 'Quadruplet ¹³C : pics à 127,70 et 125,48 ppm (spectro 500 MHz pour ¹H, 125 MHz pour ¹³C). Calcule J(C–F).', a: 277.5, tol: 3, unit: 'Hz', exp: 'Δ = 2,22 ppm × <b>125</b> MHz (fréquence du ¹³C !) = <b>277,5 Hz</b> → ¹J(C–F).' },
    { c: 'r.fluor', type: 'qcm', q: 'Erreur classique : pour J(C–F) sur un spectre ¹³C, tu multiplies 2,22 ppm par 500 MHz. Qu’est-ce qui ne va pas ?', opts: ['Il faut la fréquence du ¹³C (125 MHz), pas celle du ¹H', 'Il faut diviser au lieu de multiplier', 'Il faut la fréquence du ¹⁹F', 'Rien, c’est juste'], a: 0, exp: 'On observe des carbones → fréquence du ¹³C. 2,22 × 125 = 277 Hz (au lieu de 1110 Hz, valeur absurde).' },
    { c: 'r.fluor', type: 'match', q: 'CF₃CH₂Cl, ¹³C découplé du proton : associe chaque signal.', pairs: [['124,4 ppm (quadruplet, J ≈ 277 Hz)', 'CF₃ (¹J C–F)'], ['61,3 ppm (quadruplet, J ≈ 35 Hz)', 'CH₂Cl (²J C–F)'], ['77,16 ppm (triplet)', 'solvant CDCl₃']], exp: 'Le C portant les F a le plus grand J (¹J) et le plus grand δ (3 F très électronégatifs). Le CH₂Cl a un ²J plus petit. 77,16 = CDCl₃.' },
    { c: 'r.fluor', type: 'qcm', q: 'Un carbone CHF₂ en ¹³C découplé du proton donne…', opts: ['un triplet', 'un singulet', 'un doublet', 'un quadruplet'], a: 0, exp: 'Le H est découplé (disparu), mais les 2 F couplent : 2 + 1 = triplet.' },
    { c: 'r.solv', type: 'qcm', q: 'Pourquoi le CDCl₃ apparaît-il en triplet (1:1:1) en ¹³C ?', opts: ['Couplage avec le deutérium D (spin 1) : 2nI + 1 = 3', 'Couplage avec 2 H', 'Couplage avec 3 Cl', 'C’est une impureté'], a: 0, exp: 'Le D a un spin I = 1 : nombre de pics = 2·n·I + 1 = 2×1×1 + 1 = 3.' },
    { c: 'r.Jtype', type: 'qcm', q: 'Comment noter le couplage entre le C du CH₂ et les F dans CF₃–CH₂–Cl ?', opts: ['²J(C–F) : 2 liaisons C–C–F', '¹J(C–F)', '³J(C–F)', '³J(H–F)'], a: 0, exp: 'C(H₂)–C(F₃)–F : liaison C–C puis C–F = 2 liaisons → ²J(C–F).' }
  ]
});

/* ---------- MODULE 9 : quantitatif ---------- */
addModule({
  id: 'r9', exam: 'rmn', emoji: '⚖️', title: '9. Analyse quantitative d’un mélange', time: '15 min', sub: '% molaires et massiques',
  lessons: [
    { t: 'L’idée : compter les molécules avec les intégrations', h: `<p>L’aire d’un signal est proportionnelle au <b>nombre de H</b> qui le produisent… dans <b>toutes</b> les molécules présentes.</p>
      <div class="box idea">🍬 Imagine des sachets de bonbons : un sachet A contient 3 bonbons rouges, un sachet B contient 2 bonbons verts. Si tu comptes 300 rouges et 100 verts, tu as 300/3 = <b>100 sachets A</b> et 100/2 = <b>50 sachets B</b>.</div>
      <p class="center"><span class="formula">x = intégrale ÷ nombre de H du signal</span> &nbsp;(∝ nombre de moles)</p>
      <div class="box key"><b>%mol A = x<sub>A</sub> / (x<sub>A</sub> + x<sub>B</sub>) × 100</b><br><b>%m A = x<sub>A</sub>·M<sub>A</sub> / (x<sub>A</sub>·M<sub>A</sub> + x<sub>B</sub>·M<sub>B</sub>) × 100</b></div>
      <p>Choisis pour chaque molécule un signal <b>propre</b> : pas superposé avec un autre, et <b>pas un OH</b>.</p>` },
    { t: 'Exemple complet : annale 2023 (isopropanol + acétate d’éthyle)', h: `<table class="t"><tr><th>δ</th><th>allure</th><th>intégrale</th><th>nb H</th><th>molécule</th></tr>
      <tr><td>4,18</td><td>q (J 7,1)</td><td>1,00</td><td>2</td><td>AcOEt : O–CH₂</td></tr>
      <tr><td>4,02</td><td>sept. (J 6,1)</td><td>0,45</td><td>1</td><td>iPrOH : CH</td></tr>
      <tr><td>2,10</td><td>s</td><td>1,46</td><td>3</td><td>AcOEt : CH₃–C=O</td></tr>
      <tr><td>1,80</td><td>s large</td><td>0,44</td><td>1</td><td>iPrOH : OH</td></tr>
      <tr><td>1,32</td><td>t (J 7,1)</td><td>1,60</td><td>3</td><td>AcOEt : CH₃</td></tr>
      <tr><td>1,21</td><td>d (J 6,1)</td><td>2,80</td><td>6</td><td>iPrOH : (CH₃)₂</td></tr></table>
      <div class="box ex"><b>Moyenne par H</b> (on évite le OH) :<br>AcOEt : (1,00 + 1,46 + 1,60) ÷ (2 + 3 + 3) = 4,06 ÷ 8 = <b>0,508</b><br>iPrOH : (0,45 + 2,80) ÷ (1 + 6) = 3,25 ÷ 7 = <b>0,464</b><br><br>%mol iPrOH = 0,464 ÷ (0,464 + 0,508) = <b>47,8 %</b> → AcOEt <b>52,2 %</b><br><br>Masses : 0,464 × 60,10 = 27,9 ; 0,508 × 88,11 = 44,7<br>%m iPrOH = 27,9 ÷ (27,9 + 44,7) = <b>38,4 %</b> → AcOEt <b>61,6 %</b></div>
      <p class="small">Si tu prends un seul signal par molécule (ex : CH₃CO 1,46/3 et doublet 2,80/6), tu trouves ≈ 49 % / 51 % : c’est accepté aussi si tu expliques ton choix. L’important : <b>la démarche écrite</b>.</p>` },
    { t: 'Quand les signaux se superposent : annale 2021 🧩', h: `<p>Mélange acétate d’éthyle (A) + propanoate de méthyle (B), M<sub>A</sub> = M<sub>B</sub> = 88 g/mol.</p>
      <table class="t"><tr><th>δ</th><th>qui ?</th><th>nb H</th><th>hauteur</th></tr>
      <tr><td>1,1–1,4</td><td>CH₃ de A <b>+</b> CH₃ de B</td><td>3n<sub>A</sub> + 3n<sub>B</sub></td><td>803</td></tr>
      <tr><td>1,9–2,1</td><td>CH₃–C=O de A seul</td><td>3n<sub>A</sub></td><td>557</td></tr>
      <tr><td>2,2–2,4</td><td>CH₂ de B</td><td>2n<sub>B</sub></td><td>?</td></tr>
      <tr><td>3,5–4,1</td><td>O–CH₂ de A + O–CH₃ de B</td><td>2n<sub>A</sub> + 3n<sub>B</sub></td><td>?</td></tr></table>
      <div class="box ex">• 3n<sub>A</sub> ∝ 557 → n<sub>A</sub> ∝ 557/3 = <b>185,7</b><br>• 3n<sub>B</sub> ∝ 803 − 557 = 246 → n<sub>B</sub> ∝ 246/3 = <b>82</b><br>• %mol A = 185,7 ÷ (185,7 + 82) = <b>69,4 %</b> ; B = <b>30,6 %</b><br>• Comme M<sub>A</sub> = M<sub>B</sub>, <b>%m = %mol</b> : %A = 69,4 % ; %B = 30,6 %</div>
      <div class="box key">Expression littérale à écrire : <b>%A = (h₂/3) / [h₂/3 + (h₁ − h₂)/3] × 100 = h₂ / h₁ × 100</b> = 557/803 = 69,4 % (joli raccourci !)</div>`,
      check: { c: 'r.quanti', type: 'num', q: 'Avec h₁ = 803 (CH₃ de A + CH₃ de B) et h₂ = 557 (CH₃CO de A), calcule %mol de B.', a: 30.6, tol: 0.3, unit: '%', exp: 'n<sub>A</sub> ∝ 557/3 = 185,7 ; n<sub>B</sub> ∝ (803 − 557)/3 = 82. %B = 82/(185,7 + 82) = 30,6 %.' } }
  ],
  qs: [
    { c: 'r.quanti', type: 'qcm', q: 'Pourquoi divise-t-on l’intégrale d’un signal par son nombre de H ?', opts: ['Pour obtenir une valeur proportionnelle au nombre de molécules', 'Pour convertir en ppm', 'Pour avoir la masse', 'Pour trouver J'], a: 0, exp: 'Un signal de 3 H est 3 fois plus grand qu’un signal de 1 H pour le même nombre de molécules. En divisant par le nb de H, on « compte les molécules ».' },
    { c: 'r.exch', type: 'qcm', q: 'Pour l’analyse quantitative de l’isopropanol, quel signal vaut-il mieux éviter ?', opts: ['Le OH (1,80 ppm)', 'Le doublet des CH₃ (1,21 ppm)', 'Le septuplet du CH (4,02 ppm)', 'Aucun'], a: 0, exp: 'Le H du OH s’échange (avec l’eau, etc.) : son intégration n’est pas fiable.' },
    { c: 'r.quanti', type: 'num', q: 'Annale 2023 (version simple) : AcOEt → CH₃CO singulet, 3 H, intégrale 1,46. iPrOH → doublet (CH₃)₂, 6 H, intégrale 2,80. %mol d’isopropanol ?', a: 48.95, tol: 0.6, unit: '%', exp: 'x(AcOEt) = 1,46/3 = 0,487 ; x(iPrOH) = 2,80/6 = 0,467.<br>%mol iPrOH = 0,467 / (0,467 + 0,487) = <b>49,0 %</b>.' },
    { c: 'r.quanti', type: 'num', q: 'Suite : %mol iPrOH = 48,95 % et AcOEt = 51,05 %. M(iPrOH) = 60,10 ; M(AcOEt) = 88,11 g/mol. %massique d’iPrOH ?', a: 39.5, tol: 0.6, unit: '%', exp: 'm(iPrOH) ∝ 48,95 × 60,10 = 2942 ; m(AcOEt) ∝ 51,05 × 88,11 = 4498.<br>%m = 2942 / (2942 + 4498) = <b>39,5 %</b>.' },
    { c: 'r.quanti', type: 'vf', q: 'Si deux composés ont la même masse molaire, leur % massique est égal à leur % molaire.', a: true, exp: 'm = n × M : si M est le même, les proportions en masse = proportions en moles (annale 2021 : M = 88 pour les deux).' },
    { c: 'r.quanti', type: 'qcm', q: 'Annale 2021 : le signal 1,1–1,4 ppm (h₁ = 803) contient…', opts: ['le CH₃ de l’éthyle de A ET le CH₃ de l’éthyle de B (3n<sub>A</sub> + 3n<sub>B</sub>)', 'seulement le CH₃ de A', 'le O–CH₃ de B', 'le CH₂ de B'], a: 0, exp: 'Les deux molécules ont un CH₃ « en bout de chaîne » vers 1,1–1,3 ppm : ils se superposent. Il faut donc soustraire la part de A (connue par le signal à 2,0 ppm).' },
    { c: 'r.quanti', type: 'qcm', q: 'Annale 2021 : le massif 3,5–4,1 ppm contient…', opts: ['O–CH₂ de A (2 H) + O–CH₃ de B (3 H)', 'CH₃CO de A', 'CH₂ de B', 'les deux CH₃ d’éthyle'], a: 0, exp: 'Ce sont les H sur des C liés à O : O–CH₂ de l’acétate d’éthyle (≈ 4,1) et O–CH₃ du propanoate de méthyle (≈ 3,7).' }
  ]
});
