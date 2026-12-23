/* Schémas de la biochimie. Mêmes règles que schemas.js, dont il reprend les outils. Les courbes sont calculées, pas dessinées à main levée. */
(function (G) {
  'use strict';
  var O = G.SCH, T = O.T, L = O.L, fl = O.fl, svg = O.svg, I = O.I, B = O.B, R = O.R, F = O.F, V = O.V, OR = '#F7E9C9', BL = '#E8EDFB', RO = '#FCEBE7', VE = '#EAF5EF';
  function boite(x, y, w, h, t, c, f) { var l = [].concat(t); return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>' + l.map(function (s, i) { return T(x + w / 2, y + h / 2 + 5.5 + (i - (l.length - 1) / 2) * 18, s, 'middle'); }).join(''); }
  function rond(x, y, r, c, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '"/>'; }
  function trait(d, c, w, f, p) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function courbe(f, a, b, X, Y, c, w, p) { var d = ''; for (var i = 0; i <= 80; i++) { var x = a + (b - a) * i / 80; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); } return trait(d, c, w, 'none', p); }
  function axe(x, y, t, a) { return T(x, y, t, a || 'start', 'axe'); }
  function TC(c, x, y, s, a) { return T(x, y, s, a).replace('<text', '<text style="fill:' + c + '"'); }
  function signe(x, y, s, c) { return rond(x, y, 10, c, '#fff', 1.6) + L(x - 5, y, x + 5, y, c, 2) + (s > 0 ? L(x, y - 5, x, y + 5, c, 2) : ''); }

  G.SCHEMAS.acideamine = { t: 'Un acide aminé et sa charge', s: svg(400, 'En haut, la charpente d’un acide aminé à pH 7 : autour du carbone alpha, un groupe amine positif, un groupe carboxylate négatif, un hydrogène et la chaîne latérale R. En bas, la charge totale selon le pH : positive sous le point isoélectrique, nulle au point isoélectrique, négative au-dessus.',
    L(320, 118, 210, 118, I, 2.4) + L(320, 118, 430, 118, I, 2.4) + L(320, 118, 320, 58, I, 2.4) + L(320, 118, 320, 178, I, 2.4) + rond(320, 118, 26, I, OR) + '<text x="320" y="124" text-anchor="middle">Cα</text>' +
    boite(110, 98, 100, 40, 'NH₃⁺', B, BL) + boite(430, 98, 100, 40, 'COO⁻', R, RO) + rond(320, 44, 16, I) + '<text x="320" y="50" text-anchor="middle">H</text>' + boite(290, 178, 60, 38, 'R', V, VE) +
    T(160, 84, 'amine', 'middle') + T(480, 84, 'carboxyle', 'middle') + T(364, 202, 'chaîne latérale') +
    fl(40, 330, 610, 330, I) + axe(610, 356, 'pH', 'end') + L(320, 272, 320, 340, I, 1.6, '4 5') + T(320, 360, 'pHi', 'middle') + L(150, 324, 150, 336, I, 1.6) + T(150, 360, 'pKa du COOH', 'middle') + L(490, 324, 490, 336, I, 1.6) + T(490, 360, 'pKa du NH₃⁺', 'middle') +
    signe(86, 292, 1, B) + T(86, 270, 'positif', 'middle') + signe(306, 256, 1, B) + signe(334, 256, -1, R) + T(362, 262, 'total nul') + signe(556, 292, -1, R) + T(556, 270, 'négatif', 'middle') + axe(40, 392, 'Ici, une chaîne latérale sans charge.')) };

  G.SCHEMAS.hemoglobine = { t: 'Fixer l’O₂ : deux courbes', s: svg(400, 'Saturation en dioxygène selon sa pression. La myoglobine suit une hyperbole et se sature à très basse pression. L’hémoglobine suit une courbe en S, de P50 proche de 27 millimètres de mercure. Elle se décale vers la droite si le pH baisse ou si le CO2, la température ou le 2,3-BPG augmentent.',
    (function () { function X(p) { return 70 + p * 5; } function Y(s) { return 330 - s * 270; } function hb(p5) { return function (p) { return Math.pow(p, 2.7) / (Math.pow(p5, 2.7) + Math.pow(p, 2.7)); }; }
      return '<rect x="' + X(20) + '" y="60" width="100" height="270" fill="' + RO + '"/><rect x="' + X(90) + '" y="60" width="75" height="270" fill="' + BL + '"/>' + fl(70, 330, 625, 330, I) + fl(70, 330, 70, 40, I) + axe(625, 384, 'pression d’O₂ (mmHg)', 'end') + axe(70, 26, 'saturation') + [20, 40, 60, 80, 100].map(function (p) { return L(X(p), 326, X(p), 334, I, 1.6) + '<text x="' + X(p) + '" y="352" text-anchor="middle">' + p + '</text>'; }).join('') + '<text x="60" y="66" text-anchor="end">100 %</text><text x="60" y="200" text-anchor="end">50 %</text>' +
        L(70, 195, X(27), 195, '#5A6480', 1.4, '4 5') + L(X(27), 195, X(27), 330, '#5A6480', 1.4, '4 5') + courbe(function (p) { return p / (2.8 + p); }, 0, 106, X, Y, V, 3) + courbe(hb(27), 0, 106, X, Y, B, 3.4) + courbe(hb(38), 0, 106, X, Y, R, 2.6, '7 6') +
        TC(V, 112, 50, 'myoglobine') + TC(B, 230, 152, 'hémoglobine', 'end') + T(X(27) + 6, 318, 'P50') + TC(R, 316, 208, 'affinité plus faible :') + TC(R, 316, 228, 'plus de H⁺, CO₂,') + TC(R, 316, 248, 'chaleur, 2,3-BPG') + T(X(30) + 22, 296, 'tissus', 'middle') + T(X(97.5), 300, 'poumon', 'middle'); })()) };

  G.SCHEMAS.michaelis = { t: 'Vitesse, Km et inhibiteurs', s: svg(400, 'Vitesse d’une enzyme selon la concentration de substrat. Sans inhibiteur, une hyperbole tend vers Vmax. Avec un inhibiteur compétitif, la courbe rejoint plus tard la même Vmax : le Km apparent augmente. Avec un inhibiteur non compétitif pur, la Vmax baisse et le Km ne change pas.',
    (function () { function X(s) { return 80 + s * 26; } function Y(v) { return 320 - v * 250; } function mm(V0, K) { return function (s) { return V0 * s / (K + s); }; }
      return fl(80, 320, 625, 320, I) + fl(80, 320, 80, 40, I) + axe(80, 26, 'vitesse') + axe(625, 384, 'concentration de substrat', 'end') + L(80, Y(1), 610, Y(1), '#5A6480', 1.4, '4 5') + T(72, Y(1) + 6, 'Vmax', 'end') + L(80, Y(.5), X(5), Y(.5), '#5A6480', 1.4, '4 5') + T(72, Y(.5) + 6, '½', 'end') +
        L(X(2), Y(.5), X(2), 320, B, 1.6, '4 5') + L(X(5), Y(.5), X(5), 320, R, 1.6, '4 5') + T(X(2), 342, 'Km', 'middle') + T(X(5), 342, 'Km apparent', 'middle') +
        courbe(mm(1, 2), 0, 20, X, Y, B, 3.4) + courbe(mm(1, 5), 0, 20, X, Y, R, 3) + courbe(mm(.5, 2), 0, 20, X, Y, V, 3) + TC(B, 250, 98, 'sans inhibiteur', 'end') + TC(R, 400, 166, 'inhibiteur compétitif') + TC(V, 400, 240, 'non compétitif pur : même Km') + L(80, Y(.25), X(2), Y(.25), V, 1.6, '4 5'); })()) };

  function haworth(x, y, haut, n, c) {
    var P = { O: [x + 34, y - 46], 1: [x + 88, y], 2: [x + 44, y + 46], 3: [x - 44, y + 46], 4: [x - 88, y], 5: [x - 40, y - 46] };
    function v(k, h, t, dx, a, col) { var p = P[k]; return L(p[0], p[1], p[0], p[1] + h, col || I, col ? 3 : 1.8) + '<text x="' + (p[0] + (dx || 0)) + '" y="' + (p[1] + h + (h < 0 ? -6 : 17)) + '" text-anchor="' + (a || 'middle') + '">' + t + '</text>'; }
    return trait('M' + P.O + 'L' + P[1] + 'L' + P[2] + 'L' + P[3] + 'L' + P[4] + 'L' + P[5] + 'Z', I, 2.4, '#fff') + trait('M' + P[1] + 'L' + P[2] + 'L' + P[3] + 'L' + P[4], I, 5) + rond(P.O[0], P.O[1], 11, '#fff', '#fff') + '<text x="' + P.O[0] + '" y="' + (P.O[1] + 6) + '" text-anchor="middle">O</text>' +
      v(5, -30, 'CH₂OH') + v(4, 30, 'OH') + v(3, -30, 'OH', 8) + v(2, 30, 'OH') + v(1, haut ? -36 : 36, 'OH', 0, 'middle', c) + T(P[1][0] + 10, P[1][1] + 6, 'C1') + '<text x="' + (P[2][0] - 14) + '" y="' + (P[2][1] - 9) + '" text-anchor="middle" font-size="13">2</text><text x="' + (P[3][0] + 14) + '" y="' + (P[3][1] - 9) + '" text-anchor="middle" font-size="13">3</text><text x="' + (P[4][0] + 13) + '" y="' + (P[4][1] + 5) + '" text-anchor="middle" font-size="13">4</text><text x="' + (P[5][0] + 8) + '" y="' + (P[5][1] + 20) + '" text-anchor="middle" font-size="13">5</text>' + T(x, y + 116, n, 'middle');
  }
  G.SCHEMAS.glucose = { t: 'Le glucose en cycle : α ou β', s: svg(330, 'Deux cycles à six sommets du D-glucose. Le groupe OH du carbone 1 est sous le plan dans la forme alpha, au-dessus dans la forme bêta. Tout le reste est identique.',
    haworth(150, 120, false, 'α-D-glucose', R) + haworth(480, 120, true, 'β-D-glucose', B) + fl(286, 110, 344, 110, I) + fl(344, 128, 286, 128, I) + T(315, 92, 'dans l’eau', 'middle') +
    axe(320, 284, 'Seul le OH du carbone 1 change de côté.', 'middle') + axe(320, 310, 'Mannose : le OH change en C2. Galactose : en C4.', 'middle')) };

  G.SCHEMAS.glycolyse = { t: 'Descendre et remonter', s: svg(590, 'La glycolyse descend du glucose au pyruvate. Trois étapes sont irréversibles : hexokinase, phosphofructokinase-1 et pyruvate kinase. La néoglucogenèse remonte et les contourne avec glucose-6-phosphatase, fructose-1,6-bisphosphatase, PEPCK et pyruvate carboxylase. Le pyruvate donne du lactate ou de l’acétyl-CoA. Le glucose-6-phosphate peut aussi donner du glycogène.',
    (function () { var N = [['glucose', 40], ['glucose-6-phosphate', 128], ['fructose-6-phosphate', 200], ['fructose-1,6-bisphosphate', 288], ['2 PEP', 376], ['2 pyruvates', 464]], x = 210, w = 220, s = '';
      N.forEach(function (n, i) { s += boite(x, n[1] - 17, w, 34, n[0], I, i === 0 || i === 5 ? OR : '#fff'); });
      s += T(100, 16, 'glycolyse', 'middle') + T(540, 16, 'néoglucogenèse', 'middle');
      s += fl(284, 57, 284, 109, B) + fl(356, 109, 356, 59, R) + T(200, 90, 'hexokinase', 'end') + T(440, 90, 'glucose-6-phosphatase');
      s += fl(306, 145, 306, 181, '#5A6480') + fl(334, 181, 334, 147, '#5A6480');
      s += fl(284, 217, 284, 269, B) + fl(356, 269, 356, 219, R) + T(200, 250, 'PFK-1', 'end') + T(440, 241, 'fructose-1,6-') + T(440, 259, 'bisphosphatase');
      s += fl(306, 305, 306, 357, '#5A6480') + fl(334, 357, 334, 307, '#5A6480') + T(200, 336, '+ 2 NADH, + 2 ATP', 'end');
      s += fl(284, 393, 284, 445, B) + fl(356, 445, 356, 395, R) + T(200, 417, 'pyruvate kinase', 'end') + T(200, 437, '+ 2 ATP', 'end') + T(440, 417, 'pyruvate carboxylase,') + T(440, 435, 'puis PEPCK');
      s += T(200, 72, '− 1 ATP', 'end') + T(200, 232, '− 1 ATP', 'end');
      s += fl(210, 128, 150, 128, V) + fl(150, 138, 208, 138, V) + boite(40, 116, 108, 34, 'glycogène', V, VE);
      s += fl(270, 481, 200, 516, '#5A6480') + fl(216, 519, 286, 483, '#5A6480') + fl(370, 481, 440, 517, I) + boite(110, 518, 120, 34, 'lactate', I) + boite(410, 518, 130, 34, 'acétyl-CoA', I) + T(196, 486, 'sans O₂ ou', 'end') + T(196, 504, 'sans mitochondries', 'end') + axe(320, 580, 'Bleu : irréversible. Rouge : contournement. Gris : étapes communes.', 'middle') + T(448, 496, 'mitochondrie, avec O₂'); return s; })()) };

  G.SCHEMAS.chaine = { t: 'De l’électron à l’ATP', s: svg(400, 'La membrane interne de la mitochondrie. Le NADH donne ses électrons au complexe I, le FADH2 au complexe II. Ils passent par l’ubiquinone, le complexe III, le cytochrome c et le complexe IV, où le dioxygène devient de l’eau. Les complexes I, III et IV pompent des protons vers l’espace entre les membranes. Les protons reviennent par l’ATP synthase, qui fabrique l’ATP.',
    '<rect x="0" y="150" width="640" height="70" fill="#F6E6D8"/>' + L(0, 150, 640, 150, '#C9A98A', 2) + L(0, 220, 640, 220, '#C9A98A', 2) + axe(12, 24, 'espace entre les membranes') + axe(12, 392, 'matrice') +
    [['I', 30, B, BL], ['II', 134, I, '#fff'], ['III', 246, B, BL], ['IV', 370, B, BL]].map(function (c) { var h = c[0] === 'II' ? 62 : 110, y = c[0] === 'II' ? 172 : 130; return '<rect x="' + c[1] + '" y="' + y + '" width="64" height="' + h + '" rx="14" fill="' + c[3] + '" stroke="' + c[2] + '" stroke-width="2"/>' + T(c[1] + 32, y + h / 2 + 6, c[0], 'middle'); }).join('') +
    rond(222, 186, 14, V, VE) + T(222, 191, 'Q', 'middle') + rond(340, 138, 14, V, VE) + T(340, 143, 'c', 'middle') + trait('M95 160H206L215 173', V, 2.4) + trait('M198 188H207M237 186H245M311 150L327 143M354 143L369 152', V, 2.4) +
    [62, 278, 402].map(function (x) { return fl(x, 126, x, 82, R) + T(x, 72, 'H⁺', 'middle'); }).join('') +
    fl(40, 296, 54, 246, I) + T(40, 316, 'NADH', 'middle') + fl(150, 296, 160, 240, I) + T(150, 316, 'FADH₂', 'middle') + L(402, 243, 402, 262, V, 2.4) + trait('M378 298C382 252 418 250 426 282', I, 2) + fl(425, 278, 429, 298, I) + T(350, 318, '½ O₂ + 2 H⁺', 'middle') + T(436, 318, 'H₂O', 'middle') +
    '<rect x="528" y="140" width="52" height="86" rx="12" fill="' + OR + '" stroke="' + I + '" stroke-width="2"/>' + rond(554, 262, 36, I, OR) + T(554, 124, 'ATP synthase', 'middle') + fl(554, 146, 554, 216, R) + T(554, 96, 'H⁺', 'middle') + T(510, 336, 'ADP + P') + fl(574, 318, 590, 296, I) + T(600, 292, 'ATP', 'start') +
    axe(320, 366, 'Trait vert : le trajet des électrons. Rouge : les protons.', 'middle')) };

  G.SCHEMAS.betaox = { t: 'Brûler un acide gras', s: svg(430, 'Dans le cytosol, l’acide gras est activé en acyl-CoA, au prix de deux ATP. Il entre dans la mitochondrie par CPT1 et la carnitine. Le malonyl-CoA bloque cette entrée. Dans la matrice, chaque tour enlève deux carbones et donne un acétyl-CoA, un NADH et un FADH2. L’acétyl-CoA va au cycle de Krebs ou, dans le foie à jeun, donne des corps cétoniques.',
    '<rect x="4" y="150" width="632" height="276" rx="26" fill="' + RO + '" stroke="' + R + '" stroke-width="2.4"/>' + axe(16, 24, 'cytosol') + axe(24, 412, 'matrice de la mitochondrie') +
    boite(20, 52, 120, 40, 'acide gras', I, OR) + fl(142, 72, 220, 72, I) + T(181, 60, '− 2 ATP', 'middle') + boite(222, 52, 110, 40, 'acyl-CoA', I, OR) + fl(277, 94, 277, 204, I) + boite(222, 130, 110, 40, 'CPT1', B, BL) + T(212, 142, 'carnitine', 'end') + boite(440, 52, 140, 40, 'malonyl-CoA', V, VE) + trait('M510 94C510 140 420 150 348 150', V, 2) + L(348, 140, 348, 160, V, 3) + T(520, 128, 'bloque l’entrée') +
    (function () { var s = ''; for (var i = 0; i < 16; i++) s += rond(62 + i * 24, 226 + (i % 2 ? 7 : -7), 8, i > 13 ? R : I, i > 13 ? R : '#fff', 1.8); return s; })() + L(385, 208, 385, 246, R, 2, '4 4') + T(62, 205, '16 carbones au départ') + TC(R, 452, 218, 'un tour enlève') + TC(R, 452, 236, '2 carbones :') + T(452, 262, '+ 1 NADH, + 1 FADH₂') + trait('M62 256V264H374V256', I, 1.6) + T(218, 284, 'il en reste 14', 'middle') +
    fl(410, 248, 440, 292, R) + boite(400, 296, 130, 38, 'acétyl-CoA', R, '#fff') + fl(430, 336, 380, 366, I) + fl(500, 336, 530, 366, I) + boite(266, 366, 150, 36, 'cycle de Krebs', I) + boite(446, 366, 176, 36, 'corps cétoniques (foie)', I)) };

  G.SCHEMAS.jeune = { t: 'À jeun, qui nourrit qui ?', s: svg(456, 'Pendant le jeûne, le tissu adipeux libère des acides gras et du glycérol. Le muscle libère des acides aminés et brûle des acides gras. Le foie fabrique du glucose, pour le cerveau et le globule rouge, et des corps cétoniques, pour le cerveau et le muscle. Le globule rouge rend du lactate au foie.',
    boite(236, 176, 168, 84, ['foie', 'glycogène', 'glucose neuf'], I, OR) + boite(20, 40, 150, 50, 'tissu adipeux', V, VE) + boite(20, 346, 150, 50, 'muscle', R, RO) + boite(476, 40, 144, 50, 'cerveau', B, BL) + boite(476, 346, 144, 50, 'globule rouge', R, RO) +
    fl(150, 92, 246, 172, V) + T(208, 116, 'acides gras,') + T(208, 134, 'glycérol') + fl(60, 92, 60, 342, V) + T(70, 222, 'acides gras') +
    fl(150, 344, 246, 264, R) + T(88, 296, 'acides aminés') + fl(286, 262, 176, 362, B) + T(262, 338, 'corps') + T(262, 356, 'cétoniques') +
    fl(382, 172, 472, 84, B) + T(412, 112, 'glucose', 'end') + fl(404, 196, 520, 94, B) + T(484, 150, 'corps') + T(484, 168, 'cétoniques') +
    fl(396, 264, 490, 342, B) + T(454, 296, 'glucose') + fl(474, 372, 356, 266, I) + T(406, 384, 'lactate', 'middle') +
    axe(320, 424, 'Insuline basse, glucagon haut.', 'middle') + axe(320, 446, 'Les corps cétoniques comptent surtout quand le jeûne dure.', 'middle')) };
})(window);
