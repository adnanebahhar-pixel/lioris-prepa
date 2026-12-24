/* Schémas de l’embryologie. Mêmes règles que schemas.js, dont il reprend les outils. */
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



  /* une cellule ronde avec un petit texte dedans */
  function cel(x, y, r, t, c, f) { return rond(x, y, r, c || I, f || '#fff', 2.4) + (t ? '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" class="base" style="font-size:14px">' + t + '</text>' : ''); }
  function anneau(cx, cy, r, n, rr, c, f, d) { return suite(n, function (i) { var a = (d || 0) + i * 2 * Math.PI / n; return rond((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), rr, c, f, 2); }); }

  G.SCHEMAS.gametes = { t: 'Deux fabriques, deux rythmes', s: svg(504, 'À gauche, chez l’homme : une spermatogonie, un spermatocyte 1, deux spermatocytes 2, quatre spermatides puis quatre spermatozoïdes, en 74 jours environ, sans arrêt. À droite, chez la femme : une ovogonie, un ovocyte 1 arrêté en prophase 1, un ovocyte 2 arrêté en métaphase 2 avec un globule polaire, puis l’œuf fécondé avec deux globules polaires.',
    (function () { var s = bloc(8, 8, 304, 488, F, '#F9FAFE', 14) + bloc(328, 8, 304, 488, F, '#fff', 14);
      s += T(160, 36, 'Chez l’homme', 'middle') + axe(160, 58, 'dès la puberté, sans arrêt', 'middle') + T(480, 36, 'Chez la femme', 'middle') + axe(480, 58, 'dès avant la naissance', 'middle');
      s += cel(84, 92, 17, '46', B, BL) + T(168, 97, 'spermatogonie') + fl(84, 112, 84, 144, I) + axe(98, 134, 'mitoses');
      s += cel(84, 168, 21, '46', B, BL) + T(168, 173, 'spermatocyte 1') + fl(74, 192, 62, 224, I) + fl(94, 192, 106, 224, I) + axe(124, 214, 'méiose 1');
      s += cel(58, 246, 17, '23', B, BL) + cel(110, 246, 17, '23', B, BL) + T(168, 251, 'spermatocytes 2') + axe(168, 294, 'méiose 2');
      [30, 66, 102, 138].forEach(function (x, i) { s += fl(i < 2 ? 58 + (i ? 4 : -4) : 110 + (i === 3 ? 4 : -4), 266, x, 306, I) + cel(x, 324, 14, '23', B, BL) + fl(x, 342, x, 380, I) + '<ellipse cx="' + x + '" cy="400" rx="7" ry="11" fill="' + B + '"/>' + trait('M' + x + ' 412q7 9 0 18t0 18', B, 2.4); });
      s += T(168, 329, 'spermatides') + axe(168, 366, 'sans division') + T(168, 411, 'spermatozoïdes') + T(160, 480, 'environ 74 jours', 'middle');
      s += cel(384, 92, 17, '46', R, RO) + T(446, 97, 'ovogonie') + fl(384, 112, 384, 140, I);
      s += cel(384, 172, 28, '46', R, RO) + T(446, 166, 'ovocyte 1') + TC(R, 446, 188, 'arrêt en prophase 1') + fl(384, 204, 384, 250, I) + axe(398, 232, 'pic de LH');
      s += cel(384, 284, 28, '23', R, RO) + cel(418, 262, 7, '', R, RO) + T(446, 278, 'ovocyte 2') + TC(R, 446, 300, 'arrêt en métaphase 2') + fl(384, 316, 384, 366, I) + axe(398, 346, 'entrée d’un spermatozoïde');
      s += cel(384, 402, 30, '', R, RO) + rond(375, 402, 8, B, BL) + rond(394, 402, 8, R, '#fff') + cel(420, 380, 7, '', R, RO) + cel(424, 398, 7, '', R, RO) + T(446, 386, 'œuf fécondé') + axe(446, 408, 'deux globules polaires');
      return s + axe(480, 458, 'Un ovocyte 1 ne donne', 'middle') + T(480, 480, 'qu’un seul ovocyte', 'middle'); })()) };

  G.SCHEMAS.fecondation = { t: 'La rencontre en cinq temps', s: svg(470, 'Un ovocyte entouré de la zone pellucide et de la corona radiata. Le spermatozoïde traverse la corona radiata, ouvre son acrosome, traverse la zone pellucide, fusionne avec la membrane grâce à Izumo1 et Juno. Le calcium vide des sacs qui durcissent la zone pellucide et relance la méiose : le second globule polaire sort.',
    (function () { var cx = 196, cy = 216, s = '', i;
      function sp(x, y, a, ac) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><ellipse cx="0" cy="0" rx="12" ry="8" fill="' + B + '"/>' + (ac ? '<path d="M4 -8A12 8 0 0 1 4 8Z" fill="' + JA + '"/>' : '') + '<path d="M-12 0q-9 -7 -18 0t-18 0" fill="none" stroke="' + B + '" stroke-width="2.6" stroke-linecap="round"/></g>'; }
      s += anneau(cx, cy, 166, 30, 11, G2, '#EEF0F6') + rond(cx, cy, 142, JA, OR, 2.4) + rond(cx, cy, 120, JA, '#fff', 1.6) + rond(cx, cy, 98, R, RO, 3);
      s += suite(16, function (k) { var a = .5 + k * .115; return rond((cx + 90 * Math.cos(a)).toFixed(1), (cy + 90 * Math.sin(a)).toFixed(1), 5, V, VE, 2); });
      for (i = 1; i < 4; i++) s += trait('M' + (cx - 84 + i * 20) + ' ' + (cy - 14 - i * 9) + 'A' + (30 + i * 16) + ' ' + (30 + i * 16) + ' 0 0 1 ' + (cx - 84 + i * 20) + ' ' + (cy + 14 + i * 9), V, 2.4, null, '5 5');
      s += cel(cx + 70, cy - 83, 10, '', R, RO) + cel(cx + 88, cy - 64, 10, '', R, RO);
      s += sp(52, 74, 40, 1) + num(24, 94, 1, I) + sp(72, 146, 24, 1) + num(108, 126, 2, I) + sp(100, cy, 0, 0) + num(88, cy + 30, 3, I) + num(cx + 6, cy + 90, 4, I) + num(cx + 112, cy - 98, 5, I);
      s += T(cx + 40, cy + 44, 'ovocyte', 'middle');
      [['1', 'Il traverse la corona', 'radiata et se fixe.'], ['2', 'L’acrosome s’ouvre :', 'réaction acrosomique.'], ['3', 'Les membranes fusionnent :', 'Izumo1 et Juno.'], ['4', 'Le calcium vide les sacs :', 'la zone pellucide durcit.'], ['5', 'La méiose se termine :', 'second globule polaire.']].forEach(function (e, k) { var y = 40 + k * 72; s += num(400, y, e[0], I) + axe(420, y + 5, e[1]) + T(420, y + 27, e[2]); });
      s += rond(22, 438, 9, G2, '#EEF0F6') + T(38, 444, 'corona radiata') + bloc(190, 429, 22, 18, JA, OR, 5) + T(220, 444, 'zone pellucide') + rond(364, 438, 6, V, VE) + T(378, 444, 'sacs vidés par le calcium');
      return s; })()) };

  G.SCHEMAS.semaines = { t: 'Des divisions à la nidation', s: svg(520, 'En haut, la première semaine : jour 1 l’œuf, jour 2 deux à quatre cellules, jour 3 huit cellules, jour 4 la morula, jour 5 le blastocyste, jours 6 et 7 il sort de la zone pellucide et se fixe. En bas, l’œuf au jour 13 dans la muqueuse : syncytiotrophoblaste, cytotrophoblaste, cavité amniotique, épiblaste, hypoblaste, vésicule vitelline.',
    (function () { var s = T(12, 24, 'Semaine 1'), y = 84, r = 34, i, X = [48, 152, 256, 360, 464, 584];
      function zp(x) { return rond(x, y, r, JA, OR, 2.4) + rond(x, y, r - 6, F, '#fff', 1.4); }
      s += zp(X[0]) + rond(X[0], y, 24, R, RO) + rond(X[0] - 8, y, 7, B, BL) + rond(X[0] + 8, y, 7, R, '#fff');
      s += zp(X[1]) + rond(X[1] - 12, y, 13, R, RO) + rond(X[1] + 13, y, 13, R, RO);
      s += zp(X[2]) + [[0, -16], [16, 0], [0, 16], [-16, 0]].map(function (p) { return rond(X[2] + p[0], y + p[1], 9.5, R, RO); }).join('') + [[-9, -9], [9, -9], [-9, 9], [9, 9]].map(function (p) { return rond(X[2] + p[0], y + p[1], 9.5, R, RO); }).join('');
      s += zp(X[3]) + anneau(X[3], y, 19, 9, 8, R, RO) + anneau(X[3], y, 7, 4, 7, R, RO);
      s += zp(X[4]) + anneau(X[4], y, 22, 16, 5, B, BL) + [[-9, -9], [0, -11], [9, -9], [-5, -2], [5, -2]].map(function (p) { return rond(X[4] + p[0], y + p[1], 5.5, R, RO); }).join('');
      s += '<rect x="534" y="' + (y + 14) + '" width="98" height="42" rx="6" fill="' + RO + '" stroke="' + R + '" stroke-width="1.6"/>' + anneau(X[5], y - 6, 24, 17, 5, B, BL) + [[-9, 11], [0, 14], [9, 11], [-5, 4], [5, 4]].map(function (p) { return rond(X[5] + p[0], y - 6 + p[1], 5.5, R, RO); }).join('');
      ['jour 1', 'jour 2', 'jour 3', 'jour 4', 'jour 5', 'jours 6 et 7'].forEach(function (t, k) { s += axe(X[k], 160, t, 'middle'); });
      ['œuf', '2 à 4', '8 cellules', 'morula', 'blastocyste', 'implantation'].forEach(function (t, k) { s += T(X[k], 182, t, 'middle'); });
      s += '<rect x="14" y="196" width="346" height="8" rx="4" fill="' + G2 + '"/><rect x="366" y="196" width="262" height="8" rx="4" fill="' + R + '"/>' + axe(187, 224, 'dans la trompe', 'middle') + axe(497, 224, 'dans l’utérus', 'middle');
      s += L(12, 240, 628, 240, F, 2, '5 6') + T(12, 268, 'Semaine 2') + axe(12, 290, 'jour 13, coupe');
      var cx = 320, cy = 384;
      s += '<rect x="200" y="262" width="240" height="244" rx="16" fill="' + RO + '"/>' + trait('M320 278C370 268 420 296 428 340C442 396 420 470 366 486C312 502 236 488 216 430C196 372 220 296 274 284C290 280 306 280 320 278Z', V, 2.4, VE);
      s += [[246, 330], [230, 418], [262, 452], [330, 474], [392, 448], [412, 352], [384, 312]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="8" fill="' + R + '"/>'; }).join('');
      s += rond(cx, cy, 74, B, '#fff', 2) + anneau(cx, cy, 70, 32, 6.5, B, BL);
      s += trait('M' + (cx - 34) + ' ' + (cy - 4) + 'A34 34 0 0 1 ' + (cx + 34) + ' ' + (cy - 4) + 'Z', B, 2.4, BL) + trait('M' + (cx - 38) + ' ' + (cy + 8) + 'A38 38 0 0 0 ' + (cx + 38) + ' ' + (cy + 8) + 'Z', JA, 2.4, OR);
      s += L(cx - 36, cy - 3, cx + 36, cy - 3, B, 6) + L(cx - 36, cy + 5, cx + 36, cy + 5, JA, 6);
      function leg(x1, y1, x2, y2, t, a) { return L(x1, y1, x2, y2, G2, 1.6) + T(x2 + (a === 'end' ? -6 : 6), y2 + 5, t, a); }
      s += leg(228, 344, 192, 330, 'syncytiotrophoblaste', 'end') + leg(251, 392, 192, 392, 'cytotrophoblaste', 'end') + leg(262, 452, 192, 456, 'lacune, sang de la mère', 'end');
      s += leg(330, 364, 452, 318, 'cavité amniotique') + leg(354, 380, 452, 366, 'épiblaste') + leg(354, 390, 452, 402, 'hypoblaste') + leg(332, 410, 452, 440, 'vésicule vitelline');
      return s; })()) };

  G.SCHEMAS.gastrulation = { t: 'De deux à trois feuillets', s: svg(494, 'En haut à gauche, le disque vu du dos : la ligne primitive du côté de la queue, le nœud, et la chorde qui avance vers la tête. Les cils du nœud poussent un liquide vers la gauche. En haut à droite, une coupe : des cellules de l’épiblaste plongent et donnent le mésoblaste et l’endoblaste. En bas, une coupe plus tard : plaque neurale, chorde, mésoblaste para-axial, intermédiaire et latéral.',
    (function () { var s = T(12, 24, 'Le disque, vu du dos') + axe(120, 48, 'tête', 'middle') + axe(120, 262, 'queue', 'middle'), i;
      s += trait('M120 58C178 58 192 100 186 142C180 186 156 240 120 244C84 240 60 186 54 142C48 100 62 58 120 58Z', B, 2.6, BL);
      s += L(120, 150, 120, 88, V, 5, '9 6') + L(120, 164, 120, 238, R, 7) + rond(120, 156, 9, R, '#fff', 3.4) + fl(72, 206, 108, 206, I) + fl(168, 206, 132, 206, I) + fl(106, 156, 74, 156, JA);
      s += L(126, 108, 204, 96, G2, 1.6) + T(210, 101, 'chorde') + L(130, 156, 204, 146, G2, 1.6) + T(210, 151, 'nœud') + axe(210, 171, 'ses cils poussent') + axe(210, 189, 'un liquide vers') + axe(210, 207, 'la gauche') + L(124, 226, 204, 226, G2, 1.6) + T(210, 231, 'ligne primitive');
      s += T(350, 24, 'Coupe sur la ligne primitive');
      function rang(n, x0, dx, y, c, f, r) { return suite(n, function (k) { return rond(x0 + k * dx, typeof y === 'function' ? y(k) : y, r || 9, c, f, 2); }); }
      s += rang(15, 360, 19, function (k) { return k === 7 ? 88 : k === 6 || k === 8 ? 78 : 70; }, B, BL);
      s += [[474, 110], [512, 110], [493, 118], [448, 116], [536, 116], [424, 112], [560, 112], [400, 116], [584, 116]].map(function (p) { return rond(p[0], p[1], 8.5, R, RO, 2); }).join('');
      s += rang(15, 360, 19, 158, JA, OR) + trait('M484 94C470 98 456 96 440 98', I, 2.2) + fl(446, 97, 428, 98, I) + trait('M502 94C516 98 530 96 546 98', I, 2.2) + fl(540, 97, 558, 98, I) + fl(493, 130, 493, 146, I);
      s += rond(356, 196, 8, B, BL) + T(372, 202, 'ectoblaste') + rond(356, 222, 8, R, RO) + T(372, 228, 'mésoblaste') + rond(500, 196, 8, JA, OR) + T(516, 202, 'endoblaste') + axe(500, 228, 'tous de l’épiblaste');
      s += L(12, 280, 628, 280, F, 2, '5 6') + T(12, 306, 'Coupe au milieu du dos, quelques jours plus tard');
      s += T(320, 336, 'plaque neurale', 'middle') + L(40, 360, 600, 360, B, 5) + L(262, 358, 378, 358, B, 14) + axe(40, 348, 'ectoblaste');
      s += rond(320, 392, 11, V, VE, 3) + [226, 354].map(function (x) { return '<rect x="' + x + '" y="374" width="60" height="38" rx="9" fill="' + RO + '" stroke="' + R + '" stroke-width="2.4"/>'; }).join('');
      s += [198, 442].map(function (x) { return '<ellipse cx="' + x + '" cy="393" rx="18" ry="14" fill="#fff" stroke="' + R + '" stroke-width="2.4"/>'; }).join('');
      s += trait('M44 378H148Q170 378 170 393Q170 408 148 408H44', R, 5) + trait('M596 378H492Q470 378 470 393Q470 408 492 408H596', R, 5) + L(40, 430, 600, 430, JA, 6) + axe(40, 454, 'endoblaste');
      s += T(228, 458, 'para-axial', 'middle') + axe(228, 480, 'somites : os, muscles', 'middle') + L(320, 404, 320, 440, G2, 1.6) + T(320, 458, 'chorde', 'middle') + T(442, 458, 'intermédiaire', 'middle') + axe(442, 480, 'reins', 'middle') + T(560, 458, 'latéral', 'middle') + axe(560, 480, 'paroi, cœur', 'middle');
      return s; })()) };

  G.SCHEMAS.delimitation = { t: 'Se fermer, se replier', s: svg(500, 'En haut, la plaque neurale se creuse en gouttière puis se ferme en tube, et les cellules des crêtes neurales s’en vont. En bas, le disque plat se replie : la cavité amniotique entoure l’embryon, une partie de la vésicule vitelline devient l’intestin primitif, et le cœur passe de l’avant de la tête à la poitrine.',
    (function () { var s = T(12, 24, 'Le tube neural');
      function cr(a) { return a.map(function (p) { return rond(p[0], p[1], 6, V, VE, 2.2); }).join(''); }
      s += L(24, 80, 196, 80, B, 5) + L(66, 78, 154, 78, B, 15) + cr([[58, 78], [162, 78]]) + fl(206, 92, 226, 92, I);
      s += trait('M236 80H284Q298 80 302 96Q306 132 320 132Q334 132 338 96Q342 80 356 80H404', B, 5) + trait('M300 90Q306 132 320 132Q334 132 340 90', B, 14) + cr([[290, 80], [350, 80]]) + fl(414, 92, 434, 92, I);
      s += L(444, 66, 616, 66, B, 5) + rond(530, 108, 23, B, BL, 13) + rond(530, 108, 10, B, '#fff', 2) + cr([[500, 82], [560, 82], [482, 92], [578, 92]]) + fl(474, 98, 456, 110, V) + fl(586, 98, 604, 110, V);
      s += T(110, 168, 'plaque', 'middle') + axe(110, 188, 'jour 18 ou 19', 'middle') + T(320, 168, 'gouttière', 'middle') + axe(320, 188, 'jour 20 ou 21', 'middle') + T(530, 168, 'tube', 'middle') + axe(530, 188, 'fermé au jour 28', 'middle');
      s += rond(212, 19, 6, V, VE, 2.2) + T(226, 24, 'cellules des crêtes neurales, qui migrent');
      s += L(12, 208, 628, 208, F, 2, '5 6') + T(12, 234, 'Coupe en travers') + T(340, 234, 'De profil');
      s += trait('M28 330A62 66 0 0 1 152 330Z', B, 2.6, BL) + L(30, 333, 150, 333, B, 6) + L(30, 340, 150, 340, R, 6) + L(30, 347, 150, 347, JA, 6) + trait('M30 351Q30 436 90 436Q150 436 150 351Z', JA, 2.6, OR);
      s += axe(90, 298, 'cavité', 'middle') + axe(90, 316, 'amniotique', 'middle') + axe(90, 384, 'vésicule', 'middle') + axe(90, 402, 'vitelline', 'middle') + fl(160, 340, 180, 340, I);
      s += rond(254, 340, 66, B, BL, 2.6) + rond(254, 340, 42, B, RO, 6) + rond(254, 318, 8, B, '#fff', 5) + rond(254, 335, 4, V, V) + rond(254, 354, 10, JA, OR, 5) + L(254, 366, 254, 428, G2, 1.6) + T(254, 446, 'intestin primitif', 'middle');
      s += trait('M346 330A62 66 0 0 1 470 330Z', B, 2.6, BL) + L(372, 333, 468, 333, B, 7) + L(372, 340, 468, 340, R, 5) + rond(358, 338, 10, R, R) + L(362, 349, 468, 349, JA, 6) + trait('M366 353Q366 436 412 436Q460 436 460 353Z', JA, 2.6, OR);
      s += L(356, 350, 348, 384, G2, 1.6) + T(346, 402, 'cœur', 'middle') + axe(355, 318, 'tête') + axe(463, 318, 'queue', 'end') + fl(478, 340, 498, 340, I);
      var co = 'M538 326C536 296 578 288 596 314C612 340 600 372 568 374', tu = 'M541 324C542 303 577 298 591 319C602 341 594 366 567 369', cd = 'M592 338C564 338 546 352 536 398';
      s += rond(566, 340, 66, B, BL, 2.6) + trait(cd, B, 11) + trait(co, B, 34) + rond(553, 322, 11, B, B) + trait(co, RO, 27) + rond(553, 322, 9, RO, RO) + trait(cd, RO, 6) + trait(tu, JA, 5) + trait(cd, JA, 3) + rond(554, 323, 7, R, R);
      s += L(550, 329, 506, 424, G2, 1.6) + T(500, 446, 'cœur', 'middle') + L(540, 400, 566, 428, G2, 1.6) + T(580, 446, 'cordon', 'middle');
      return s + axe(320, 484, 'Bleu : ectoblaste. Rouge : mésoblaste. Jaune : endoblaste. Point vert : chorde.', 'middle'); })()) };

  G.SCHEMAS.placenta = { t: 'Un arbre dans un lac de sang', s: svg(516, 'À gauche, une villosité pend dans la chambre intervilleuse, remplie du sang de la mère. Le cordon contient une veine, riche en oxygène, et deux artères. À droite, la barrière : syncytiotrophoblaste, cytotrophoblaste, conjonctif, paroi du capillaire. En bas, ce qui passe : oxygène, glucose, acides aminés, IgG, alcool, beaucoup de médicaments, certains virus. Ce qui ne passe pas : insuline, héparine, cellules du sang.',
    (function () { var s = '';
      s += '<rect x="12" y="74" width="300" height="196" fill="#F8D9D2"/>' + bloc(12, 58, 300, 18, B, BL, 4) + bloc(12, 268, 300, 34, R, RO, 4);
      var br = ['M150 70V214', 'M150 112L92 150V196', 'M150 126L214 160V214', 'M150 168L118 226', 'M150 182L182 236'];
      s += [[V, 27], ['#fff', 21], [B, 13], ['#fff', 8.5], [R, 3.5]].map(function (c) { return br.map(function (d) { return trait(d, c[0], c[1]); }).join(''); }).join('');
      s += trait('M150 60V14', R, 7) + trait('M138 60V14', B, 4.5) + trait('M162 60V14', B, 4.5) + T(176, 26, 'cordon') + axe(176, 46, '1 veine, 2 artères');
      s += trait('M48 302V262', R, 6) + fl(48, 262, 48, 226, R) + trait('M280 268V302', B, 6) + fl(280, 226, 280, 262, B) + T(268, 104, 'sang de', 'middle') + T(268, 122, 'la mère', 'middle') + axe(162, 290, 'muqueuse de l’utérus', 'middle');
      s += L(92, 150, 40, 128, G2, 1.6) + T(20, 110, 'villosité', 'start') + T(12, 326, 'Les deux sangs ne se mélangent pas.');
      s += T(332, 26, 'La barrière, de près');
      [['sang de la mère', 40, 38, '#F8D9D2', R], ['syncytiotrophoblaste', 78, 44, VE, V], ['cytotrophoblaste', 122, 40, BL, B], ['conjonctif', 162, 40, '#EEF0F6', G2], ['paroi du capillaire', 202, 34, RO, R], ['sang du fœtus', 236, 38, '#F8D9D2', R]].forEach(function (e, i) { s += '<rect x="332" y="' + e[1] + '" width="212" height="' + e[2] + '" fill="' + e[3] + '" stroke="' + e[4] + '" stroke-width="1.8"' + (i === 2 ? ' stroke-dasharray="6 5"' : '') + '/>' + T(438, e[1] + e[2] / 2 + 5.5, e[0], 'middle'); });
      s += fl(566, 50, 566, 262, R) + fl(604, 262, 604, 50, B) + T(566, 40, 'O₂', 'middle', 'base') + T(604, 284, 'CO₂', 'middle', 'base') + axe(332, 300, 'Dès le quatrième mois, il reste') + axe(332, 320, 'très peu de cytotrophoblaste.');
      s += bloc(8, 342, 380, 166, V, VE) + TC(V, 24, 368, 'Passent') + T(24, 394, 'O₂, CO₂, glucose, acides aminés') + T(24, 418, 'IgG') + axe(54, 418, ': protection du nouveau-né') + T(24, 442, 'alcool, nicotine') + T(24, 466, 'beaucoup de médicaments') + T(24, 490, 'rubéole, VIH, toxoplasme');
      s += bloc(400, 342, 232, 166, R, RO) + TC(R, 416, 368, 'Ne passent pas') + T(416, 394, 'insuline') + T(416, 418, 'héparine') + T(416, 442, 'cellules du sang') + axe(416, 474, 'Trop grosses pour') + axe(416, 492, 'traverser seules.');
      return s; })()) };

  G.SCHEMAS.bourgeons = { t: 'Le tube digestif et ses bourgeons', s: svg(500, 'L’intestin primitif vu de profil. Partie antérieure : œsophage, estomac, avec les bourgeons de la trachée, des poumons, du foie et du pancréas, nourrie par le tronc cœliaque. Partie moyenne : une anse dans le cordon, reliée à la vésicule vitelline, nourrie par l’artère mésentérique supérieure. Partie postérieure : fin du côlon et rectum, nourrie par l’artère mésentérique inférieure.',
    (function () { var s = '';
      function tube(d, c, f, w) { return trait(d, c, w || 22) + trait(d, f, (w || 22) - 6); }
      s += axe(12, 24, 'ventre') + axe(392, 24, 'dos', 'end') + trait('M404 30V470', R, 12) + T(404, 490, 'aorte', 'middle');
      s += trait('M404 176H300', R, 5) + trait('M404 296H206', R, 5) + trait('M404 414H286', R, 5);
      s += tube('M262 74C240 96 216 108 204 132M204 132L176 168M204 132L222 172', B, BL, 18) + '<ellipse cx="170" cy="180" rx="17" ry="20" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/><ellipse cx="226" cy="184" rx="17" ry="20" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/>';
      s += tube('M272 34V150', B, BL) + '<path d="M260 146C250 176 262 208 284 216C312 214 314 168 284 146Z" fill="' + BL + '" stroke="' + B + '" stroke-width="3"/>';
      s += tube('M278 214C276 226 270 234 262 242', B, BL) + '<ellipse cx="196" cy="246" rx="42" ry="22" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/>' + trait('M236 244H256', B, 6) + '<ellipse cx="308" cy="240" rx="24" ry="12" fill="' + BL + '" stroke="' + B + '" stroke-width="2.6"/>' + trait('M284 238H276', B, 6);
      s += tube('M262 246C236 278 176 268 134 296C116 312 134 330 176 336C226 342 262 344 268 372', JA, OR) + trait('M122 312H74', JA, 9) + rond(50, 312, 26, JA, OR, 2.6);
      s += tube('M268 372C272 404 262 432 254 462', V, VE);
      s += T(150, 110, 'trachée', 'end') + L(154, 106, 206, 118, G2, 1.6) + T(142, 186, 'poumons', 'end') + T(196, 252, 'foie', 'middle') + T(290, 270, 'pancréas') + T(296, 90, 'œsophage') + T(322, 164, 'estomac');
      s += T(12, 360, 'vésicule') + T(12, 378, 'vitelline') + L(74, 280, 92, 306, G2, 1.6) + axe(12, 274, 'canal vitellin') + axe(162, 366, 'anse dans le cordon', 'middle') + T(236, 420, 'fin du côlon, rectum', 'end');
      s += T(424, 160, 'tronc cœliaque') + TC(B, 424, 182, 'intestin antérieur') + T(424, 280, 'mésentérique supérieure') + TC('#8A6A1E', 424, 302, 'intestin moyen') + T(424, 398, 'mésentérique inférieure') + TC(V, 424, 420, 'intestin postérieur');
      return s; })()) };

  G.SCHEMAS.canaux = { t: 'Deux paires de canaux, un choix', s: svg(520, 'En haut, à 7 semaines de développement : tous les embryons ont deux gonades, des canaux de Wolff et des canaux de Müller. En bas à gauche, avec des testicules : l’AMH fait disparaître Müller, la testostérone garde Wolff, qui donne épididyme, canal déférent et vésicules séminales. En bas à droite, sans testicule : Müller donne les trompes, l’utérus et le haut du vagin, Wolff disparaît.',
    (function () { var s = bloc(170, 8, 300, 156, F, '#F9FAFE', 14) + T(320, 32, 'À 7 semaines de développement', 'middle');
      function gon(x, y, c, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="22" fill="' + f + '" stroke="' + c + '" stroke-width="2.6"/>'; }
      s += gon(276, 78, G2, '#fff') + gon(364, 78, G2, '#fff') + trait('M252 58V104Q254 134 306 150', B, 5) + trait('M388 58V104Q386 134 334 150', B, 5) + trait('M238 52V108Q246 146 314 156', R, 5) + trait('M402 52V108Q394 146 326 156', R, 5);
      s += TC(B, 482, 60, 'canaux de Wolff') + TC(R, 482, 86, 'canaux de Müller') + rond(480, 200, 0.1, F, F) + T(158, 60, 'gonades', 'end') + axe(158, 82, 'presque pareilles', 'end');
      s += fl(250, 172, 180, 204, I) + fl(390, 172, 460, 204, I) + TC(I, 192, 186, 'SRY', 'end') + axe(448, 186, 'pas de SRY');
      s += bloc(8, 210, 304, 302, B, '#fff', 14) + T(160, 236, 'avec des testicules', 'middle') + bloc(328, 210, 304, 302, R, '#fff', 14) + T(480, 236, 'sans testicule', 'middle');
      s += gon(100, 296, B, BL) + gon(220, 296, B, BL) + trait('M76 272C66 292 72 318 84 322C92 344 134 350 150 372', B, 6) + trait('M244 272C254 292 248 318 236 322C228 344 186 350 170 372', B, 6) + '<ellipse cx="132" cy="374" rx="12" ry="7" fill="' + BL + '" stroke="' + B + '" stroke-width="2.4"/><ellipse cx="188" cy="374" rx="12" ry="7" fill="' + BL + '" stroke="' + B + '" stroke-width="2.4"/>' + trait('M54 262V318Q60 372 152 388', '#E3A79C', 3, null, '6 6') + trait('M266 262V318Q260 372 168 388', '#E3A79C', 3, null, '6 6');
      s += T(24, 416, 'AMH') + axe(62, 416, ': Müller disparaît') + T(24, 440, 'testostérone') + axe(116, 440, ': Wolff reste et donne') + T(24, 464, 'épididyme, canal déférent,') + T(24, 488, 'vésicules séminales');
      s += gon(420, 296, R, RO) + gon(540, 296, R, RO) + trait('M390 268C402 256 430 254 446 272C462 292 462 318 470 332', R, 6) + trait('M570 268C558 256 530 254 514 272C498 292 498 318 490 332', R, 6) + '<path d="M462 326H498L492 366H468Z" fill="' + RO + '" stroke="' + R + '" stroke-width="3" stroke-linejoin="round"/>' + trait('M480 366V390', R, 12) + trait('M396 286V322Q400 366 466 386', '#93A3DF', 3, null, '6 6') + trait('M564 286V322Q560 366 494 386', '#93A3DF', 3, null, '6 6');
      s += axe(344, 416, 'Sans AMH, Müller reste et donne') + T(344, 440, 'trompes, utérus, haut du vagin') + axe(344, 464, 'Sans testostérone,') + T(344, 488, 'Wolff disparaît');
      return s; })()) };
})(window);
