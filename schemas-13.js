/* Schémas de l’anatomie. Mêmes règles que schemas.js, dont il reprend les outils. */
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
  function voile(p, c) { return '<path d="M' + p.map(function (a) { return a.join(' '); }).join('L') + 'Z" fill="' + c + '" fill-opacity=".2" stroke="' + c + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
  var OS = '#FBF4E2', OC = '#A98A3E';
  function os(p, w) { return forme(p, OC, OS, w || 2); }
  /* une silhouette de face, bras le long du corps, paumes vers l’avant */
  function corps(cx, y, f) {
    var d = [[7, 38], [14, 48], [38, 53], [46, 72], [51, 112], [57, 150], [63, 180], [58, 194], [51, 186], [49, 154], [40, 118], [31, 84], [25, 122], [30, 160], [27, 220], [19, 280], [24, 300], [8, 302], [7, 282], [8, 222], [2, 172]];
    var g = d.slice().reverse().map(function (a) { return [-a[0], a[1]]; });
    return '<g transform="translate(' + cx + ' ' + y + ')">' + trait('M' + d.concat(g).map(function (a) { return a.join(' '); }).join('L') + 'Z', G2, 2, f || '#fff') + '<ellipse cx="0" cy="20" rx="16" ry="21" fill="' + (f || '#fff') + '" stroke="' + G2 + '" stroke-width="2"/></g>';
  }

  G.SCHEMAS.plans = { t: 'Trois plans, et les mots de direction', s: svg(470, 'À gauche, un corps debout, de face, coupé par trois plans. Le plan sagittal sépare la droite de la gauche. Le plan frontal sépare l’avant de l’arrière. Le plan transversal sépare le haut du bas. À droite, les mots : crânial vers la tête, caudal vers les pieds, médial vers le milieu, latéral vers l’extérieur, proximal vers la racine du membre, distal vers les doigts.',
    (function () { var s = T(160, 22, 'Couper', 'middle') + T(480, 22, 'Se repérer', 'middle'), x = 160, a = 58, b = 366, m = 212;
      s += voile([[x - 100, a], [x + 100, a], [x + 100, b], [x - 100, b]], V);
      s += corps(x, 60, '#fff');
      s += voile([[x - 44, a + 25], [x + 44, a - 25], [x + 44, b - 25], [x - 44, b + 25]], B);
      s += voile([[x - 144, m + 25], [x + 56, m + 25], [x + 144, m - 25], [x - 56, m - 25]], R);
      s += [[B, 'sagittal : droite et gauche'], [V, 'frontal : avant et arrière'], [R, 'transversal : haut et bas']].map(function (e, i) { return '<rect x="20" y="' + (402 + i * 23) + '" width="16" height="14" rx="3" fill="' + e[0] + '" fill-opacity=".3" stroke="' + e[0] + '" stroke-width="1.8"/>' + T(46, 414 + i * 23, e[1]); }).join('');
      x = 480; s += corps(x, 60, '#fff') + L(x, 44, x, 376, G2, 1.6, '6 5');
      s += fl(376, 130, 376, 62, B) + T(376, 48, 'crânial', 'middle') + fl(376, 292, 376, 360, B) + T(376, 382, 'caudal', 'middle');
      s += fl(556, 300, 622, 300, V) + T(589, 288, 'latéral', 'middle') + fl(622, 322, 556, 322, V) + T(589, 344, 'médial', 'middle');
      s += rep(566, 124, 526, 124, R) + T(572, 129, 'proximal') + rep(566, 236, 541, 236, R) + T(572, 241, 'distal');
      return s + axe(480, 414, 'La droite de l’image', 'middle') + axe(480, 434, 'est la gauche du patient.', 'middle'); })()) };

  G.SCHEMAS.articulation = { t: 'Une articulation synoviale', s: svg(430, 'Deux os face à face. Leurs bouts sont couverts de cartilage. Entre eux, une cavité contient le liquide synovial. La membrane synoviale tapisse l’intérieur, la capsule ferme l’extérieur. Un ligament relie les deux os. Un tendon relie un muscle à un os.',
    (function () { var s = '';
      // le muscle et son tendon, derrière
      s += forme([[446, 6], [486, 40], [488, 120], [456, 176], [428, 120], [426, 40]], R, RO) + fil([[456, 160], [457, 226], [436, 296], [346, 334]], JA, 9);
      // capsule (dehors) et membrane synoviale (dedans)
      s += forme([[220, 92], [400, 92], [430, 200], [400, 300], [220, 300], [190, 200]], I, '#EAF2FF', 4);
      s += forme([[228, 104], [392, 104], [418, 200], [392, 288], [228, 288], [202, 200]], R, '#DCEBFF', 2.4);
      // os
      s += trait('M276 10V84C276 110 226 120 226 156C226 190 268 196 310 196C352 196 394 190 394 156C394 120 344 110 344 84V10', OC, 2.4, OS);
      s += trait('M280 420V326C280 292 230 280 226 250C224 230 240 224 262 226C300 230 320 230 358 226C380 224 396 230 394 250C390 280 340 292 340 326V420', OC, 2.4, OS);
      // cartilages
      s += trait('M228 160C230 190 268 194 310 194C352 194 390 190 392 160', B, 10) + trait('M229 246C230 232 242 228 262 230C300 234 320 234 358 230C378 228 390 232 391 246', B, 10);
      // ligament
      s += fil([[370, 110], [424, 134], [434, 200], [424, 260], [362, 294]], V, 8);
      s += rep(170, 40, 290, 40) + T(162, 45, 'os', 'end') + rep(170, 178, 240, 178) + T(162, 183, 'cartilage', 'end') + rep(170, 212, 300, 212) + T(162, 208, 'liquide', 'end') + T(162, 226, 'synovial', 'end');
      s += rep(170, 262, 224, 262) + T(162, 258, 'membrane', 'end') + T(162, 276, 'synoviale', 'end') + rep(170, 120, 219, 120) + T(162, 125, 'capsule', 'end');
      s += rep(516, 60, 468, 60) + T(524, 65, 'muscle') + rep(516, 200, 455, 200) + T(524, 196, 'tendon :') + T(524, 214, 'muscle et os') + rep(516, 262, 429, 232) + T(524, 262, 'ligament :') + T(524, 280, 'os et os');
      return s; })()) };

  G.SCHEMAS.vertebre = { t: 'Une vertèbre, vue de dessus et de profil', s: svg(400, 'À gauche, une vertèbre vue de dessus. Devant, le corps. Derrière, l’arc, qui entoure le foramen vertébral, où passe la moelle épinière. Deux processus transverses sur les côtés, un processus épineux en arrière. À droite, deux vertèbres de profil. Entre les corps, un disque. Entre les arcs, le foramen intervertébral, par où sort le nerf spinal.',
    (function () { var s = T(160, 24, 'Vue de dessus', 'middle') + T(480, 24, 'Vue de profil', 'middle') + axe(160, 50, 'avant', 'middle');
      // vue de dessus
      s += os([[130, 196], [108, 196], [60, 200], [34, 222], [58, 236], [104, 232], [128, 252], [146, 270], [150, 330], [170, 330], [174, 270], [192, 252], [216, 232], [262, 236], [286, 222], [260, 200], [212, 196], [190, 196]], 2.4);
      s += os([[92, 64], [228, 64], [240, 130], [214, 192], [160, 172], [106, 192], [80, 130]], 2.4);
      s += [1, -1].map(function (k) { function X(v) { return 160 + k * (v - 160); } return '<path d="M' + X(97) + ' 160L' + X(97) + ' 210L' + X(126) + ' 210L' + X(126) + ' 176Z" fill="' + OS + '"/>' + L(X(97), 168, X(97), 197, OC, 2.4); }).join('');
      s += forme([[122, 186], [160, 180], [198, 186], [196, 226], [160, 250], [124, 226]], OC, '#fff', 2.4) + rond(160, 212, 15, JA, OR);
      s += T(160, 126, 'corps', 'middle') + rep(110, 346, 153, 218) + T(106, 364, 'moelle', 'middle') + rep(40, 262, 56, 226) + T(8, 280, 'processus') + T(8, 298, 'transverse') + rep(66, 326, 128, 244) + T(60, 338, 'arc', 'end');
      s += rep(218, 316, 164, 304) + T(224, 314, 'processus') + T(224, 332, 'épineux') + rep(228, 268, 186, 224) + T(232, 270, 'foramen') + T(232, 288, 'vertébral');
      // vue de profil : l'avant est à gauche
      function v(y) { return os([[356, y], [448, y], [444, y + 40], [450, y + 84], [354, y + 84], [360, y + 40]], 2.4) + os([[440, y + 8], [488, y + 8], [500, y - 14], [516, y - 12], [514, y + 24], [560, y + 40], [606, y + 62], [600, y + 88], [552, y + 78], [520, y + 62], [514, y + 96], [498, y + 98], [494, y + 50], [444, y + 40]], 2.4); }
      s += v(66) + v(196);
      s += bloc(352, 152, 100, 42, B, '#DCEBFF', 14) + forme([[380, 160], [424, 160], [430, 173], [424, 186], [380, 186], [374, 173]], B, '#fff', 1.6);
      s += fil([[484, 162], [474, 190], [452, 236]], JA, 7) + T(402, 114, 'corps', 'middle') + rep(340, 173, 362, 173) + T(334, 178, 'disque', 'end');
      s += rep(526, 170, 472, 142) + T(532, 164, 'foramen') + T(532, 182, 'intervertébral') + rep(500, 326, 456, 232) + T(494, 344, 'nerf spinal') + axe(354, 316, 'avant') + axe(606, 316, 'arrière', 'end');
      return s; })()) };

  G.SCHEMAS.membresup = { t: 'Les os du membre supérieur droit, de face', s: svg(640, 'De haut en bas : la clavicule et la scapula, l’humérus, puis à l’avant-bras le radius, du côté du pouce, et l’ulna, du côté du petit doigt. La main compte 8 os au carpe, 5 métacarpiens et 14 phalanges. Quatre points fragiles : 1, nerf axillaire sous l’épaule. 2, nerf radial derrière l’humérus. 3, nerf ulnaire derrière le coude. 4, nerf médian au poignet.',
    (function () { var s = '';
      // scapula, puis clavicule
      s += os([[282, 78], [330, 74], [392, 96], [384, 140], [352, 222], [340, 226], [318, 168], [296, 132], [278, 112]]);
      s += forme([[470, 62], [520, 62], [524, 128], [512, 168], [478, 168], [466, 128]], OC, '#fff');
      s += os([[474, 74], [462, 64], [410, 78], [360, 64], [296, 56], [276, 62], [282, 76], [350, 82], [408, 98], [466, 92]]);
      // humérus
      s += os([[262, 74], [294, 80], [304, 104], [288, 124], [276, 150], [272, 240], [282, 290], [298, 312], [284, 324], [262, 318], [238, 324], [226, 310], [244, 286], [250, 240], [250, 150], [240, 116], [242, 88]]);
      // radius (côté pouce), ulna
      s += os([[232, 330], [254, 330], [256, 344], [250, 360], [252, 420], [260, 462], [252, 476], [214, 474], [212, 458], [228, 420], [236, 360], [230, 344]]);
      s += os([[264, 326], [298, 324], [302, 344], [290, 366], [286, 420], [288, 464], [280, 474], [268, 470], [268, 420], [270, 366], [262, 346]]);
      // carpe : 8 os en deux rangées
      s += [[222, 490, 9], [240, 487, 10], [258, 489, 10], [276, 491, 8], [214, 508, 9], [232, 508, 9], [252, 509, 11], [273, 509, 9]].map(function (a) { return rond(a[0], a[1], a[2], OC, OS, 1.8); }).join('');
      // métacarpiens et phalanges, du pouce au petit doigt
      s += [[206, 520, 178, 548, 2], [228, 522, 216, 562, 3], [244, 524, 240, 566, 3], [260, 524, 263, 562, 3], [275, 522, 284, 554, 3]].map(function (a, i) { var dx = a[2] - a[0], dy = a[3] - a[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, u = '', x = a[0], y = a[1], l = [n].concat(a[4] === 2 ? [22, 17] : [[0, 24, 26, 24, 19][i], [0, 16, 18, 16, 13][i], 12]);
        l.forEach(function (d) { u += '<line x1="' + (x + ux * 4).toFixed(1) + '" y1="' + (y + uy * 4).toFixed(1) + '" x2="' + (x + ux * (d - 4)).toFixed(1) + '" y2="' + (y + uy * (d - 4)).toFixed(1) + '" stroke="' + OC + '" stroke-width="10.5" stroke-linecap="round"/><line x1="' + (x + ux * 4).toFixed(1) + '" y1="' + (y + uy * 4).toFixed(1) + '" x2="' + (x + ux * (d - 4)).toFixed(1) + '" y2="' + (y + uy * (d - 4)).toFixed(1) + '" stroke="' + OS + '" stroke-width="7" stroke-linecap="round"/>'; x += ux * (d + 5); y += uy * (d + 5); }); return u; }).join('');
      s += rep(400, 40, 392, 76) + T(400, 32, 'clavicule', 'middle') + rep(424, 176, 366, 150) + T(430, 181, 'scapula') + rep(196, 200, 252, 200) + T(188, 205, 'humérus', 'end');
      s += rep(176, 400, 232, 400) + T(168, 396, 'radius', 'end') + T(168, 414, 'côté pouce', 'end') + rep(340, 400, 284, 400) + T(348, 396, 'ulna') + T(348, 414, 'côté petit doigt');
      s += rep(150, 498, 208, 498) + T(142, 503, 'carpe : 8 os', 'end') + rep(330, 540, 284, 540) + T(338, 545, '5 métacarpiens') + rep(330, 590, 270, 590) + T(338, 595, '14 phalanges') + rep(556, 110, 512, 110) + T(562, 115, 'sternum');
      // les quatre points fragiles
      s += num(262, 142, 1, B) + num(261, 232, 2, B) + num(310, 312, 3, B) + L(312, 484, 250, 484, B, 2) + '<circle cx="250" cy="484" r="4" fill="' + B + '"/>' + num(318, 484, 4, B);
      s += [['nerf axillaire'], ['nerf radial, derrière'], ['nerf ulnaire, derrière'], ['nerf médian']].map(function (e, i) { return num(440, 236 + i * 30, i + 1, B) + T(462, 242 + i * 30, e[0]); }).join('');
      return s; })()) };

  /* une rangée de petits os longs : départ, direction, longueurs */
  function rang(x, y, x2, y2, l, w) { var dx = x2 - x, dy = y2 - y, n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, u = '', c; [n].concat(l).forEach(function (d) { c = ' x1="' + (x + ux * 4).toFixed(1) + '" y1="' + (y + uy * 4).toFixed(1) + '" x2="' + (x + ux * (d - 4)).toFixed(1) + '" y2="' + (y + uy * (d - 4)).toFixed(1) + '" stroke-linecap="round" '; u += '<line' + c + 'stroke="' + OC + '" stroke-width="' + w + '"/><line' + c + 'stroke="' + OS + '" stroke-width="' + (w - 3.5) + '"/>'; x += ux * (d + 5); y += uy * (d + 5); }); return u; }
  G.SCHEMAS.membreinf = { t: 'Les os du membre inférieur droit, de face', s: svg(716, 'De haut en bas : l’os coxal, le fémur et son col, la patella devant le genou, le tibia du côté médial, la fibula du côté latéral, puis le pied : 7 os au tarse, 5 métatarsiens, 14 phalanges. Trois points fragiles : 1, nerf fémoral au pli de l’aine. 2, nerf sciatique dans la fesse. 3, nerf fibulaire commun contre la fibula.',
    (function () { var s = '';
      // sacrum, os coxal et son trou
      s += forme([[392, 50], [470, 50], [462, 96], [446, 152], [430, 152], [404, 104]], OC, '#fff');
      s += os([[396, 54], [350, 18], [286, 28], [250, 70], [262, 116], [280, 142], [300, 178], [326, 224], [352, 244], [366, 228], [392, 206], [432, 200], [440, 178], [412, 168], [376, 162], [362, 134], [382, 114], [402, 92]], 2.4);
      s += forme([[336, 184], [362, 182], [378, 190], [364, 210], [348, 218], [336, 204]], OC, '#fff');
      // fémur, patella
      s += os([[318, 150], [326, 168], [316, 186], [296, 188], [270, 206], [264, 232], [268, 288], [286, 328], [300, 348], [290, 360], [262, 356], [238, 359], [222, 350], [234, 328], [242, 288], [234, 232], [218, 196], [226, 172], [250, 176], [280, 164], [294, 148]], 2.4);
      s += os([[246, 318], [274, 318], [280, 336], [261, 352], [242, 336]]);
      // tibia (médial), fibula (latérale)
      s += os([[226, 370], [262, 364], [302, 368], [300, 388], [286, 414], [284, 494], [298, 532], [298, 556], [286, 554], [280, 537], [251, 535], [254, 494], [252, 414], [230, 390]], 2.4);
      s += os([[216, 390], [234, 388], [236, 404], [230, 434], [234, 504], [245, 540], [243, 566], [230, 562], [222, 504], [218, 434], [210, 404]]);
      // tarse : 7 os
      s += os([[230, 572], [252, 570], [262, 580], [256, 594], [238, 598], [226, 586]]) + os([[248, 540], [282, 540], [288, 558], [280, 574], [254, 574], [246, 558]]) + os([[266, 578], [290, 570], [300, 582], [284, 593], [266, 590]]) + os([[236, 598], [254, 594], [260, 610], [244, 616], [232, 607]]);
      s += os([[284, 592], [298, 588], [303, 606], [290, 612], [282, 606]]) + os([[270, 594], [282, 592], [283, 608], [271, 610]]) + os([[259, 594], [269, 593], [271, 609], [261, 609]]);
      // métatarsiens et phalanges, le gros orteil est médial
      s += rang(296, 612, 306, 650, [22, 16], 13) + rang(280, 611, 287, 656, [15, 9, 8], 9.5) + rang(268, 611, 270, 655, [14, 9, 8], 9.5) + rang(255, 613, 252, 650, [13, 9, 8], 9.5) + rang(243, 613, 235, 645, [12, 8, 8], 9.5);
      s += rep(150, 60, 262, 60) + T(142, 65, 'os coxal', 'end') + rep(490, 74, 446, 74) + T(496, 79, 'sacrum') + rep(150, 264, 238, 264) + T(142, 269, 'fémur', 'end') + rep(150, 128, 274, 176) + T(142, 128, 'col du fémur', 'end');
      s += rep(150, 336, 248, 336) + T(142, 341, 'patella', 'end') + rep(350, 440, 284, 440) + T(358, 436, 'tibia') + T(358, 454, 'médial, il porte') + rep(150, 470, 220, 470) + T(142, 466, 'fibula', 'end') + T(142, 484, 'latérale, fine', 'end');
      s += rep(150, 584, 232, 584) + T(142, 589, 'tarse : 7 os', 'end') + rep(350, 632, 304, 632) + T(358, 637, '5 métatarsiens') + rep(350, 672, 313, 672) + T(358, 677, '14 phalanges');
      s += num(336, 150, 1, B) + num(300, 222, 2, B) + num(200, 402, 3, B);
      s += ['nerf fémoral', 'nerf sciatique, derrière', 'nerf fibulaire commun'].map(function (e, i) { return num(420, 266 + i * 30, i + 1, B) + T(442, 272 + i * 30, e); }).join('');
      return s; })()) };

  /* un vaisseau : un trait épais, bordé */
  function tube(p, c, f, w, b) { return (fil(p, c, w) + fil(p, f, w - (b || 4.5))).replace(/stroke-linecap="round"/g, 'stroke-linecap="butt"'); }
  G.SCHEMAS.grosvaisseaux = { t: 'Le cœur et les gros vaisseaux, de face', s: svg(500, 'Le cœur vu de face. En bleu, le sang pauvre en oxygène : veines caves, oreillette et ventricule droits, tronc pulmonaire. En rouge, le sang riche en oxygène : veines pulmonaires, ventricule gauche, aorte. L’oreillette gauche est cachée derrière : les veines pulmonaires y arrivent. De l’arc de l’aorte partent le tronc brachio-céphalique, la carotide commune gauche et la subclavière gauche. Sur le cœur, la coronaire droite et l’interventriculaire antérieure.',
    (function () { var s = '', RF = '#F6C9BF', BF = '#C9D6FA';
      s += tube([[320, 290], [312, 220], [322, 150], [372, 112], [418, 140], [434, 190], [428, 260], [410, 340], [404, 470], [404, 498]], R, RF, 34);
      s += tube([[196, 218], [290, 212], [384, 214]], B, BF, 24) + tube([[372, 216], [430, 200], [492, 214]], B, BF, 24);
      s += tube([[186, 266], [240, 276], [300, 280]], R, RF, 17) + tube([[186, 298], [240, 300], [300, 300]], R, RF, 17) + tube([[498, 262], [460, 268], [400, 280]], R, RF, 17) + tube([[498, 294], [460, 294], [400, 296]], R, RF, 17);
      s += tube([[244, 100], [250, 160], [252, 280]], B, BF, 34) + tube([[262, 400], [262, 450], [262, 484]], B, BF, 34);
      // ventricule gauche, puis oreillette droite, puis ventricule droit devant
      s += forme([[372, 246], [430, 262], [468, 320], [476, 390], [456, 446], [404, 440], [360, 380], [352, 300]], R, RF, 2.6);
      s += forme([[222, 278], [262, 256], [306, 272], [312, 330], [300, 392], [262, 414], [226, 386], [212, 330]], B, BF, 2.6);
      s += forme([[318, 262], [366, 262], [392, 312], [424, 376], [452, 436], [418, 448], [350, 440], [292, 410], [286, 350], [300, 296]], B, '#DDE6FD', 2.6);
      s += tube([[320, 300], [312, 220], [322, 150], [372, 112], [418, 140], [426, 165]], R, RF, 34);
      s += tube([[314, 142], [292, 104], [284, 56]], R, RF, 20) + tube([[352, 122], [350, 90], [350, 50]], R, RF, 17) + tube([[394, 122], [410, 92], [424, 56]], R, RF, 17);
      s += tube([[320, 166], [332, 134], [372, 114], [408, 126]], RF, RF, 24);
      s += tube([[346, 312], [352, 262], [380, 216]], B, BF, 36);
      s += '<ellipse cx="350" cy="288" rx="60" ry="30" fill="none" stroke="' + R + '" stroke-width="2.4" stroke-dasharray="6 5"/>' + rep(512, 238, 401, 272, R) + T(516, 234, 'oreillette gauche') + T(516, 252, 'cachée derrière');
      // coronaires
      s += fil([[306, 268], [292, 300], [290, 350], [300, 398], [330, 428]], '#8E1F10', 4.5) + fil([[374, 262], [388, 300], [412, 350], [436, 398], [458, 440]], '#8E1F10', 4.5);
      s += rep(170, 130, 240, 130) + T(162, 126, 'veine cave', 'end') + T(162, 144, 'supérieure', 'end') + rep(170, 340, 232, 340) + T(162, 345, 'oreillette droite', 'end') + rep(170, 386, 292, 366, '#8E1F10') + TC('#8E1F10', 162, 391, 'coronaire droite', 'end');
      s += rep(170, 430, 330, 400) + T(162, 435, 'ventricule droit', 'end') + rep(170, 472, 250, 472) + T(162, 468, 'veine cave', 'end') + T(162, 486, 'inférieure', 'end') + T(162, 266, 'veines pulmonaires,', 'end') + T(162, 284, 'vers l’oreillette', 'end') + T(162, 302, 'gauche, derrière', 'end');
      s += rep(226, 44, 278, 66) + T(220, 34, 'tronc', 'end') + T(220, 52, 'brachio-céphalique', 'end') + T(352, 26, 'carotide commune gauche', 'middle') + rep(458, 66, 424, 66) + T(464, 71, 'subclavière gauche');
      s += rep(484, 120, 416, 132) + T(490, 124, 'arc de l’aorte') + rep(512, 168, 366, 236) + T(518, 164, 'tronc') + T(518, 182, 'pulmonaire') + rep(512, 330, 402, 326, '#8E1F10') + TC('#8E1F10', 517, 326, 'interventriculaire') + TC('#8E1F10', 517, 344, 'antérieure');
      return s + rep(512, 408, 462, 408) + T(518, 404, 'ventricule') + T(518, 422, 'gauche') + rep(500, 466, 412, 478) + T(506, 471, 'aorte') ; })()) };

  G.SCHEMAS.abdomen = { t: 'Les organes de l’abdomen, de face', s: svg(540, 'En haut à droite du patient, le foie et la vésicule biliaire. En haut à gauche, l’estomac et la rate. Le pancréas est derrière l’estomac, sa tête dans le C du duodénum. Le côlon fait un cadre : ascendant à droite, transverse, descendant à gauche, puis sigmoïde et rectum. En bas à droite, le cæcum et l’appendice. L’intestin grêle est au centre. La croix en pointillé coupe l’abdomen en quatre, au niveau du nombril.',
    (function () { var s = axe(20, 22, 'droite du patient') + axe(620, 22, 'gauche du patient', 'end'), FO = '#A5452F', FF = '#EFCDBF', MA = '#6B4B9A';
      s += fil([[136, 128], [170, 60], [240, 44], [320, 72], [410, 50], [476, 66], [504, 130]], G2, 2.4, '7 6');
      // intestin grêle
      s += tube([[326, 268], [356, 262], [372, 292], [420, 330], [400, 354], [300, 322], [236, 336], [252, 366], [340, 360], [424, 376], [410, 402], [320, 386], [240, 392], [252, 422], [330, 414], [380, 424], [360, 440], [270, 440], [206, 428]], '#C98A86', '#FBEDEA', 19, 4);
      // pancréas et duodénum, derrière
      s += forme([[276, 220], [310, 212], [380, 210], [456, 158], [466, 172], [404, 232], [330, 246], [296, 256], [276, 244]], '#2F7C8F', '#D3EAF0');
      s += tube([[300, 192], [262, 202], [256, 236], [266, 266], [310, 268], [346, 256]], R, '#FBE0DA', 22);
      // œsophage et estomac
      s += tube([[332, 40], [336, 76], [350, 112]], R, '#FBE0DA', 20);
      s += forme([[346, 104], [362, 98], [372, 70], [412, 58], [446, 84], [450, 138], [424, 190], [370, 214], [312, 206], [292, 194], [304, 178], [340, 182], [364, 160], [360, 128]], R, RO, 2.6);
      // rate, foie, vésicule
      s += forme([[456, 92], [492, 98], [502, 138], [486, 172], [462, 162], [450, 128]], MA, '#E3D9F0', 2.4);
      s += forme([[232, 176], [252, 172], [260, 200], [248, 218], [232, 208]], V, '#CFE8DA', 2.4);
      s += forme([[150, 112], [176, 70], [240, 56], [320, 84], [404, 84], [376, 122], [310, 150], [238, 186], [168, 204], [148, 160]], FO, FF, 2.6);
      // côlon, appendice, rectum
      s += tube([[208, 446], [222, 470], [248, 478]], JA, OR, 10, 4);
      s += tube([[322, 528], [322, 486], [352, 474], [396, 478], [440, 470], [464, 430], [464, 330], [468, 240], [440, 230], [380, 286], [300, 296], [240, 276], [190, 252], [184, 300], [190, 400], [190, 458]], JA, OR, 34);
      s += '<path d="M174 456A16 16 0 0 0 206 456" fill="' + OR + '" stroke="' + JA + '" stroke-width="2.4"/>';
      // les quatre quadrants
      s += L(320, 34, 320, 534, B, 1.6, '4 6') + L(120, 306, 520, 306, B, 1.6, '4 6') + '<circle cx="320" cy="306" r="4.5" fill="' + B + '"/>' + TC(B, 112, 311, 'nombril', 'end');
      s += rep(118, 84, 152, 90) + T(110, 89, 'diaphragme', 'end') + rep(118, 140, 180, 140) + T(110, 145, 'foie', 'end') + rep(118, 210, 240, 200) + T(110, 206, 'vésicule', 'end') + T(110, 224, 'biliaire', 'end') + rep(118, 262, 256, 246) + T(110, 267, 'duodénum', 'end') + rep(118, 350, 180, 350) + T(110, 346, 'côlon', 'end') + T(110, 364, 'ascendant', 'end') + rep(118, 440, 184, 440) + T(110, 445, 'cæcum', 'end') + rep(118, 492, 238, 477) + T(110, 497, 'appendice', 'end');
      s += rep(530, 74, 424, 90) + T(536, 79, 'estomac') + rep(530, 138, 486, 138) + T(536, 143, 'rate') + rep(530, 190, 446, 176) + T(536, 195, 'pancréas') + rep(530, 256, 394, 278) + T(536, 252, 'côlon') + T(536, 270, 'transverse') + rep(530, 370, 468, 370) + T(536, 366, 'côlon') + T(536, 384, 'descendant') + rep(530, 456, 440, 470) + T(536, 461, 'sigmoïde') + rep(530, 512, 326, 512) + T(536, 517, 'rectum');
      return s + rep(530, 318, 412, 340) + T(536, 314, 'intestin') + T(536, 332, 'grêle'); })()) };

  G.SCHEMAS.bassin = { t: 'Le petit bassin, vu de profil', s: svg(430, 'Deux coupes par le milieu, l’avant est à gauche. Chez la femme, d’avant en arrière : le pubis, la vessie, l’utérus penché vers l’avant, le rectum. Entre l’utérus et le rectum, le cul-de-sac de Douglas. Chez l’homme : la vessie, la prostate en dessous, autour de l’urètre, et le rectum juste derrière.',
    (function () { var s = T(158, 24, 'Femme', 'middle') + T(482, 24, 'Homme', 'middle') + L(320, 40, 320, 420, F, 2) + axe(14, 48, 'avant') + axe(306, 48, 'arrière', 'end') + axe(338, 48, 'avant') + axe(628, 48, 'arrière', 'end'), RS = '#C2708A', RP = '#FBE3EA';
      function fond(d) { return os([[d + 40, 236], [d + 60, 224], [d + 72, 250], [d + 60, 284], [d + 40, 280], [d + 34, 256]]) + os([[d + 226, 76], [d + 252, 84], [d + 284, 130], [d + 292, 190], [d + 278, 236], [d + 262, 250], [d + 258, 240], [d + 268, 200], [d + 258, 144], [d + 230, 106]]) + tube([[d + 222, 108], [d + 248, 150], [d + 250, 206], [d + 226, 246], [d + 206, 276], [d + 214, 306], [d + 208, 344]], JA, OR, 24); }
      // femme
      s += fond(0) + tube([[190, 244], [172, 290], [150, 344]], RS, RP, 15, 4.5) + tube([[104, 280], [106, 310], [98, 344]], B, '#fff', 9, 4);
      s += forme([[78, 256], [104, 240], [146, 248], [158, 270], [136, 296], [98, 298], [78, 284]], B, BL, 2.4);
      s += forme([[92, 184], [100, 150], [134, 142], [170, 174], [206, 222], [204, 252], [182, 254], [160, 220], [126, 206], [98, 204]], RS, RP, 2.6) + fil([[112, 176], [140, 180], [170, 210], [190, 244]], RS, 2);
      s += fil([[36, 206], [64, 236], [104, 230], [148, 238], [168, 244], [152, 218], [122, 214], [86, 214], [80, 182], [92, 140], [136, 130], [180, 166], [212, 226], [227, 222], [223, 170], [209, 112]], V, 2.6, '6 5') + '<circle cx="214" cy="222" r="5" fill="' + V + '"/>';
      s += T(118, 274, 'vessie', 'middle') + rep(110, 118, 126, 164) + T(104, 112, 'utérus', 'middle') + rep(184, 92, 213, 214, V) + TC(V, 174, 68, 'cul-de-sac', 'middle') + TC(V, 174, 85, 'de Douglas', 'middle');
      s += rep(34, 322, 50, 268) + T(34, 340, 'pubis', 'middle') + rep(92, 372, 100, 336) + T(84, 392, 'urètre', 'middle') + rep(154, 372, 158, 328) + T(152, 392, 'vagin', 'middle') + rep(222, 372, 213, 322) + T(224, 392, 'rectum', 'middle') + rep(268, 290, 280, 210) + T(268, 308, 'sacrum', 'middle');
      // homme
      s += fond(324) + tube([[440, 268], [440, 316], [420, 344], [392, 352]], B, '#fff', 9, 4);
      s += forme([[402, 214], [436, 196], [480, 212], [492, 240], [466, 270], [424, 270], [402, 246]], B, BL, 2.4);
      s += forme([[420, 278], [440, 270], [464, 276], [470, 296], [452, 314], [430, 312], [418, 296]], '#8A5A12', '#F3D9A4', 2.4) + tube([[441, 264], [441, 290], [440, 318]], B, '#fff', 8, 4);
      s += forme([[486, 246], [500, 236], [510, 250], [500, 268], [484, 270]], V, '#CFE8DA', 2.2);
      s += fil([[360, 206], [390, 206], [410, 200], [440, 180], [486, 198], [512, 228], [544, 224], [546, 168], [532, 112]], V, 2.6, '6 5');
      s += rep(30, 160, 44, 215, V) + TC(V, 8, 152, 'péritoine') + rep(366, 160, 372, 206, V) + TC(V, 338, 152, 'péritoine') + T(446, 240, 'vessie', 'middle') + rep(402, 300, 424, 294) + T(396, 305, 'prostate', 'end') + rep(476, 132, 498, 246) + T(470, 106, 'vésicule', 'middle') + T(470, 124, 'séminale', 'middle') + rep(380, 372, 398, 353) + T(376, 392, 'urètre', 'middle') + rep(546, 372, 537, 322) + T(566, 392, 'rectum', 'middle');
      return s + fil([[533, 362], [535, 330], [534, 312]], R, 3) + fl(534, 306, 474, 297, R) + rep(470, 374, 500, 304, R) + TC(R, 462, 392, 'toucher rectal', 'middle'); })()) };

  G.SCHEMAS.crane = { t: 'Les os du crâne, de profil', s: svg(460, 'Le crâne vu du côté gauche, la face à gauche. La boîte crânienne : frontal devant, pariétal en haut, occipital derrière, temporal sur le côté, sphénoïde entre le frontal et le temporal. La face : os nasal, zygomatique, maxillaire et mandibule. Le sphénoïde traverse la base d’un côté à l’autre : on en voit un morceau sur le côté. La mandibule s’articule avec le temporal juste devant le trou de l’oreille.',
    (function () { var s = axe(20, 24, 'avant') + axe(620, 24, 'arrière', 'end'), w = 2.4;
      function p(l, f) { return '<path d="M' + l.map(function (a) { return a.join(' '); }).join('L') + 'Z" fill="' + f + '" stroke="' + OC + '" stroke-width="' + w + '" stroke-linejoin="round"/>'; }
      // l’ensemble de la voûte, arrondi, puis les limites entre les os
      s += '<path d="M182 206C160 196 158 170 166 140C182 84 250 44 326 44C420 44 492 98 502 176C508 226 484 268 440 282L404 292L380 300L300 262L262 246L214 214Z" fill="' + OS + '" stroke="' + OC + '" stroke-width="2.6" stroke-linejoin="round"/>';
      s += '<path d="M182 206C160 196 158 170 166 140C178 98 220 62 274 49C286 84 280 126 268 160L262 190L214 192Z" fill="' + BL + '" stroke="' + OC + '" stroke-width="2"/>';
      s += '<path d="M274 49C290 45 308 44 326 44C390 44 446 72 476 114C462 142 446 166 430 192C396 172 340 164 300 190L268 160C280 126 286 84 274 49Z" fill="' + OR + '" stroke="' + OC + '" stroke-width="2"/>';
      s += '<path d="M476 114C492 134 500 154 502 176C508 226 484 268 440 282L404 292C396 278 398 262 408 246L430 192C446 166 462 142 476 114Z" fill="' + VE + '" stroke="' + OC + '" stroke-width="2"/>';
      s += '<path d="M300 190C340 164 396 172 430 192L408 246C398 262 396 280 384 302C376 306 366 300 362 284L346 268L302 256L290 226Z" fill="' + RO + '" stroke="' + OC + '" stroke-width="2"/>';
      s += p([[262, 190], [268, 160], [300, 190], [290, 226], [288, 246], [264, 240], [258, 214]], '#E3D9F0');
      s += '<ellipse cx="352" cy="256" rx="7" ry="8" fill="' + I + '"/>';
      // face
      s += p([[258, 214], [264, 240], [306, 250], [306, 262], [268, 264], [246, 288], [226, 272], [222, 246], [246, 236]], '#CFE8DA');
      s += '<path d="M182 206L214 192L262 190L258 214L246 236L222 246L200 238L190 222Z" fill="#fff" stroke="' + OC + '" stroke-width="2" stroke-linejoin="round"/><ellipse cx="226" cy="216" rx="24" ry="18" fill="' + G2 + '" fill-opacity=".22"/>';
      s += p([[182, 206], [190, 222], [196, 236], [174, 252], [164, 246], [174, 224]], '#F3D9A4');
      s += p([[196, 236], [222, 246], [226, 272], [246, 288], [248, 312], [236, 322], [176, 322], [170, 302], [160, 292], [182, 276], [178, 254]], '#DCEBFF');
      s += suite(8, function (i) { return bloc(174 + i * 9, 322, 8, 13, OC, '#fff', 2.5) + bloc(176 + i * 9, 337, 8, 13, OC, '#fff', 2.5); });
      s += '<path d="M174 350L250 350L272 330L290 276C292 262 312 258 326 262C334 266 334 278 328 290L312 350C304 384 278 402 236 406L196 408C174 408 164 394 168 376Z" fill="' + '#F9D9CF' + '" stroke="' + OC + '" stroke-width="2.4" stroke-linejoin="round"/>';
      s += T(222, 130, 'frontal', 'middle') + T(366, 116, 'pariétal', 'middle') + T(352, 218, 'temporal', 'middle') + T(452, 226, 'occipital', 'middle') + T(236, 384, 'mandibule', 'middle');
      s += rep(120, 238, 174, 236) + T(112, 243, 'os nasal', 'end') + rep(120, 296, 200, 290) + T(112, 301, 'maxillaire', 'end') + rep(120, 180, 218, 216) + T(112, 180, 'orbite', 'end') + rep(120, 84, 272, 206) + T(112, 82, 'sphénoïde', 'end') + rep(120, 267, 236, 262) + T(112, 272, 'zygomatique', 'end');
      s += rep(364, 400, 320, 274) + T(340, 418, 'articulation') + T(340, 436, 'de la mâchoire') + rep(540, 290, 358, 260) + T(546, 288, 'trou de') + T(546, 306, 'l’oreille') + rep(450, 350, 404, 296) + T(456, 350, 'foramen magnum,') + T(456, 368, 'en dessous');
      return s; })()) };

  G.SCHEMAS.cerveau = { t: 'L’encéphale, vu du côté gauche', s: svg(470, 'L’avant est à gauche. Le lobe frontal, devant : bouger, parler. Le lobe pariétal, en haut : sentir. Le lobe occipital, derrière : voir. Le lobe temporal, sur le côté : entendre, comprendre. Le sillon central sépare frontal et pariétal. L’aire de Broca est en bas du lobe frontal, l’aire de Wernicke en arrière du lobe temporal. Dessous, le cervelet et le tronc cérébral, puis la moelle.',
    (function () { var s = axe(20, 24, 'avant') + axe(620, 24, 'arrière', 'end');
      // tronc cérébral et moelle, derrière
      s += '<path d="M318 288L386 282C388 296 384 306 380 312C392 326 388 352 372 360C372 378 366 392 362 404V462H336V404C334 390 330 376 330 362C314 352 312 326 324 314C318 304 316 296 318 288Z" fill="' + OR + '" stroke="' + JA + '" stroke-width="2.4" stroke-linejoin="round"/>' + L(322, 313, 382, 312, JA, 2) + L(330, 361, 374, 360, JA, 2) + L(335, 404, 363, 404, JA, 2);
      // cervelet
      s += '<path d="M396 292C430 272 480 270 498 292C512 318 486 350 446 352C410 354 384 334 384 314C384 304 388 298 396 292Z" fill="#E3D9F0" stroke="#6B4B9A" stroke-width="2.4"/>' + [300, 314, 328, 341].map(function (y, i) { return trait('M' + (396 + i * 5) + ' ' + y + 'Q' + (446) + ' ' + (y - 9 + i * 3) + ' ' + (498 - i * 9) + ' ' + y, '#6B4B9A', 1.4); }).join('');
      // les quatre lobes
      s += '<path d="M300 50C230 42 160 70 124 116C96 152 90 196 108 220C122 240 160 246 196 238C214 234 232 226 262 206C272 176 284 152 292 126C300 98 306 74 300 50Z" fill="' + BL + '" stroke="' + B + '" stroke-width="2.4"/>';
      s += '<path d="M300 50C306 74 300 98 292 126C284 152 272 176 262 206C310 188 360 188 404 206C414 186 432 166 456 146C446 110 414 76 370 60C348 52 322 48 300 50Z" fill="' + VE + '" stroke="' + V + '" stroke-width="2.4"/>';
      s += '<path d="M456 146C432 166 414 186 404 206C402 232 408 254 424 272C452 278 486 266 496 238C504 206 482 170 456 146Z" fill="' + RO + '" stroke="' + R + '" stroke-width="2.4"/>';
      s += '<path d="M196 238C214 234 232 226 262 206C310 188 360 188 404 206C402 232 408 254 424 272C390 292 320 300 262 296C222 292 192 268 196 238Z" fill="#F6E3B4" stroke="' + JA + '" stroke-width="2.4"/>';
      s += trait('M300 50C306 74 300 98 292 126C284 152 272 176 262 206', I, 4.5);
      s += '<ellipse cx="206" cy="208" rx="26" ry="15" fill="' + B + '" fill-opacity=".25" stroke="' + B + '" stroke-width="1.8" stroke-dasharray="4 4"/><ellipse cx="370" cy="214" rx="24" ry="13" fill="#7A5A12" fill-opacity=".2" stroke="#7A5A12" stroke-width="1.8" stroke-dasharray="4 4"/>';
      s += T(194, 124, 'lobe frontal', 'middle') + axe(194, 144, 'bouger, parler', 'middle') + T(368, 112, 'lobe pariétal', 'middle') + axe(368, 132, 'sentir', 'middle') + T(450, 206, 'occipital', 'middle') + axe(450, 226, 'voir', 'middle') + T(302, 254, 'lobe temporal', 'middle') + axe(302, 274, 'entendre, comprendre', 'middle');
      s += rep(330, 28, 302, 78, I) + T(336, 32, 'sillon central') + rep(88, 268, 186, 214, B) + TC(B, 84, 286, 'aire de Broca', 'middle') + rep(530, 128, 386, 210, '#7A5A12') + TC('#7A5A12', 534, 114, 'aire de') + TC('#7A5A12', 534, 132, 'Wernicke') + rep(530, 318, 486, 316) + T(536, 323, 'cervelet');
      s += T(160, 351, 'tronc cérébral', 'end') + trait('M175 304H168V392H175', G2, 1.8) + rep(288, 312, 330, 303) + T(282, 318, 'mésencéphale', 'end') + rep(288, 342, 330, 338) + T(282, 347, 'pont', 'end') + rep(288, 382, 340, 382) + T(282, 387, 'bulbe', 'end') + rep(420, 440, 352, 440) + T(426, 445, 'moelle épinière');
      return s; })()) };
})(window);
