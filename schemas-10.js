/* Schémas des biostatistiques. Mêmes règles que schemas.js, dont il reprend les outils. */
(function (G) {
  'use strict';
  var O = G.SCH, T = O.T, L = O.L, fl = O.fl, svg = O.svg, I = O.I, B = O.B, R = O.R, F = O.F, V = O.V, OR = '#F7E9C9', BL = '#E8EDFB', RO = '#FCEBE7', VE = '#EAF5EF', G2 = '#5A6480', JA = '#C7A24A';
  function boite(x, y, w, h, t, c, f) { var l = [].concat(t); return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>' + l.map(function (s, i) { return T(x + w / 2, y + h / 2 + 5.5 + (i - (l.length - 1) / 2) * 18, s, 'middle'); }).join(''); }
  function rond(x, y, r, c, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '"/>'; }
  function trait(d, c, w, f, p) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function axe(x, y, t, a) { return T(x, y, t, a || 'start', 'axe'); }
  function TC(c, x, y, s, a) { return T(x, y, s, a).replace('<text', '<text style="fill:' + c + '"'); }
  function bloc(x, y, w, h, c, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 12 : r) + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>'; }
  function suite(n, f) { var s = '', i; for (i = 0; i < n; i++) s += f(i); return s; }
  function num(x, y, n, c) { return rond(x, y, 12, c || I, c || I) + '<text x="' + x + '" y="' + (y + 5.5) + '" text-anchor="middle" style="fill:#fff;font-weight:700">' + n + '</text>'; }

  /* une courbe en cloche : centre c, écart type e, hauteur h, base b ; aire(...) colorie la partie entre deux abscisses */
  function pts(c, e, h, b, x1, x2) { var s = [], x, n = 60; for (var i = 0; i <= n; i++) { x = x1 + (x2 - x1) * i / n; s.push(x.toFixed(1) + ' ' + (b - h * Math.exp(-(x - c) * (x - c) / (2 * e * e))).toFixed(1)); } return s; }
  function cloche(c, e, h, b, col, w) { return trait('M' + pts(c, e, h, b, c - 3.4 * e, c + 3.4 * e).join('L'), col, w || 3); }
  function aire(c, e, h, b, x1, x2, f) { return '<path d="M' + x1 + ' ' + b + 'L' + pts(c, e, h, b, x1, x2).join('L') + 'L' + x2 + ' ' + b + 'Z" fill="' + f + '"/>'; }
  function accolade(x1, x2, y, c) { return trait('M' + x1 + ' ' + (y - 7) + 'V' + (y + 7) + 'M' + x1 + ' ' + y + 'H' + x2 + 'M' + x2 + ' ' + (y - 7) + 'V' + (y + 7), c || G2, 2); }

  G.SCHEMAS.boite = { t: 'Lire une boîte à moustaches', s: svg(452, 'Une boîte à moustaches de durées de séjour : minimum 2 jours, premier quartile 4, médiane 6, troisième quartile 10, maximum 18. Chaque partie contient 25 % des patients. La boîte, entre Q1 et Q3, contient la moitié des patients. En bas, une distribution symétrique et une distribution étalée, où la moyenne dépasse la médiane.',
    (function () { function X(v) { return 70 + v * 27; } var s = axe(320, 26, 'Durée de séjour de patients, exemple inventé', 'middle');
      [[2, 4], [4, 6], [6, 10], [10, 18]].forEach(function (p) { s += accolade(X(p[0]) + 2, X(p[1]) - 2, 66, G2) + T((X(p[0]) + X(p[1])) / 2, 52, '25 %', 'middle'); });
      s += L(X(2), 120, X(4), 120, I, 3) + L(X(10), 120, X(18), 120, I, 3) + L(X(2), 104, X(2), 136, I, 3) + L(X(18), 104, X(18), 136, I, 3);
      s += '<rect x="' + X(4) + '" y="90" width="' + (X(10) - X(4)) + '" height="60" fill="' + BL + '" stroke="' + B + '" stroke-width="3"/>' + L(X(6), 90, X(6), 150, R, 4);
      s += T(X(2), 178, 'minimum', 'middle') + TC(B, X(4), 178, 'Q1', 'middle') + TC(R, X(6), 178, 'médiane', 'middle') + TC(B, X(10), 178, 'Q3', 'middle') + T(X(18), 178, 'maximum', 'middle');
      s += L(X(0), 200, X(20), 200, G2, 2) + [0, 5, 10, 15, 20].map(function (v) { return L(X(v), 200, X(v), 207, G2, 2) + axe(X(v), 225, String(v), 'middle'); }).join('') + axe(X(20), 244, 'jours', 'middle');
      s += accolade(X(4), X(10), 258, B) + TC(B, X(10) + 14, 263, 'écart interquartile : Q3 − Q1') + L(20, 290, 620, 290, F, 2);
      s += '<rect x="112" y="330" width="96" height="40" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/>' + L(60, 350, 112, 350, I, 2.6) + L(208, 350, 260, 350, I, 2.6) + L(160, 330, 160, 370, R, 3.4) + rond(160, 350, 6, V, V) + T(160, 318, 'symétrique', 'middle') + axe(160, 396, 'moyenne et médiane égales', 'middle');
      s += '<rect x="380" y="330" width="100" height="40" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/>' + L(360, 350, 380, 350, I, 2.6) + L(480, 350, 600, 350, I, 2.6) + L(404, 330, 404, 370, R, 3.4) + rond(448, 350, 6, V, V) + T(480, 318, 'étalée vers la droite', 'middle') + axe(480, 396, 'moyenne au-dessus de la médiane', 'middle');
      return s + L(210, 430, 230, 430, R, 3.4) + axe(240, 435, 'médiane') + rond(340, 430, 6, V, V) + axe(354, 435, 'moyenne'); })()) };

  G.SCHEMAS.arbreproba = { t: 'Un test positif veut dire quoi ?', s: svg(452, 'Un arbre. Sur 10 000 personnes, 100 sont malades et 9 900 sont saines. Parmi les malades, 90 tests positifs et 10 négatifs. Parmi les personnes saines, 495 tests positifs et 9 405 négatifs. En tout 585 positifs, dont 90 malades, soit environ 15 %.',
    (function () { var s = boite(230, 14, 180, 46, '10 000 personnes');
      s += trait('M290 60L170 112', I) + trait('M350 60L470 112', I) + axe(196, 84, '1 %', 'end') + axe(444, 84, '99 %');
      s += boite(90, 112, 160, 46, '100 malades', R, RO) + boite(390, 112, 160, 46, '9 900 sains', B, BL);
      s += trait('M150 158L88 218', I) + trait('M190 158L236 218', I) + trait('M450 158L404 218', I) + trait('M490 158L552 218', I);
      s += axe(104, 188, '90 %', 'end') + axe(222, 188, '10 %') + axe(418, 188, '5 %', 'end') + axe(536, 188, '95 %');
      s += bloc(20, 218, 136, 62, V, VE) + T(88, 244, '90 positifs', 'middle') + axe(88, 266, 'vrais positifs', 'middle') + bloc(168, 218, 136, 62, G2) + T(236, 244, '10 négatifs', 'middle') + axe(236, 266, 'malades manqués', 'middle');
      s += bloc(336, 218, 136, 62, JA, OR) + T(404, 244, '495 positifs', 'middle') + axe(404, 266, 'faux positifs', 'middle') + bloc(484, 218, 136, 62, G2) + T(552, 244, '9 405 négatifs', 'middle') + axe(552, 266, 'vrais négatifs', 'middle');
      s += trait('M88 280V318H404V280', I, 2, null, '5 5') + L(246, 318, 246, 338, I, 2, '5 5');
      s += bloc(86, 338, 468, 96, I) + T(320, 366, '90 + 495 = 585 tests positifs', 'middle') + TC(R, 320, 392, '90 malades sur 585 : environ 15 %', 'middle') + axe(320, 418, 'Avec 20 % de malades au départ : environ 82 %', 'middle');
      return s; })()) };

  G.SCHEMAS.gauss = { t: 'La loi normale et ses écarts types', s: svg(436, 'Une courbe en cloche centrée sur la moyenne. Entre moins un et plus un écart type, 68 % des valeurs. Entre moins deux et plus deux, environ 95 %. Entre moins trois et plus trois, 99,7 %. Au-delà de deux écarts types, il reste environ 2,5 % de chaque côté.',
    (function () { var c = 320, e = 84, h = 190, b = 236, s = aire(c, e, h, b, c - 3.4 * e, c - 2 * e, RO) + aire(c, e, h, b, c + 2 * e, c + 3.4 * e, RO) + aire(c, e, h, b, c - 2 * e, c - e, OR) + aire(c, e, h, b, c + e, c + 2 * e, OR) + aire(c, e, h, b, c - e, c + e, BL);
      [-2, -1, 0, 1, 2].forEach(function (k) { s += L(c + k * e, b - h * Math.exp(-k * k / 2), c + k * e, b, k ? G2 : B, 1.8, k ? '5 5' : null); });
      s += cloche(c, e, h, b, I) + L(24, b, 616, b, I, 2.4);
      s += T(c - e / 2 + 2, 168, '34 %', 'middle') + T(c + e / 2 - 2, 168, '34 %', 'middle') + T(c - 1.46 * e, 216, '13,5 %', 'middle') + T(c + 1.46 * e, 216, '13,5 %', 'middle');
      s += TC(R, 96, 190, '2,5 %', 'middle') + TC(R, 544, 190, '2,5 %', 'middle') + L(104, 196, 126, 226, R, 1.8) + L(536, 196, 514, 226, R, 1.8);
      [[-3, '−3 σ'], [-2, '−2 σ'], [-1, '−1 σ'], [0, 'μ'], [1, '+1 σ'], [2, '+2 σ'], [3, '+3 σ']].forEach(function (k) { s += L(c + k[0] * e, b, c + k[0] * e, b + 7, I, 2) + axe(c + k[0] * e, b + 26, k[1], 'middle'); });
      s += axe(c, 30, 'moyenne = médiane = mode', 'middle');
      [[1, '68 % des valeurs', B], [2, '95 % des valeurs', JA], [3, '99,7 % des valeurs', R]].forEach(function (k, i) { var y = 300 + i * 40; s += accolade(c - k[0] * e, c + k[0] * e, y, k[2]) + '<rect x="' + (c - 78) + '" y="' + (y - 13) + '" width="156" height="26" fill="#fff"/>' + T(c, y + 5, k[1], 'middle'); });
      return s + axe(320, 424, 'μ : la moyenne. σ : l’écart type. 95 % exactement à 1,96 σ.', 'middle'); })()) };

  G.SCHEMAS.intervalles = { t: 'Vingt études, vingt intervalles', s: svg(476, 'À gauche, vingt intervalles de confiance à 95 % autour d’une vraie valeur : dix-neuf la contiennent, un passe à côté. À droite, trois intervalles qui se resserrent quand le nombre de personnes passe de 100 à 400 puis à 1 600.',
    (function () { var c = 176, D = [-14, 22, 6, -30, 12, 36, -8, 18, -22, 2, 72, -18, 28, -4, 14, -34, 8, -12, 26, -20], s = T(176, 28, 'La même étude, refaite 20 fois', 'middle');
      s += L(c, 66, c, 414, V, 2.6, '6 6') + TC(V, c, 56, 'la vraie valeur', 'middle');
      D.forEach(function (d, i) { var y = 78 + i * 17, k = Math.abs(d) > 52 ? R : B; s += L(c + d - 52, y, c + d + 52, y, k, 3) + rond(c + d, y, 4, k, k); });
      s += TC(R, 176, 440, 'en rouge : l’intervalle passe à côté', 'middle') + axe(176, 463, 'en moyenne, 1 sur 20', 'middle') + L(338, 20, 338, 460, F, 2);
      s += T(486, 28, 'Plus de personnes', 'middle') + axe(486, 50, 'l’intervalle se resserre', 'middle');
      [[100, 96], [400, 48], [1600, 24]].forEach(function (p, i) { var y = 122 + i * 74; s += L(486 - p[1], y, 486 + p[1], y, B, 4) + L(486 - p[1], y - 9, 486 - p[1], y + 9, B, 3) + L(486 + p[1], y - 9, 486 + p[1], y + 9, B, 3) + rond(486, y, 5, B, B) + axe(486, y - 20, (p[0] === 1600 ? '1 600' : p[0]) + ' personnes', 'middle'); });
      s += bloc(364, 318, 244, 118, I) + T(486, 346, '4 fois plus de personnes :', 'middle') + T(486, 370, 'intervalle 2 fois plus étroit', 'middle') + axe(486, 398, 'erreur standard', 'middle') + axe(486, 420, '= écart type ÷ √n', 'middle');
      return s; })()) };

  G.SCHEMAS.alphabeta = { t: 'Deux façons de se tromper', s: svg(516, 'Deux courbes en cloche qui se chevauchent : à gauche si H0 est vraie, à droite si H1 est vraie. Une ligne marque le seuil. À droite du seuil, sous la courbe de H0 : le risque alpha. À gauche du seuil, sous la courbe de H1 : le risque bêta. Dessous, un tableau des quatre situations possibles. Le dessin montre un test unilatéral.',
    (function () { var b = 214, h = 140, a = 214, c = 410, e = 62, z = 316, s = aire(c, e, h, b, z, c + 3.4 * e, VE) + aire(c, e, h, b, c - 3.4 * e, z, OR) + aire(a, e, h, b, z, a + 3.4 * e, '#F3B7AB');
      s += cloche(a, e, h, b, B) + cloche(c, e, h, b, V) + L(20, b, 620, b, I, 2.4) + L(z, 44, z, b + 8, I, 2.6, '7 5') + T(z, 34, 'seuil', 'middle');
      s += TC(B, 176, 58, 'si H0 est vraie', 'middle') + TC(V, 452, 58, 'si H1 est vraie', 'middle') + T(424, 160, 'puissance', 'middle') + axe(424, 182, '1 − β', 'middle');
      s += TC(R, 344, 252, 'α', 'middle') + L(342, 238, 336, 210, R, 1.8) + T(288, 252, 'β', 'middle') + L(290, 238, 296, 204, JA, 1.8) + axe(130, 236, 'on garde H0', 'middle') + axe(500, 236, 'on rejette H0', 'middle');
      s += bloc(150, 312, 224, 72, B, BL, 0) + bloc(384, 312, 224, 72, JA, OR, 0) + bloc(150, 394, 224, 72, R, RO, 0) + bloc(384, 394, 224, 72, V, VE, 0);
      s += axe(262, 300, 'pas de différence en vrai', 'middle') + axe(496, 300, 'une différence en vrai', 'middle') + axe(140, 344, 'le test ne', 'end') + axe(140, 364, 'conclut pas', 'end') + axe(140, 426, 'le test voit une', 'end') + axe(140, 446, 'différence', 'end');
      s += T(262, 353, 'bonne décision', 'middle') + T(496, 342, 'erreur β', 'middle') + axe(496, 364, 'différence manquée', 'middle') + TC(R, 262, 424, 'erreur α', 'middle') + axe(262, 446, 'fausse alerte', 'middle');
      return s + T(496, 424, 'bonne décision', 'middle') + axe(496, 446, 'probabilité : la puissance', 'middle') + axe(320, 498, 'Dessin d’un test unilatéral. En bilatéral, α se partage entre les deux côtés.', 'middle'); })()) };

  G.SCHEMAS.choixtest = { t: 'Quel test choisir ?', s: svg(500, 'Trois cas. Une catégorie : khi-deux, ou test exact de Fisher si un effectif attendu est inférieur à 5. Un nombre comparé entre des groupes : Student, Student apparié ou ANOVA si la loi est normale ou les groupes grands ; sinon Mann-Whitney, Wilcoxon ou Kruskal-Wallis. Deux variables quantitatives : corrélation et régression.',
    (function () { var s = boite(210, 12, 220, 42, 'Qu’est-ce qu’on compare ?');
      s += trait('M250 54L122 92', I) + trait('M390 54L518 92', I) + L(320, 54, 320, 178, I, 2);
      s += bloc(16, 92, 260, 74, JA, OR) + T(146, 118, 'Des pourcentages', 'middle') + axe(146, 142, 'guéri ou non, fumeur ou non', 'middle') + bloc(364, 92, 260, 74, V, VE) + T(494, 118, 'Deux variables quantitatives', 'middle') + axe(494, 142, 'âge et tension', 'middle');
      s += bloc(16, 178, 608, 40, B, BL) + T(320, 204, 'Un nombre, dans plusieurs groupes', 'middle');
      s += axe(320, 246, 'loi normale ou', 'middle') + axe(320, 264, 'grands groupes', 'middle') + axe(524, 246, 'petits groupes, sans', 'middle') + axe(524, 264, 'loi normale : rangs', 'middle');
      [['2 groupes différents', 'Student', 'Mann-Whitney'], ['mêmes personnes, 2 fois', 'Student apparié', 'Wilcoxon'], ['3 groupes ou plus', 'ANOVA', 'Kruskal-Wallis']].forEach(function (r, i) { var y = 276 + i * 44; s += axe(20, y + 24, r[0]) + boite(224, y, 192, 36, r[1], B, '#fff') + boite(428, y, 192, 36, r[2], B, '#fff'); });
      s += L(20, 418, 620, 418, F, 2) + rond(28, 441, 7, JA, OR) + T(44, 446, 'Khi-deux') + axe(114, 446, 'ou test exact de Fisher si un effectif attendu est au-dessous de 5');
      return s + rond(28, 471, 7, V, VE) + T(44, 476, 'Corrélation, régression') + axe(214, 476, 'après avoir dessiné le nuage de points'); })()) };

  G.SCHEMAS.enquetes = { t: 'Trois enquêtes sur l’axe du temps', s: svg(476, 'Trois enquêtes placées sur le temps. L’enquête transversale note l’exposition et la maladie aujourd’hui. La cohorte part de personnes exposées et non exposées, et attend les malades dans le futur. L’enquête cas-témoins part de malades et de non-malades, et cherche leur exposition dans le passé.',
    (function () { var s = axe(110, 26, 'passé', 'middle') + axe(320, 26, 'début de l’enquête', 'middle') + axe(530, 26, 'futur', 'middle') + fl(24, 42, 616, 42, G2) + L(320, 48, 320, 462, F, 3, '6 6');
      s += T(24, 82, 'Transversale') + axe(24, 104, 'une photo') + bloc(212, 62, 216, 74, JA, OR) + T(320, 93, 'exposition et maladie', 'middle') + axe(320, 117, 'notées en même temps', 'middle');
      s += L(24, 158, 616, 158, F, 2) + T(24, 190, 'Cohorte') + axe(24, 212, 'on part de') + axe(24, 232, 'l’exposition') + boite(232, 174, 176, 40, 'exposés', B, BL) + boite(232, 234, 176, 40, 'non exposés', B, '#fff');
      s += fl(412, 194, 470, 194, R) + fl(412, 254, 470, 254, R) + boite(474, 174, 142, 40, 'malades ?', R, RO) + boite(474, 234, 142, 40, 'malades ?', R, RO) + '<rect x="170" y="282" width="300" height="24" fill="#fff"/>' + axe(320, 298, 'donne une incidence et un risque relatif', 'middle');
      s += L(24, 316, 616, 316, F, 2) + T(616, 348, 'Cas-témoins', 'end') + axe(616, 370, 'on part de', 'end') + axe(616, 390, 'la maladie', 'end') + boite(232, 332, 176, 40, 'cas : malades', R, RO) + boite(232, 392, 176, 40, 'témoins : sains', R, '#fff');
      return s + fl(228, 352, 170, 352, B) + fl(228, 412, 170, 412, B) + boite(24, 332, 142, 40, 'exposés ?', B, BL) + boite(24, 392, 142, 40, 'exposés ?', B, BL) + '<rect x="240" y="440" width="160" height="24" fill="#fff"/>' + axe(320, 456, 'donne un odds ratio', 'middle'); })()) };

  G.SCHEMAS.seuil = { t: 'Le seuil d’un test et la courbe ROC', s: svg(520, 'En haut, deux courbes en cloche : les valeurs des gens sains à gauche, celles des malades à droite. Le seuil les coupe. Les malades au-dessous du seuil sont les faux négatifs. Les sains au-dessus sont les faux positifs. En bas, la courbe ROC : la sensibilité selon la part de faux positifs, au-dessus de la diagonale du hasard.',
    (function () { var b = 192, h = 122, a = 250, c = 390, e = 66, z = 320, s = aire(a, e, h, b, a - 3.2 * e, z, BL) + aire(c, e, h, b, z, c + 3.2 * e, RO) + aire(a, e, h, b, z, a + 3.4 * e, OR) + aire(c, e, h, b, c - 3.4 * e, z, '#F3B7AB');
      s += cloche(a, e, h, b, B) + cloche(c, e, h, b, R) + L(4, b, 636, b, I, 2.4) + L(z, 38, z, b + 8, I, 2.6, '7 5') + T(z, 28, 'seuil', 'middle') + TC(B, 196, 58, 'gens sains', 'middle') + TC(R, 440, 58, 'malades', 'middle');
      s += axe(214, 150, 'vrais négatifs', 'middle') + axe(428, 150, 'vrais positifs', 'middle') + TC(R, 176, 226, 'faux négatifs') + L(280, 212, 300, 182, R, 1.8) + T(368, 226, 'faux positifs') + L(364, 212, 342, 182, JA, 1.8) + axe(630, 214, 'valeur du dosage', 'end');
      s += L(20, 246, 620, 246, F, 2) + L(96, 270, 96, 474, I, 2.4) + L(96, 474, 300, 474, I, 2.4) + L(96, 474, 300, 270, G2, 2, '6 6');
      // la courbe ROC est calculée à partir des deux cloches du dessus
      function part(x) { var k = Math.sqrt(1 - Math.exp(-2 * x * x / Math.PI)); return x > 0 ? (1 - k) / 2 : (1 + k) / 2; }
      function lieu(s) { return [96 + 204 * part((s - a) / e), 474 - 204 * part((s - c) / e)]; }
      var C = []; for (var i = 0; i <= 80; i++) { var p = lieu(640 - 8 * i); C.push(p[0].toFixed(1) + ' ' + p[1].toFixed(1)); }
      var haut = lieu(z + 33), bas = lieu(z - 33);
      s += trait('M96 474L' + C.join('L') + 'L300 270', V, 3.6) + axe(198, 496, '1 − spécificité', 'middle') + '<text transform="translate(82 372) rotate(-90)" text-anchor="middle" class="axe">sensibilité</text>' + axe(222, 414, 'le hasard') + TC(V, 146, 326, 'ce test');
      s += rond(haut[0], haut[1], 6, B, B) + rond(bas[0], bas[1], 6, R, R);
      s += rond(352, 296, 6, B, B) + T(370, 301, 'seuil plus haut') + axe(370, 323, 'moins de faux positifs,') + axe(370, 343, 'plus de malades manqués') + rond(352, 376, 6, R, R) + T(370, 381, 'seuil plus bas') + axe(370, 403, 'moins de malades manqués,') + axe(370, 423, 'plus de faux positifs');
      return s + T(352, 464, 'Aire sous la courbe :') + axe(352, 486, '1 si parfait, 0,5 si hasard'); })()) };
})(window);
