/* Schémas de la biophysique. Mêmes règles que schemas.js, dont il reprend les outils. */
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
  /* formes souples : on donne les coins, la courbe passe au milieu de chaque côté */
  function moy(a, b) { return ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); }
  function lisse(p) { var n = p.length, s = 'M' + moy(p[0], p[1]), i; for (i = 1; i <= n; i++) s += 'Q' + p[i % n][0] + ' ' + p[i % n][1] + ' ' + moy(p[i % n], p[(i + 1) % n]); return s + 'Z'; }
  function ligne(p) { var n = p.length, s = 'M' + p[0][0] + ' ' + p[0][1] + 'L' + moy(p[0], p[1]), i; for (i = 1; i < n - 1; i++) s += 'Q' + p[i][0] + ' ' + p[i][1] + ' ' + moy(p[i], p[i + 1]); return s + 'L' + p[n - 1][0] + ' ' + p[n - 1][1]; }
  function forme(p, c, f, w) { return trait(lisse(p), c, w || 2, f); }
  function fil(p, c, w, d) { return trait(ligne(p), c, w || 2, 'none', d); }
  function rep(x1, y1, x2, y2, c) { return L(x1, y1, x2, y2, c || G2, 1.4) + '<circle cx="' + x2 + '" cy="' + y2 + '" r="3" fill="' + (c || G2) + '"/>'; }

  var OS = '#FBF4E2', OC = '#A98A3E';
  function os(p, w) { return forme(p, OC, OS, w || 2); }
  /* une silhouette de face, bras le long du corps, paumes vers l’avant */
  function corps(cx, y, f) {
    var d = [[7, 38], [14, 48], [38, 53], [46, 72], [51, 112], [57, 150], [63, 180], [58, 194], [51, 186], [49, 154], [40, 118], [31, 84], [25, 122], [30, 160], [27, 220], [19, 280], [24, 300], [8, 302], [7, 282], [8, 222], [2, 172]];
    var g = d.slice().reverse().map(function (a) { return [-a[0], a[1]]; });
    return '<g transform="translate(' + cx + ' ' + y + ')">' + trait('M' + d.concat(g).map(function (a) { return a.join(' '); }).join('L') + 'Z', G2, 2, f || '#fff') + '<ellipse cx="0" cy="20" rx="16" ry="21" fill="' + (f || '#fff') + '" stroke="' + G2 + '" stroke-width="2"/></g>';
  }
  /* une courbe exponentielle décroissante, de (x0, haut) à x1 ; p = largeur d’une période */
  function expo(x0, x1, haut, bas, p) { var s = [], i, x; for (i = 0; i <= 80; i++) { x = x0 + (x1 - x0) * i / 80; s.push(x.toFixed(1) + ' ' + (bas - (bas - haut) * Math.pow(.5, (x - x0) / p)).toFixed(1)); } return 'M' + s.join('L'); }

  G.SCHEMAS.cibles = { t: 'Fidèle, juste : quatre séries de mesures', s: svg(430, 'Quatre cibles. Le centre est la vraie valeur, chaque point est une mesure. Première : points serrés au centre, fidèle et juste. Deuxième : points serrés loin du centre, fidèle mais pas juste, c’est une erreur systématique. Troisième : points éparpillés autour du centre, juste mais pas fidèle, ce sont des erreurs aléatoires. Quatrième : points éparpillés d’un seul côté, ni fidèle ni juste. En bas, une masse de 80,0 kilogrammes à 0,4 près : la vraie valeur est entre 79,6 et 80,4.',
    (function () { var s = T(320, 22, 'Le centre est la vraie valeur. Chaque point est une mesure.', 'middle', 'axe'), r = 62,
      c = [[82, 'fidèle et juste', '', '', V, [[-6, -4], [5, -7], [7, 5], [-4, 7], [1, 0]]], [241, 'fidèle, pas juste', 'erreur systématique', 'on étalonne', R, [[30, -34], [38, -30], [34, -24], [27, -26], [33, -29]]], [399, 'juste, pas fidèle', 'erreurs aléatoires', 'on répète', B, [[-36, -12], [30, -28], [38, 22], [-20, 38], [-8, -20]]], [558, 'ni l’un ni l’autre', 'les deux erreurs', '', I, [[2, -48], [46, -20], [20, 14], [50, 18], [12, -20]]]];
      c.forEach(function (e) { s += rond(e[0], 112, r, G2, '#fff', 1.8) + rond(e[0], 112, 41, G2, OR, 1.8) + rond(e[0], 112, 20, G2, RO, 1.8) + L(e[0] - 6, 112, e[0] + 6, 112, G2, 1.4) + L(e[0], 106, e[0], 118, G2, 1.4) + e[5].map(function (p) { return '<circle cx="' + (e[0] + p[0]) + '" cy="' + (112 + p[1]) + '" r="4.6" fill="' + e[4] + '" stroke="#fff" stroke-width="1.2"/>'; }).join('') + TC(e[4], e[0], 200, e[1], 'middle') + axe(e[0], 220, e[2], 'middle') + axe(e[0], 239, e[3], 'middle'); });
      s += L(30, 262, 610, 262, F, 2) + T(320, 292, '80,0 ± 0,4 kg', 'middle');
      s += '<rect x="240" y="322" width="160" height="22" rx="6" fill="' + VE + '" stroke="' + V + '" stroke-width="2"/>' + L(80, 333, 560, 333, I, 2) + suite(13, function (i) { return L(80 + 40 * i, 326, 80 + 40 * i, 340, I, 1.6); }) + L(320, 316, 320, 350, V, 3);
      s += [[80, '78,8'], [240, '79,6'], [320, '80,0'], [400, '80,4'], [560, '81,2']].map(function (e) { return axe(e[0], 368, e[1], 'middle'); }).join('');
      return s + TC(V, 320, 398, 'La vraie valeur est dans cette zone.', 'middle') + axe(320, 420, 'Incertitude absolue : 0,4 kg. Relative : 0,4 ÷ 80 = 0,5 %.', 'middle'); })()) };

  G.SCHEMAS.etats = { t: 'Trois états, et une température qui s’arrête', s: svg(500, 'En haut, trois boîtes. Solide : les molécules sont rangées et vibrent sur place. Liquide : elles se touchent et glissent. Gaz : elles sont loin les unes des autres. Fusion : du solide au liquide. Solidification : l’inverse. Vaporisation : du liquide au gaz. Liquéfaction : l’inverse. Sublimation : du solide au gaz. En bas, la température de l’eau que l’on chauffe : elle monte, reste à 0 degré pendant la fusion, monte encore, puis reste à 100 degrés pendant l’ébullition.',
    (function () { var s = '', m = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + c + '" stroke="' + I + '" stroke-width="1.4"/>'; };
      s += bloc(20, 72, 126, 100, B, BL) + bloc(257, 72, 126, 100, V, VE) + bloc(494, 72, 126, 100, R, RO);
      s += suite(15, function (i) { return m(43 + (i % 5) * 20, 122 + Math.floor(i / 5) * 19, '#B9C8F2'); });
      s += [[272, 160], [290, 157], [309, 161], [328, 158], [347, 161], [366, 157], [280, 142], [300, 139], [320, 142], [339, 140], [358, 139], [291, 123], [313, 122], [333, 124], [354, 120]].map(function (p) { return m(p[0], p[1], '#A9D3BC'); }).join('');
      s += [[512, 92], [556, 112], [600, 88], [530, 150], [590, 152]].map(function (p) { return m(p[0], p[1], '#F2B9AC'); }).join('') + fl(564, 106, 580, 96, R) + fl(538, 144, 552, 134, R);
      s += T(83, 194, 'solide', 'middle') + T(320, 194, 'liquide', 'middle') + T(557, 194, 'gaz', 'middle');
      s += fl(153, 104, 250, 104, R) + T(202, 96, 'fusion', 'middle') + fl(250, 138, 153, 138, B) + T(202, 158, 'solidification', 'middle', 'axe');
      s += fl(390, 104, 487, 104, R) + T(439, 96, 'vaporisation', 'middle') + fl(487, 138, 390, 138, B) + T(439, 158, 'liquéfaction', 'middle', 'axe');
      s += trait('M83 66C150 22 490 22 553 62', R, 2) + trait('M542 58L554 64L552 51', R, 2) + T(320, 24, 'sublimation', 'middle');
      s += L(84, 230, 84, 440, I, 2) + L(84, 440, 616, 440, I, 2) + axe(610, 462, 'chaleur reçue', 'end') + axe(92, 226, 'température');
      s += L(84, 386, 616, 386, F, 1.6, '5 5') + L(84, 286, 616, 286, F, 1.6, '5 5') + T(76, 391, '0 °C', 'end') + T(76, 291, '100 °C', 'end');
      s += trait('M84 424L100 386H200L300 286H560L576 250', R, 3.4) + trait('M100 386H200M300 286H560', JA, 6);
      s += T(162, 410, 'la glace fond', 'middle') + T(268, 352, 'l’eau chauffe') + T(430, 274, 'l’eau bout', 'middle');
      return s + axe(320, 490, 'Sur un palier, la chaleur détache les molécules : la température attend.', 'middle'); })()) };

  G.SCHEMAS.ecoulement = { t: 'Quand le tuyau se rétrécit', s: svg(486, 'En haut, un vaisseau large, puis étroit, puis large. Trois petits tubes verticaux montrent la pression : haute avant le rétrécissement, basse dedans, un peu moins haute après. Les flèches de vitesse sont courtes, puis longues, puis courtes. En bas à gauche, un écoulement laminaire : des couches parallèles, rapides au centre, lentes au bord. En bas à droite, un écoulement turbulent : des tourbillons.',
    (function () { var s = '', H = '#CFE0FF';
      // colonnes de pression, avant le vaisseau
      s += [[130, 62, 164], [320, 146, 188], [510, 84, 164]].map(function (e) { return '<rect x="' + (e[0] - 11) + '" y="' + e[1] + '" width="22" height="' + (e[2] + 6 - e[1]) + '" fill="' + H + '"/>' + trait('M' + (e[0] - 11) + ' 40V' + e[2] + 'M' + (e[0] + 11) + ' 40V' + e[2], G2, 2) + L(e[0] - 11, e[1], e[0] + 11, e[1], B, 3); }).join('');
      s += '<path d="M20 164H206C240 164 250 188 276 188H364C390 188 400 164 434 164H620V264H434C400 264 390 240 364 240H276C250 240 240 264 206 264H20Z" fill="' + H + '" stroke="none"/>';
      s += trait('M20 164H119M141 164H206C240 164 250 188 276 188H309M331 188H364C390 188 400 164 434 164H499M521 164H620M20 264H206C240 264 250 240 276 240H364C390 240 400 264 434 264H620', I, 3);
      s += fl(104, 214, 150, 214, R) + fl(264, 214, 376, 214, R) + fl(488, 214, 534, 214, R);
      s += T(150, 76, 'pression haute') + T(340, 116, 'pression basse') + T(530, 98, 'moins haute');
      s += T(127, 288, 'large : lent', 'middle') + TC(R, 320, 288, 'étroit : rapide', 'middle') + T(511, 288, 'large : lent', 'middle');
      s += axe(320, 310, 'Le même débit passe partout : section × vitesse.', 'middle') + L(30, 326, 610, 326, F, 2);
      // laminaire
      s += '<rect x="30" y="344" width="270" height="80" fill="' + H + '"/>' + L(30, 344, 300, 344, I, 3) + L(30, 424, 300, 424, I, 3);
      s += [[356, 44], [370, 96], [384, 116], [398, 96], [412, 44]].map(function (e) { return fl(66, e[0], 66 + e[1], e[0], B); }).join('') + trait('M66 344Q306 384 66 424', B, 1.6, 'none', '4 4');
      // turbulent
      s += '<rect x="340" y="344" width="270" height="80" fill="' + H + '"/>' + L(340, 344, 610, 344, I, 3) + L(340, 424, 610, 424, I, 3);
      s += [[386, 372, 1], [436, 398, -1], [486, 370, 1], [534, 398, -1], [580, 372, 1]].map(function (e) { return trait('M' + (e[0] - 22 * e[2]) + ' ' + (e[1] + 6) + 'c' + (2 * e[2]) + ' -24 ' + (36 * e[2]) + ' -26 ' + (38 * e[2]) + ' -4c0 18 ' + (-26 * e[2]) + ' 18 ' + (-26 * e[2]) + ' 2c0 -10 ' + (14 * e[2]) + ' -10 ' + (14 * e[2]) + ' 0', R, 2.2); }).join('');
      s += T(165, 448, 'laminaire : sans bruit', 'middle') + TC(R, 475, 448, 'turbulent : on l’entend', 'middle');
      return s + axe(165, 470, 'Reynolds sous 2 400 environ', 'middle') + axe(475, 470, 'vite, large, peu visqueux', 'middle'); })()) };

  G.SCHEMAS.echo = { t: 'L’écho donne la profondeur, le Doppler la vitesse', s: svg(520, 'À gauche, une sonde posée sur la peau envoie des ultrasons. Ils traversent l’organe et rencontrent un calcul, qui les renvoie. À droite, l’image obtenue : l’organe est gris, le liquide est noir, le calcul est blanc, avec une ombre noire derrière. En bas, trois vaisseaux : si le sang vient vers la sonde, l’écho est plus aigu ; à angle droit, il ne change pas ; si le sang s’éloigne, il est plus grave.',
    (function () { var s = T(160, 22, 'Ce qui se passe', 'middle') + T(478, 22, 'Ce que l’on voit', 'middle'), i;
      // coupe
      s += '<rect x="36" y="82" width="248" height="190" fill="#F6E3D2"/>' + L(36, 82, 284, 82, I, 3) + axe(44, 100, 'peau');
      s += '<path d="M64 128C100 108 230 108 262 130C276 170 270 230 240 250C190 262 120 262 84 248C56 220 50 160 64 128Z" fill="#E9A99A" stroke="' + R + '" stroke-width="2"/>';
      s += '<ellipse cx="106" cy="182" rx="26" ry="20" fill="#CFE0FF" stroke="' + B + '" stroke-width="2"/><ellipse cx="190" cy="186" rx="17" ry="12" fill="#fff" stroke="' + I + '" stroke-width="2.4"/>';
      s += trait('M150 40H230L222 80H158Z', I, 2.4, '#E4E8F2') + T(190, 64, 'sonde', 'middle');
      s += fl(184, 86, 184, 168, B) + fl(198, 168, 198, 86, R) + axe(208, 142, 'écho');
      s += TC(B, 106, 187, 'kyste', 'middle') + axe(214, 191, 'calcul');
      // image
      s += '<path d="M446 44H510L604 262Q478 286 352 262Z" fill="#4B5364" stroke="' + I + '" stroke-width="2"/>';
      s += '<path d="M396 128C430 112 530 112 562 132C578 168 574 226 556 246C510 260 440 260 400 246C376 220 380 160 396 128Z" fill="#7F8798"/>';
      s += '<ellipse cx="424" cy="182" rx="26" ry="20" fill="#101623"/><path d="M491 186H525L539 262Q514 266 495 267Z" fill="#101623"/><path d="M491 188Q508 170 525 188Q508 182 491 188Z" fill="#fff" stroke="#fff" stroke-width="4"/>';
      s += rep(372, 96, 412, 178) + T(368, 92, 'liquide : noir', 'end').replace('x="368"', 'x="376"') + rep(566, 84, 512, 180) + T(570, 80, 'calcul :') + T(570, 98, 'blanc') + rep(590, 292, 516, 238) + T(596, 306, 'ombre', 'end');
      s += T(160, 296, 'profondeur = 1 540 × temps ÷ 2', 'middle') + axe(160, 316, 'l’aller et le retour', 'middle') + L(30, 334, 610, 334, F, 2);
      // doppler
      var v = [[112, 'le sang approche', 'écho plus aigu', R, 0], [320, 'à angle droit', 'aucun changement', I, 1], [528, 'le sang s’éloigne', 'écho plus grave', B, 2]];
      for (i = 0; i < 3; i++) { var x = v[i][0]; s += trait('M' + (x - 26) + ' 348H' + (x + 26) + 'L' + (x + 21) + ' 372H' + (x - 21) + 'Z', I, 2, '#E4E8F2') + L(x, 376, x, 404, G2, 2, '4 4');
        s += v[i][4] === 1 ? '<rect x="' + (x - 74) + '" y="410" width="148" height="28" fill="#FFF3EE"/>' + L(x - 74, 410, x + 74, 410, G2, 2.2) + L(x - 74, 438, x + 74, 438, G2, 2.2) + fl(x - 40, 424, x + 40, 424, v[i][3]) : trait('M' + (x - 66) + ' 452L' + (x + 66) + ' 396', G2, 30).replace('round', 'butt') + trait('M' + (x - 66) + ' 452L' + (x + 66) + ' 396', '#FFF3EE', 25.5).replace('round', 'butt') + (v[i][4] === 0 ? fl(x - 44, 443, x + 38, 408, v[i][3]) : fl(x + 38, 408, x - 44, 443, v[i][3]));
        s += T(x, 488, v[i][1], 'middle') + TC(v[i][3], x, 508, v[i][2], 'middle'); }
      return s; })()) };

  G.SCHEMAS.oeil = { t: 'L’œil : une lentille fixe, une lentille réglable', s: svg(560, 'En haut, un œil coupé, vu de côté. La lumière entre par la gauche : elle traverse la cornée, la pupille, trou au milieu de l’iris, puis le cristallin, tenu par le muscle ciliaire. Elle forme l’image sur la rétine, au fond. Le nerf optique part vers le cerveau. En bas, trois yeux. Normal : les rayons se croisent sur la rétine. Myope : œil trop long, ils se croisent en avant ; verre divergent. Hypermétrope : œil trop court, ils se croiseraient en arrière ; verre convergent.',
    (function () { var s = '', x = 330, y = 160, i;
      // le globe
      s += fil([[438, 178], [476, 192], [520, 198]], G2, 26) + fil([[436, 178], [476, 192], [524, 198]], '#F6E3B4', 20);
      s += '<circle cx="' + x + '" cy="' + y + '" r="112" fill="#F4F8FF" stroke="' + I + '" stroke-width="4"/>';
      s += trait('M258 78A112 112 0 0 1 258 242', '#F4F8FF', 6).replace('A112 112 0 0 1', 'A112 112 0 0 0') + trait('M250 82C182 108 182 212 250 238', B, 5, '#EAF2FF');
      s += trait('M330 57A103 103 0 0 1 330 263', R, 6);
      // iris, cristallin, muscle ciliaire
      s += L(262, 84, 262, 138, '#7A5A12', 8) + L(262, 182, 262, 236, '#7A5A12', 8);
      s += trait('M270 82L300 74L292 112Z', V, 2, '#BFE0CD') + trait('M270 238L300 246L292 208Z', V, 2, '#BFE0CD') + '<ellipse cx="290" cy="160" rx="17" ry="46" fill="#DCE6FF" stroke="' + B + '" stroke-width="3"/>';
      // rayons
      s += [-24, 24].map(function (d) { return trait('M96 ' + (y + d) + 'H200L290 ' + (y + d * .7).toFixed(1) + 'L432 ' + y, JA, 2.4); }).join('') + fl(120, 136, 160, 136, JA) + fl(120, 184, 160, 184, JA) + '<circle cx="433" cy="160" r="5" fill="' + R + '"/>';
      s += axe(96, 124, 'lumière');
      s += rep(168, 82, 206, 128, B) + T(162, 78, 'cornée', 'end') + rep(168, 246, 259, 222, '#7A5A12') + T(162, 251, 'iris', 'end') + rep(168, 212, 258, 166, G2) + T(162, 217, 'pupille', 'end');
      s += rep(212, 30, 284, 84, V) + T(206, 34, 'muscle ciliaire', 'end') + rep(326, 118, 303, 140, B) + T(326, 112, 'cristallin') + rep(486, 92, 430, 124, R) + T(492, 96, 'rétine') + T(486, 236, 'nerf optique');
      s += L(30, 290, 610, 290, F, 2);
      var c = [[112, 48, 'œil normal', 'image sur la rétine', '', I, 1], [320, 62, 'œil trop long : myope', 'image en avant', 'verre divergent', R, .62], [530, 38, 'trop court : hypermétrope', 'image en arrière', 'verre convergent', B, 1.42]];
      for (i = 0; i < 3; i++) { var e = c[i], cx = e[0], w = e[1], cy = 372, g = cx - w, f = g + 2 * w * (i === 0 ? 1 : i === 1 ? .7 : 1.34);
        s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + w + '" ry="48" fill="#F4F8FF" stroke="' + I + '" stroke-width="2.6"/>' + '<path d="M' + (cx + w * .34).toFixed(1) + ' ' + (cy - 45) + 'A' + w + ' 48 0 0 1 ' + (cx + w * .34).toFixed(1) + ' ' + (cy + 45) + '" fill="none" stroke="' + R + '" stroke-width="4"/>' + '<ellipse cx="' + (g + 11) + '" cy="' + cy + '" rx="6" ry="22" fill="#DCE6FF" stroke="' + B + '" stroke-width="2"/>';
        s += [-14, 14].map(function (d) { var u = g + 2 * w, m = d * (1 - 6 / (f - g - 5)), fin = i ? [u, cy + m * (f - u) / (f - g - 11)] : [f, cy]; return trait('M' + (g - 34) + ' ' + (cy + d) + 'H' + (g + 2) + 'L' + (g + 11) + ' ' + (cy + m).toFixed(1) + 'L' + fin[0].toFixed(1) + ' ' + fin[1].toFixed(1), JA, 2) + (i === 2 ? trait('M' + fin[0].toFixed(1) + ' ' + fin[1].toFixed(1) + 'L' + f.toFixed(1) + ' ' + cy, JA, 2, 'none', '4 4') : ''); }).join('') + '<circle cx="' + f.toFixed(1) + '" cy="' + cy + '" r="4.6" fill="' + (i ? e[5] : V) + '"/>';
        s += T(cx, 446, e[2], 'middle') + axe(cx, 467, e[3], 'middle'); }
      // verres
      s += trait('M250 488H280Q270 512 280 536H250Q260 512 250 488Z', R, 2.4, RO) + TC(R, 290, 517, 'verre divergent') + trait('M472 488Q495 512 472 536Q449 512 472 488Z', B, 2.4, BL) + TC(B, 494, 517, 'verre convergent') + axe(112, 517, 'pas de verre', 'middle');
      return s; })()) };

  G.SCHEMAS.tubex = { t: 'Du tube à rayons X à l’image', s: svg(520, 'À gauche, un tube vide d’air. La cathode, filament chauffé, libère des électrons. Une forte tension les lance vers l’anode, en métal. Des rayons X en partent vers le patient. Trois photons numérotés : le premier traverse et atteint le capteur ; le deuxième disparaît dans l’os, c’est l’effet photoélectrique ; le troisième est dévié, c’est l’effet Compton. À droite, l’échelle du scanner en unités Hounsfield, du noir au blanc : air moins 1 000, graisse moins 100, eau 0, muscle plus 50, os compact plus 1 000.',
    (function () { var s = '';
      s += T(212, 24, 'haute tension (kV)', 'middle') + trait('M66 62V36H120M304 36H358V62', G2, 2);
      s += '<rect x="30" y="62" width="364" height="96" rx="44" fill="#F4F8FF" stroke="' + I + '" stroke-width="2.6"/>' + axe(212, 80, 'vide', 'middle');
      s += trait('M58 88H72M72 88l10 6l-10 6l10 6l-10 6l10 6l-10 6H58', R, 3) + T(66, 178, 'cathode', 'middle');
      s += trait('M316 84L394 84V136H350Z', I, 2.4, '#C9D0E0') + T(366, 178, 'anode', 'middle');
      s += [98, 110, 122].map(function (y, i) { return fl(98, y, 318 + i * 9, y, R); }).join('') + TC(R, 204, 146, 'électrons', 'middle');
      // patient et capteur
      s += '<ellipse cx="236" cy="334" rx="176" ry="58" fill="#F6E3D2" stroke="' + G2 + '" stroke-width="2"/>' + '<ellipse cx="236" cy="336" rx="34" ry="26" fill="' + OS + '" stroke="' + OC + '" stroke-width="2.4"/>' + T(236, 341, 'os', 'middle') + axe(84, 360, 'patient');
      s += '<rect x="60" y="430" width="352" height="16" rx="4" fill="' + I + '"/>' + T(236, 468, 'capteur : noir là où les photons arrivent', 'middle');
      s += fl(326, 142, 126, 424, B) + fl(328, 144, 246, 312, R) + '<circle cx="245" cy="314" r="5" fill="' + R + '"/>' + trait('M334 146L326 330', V, 2) + '<circle cx="326" cy="330" r="4" fill="' + V + '"/>' + fl(326, 330, 432, 384, V) + num(143, 400, 1, B) + num(262, 279, 2, R) + num(380, 357, 3, V);
      s += num(42, 212, 1, B) + TC(B, 62, 217, 'le photon traverse') + num(42, 239, 2, R) + TC(R, 62, 244, 'effet photoélectrique') + num(42, 266, 3, V) + TC(V, 62, 271, 'effet Compton');
      // échelle du scanner
      s += '<defs><linearGradient id="degUH" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#05070C"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient></defs><rect x="478" y="62" width="34" height="380" fill="url(#degUH)" stroke="' + I + '" stroke-width="2"/>';
      s += T(546, 24, 'Au scanner', 'middle') + axe(546, 44, 'unités Hounsfield', 'middle');
      s += [[62, 70, 'os : +1 000'], [242, 222, 'muscle : +50'], [252, 254, 'eau : 0'], [271, 286, 'graisse : −100'], [442, 438, 'air : −1 000']].map(function (e) { return L(512, e[0], 526, e[1], G2, 1.6) + T(530, e[1] + 5, e[2]); }).join('');
      return s + axe(546, 474, 'Blanc : le tissu arrête', 'middle') + axe(546, 492, 'beaucoup de rayons X.', 'middle'); })()) };

  G.SCHEMAS.decroissance = { t: 'Une période, et l’activité est divisée par 2', s: svg(540, 'En haut, l’activité du technétium 99m, dont la période est de 6 heures. Au départ 100 pour cent, 50 après 6 heures, 25 après 12 heures, 12,5 après 18 heures, 6,25 après 24 heures. En bas, trois rayonnements face à trois écrans. Alpha est arrêté par du papier. Bêta traverse le papier et s’arrête dans l’aluminium. Gamma traverse les deux, et le plomb l’affaiblit.',
    (function () { var s = '', x0 = 84, p = 118, bas = 272, haut = 44, i, y;
      s += L(x0, 26, x0, bas, I, 2) + L(x0, bas, 610, bas, I, 2) + axe(94, 32, 'activité') + axe(606, 316, 'heures', 'end');
      for (i = 0; i < 5; i++) { y = bas - (bas - haut) * Math.pow(.5, i); s += L(x0, y, x0 + p * i, y, F, 1.8, '5 5') + (i ? L(x0 + p * i, y, x0 + p * i, bas, F, 1.8, '5 5') : '') + axe(x0 + p * i, bas + 20, String(6 * i), 'middle'); }
      s += trait(expo(x0, 600, haut, bas, p), B, 3.4);
      s += [[0, '100 %'], [1, '50 %'], [2, '25 %'], [3, '12,5 %'], [4, '6,25 %']].map(function (e) { var yy = bas - (bas - haut) * Math.pow(.5, e[0]); return '<circle cx="' + (x0 + p * e[0]) + '" cy="' + yy.toFixed(1) + '" r="5.5" fill="' + B + '"/>' + (e[0] ? T(x0 + p * e[0] + 9, yy - 9, e[1]) : T(76, yy + 5, e[1], 'end')); }).join('');
      s += trait('M' + x0 + ' 298V312M' + x0 + ' 305H' + (x0 + p) + 'M' + (x0 + p) + ' 298V312', R, 2.2) + TC(R, x0 + p / 2, 328, 'une période', 'middle');
      s += L(30, 346, 610, 346, F, 2);
      // écrans
      s += '<rect x="206" y="372" width="6" height="124" fill="#fff" stroke="' + G2 + '" stroke-width="1.6"/><rect x="352" y="372" width="16" height="124" fill="#D5DBEC" stroke="' + G2 + '" stroke-width="1.6"/><rect x="494" y="372" width="42" height="124" fill="#8A93A8" stroke="' + I + '" stroke-width="1.6"/>';
      s += T(209, 518, 'papier', 'middle') + T(360, 518, 'aluminium', 'middle') + T(515, 518, 'plomb', 'middle');
      s += [[394, 'α', R, 204], [434, 'β−', V, 358]].map(function (e) { return rond(56, e[0], 17, e[2], '#fff', 2.4) + TC(e[2], 56, e[0] + 5.5, e[1], 'middle') + L(76, e[0], e[3], e[0], e[2], 3) + '<circle cx="' + e[3] + '" cy="' + e[0] + '" r="5.5" fill="' + e[2] + '"/>'; }).join('');
      s += rond(56, 474, 17, B, '#fff', 2.4) + TC(B, 56, 479.5, 'γ', 'middle') + L(76, 474, 494, 474, B, 4) + L(494, 474, 536, 474, B, 2.6, '5 4') + fl(536, 474, 606, 474, B);
      return s; })()) };

  G.SCHEMAS.derivations = { t: 'Six angles pour regarder le cœur', s: svg(452, 'À gauche, le corps vu de face, avec six directions autour du cœur : D1 à 0 degré, vers la gauche du patient ; D2 à 60 degrés ; aVF à 90 degrés, vers les pieds ; D3 à 120 degrés ; aVR à moins 150 degrés ; aVL à moins 30 degrés. La zone normale de l’axe va de moins 30 à plus 90 degrés. Une flèche rouge montre un axe à 50 degrés. À droite, trois cas : la flèche va vers l’électrode, l’onde monte ; elle s’en éloigne, l’onde descend ; elle passe à angle droit, presque rien.',
    (function () { var s = '', cx = 196, cy = 206, r = 132, P = Math.PI / 180, pt = function (a, d) { return [cx + d * Math.cos(a * P), cy + d * Math.sin(a * P)]; };
      s += '<defs><clipPath id="rondCoeur"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath></defs><g clip-path="url(#rondCoeur)" opacity=".5">' + corps(cx, 112, '#fff') + '</g>';
      var a = pt(-30, r), b = pt(90, r);
      s += '<path d="M' + cx + ' ' + cy + 'L' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + 'Z" fill="' + V + '" fill-opacity=".16"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + G2 + '" stroke-width="1.6"/>';
      s += [[0, 'D1', '0°'], [60, 'D2', '60°'], [90, 'aVF', '90°'], [120, 'D3', '120°'], [-150, 'aVR', '−150°'], [-30, 'aVL', '−30°']].map(function (e) { var q = pt(e[0] + 180, r), z = pt(e[0], r), t = pt(e[0], r + (e[0] === 0 || e[0] === -150 || e[0] === -30 ? 30 : 24)); return L(q[0], q[1], z[0], z[1], F, 1.8) + fl(cx + (z[0] - cx) * .8, cy + (z[1] - cy) * .8, z[0], z[1], I) + T(t[0], t[1] + (e[0] < 0 ? -4 : 0), e[1], 'middle') + axe(t[0], t[1] + (e[0] < 0 ? 13 : 17), e[2], 'middle'); }).join('');
      var v = pt(50, 104), o = pt(230, 30);
      s += L(o[0], o[1], v[0], v[1], R, 5) + trait('M' + (v[0] - 15).toFixed(1) + ' ' + (v[1] - 1).toFixed(1) + 'L' + v[0].toFixed(1) + ' ' + v[1].toFixed(1) + 'L' + (v[0] - 3).toFixed(1) + ' ' + (v[1] - 15).toFixed(1), R, 5);
      s += TC(V, 330, 330, 'zone normale') + TC(R, 330, 352, 'axe du cœur') + axe(cx, 416, 'La droite de l’image', 'middle') + axe(cx, 435, 'est la gauche du patient.', 'middle');
      // trois cas
      s += L(410, 40, 410, 300, F, 2);
      var k = [[72, 'vers +', 'l’onde monte', 1], [164, 'loin de +', 'elle descend', -1], [256, 'angle droit', 'presque rien', 0]];
      k.forEach(function (e) { var y = e[0]; s += e[3] === 0 ? fl(464, y + 24, 464, y - 24, R) : e[3] > 0 ? fl(440, y, 488, y, R) : fl(488, y, 440, y, R); s += rond(506, y, 10, I, '#fff', 2) + T(506, y + 5.5, '+', 'middle');
        s += trait('M532 ' + y + 'H556' + (e[3] === 1 ? 'L562 ' + (y + 5) + 'L571 ' + (y - 34) + 'L580 ' + (y + 7) + 'L586 ' + y : e[3] === -1 ? 'L562 ' + (y - 5) + 'L571 ' + (y + 34) + 'L580 ' + (y - 7) + 'L586 ' + y : 'L564 ' + (y - 6) + 'L572 ' + (y + 6) + 'L580 ' + y) + 'H612', B, 2.6); });
      s += axe(464, 118, 'vers le +', 'middle') + axe(572, 118, 'monte', 'middle') + axe(464, 212, 'loin du +', 'middle') + axe(572, 212, 'descend', 'middle') + axe(464, 304, 'angle droit', 'middle') + axe(572, 304, 'presque rien', 'middle') + axe(520, 332, '+ : électrode positive', 'middle');
      return s; })()) };
})(window);
