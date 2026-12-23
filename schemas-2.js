/* Schémas de la matière « Le corps humain ». Mêmes règles que schemas.js, dont il reprend les outils. */
(function (G) {
  'use strict';
  var O = G.SCH, T = O.T, L = O.L, fl = O.fl, svg = O.svg, I = O.I, B = O.B, R = O.R, F = O.F, V = O.V, OR = '#F7E9C9';
  function boite(x, y, w, h, t, c, f) { var l = [].concat(t); return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>' + l.map(function (s, i) { return T(x + w / 2, y + h / 2 + 5.5 + (i - (l.length - 1) / 2) * 18, s, 'middle'); }).join(''); }
  function rond(x, y, r, c, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '"/>'; }
  function trait(d, c, w, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* frein : une flèche terminée par une barre */
  function frein(d, x, y, v, c) { return trait(d, c || R, 2) + (v ? L(x, y - 9, x, y + 9, c || R, 3) : L(x - 9, y, x + 9, y, c || R, 3)); }
  function microbe(x, y, c) { return '<rect x="' + (x - 9) + '" y="' + (y - 4.5) + '" width="18" height="9" rx="4.5" fill="' + (c || V) + '"/>'; }
  function cellule(x, y, r, c, f) { return rond(x, y, r, c, f) + '<circle cx="' + x + '" cy="' + y + '" r="' + r * .45 + '" fill="' + c + '" opacity=".35"/>'; }
  function anticorps(x, y, c) { return trait('M' + x + ' ' + (y + 11) + 'V' + y + 'L' + (x - 8) + ' ' + (y - 9) + 'M' + x + ' ' + y + 'L' + (x + 8) + ' ' + (y - 9), c || B, 3); }

  G.SCHEMAS.inflammation = { t: 'La réaction inflammatoire', s: svg(340, 'Des bactéries entrent par une plaie. Une cellule du tissu les détecte et libère des médiateurs chimiques. Le vaisseau se dilate, du plasma et des phagocytes en sortent. Un phagocyte englobe puis digère les bactéries.',
    trait('M0 34H232L254 74H0ZM640 34H292L270 74H640Z', '#C9A98A', 2, '#F6E6D8') + T(20, 59, 'peau') + T(262, 24, 'plaie', 'middle') + microbe(262, 88) + microbe(250, 122) + microbe(276, 134) + microbe(256, 148) + microbe(286, 156) + T(306, 126, 'bactéries') +
    cellule(150, 150, 26, B, '#E8EDFB') + T(150, 108, 'cellule du tissu', 'middle') + [[190, 176], [204, 190], [186, 196], [212, 208], [196, 214]].map(function (p) { return rond(p[0], p[1], 3, R, R, 1); }).join('') + T(176, 220, 'médiateurs', 'end') + T(176, 238, 'chimiques', 'end') +
    '<path d="M0 262C140 262 150 250 300 250S500 262 640 262V322C500 322 450 334 300 334S140 322 0 322Z" fill="#FCEBE7" stroke="' + R + '" stroke-width="2.4"/>' + T(24, 298, 'vaisseau dilaté') + fl(208, 222, 224, 246, R) +
    cellule(330, 292, 18, I) + cellule(400, 296, 18, I) + fl(400, 274, 424, 216) + trait('M446 224c-34-6-36-60-2-66 20-3 26 14 40 12 18-2 26 22 16 38-10 18-34 20-54 16z', I, 2, '#fff') + '<circle cx="454" cy="204" r="11" fill="' + I + '" opacity=".3"/>' + rond(484, 192, 13, V, '#EAF5EF', 1.6) + microbe(484, 192) + trait('M440 158q-10-18 6-24M464 160q4-16 18-14', I, 2) + microbe(456, 140) +
    T(512, 178, 'phagocyte') + T(512, 196, 'en action') + fl(494, 256, 494, 226, '#5C7BD9') + T(506, 246, 'sortie de plasma') + T(430, 302, 'cellules du sang')) };

  G.SCHEMAS.adaptative = { t: 'La réponse adaptative', s: svg(380, 'Une cellule présentatrice montre l’antigène aux lymphocytes. Le lymphocyte T CD4 devient auxiliaire et stimule la multiplication des deux autres par des interleukines. Le lymphocyte B devient un plasmocyte qui sécrète des anticorps. Le lymphocyte T CD8 devient cytotoxique et détruit les cellules infectées. Les trois laissent des cellules mémoire.',
    boite(190, 8, 260, 34, 'cellule présentatrice', I, OR) + fl(236, 44, 124, 84) + fl(320, 44, 320, 84) + fl(404, 44, 516, 84) + T(332, 68, 'antigène') +
    boite(30, 90, 160, 34, 'lymphocyte B', B, '#E8EDFB') + boite(240, 90, 160, 34, 'lymphocyte T CD4', V, '#EAF5EF') + boite(450, 90, 160, 34, 'lymphocyte T CD8', R, '#FCEBE7') +
    fl(110, 126, 110, 188, B) + fl(320, 126, 320, 188, V) + fl(530, 126, 530, 188, R) + T(100, 152, 'multi-', 'end') + T(100, 170, 'plication', 'end') +
    boite(40, 194, 140, 34, 'plasmocyte', B) + boite(250, 194, 140, 34, 'T auxiliaire', V) + boite(460, 194, 140, 34, 'T cytotoxique', R) + fl(248, 200, 120, 160, V) + fl(392, 200, 520, 160, V) + T(320, 250, 'interleukines', 'middle') +
    fl(110, 230, 110, 262, B) + anticorps(76, 284) + anticorps(110, 284) + anticorps(144, 284) + T(110, 318, 'anticorps', 'middle') +
    fl(530, 230, 530, 262, R) + '<circle cx="530" cy="284" r="17" fill="#fff" stroke="' + R + '" stroke-width="2" stroke-dasharray="5 4"/>' + T(530, 318, 'cellule infectée détruite', 'middle') +
    '<rect x="150" y="336" width="340" height="34" rx="10" fill="#fff" stroke="' + I + '" stroke-width="2" stroke-dasharray="6 5"/>' + T(320, 358, 'et, pour chacun, des cellules mémoire', 'middle')) };

  G.SCHEMAS.resistance = { t: 'La sélection des bactéries résistantes', s: svg(300, 'Une population contient quelques bactéries résistantes, apparues au hasard. L’antibiotique élimine les bactéries sensibles. Les résistantes se multiplient et deviennent majoritaires.',
    (function () {
      var P = [[-44, -34], [-14, -48], [20, -42], [48, -22], [-54, -4], [-24, -14], [6, -16], [34, 6], [-40, 26], [-8, 18], [22, 34], [-18, 46]];
      function boiteP(x, res, morts) { return rond(x, 128, 76, I, '#FFFEF9', 2.4) + P.map(function (p, i) { var r = res.indexOf(i) >= 0, X = x + p[0], Y = 128 + p[1]; return r ? microbe(X, Y, R) : morts ? '<rect x="' + (X - 9) + '" y="' + (Y - 4.5) + '" width="18" height="9" rx="4.5" fill="none" stroke="#A9B2CB" stroke-width="1.4" stroke-dasharray="3 2"/>' : microbe(X, Y, B); }).join(''); }
      return boiteP(92, [6, 8]) + fl(176, 128, 236, 128) + T(206, 98, 'antibio-', 'middle') + T(206, 116, 'tique', 'middle') + boiteP(320, [6, 8], true) + fl(404, 128, 464, 128) + T(434, 98, 'multipli-', 'middle') + T(434, 116, 'cation', 'middle') + boiteP(548, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) +
        T(92, 228, 'mutation au hasard,', 'middle') + T(92, 246, 'avant le traitement', 'middle') + T(320, 228, 'les sensibles', 'middle') + T(320, 246, 'meurent', 'middle') + T(548, 228, 'les résistantes', 'middle') + T(548, 246, 'dominent', 'middle') +
        microbe(196, 280, B) + '<text x="212" y="286">sensible</text>' + microbe(340, 280, R) + '<text x="356" y="286">résistante</text>';
    })()) };

  G.SCHEMAS.reflexe = { t: 'L’arc du réflexe myotatique', s: svg(350, 'Le choc sur le tendon étire le muscle. Le fuseau neuromusculaire détecte l’étirement. Le neurone sensoriel, dont le corps cellulaire est dans le ganglion, entre dans la moelle épinière par la racine dorsale. Le neurone moteur sort par la racine ventrale et rejoint le muscle, qui se contracte.',
    '<ellipse cx="160" cy="150" rx="128" ry="94" fill="#F4F6FC" stroke="' + I + '" stroke-width="2.6"/>' + trait('M160 128C140 126 130 84 112 84C94 84 98 122 112 140C94 158 76 176 86 204C98 224 134 206 146 172H174C186 206 222 224 234 204C244 176 226 158 208 140C222 122 226 84 208 84C190 84 180 126 160 128Z', '#8A93AE', 2, '#DDE3F1') + rond(160, 150, 4, I) +
    T(160, 34, 'moelle épinière', 'middle') + T(160, 272, 'substance grise', 'middle') + L(160, 256, 116, 196, I, 1.3) +
    trait('M208 104C250 60 300 60 340 66C420 74 470 104 520 168', B, 3) + rond(338, 48, 12, B, '#E8EDFB') + L(338, 60, 338, 66, B, 3) + T(356, 40, 'corps cellulaire du') + T(356, 57, 'neurone sensoriel') + trait('M208 104C210 140 212 160 214 176', B, 3) + T(456, 100, 'neurone sensoriel') + T(300, 96, 'racine') + T(300, 113, 'dorsale') +
    rond(214, 190, 12, R, '#FCEBE7') + trait('M226 194C300 236 420 250 498 232', R, 3) + T(330, 264, 'neurone moteur') + T(300, 184, 'racine') + T(300, 201, 'ventrale') +
    trait('M520 140C566 150 580 214 560 296C552 312 536 312 528 296C500 240 496 172 520 140Z', R, 2.4, '#FCEBE7') + trait('M521 140V118M544 306V334', '#8A6A3B', 5) + trait('M514 168q8 7 16 0t16 0', B, 2.6) + trait('M498 232l12-8M498 232l12 2M498 232l10 10', R, 3) + T(574, 236, 'muscle') + L(546, 172, 566, 150, I) + T(570, 138, 'fuseau') + T(516, 330, 'tendon', 'end')) };

  G.SCHEMAS.stress = { t: 'La réponse au stress, en deux temps', s: svg(370, 'L’agent stresseur active le système limbique. Voie rapide : la médullosurrénale libère l’adrénaline. Voie lente : l’hypothalamus sécrète la CRH, l’hypophyse l’ACTH, la corticosurrénale le cortisol. Le cortisol freine l’hypothalamus et l’hypophyse.',
    boite(200, 6, 240, 34, 'agent stresseur', R, '#FCEBE7') + fl(320, 42, 320, 62) + boite(200, 66, 240, 34, 'système limbique, amygdale', I, OR) +
    fl(230, 102, 130, 218, V) + T(158, 136, 'voie rapide', 'end') + T(158, 154, '(nerveuse)', 'end') + boite(20, 222, 200, 34, 'médullosurrénale', V, '#EAF5EF') + fl(120, 258, 120, 296, V) + T(120, 318, 'adrénaline', 'middle') + T(120, 344, 'cœur, souffle, glucose', 'middle') +
    fl(402, 102, 420, 126, B) + boite(330, 130, 180, 32, 'hypothalamus', B, '#E8EDFB') + fl(420, 164, 420, 190, B) + T(430, 183, 'CRH') + boite(330, 194, 180, 32, 'hypophyse', B, '#E8EDFB') + fl(420, 228, 420, 254, B) + T(430, 247, 'ACTH') + boite(330, 258, 180, 32, 'corticosurrénale', B, '#E8EDFB') + fl(420, 292, 420, 318, B) + T(420, 338, 'cortisol', 'middle') + T(420, 360, 'glucose mobilisé, immunité freinée', 'middle') + T(304, 150, 'voie', 'end') + T(304, 168, 'lente', 'end') +
    frein('M462 333H560V146H524', 520, 146, true) + frein('M560 210H524', 520, 210, true) + T(572, 236, 'frein')) };

  G.SCHEMAS.sarcomere = { t: 'Le sarcomère, relâché puis contracté', s: svg(330, 'Sarcomère relâché puis contracté. Les filaments fins d’actine, attachés aux stries Z, glissent vers le centre entre les filaments épais de myosine. Les stries Z se rapprochent, les filaments gardent la même longueur.',
    (function () {
      function sar(y, g) {
        var a = 320 - g, b = 320 + g, s = trait('M' + a + ' ' + (y - 46) + 'l6 15-12 15 12 15-12 15 6 15', I, 3.4) + trait('M' + b + ' ' + (y - 46) + 'l6 15-12 15 12 15-12 15 6 15', I, 3.4);
        [-30, 0, 30].forEach(function (d) { s += L(a, y + d, a + 128, y + d, B, 3.4) + L(b, y + d, b - 128, y + d, B, 3.4); });
        [-15, 15].forEach(function (d) { s += L(230, y + d, 410, y + d, R, 8); for (var x = 236; x < 300; x += 18) s += L(x, y + d, x - 5, y + d - 9, R, 2.6) + L(x, y + d, x - 5, y + d + 9, R, 2.6); for (x = 404; x > 340; x -= 18) s += L(x, y + d, x + 5, y + d - 9, R, 2.6) + L(x, y + d, x + 5, y + d + 9, R, 2.6); });
        return s;
      }
      return T(20, 28, 'relâché', 'start', 'axe') + sar(98, 190) + T(130, 38, 'strie Z', 'middle') + T(510, 38, 'strie Z', 'middle') + T(186, 164, 'actine', 'middle') + T(320, 164, 'myosine', 'middle') + T(20, 204, 'contracté', 'start', 'axe') + sar(254, 142) + fl(120, 254, 162, 254, V) + fl(520, 254, 478, 254, V) + T(320, 322, 'les stries Z se rapprochent, les filaments glissent', 'middle');
    })()) };

  G.SCHEMAS.glycemie = { t: 'La boucle de la glycémie', s: svg(370, 'Si la glycémie monte, les cellules bêta du pancréas sécrètent l’insuline : le foie et les muscles stockent le glucose et la glycémie baisse. Si elle descend, les cellules alpha sécrètent le glucagon : le foie libère du glucose et la glycémie remonte.',
    boite(210, 164, 220, 42, 'glycémie proche de 1 g/L', V, '#EAF5EF') +
    trait('M250 160V128', R, 2) + fl(250, 128, 250, 126, R) + T(238, 146, 'elle monte', 'end') + boite(150, 76, 200, 44, ['cellules β', 'du pancréas'], R, '#FCEBE7') + fl(250, 72, 250, 46, R) + T(250, 36, 'insuline', 'middle') + fl(292, 30, 414, 30, R) + boite(420, 8, 212, 44, ['foie et muscles', 'stockent le glucose'], I, OR) + trait('M560 54V178H436', R, 2) + fl(446, 178, 434, 178, R) + T(552, 112, 'elle baisse', 'end') +
    fl(390, 210, 390, 244, B) + T(402, 232, 'elle descend') + boite(290, 250, 200, 44, ['cellules α', 'du pancréas'], B, '#E8EDFB') + fl(390, 298, 390, 324, B) + T(390, 344, 'glucagon', 'middle') + fl(348, 340, 226, 340, B) + boite(8, 318, 212, 44, ['le foie libère', 'du glucose'], I, OR) + trait('M80 316V192H204', B, 2) + fl(194, 192, 206, 192, B) + T(90, 256, 'elle remonte')) };

  G.SCHEMAS.cycle = { t: 'Un cycle de 28 jours', s: svg(400, 'Graphique d’un cycle de 28 jours. Les œstrogènes montent avant l’ovulation, la LH fait un pic juste avant le jour 14, la progestérone domine après l’ovulation. Les hormones de l’ovaire chutent en fin de cycle, ce qui déclenche les règles.',
    (function () {
      function X(j) { return 50 + (j - 1) * 20.4; }
      var s = [1, 14, 28].map(function (j) { return L(X(j), 40, X(j), 330, F, 1.4, '4 5') + '<text x="' + X(j) + '" y="352" text-anchor="middle">jour ' + j + '</text>'; }).join('');
      s += L(50, 130, 610, 130, I, 1.6) + T(50, 24, 'hypophyse', 'start', 'axe') + trait('M50 116C200 116 260 114 284 104C296 92 300 42 306 42C312 42 316 96 330 110C400 116 500 118 601 118', V, 3) + T(320, 58, 'pic de LH');
      s += L(50, 260, 610, 260, I, 1.6) + T(50, 158, 'ovaire', 'start', 'axe') + trait('M50 246C160 242 230 220 270 176C284 162 296 176 306 206C330 236 380 206 430 204C500 204 560 236 601 246', B, 3) + trait('M50 252C200 252 280 252 312 248C370 238 400 172 450 170C510 170 550 226 601 250', R, 3) + T(196, 196, 'œstrogènes', 'middle') + T(520, 176, 'progestérone', 'start');
      s += T(326, 158, 'ovulation', 'start') + fl(308, 140, 315, 172, I);
      s += T(50, 284, 'utérus', 'start', 'axe') + trait('M50 296L70 296C100 300 120 318 142 320C220 318 280 304 315 300C400 292 500 290 601 290V330H50Z', '#C9A98A', 2, '#F6E6D8') + '<rect x="50" y="318" width="92" height="12" fill="' + R + '" opacity=".45"/>' + T(150, 306, 'règles') + T(470, 316, 'muqueuse épaisse', 'middle');
      return s + T(180, 382, 'le follicule grandit', 'middle') + T(460, 382, 'corps jaune', 'middle');
    })()) };
})(window);
