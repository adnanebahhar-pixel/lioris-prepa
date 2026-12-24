/* Schémas de l’histologie. Mêmes règles que schemas.js, dont il reprend les outils. */
(function (G) {
  'use strict';
  var O = G.SCH, T = O.T, L = O.L, fl = O.fl, svg = O.svg, I = O.I, B = O.B, R = O.R, F = O.F, V = O.V, OR = '#F7E9C9', BL = '#E8EDFB', RO = '#FCEBE7', VE = '#EAF5EF';
  function boite(x, y, w, h, t, c, f) { var l = [].concat(t); return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>' + l.map(function (s, i) { return T(x + w / 2, y + h / 2 + 5.5 + (i - (l.length - 1) / 2) * 18, s, 'middle'); }).join(''); }
  function rond(x, y, r, c, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '"/>'; }
  function trait(d, c, w, f, p) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function axe(x, y, t, a) { return T(x, y, t, a || 'start', 'axe'); }
  function TC(c, x, y, s, a) { return T(x, y, s, a).replace('<text', '<text style="fill:' + c + '"'); }
  function signe(x, y, s, c) { return rond(x, y, 10, c, '#fff', 1.6) + L(x - 5, y, x + 5, y, c, 2) + (s > 0 ? L(x, y - 5, x, y + 5, c, 2) : ''); }
  var G2 = '#5A6480';
  function M(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle"' + (c ? ' style="fill:' + c + '"' : '') + '>' + t + '</text>'; }
  function bloc(x, y, w, h, c, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 12 : r) + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="2"/>'; }
  function ell(x, y, a, b, c, f, w, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || '#fff') + '" stroke="' + (c || I) + '" stroke-width="' + (w || 2) + '"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function suite(n, f) { var s = '', i; for (i = 0; i < n; i++) s += f(i); return s; }
  function etq(x, y, s) { var w = s.length * 8 + 8; return '<rect x="' + (x - w / 2) + '" y="' + (y - 14) + '" width="' + w + '" height="19" rx="4" fill="#fff"/>' + axe(x, y, s, 'middle'); }
  var NO = '#7C6BB0', RS = '#FBE4EA', RC = '#C98A9B', OS = '#F3EAD6';

  G.SCHEMAS.coupe = { t: 'Quelle technique pour quelle question ?', s: svg(424, 'En haut, les étapes d’une lame : fixer, inclure, couper, colorer, regarder. En bas, le choix de la technique : coloration HE pour une forme, anticorps pour une protéine, sonde pour un gène ou un ARN, cytométrie en flux pour compter des cellules.',
    [['fixer', 'formol'], ['inclure', 'paraffine'], ['couper', '3 à 5 µm'], ['colorer', 'HE'], ['regarder', 'microscope']].map(function (e, i) { var x = 12 + i * 126; return boite(x, 30, 100, 38, e[0], I, OR) + axe(x + 50, 90, e[1], 'middle') + (i < 4 ? fl(x + 103, 49, x + 122, 49, I) : ''); }).join('') +
    axe(12, 134, 'Je cherche…') + axe(330, 134, 'Je choisis…') +
    [['une forme, un tissu', 'coloration HE, HES', B, BL], ['une protéine, sur place', 'anticorps marqué', V, VE], ['un gène ou un ARN, sur place', 'sonde : hybridation in situ', R, RO], ['compter, trier des cellules', 'cytométrie en flux', I, OR], ['une membrane, un ribosome', 'microscope électronique', G2, '#fff']].map(function (e, i) { var y = 148 + i * 50; return boite(12, y, 262, 36, e[0], e[2]) + fl(280, y + 18, 324, y + 18, e[2]) + boite(330, y, 298, 36, e[1], e[2], e[3]); }).join('') + axe(320, 416, 'Optique : jusqu’à 0,2 µm. Électronique : sous le nanomètre.', 'middle')) };

  G.SCHEMAS.epithelium = { t: 'Sept épithéliums, sept métiers', s: svg(470, 'Sept épithéliums posés sur leur lame basale : pavimenteux simple des alvéoles, cubique simple des tubes du rein, prismatique simple de l’intestin, pseudostratifié cilié de la trachée, pavimenteux stratifié de l’œsophage, le même avec une couche cornée sans noyaux pour la peau, et l’urothélium de la vessie.',
    (function () { var s = '';
      function base(x, y, w) { return L(x, y, x + w, y, '#B98F6B', 4); }
      function nom(x, y, a, b) { return T(x, y, a, 'middle') + axe(x, y + 20, b, 'middle'); }
      s += suite(3, function (i) { return bloc(16 + i * 44, 112, 44, 12, RC, RS, 4) + ell(38 + i * 44, 118, 8, 3.5, NO, NO, 1); }) + base(16, 127, 132) + nom(82, 152, 'pavimenteux', 'simple : alvéole');
      s += suite(5, function (i) { return bloc(172 + i * 26, 98, 26, 26, RC, RS, 3) + rond(185 + i * 26, 111, 6, NO, NO, 1); }) + base(172, 127, 130) + nom(237, 152, 'cubique', 'simple : rein');
      s += suite(6, function (i) { return bloc(330 + i * 22, 52, 22, 72, RC, RS, 3) + ell(341 + i * 22, 102, 5, 9, NO, NO, 1) + suite(4, function (k) { return L(333 + i * 22 + k * 5, 51, 333 + i * 22 + k * 5, 43, RC, 1.6); }); }) + base(330, 127, 132) + nom(396, 152, 'prismatique', 'simple : intestin');
      s += suite(3, function (i) { var x = 490 + i * 44; return trait('M' + x + ' 124L' + (x + 4) + ' 54H' + (x + 26) + 'L' + (x + 20) + ' 124Z', RC, 1.8, RS) + trait('M' + (x + 20) + ' 124L' + (x + 28) + ' 82L' + (x + 44) + ' 124Z', RC, 1.8, RS) + ell(x + 14, 78, 5, 8, NO, NO, 1) + ell(x + 30, 108, 5, 6, NO, NO, 1) + suite(4, function (k) { return trait('M' + (x + 7 + k * 5.5) + ' 53q-3 -9 2 -18', B, 1.6); }); }) + base(490, 127, 134) + nom(557, 152, 'pseudostratifié', 'cilié : trachée');
      function strat(x, corne) { var t = '', y0 = corne ? 262 : 244; t += suite(7, function (i) { return bloc(x + i * 24, 316, 24, 24, RC, RS, 3) + rond(x + 12 + i * 24, 328, 5, NO, NO, 1); }); t += suite(6, function (i) { return bloc(x + i * 28, 296, 28, 20, RC, RS, 6) + ell(x + 14 + i * 28, 306, 6, 4, NO, NO, 1); }); t += suite(4, function (i) { return bloc(x + i * 42, 280, 42, 16, RC, RS, 6) + ell(x + 21 + i * 42, 288, 7, 3, NO, NO, 1); }); t += suite(corne ? 0 : 3, function (i) { return bloc(x + i * 56, 268, 56, 12, RC, RS, 5) + ell(x + 28 + i * 56, 274, 8, 2.6, NO, NO, 1); }); if (corne) t += suite(4, function (i) { return bloc(x, 272 - i * 8, 168, 8, '#C7A24A', OR, 3); }); return t + base(x, 343, 168); }
      s += strat(16) + nom(100, 368, 'pavimenteux stratifié', 'œsophage, bouche') + strat(236, 1) + nom(320, 368, 'le même, kératinisé', 'peau : surface sans noyaux');
      s += suite(7, function (i) { return bloc(456 + i * 24, 318, 24, 22, RC, RS, 3) + rond(468 + i * 24, 329, 5, NO, NO, 1); }) + suite(5, function (i) { return bloc(456 + i * 33.6, 290, 33.6, 28, RC, RS, 9) + rond(473 + i * 33.6, 304, 5.5, NO, NO, 1); }) + suite(3, function (i) { var x = 456 + i * 56; return trait('M' + x + ' 290V276Q' + (x + 28) + ' 246 ' + (x + 56) + ' 276V290Z', RC, 2, RS) + ell(x + 28, 276, 8, 5, NO, NO, 1); }) + base(456, 343, 168) + nom(540, 368, 'urothélium', 'vessie : il s’étire');
      return s + axe(320, 430, 'Trait brun : la lame basale. Violet : les noyaux.', 'middle') + axe(320, 454, 'Fin pour échanger, haut pour absorber, épais pour protéger.', 'middle'); })()) };

  G.SCHEMAS.glandes = { t: 'Où va le produit, comment il sort', s: svg(452, 'En haut, une glande exocrine garde son canal vers la surface, une glande endocrine a perdu ce lien et verse son hormone dans des capillaires. En bas, trois modes de sortie : mérocrine par exocytose, apocrine avec un morceau de la cellule, holocrine quand la cellule entière devient le produit.',
    (function () { var s = '', i, a;
      s += T(160, 22, 'exocrine : par un canal', 'middle') + T(480, 22, 'endocrine : dans le sang', 'middle') + L(320, 10, 320, 204, F, 2, '5 6');
      s += bloc(40, 44, 106, 14, RC, RS, 3) + bloc(174, 44, 106, 14, RC, RS, 3) + trait('M146 58V104M174 58V104', RC, 6);
      for (i = 0; i < 9; i++) { a = (-60 + i * 37.5) * Math.PI / 180; s += rond((160 + 40 * Math.cos(a)).toFixed(1), (142 + 40 * Math.sin(a)).toFixed(1), 12, RC, RS) + rond((160 + 42 * Math.cos(a)).toFixed(1), (142 + 42 * Math.sin(a)).toFixed(1), 4, NO, NO, 1); }
      s += fl(160, 140, 160, 34, V) + T(212, 100, 'canal') + axe(212, 122, 'sueur, salive');
      s += bloc(370, 44, 220, 14, RC, RS, 3);
      s += suite(6, function (k) { return rond(425 + (k % 3) * 30, 106 + Math.floor(k / 3) * 30, 14, RC, RS) + rond(425 + (k % 3) * 30, 106 + Math.floor(k / 3) * 30, 4.5, NO, NO, 1); });
      s += trait('M384 176H590', R, 14) + trait('M384 176H590', RO, 8) + fl(425, 138, 425, 172, V) + fl(485, 138, 485, 172, V) + T(536, 126, 'hormone') + axe(384, 202, 'capillaire');
      s += [[110, 'mérocrine', 'par exocytose', 'suc du pancréas'], [320, 'apocrine', 'avec un bout de cellule', 'graisses du lait'], [530, 'holocrine', 'la cellule entière', 'sébum']].map(function (c, k) { var x = c[0], t = '';
        if (k < 2) { t += bloc(x - 42, 284, 84, 74, RC, RS, 8) + rond(x, 334, 12, NO, NO); }
        if (k === 0) t += rond(x - 18, 304, 7, V, VE) + rond(x + 18, 306, 7, V, VE) + trait('M' + (x - 9) + ' 284V290A9 9 0 0 0 ' + (x + 9) + ' 290V284', V, 2, VE) + fl(x, 280, x, 256, V);
        if (k === 1) t += rond(x - 16, 306, 8, V, VE) + rond(x, 262, 17, RC, RS) + rond(x, 262, 9, V, VE) + fl(x + 28, 278, x + 28, 254, V);
        if (k === 2) t += bloc(x - 42, 332, 84, 26, RC, RS, 6) + rond(x, 345, 7, NO, NO) + rond(x, 306, 22, RC, VE) + rond(x, 306, 6, NO, NO) + trait('M' + (x - 24) + ' 272q6 -14 18 -10t18 -4t14 12q-8 14 -24 10t-26 -8Z', RC, 2, VE, '4 4') + fl(x + 40, 284, x + 40, 254, V);
        return t + L(x - 52, 362, x + 52, 362, '#B98F6B', 4) + T(x, 236, c[1], 'middle') + T(x, 388, c[2], 'middle') + axe(x, 410, c[3], 'middle'); }).join('');
      return s + axe(320, 442, 'Vert : le produit. Mérocrine est le mode le plus fréquent.', 'middle'); })()) };

  G.SCHEMAS.conjonctif = { t: 'Un tissu, plusieurs dosages', s: svg(456, 'Quatre vignettes : tissu conjonctif lâche avec quelques fibres et des cellules variées, tissu dense orienté du tendon avec des fibres parallèles, graisse blanche à une goutte par cellule, graisse brune à plusieurs gouttes et nombreuses mitochondries.',
    bloc(12, 34, 300, 160, F, '#fff') + bloc(328, 34, 300, 160, F, '#fff') + bloc(12, 256, 300, 130, F, '#fff') + bloc(328, 256, 300, 130, F, '#fff') +
    T(162, 22, 'conjonctif lâche', 'middle') + T(478, 22, 'dense orienté : tendon', 'middle') + T(162, 244, 'graisse blanche', 'middle') + T(478, 244, 'graisse brune', 'middle') +
    trait('M20 66Q110 34 304 92M20 176Q150 120 304 180M24 118Q130 170 300 124', RC, 5) + trait('M40 46Q120 130 290 186M20 146Q90 92 300 52', G2, 1.6) +
    trait('M50 92Q78 76 106 92Q78 108 50 92Z', B, 2, BL) + ell(78, 92, 9, 5, NO, NO, 1) + etq(78, 124, 'fibroblaste') +
    rond(188, 70, 16, V, VE) + suite(8, function (i) { return rond(188 + 10 * Math.cos(i * .785), 70 + 10 * Math.sin(i * .785), 2.4, V, V, 1); }) + rond(188, 70, 4, NO, NO, 1) + etq(250, 70, 'mastocyte') +
    trait('M226 128q10 -16 26 -10t22 14q-4 18 -22 18t-26 -22Z', R, 2, RO) + rond(250, 134, 6, NO, NO, 1) + etq(250, 170, 'macrophage') +
    ell(116, 160, 17, 12, B, '#C9D3F5') + rond(108, 160, 6, NO, NO, 1) + etq(116, 188, 'plasmocyte') +
    suite(8, function (i) { return L(336, 50 + i * 18, 620, 50 + i * 18, RC, 8); }) + suite(6, function (i) { return ell(372 + (i % 3) * 88 + (i > 2 ? 36 : 0), 59 + (i > 2 ? 72 : 18), 22, 3.6, NO, NO, 1); }) +
    axe(162, 214, 'cellules, fibres, gel : tout en équilibre', 'middle') + axe(478, 214, 'fibres parallèles : solide dans un sens', 'middle') +
    suite(4, function (i) { return rond(52 + i * 73, 321, 34, '#C7A24A', '#FFF7E0', 3) + ell(52 + i * 73 + 29, 304, 4, 9, NO, NO, 1, -30); }) + axe(162, 406, 'une goutte, noyau au bord : réserve', 'middle') +
    suite(4, function (i) { var x = 366 + i * 74; return rond(x, 321, 34, '#9A6B3C', '#EBD3B8', 3) + suite(6, function (k) { return rond((x + 21 * Math.cos(k * 1.047)).toFixed(1), (321 + 21 * Math.sin(k * 1.047)).toFixed(1), 7, '#C7A24A', '#FFF7E0', 1.4); }) + rond(x, 321, 7, NO, NO, 1); }) + axe(478, 406, 'plusieurs gouttes, mitochondries : chaleur', 'middle') +
    axe(320, 444, 'Rose épais : collagène. Gris fin : fibres élastiques.', 'middle')) };

  G.SCHEMAS.sang = { t: 'D’une cellule souche à toutes les autres', s: svg(456, 'La cellule souche de la moelle donne une voie myéloïde et une voie lymphoïde. Myéloïde : globule rouge sans noyau, plaquettes issues du mégacaryocyte, granulocytes au noyau lobé, monocyte au noyau en haricot. Lymphoïde : lymphocytes B et T, au noyau rond.',
    (function () { var s = boite(220, 12, 200, 38, 'cellule souche', I, OR) + fl(270, 52, 214, 84, R) + fl(370, 52, 520, 84, B) + boite(112, 88, 190, 36, 'voie myéloïde', R, RO) + boite(438, 88, 180, 36, 'voie lymphoïde', B, BL);
      s += fl(140, 126, 66, 170, R) + fl(182, 126, 172, 170, R) + fl(236, 126, 282, 170, R) + fl(274, 126, 382, 170, R) + fl(508, 126, 484, 170, B) + fl(552, 126, 578, 170, B);
      s += rond(62, 206, 24, R, '#F3B9AC') + rond(62, 206, 10, '#E79C8B', '#FCEBE7', 2);
      s += suite(7, function (i) { return ell(150 + (i % 3) * 20 + (i > 5 ? 20 : 0), 188 + Math.floor(i / 3) * 18, 7, 5, NO, '#E4DDF5', 1.6, i * 25); });
      s += rond(286, 206, 27, G2, '#FBF1F4') + rond(274, 198, 9, NO, NO) + rond(288, 192, 9, NO, NO) + rond(298, 206, 9, NO, NO) + trait('M274 198L288 192L298 206', NO, 5);
      s += rond(392, 206, 30, G2, '#EEF1F8') + trait('M376 196Q392 178 408 196Q414 210 404 214Q392 202 380 214Q370 210 376 196Z', NO, 2, NO);
      s += rond(484, 206, 21, B, BL) + rond(484, 206, 15, NO, NO) + rond(582, 206, 21, V, VE) + rond(582, 206, 15, NO, NO);
      [[62, 'globule', 'rouge'], [170, 'plaquettes', ''], [286, 'granulocyte', ''], [392, 'monocyte', ''], [484, 'B', ''], [582, 'T', '']].forEach(function (n) { s += T(n[0], 258, n[1], 'middle') + (n[2] ? T(n[0], 277, n[2], 'middle') : ''); });
      [[62, 300, 'O₂'], [170, 280, 'bouchent'], [286, 280, 'bactéries'], [392, 280, 'macrophage'], [484, 280, 'anticorps'], [582, 280, 'cellules']].forEach(function (n) { s += axe(n[0], n[1], n[2], 'middle'); });
      s += boite(12, 328, 300, 38, 'moelle et thymus : on mûrit', I, OR) + boite(328, 328, 300, 38, 'ganglion, rate : on rencontre', V, VE);
      s += axe(162, 388, 'B dans la moelle, T dans le thymus', 'middle') + axe(478, 388, 'ganglion : lymphe ; rate : sang', 'middle');
      return s + axe(320, 424, 'Les plaquettes viennent du mégacaryocyte, qui se découpe.', 'middle') + axe(320, 446, 'Granulocytes : neutrophile, éosinophile, basophile.', 'middle'); })()) };

  G.SCHEMAS.os = { t: 'L’os se creuse, se comble, s’allonge', s: svg(462, 'En haut, le remodelage : l’ostéoclaste à plusieurs noyaux creuse la surface, les ostéoblastes la comblent, l’ostéocyte est enfermé dans la matrice. En bas à gauche, un ostéon : lamelles autour du canal de Havers. En bas à droite, le cartilage de croissance avec ses zones, de l’épiphyse à la diaphyse.',
    '<path d="M12 96H60Q80 96 90 118Q140 150 196 118Q206 96 226 96H300Q330 112 400 108T500 96H628V192H12Z" fill="' + OS + '" stroke="#B9A06A" stroke-width="2"/>' +
    trait('M92 112Q84 60 142 56Q204 60 194 112Q142 142 92 112Z', R, 2.4, RO) + [[118, 84], [142, 74], [166, 84], [130, 102], [156, 102]].map(function (n) { return rond(n[0], n[1], 7, NO, NO, 1); }).join('') + T(142, 40, 'ostéoclaste : creuse', 'middle') +
    suite(6, function (i) { return bloc(318 + i * 29, 76, 27, 25, V, VE, 5) + rond(331 + i * 29, 88, 5.5, NO, NO, 1); }) + T(405, 40, 'ostéoblastes : comblent', 'middle') + axe(405, 62, 'ostéoïde, puis minéral', 'middle') +
    [[250, 146], [400, 150], [540, 140]].map(function (p) { return suite(6, function (k) { return L(p[0], p[1], (p[0] + 30 * Math.cos(k * 1.047)).toFixed(1), (p[1] + 17 * Math.sin(k * 1.047)).toFixed(1), B, 1.4); }) + ell(p[0], p[1], 14, 7, B, BL) + ell(p[0], p[1], 5, 3, NO, NO, 1); }).join('') + T(470, 184, 'ostéocyte : surveille', 'middle') + fl(214, 84, 300, 84, I) +
    [78, 62, 46, 30].map(function (r) { return rond(130, 316, r, '#B9A06A', OS); }).join('') + rond(130, 316, 15, R, '#fff') + rond(125, 313, 5, R, RO) + rond(136, 319, 4, B, BL) +
    [[70, 54], [70, 160], [54, 20], [54, 100], [54, 250], [38, 70], [38, 200], [38, 310]].map(function (p) { var a = p[1] * Math.PI / 180; return ell((130 + p[0] * Math.cos(a)).toFixed(1), (316 + p[0] * Math.sin(a)).toFixed(1), 6, 3, B, B, 1, p[1] + 90); }).join('') + L(145, 312, 220, 296, G2, 1.2, '3 5') + T(224, 296, 'canal de') + T(224, 314, 'Havers') + axe(130, 418, 'ostéon, os compact', 'middle') +
    axe(377, 226, 'épiphyse', 'middle') +
    bloc(342, 236, 70, 32, B, BL, 0) + bloc(342, 268, 70, 48, B, BL, 0) + bloc(342, 316, 70, 42, B, BL, 0) + bloc(342, 358, 70, 40, '#B9A06A', OS, 0) + rond(360, 250, 4, NO, NO, 1) + rond(388, 256, 4, NO, NO, 1) + suite(12, function (i) { return ell(354 + (i % 4) * 15, 278 + Math.floor(i / 4) * 14, 6, 3.4, NO, NO, 1); }) + suite(8, function (i) { return rond(354 + (i % 4) * 15, 328 + Math.floor(i / 4) * 18, 7, NO, '#fff', 1.6); }) + trait('M352 366V392M368 362V394M386 366V392M402 362V394', '#B9A06A', 5) +
    T(424, 257, 'au repos') + T(424, 297, 'en colonnes : se divisent') + T(424, 342, 'grossissent') + T(424, 383, 'remplacé par l’os') + axe(377, 418, 'diaphyse', 'middle') +
    axe(320, 452, 'RANKL active l’ostéoclaste, l’ostéoprotégérine bloque RANKL.', 'middle')) };

  G.SCHEMAS.muscles = { t: 'Trois muscles, trois coups d’œil', s: svg(440, 'Trois tissus musculaires en coupe longitudinale. Squelettique : longues fibres striées, noyaux nombreux au bord. Cardiaque : cellules striées ramifiées, noyau central, disques intercalaires. Lisse : cellules en fuseau sans stries, un noyau central.',
    (function () { var s = '', y;
      function stries(x, y, w, h) { return suite(Math.floor(w / 9), function (i) { return L(x + 6 + i * 9, y + 1, x + 6 + i * 9, y + h - 1, '#D79AA9', 2.4); }); }
      s += suite(3, function (i) { y = 30 + i * 32; return bloc(12, y, 330, 26, RC, RS, 4) + stries(12, y, 330, 26) + suite(4, function (k) { return ell(56 + k * 80 + i * 14, y + (k % 2 ? 22 : 4), 11, 3.6, NO, NO, 1); }); });
      s += T(374, 48, 'squelettique') + axe(374, 70, 'strié, noyaux au bord') + axe(374, 90, 'volontaire, lent ou rapide') + axe(374, 110, 'triade, troponine');
      s += [[12, 156, 108], [124, 156, 104], [232, 156, 110], [12, 206, 150], [166, 206, 176]].map(function (c, i) { return bloc(c[0], c[1], c[2], 30, RC, RS, 3) + stries(c[0], c[1], c[2], 30) + ell(c[0] + c[2] / 2, c[1] + 15, 12, 7, NO, NO, 1); }).join('') + trait('M86 186L108 206H136L116 186Z', RC, 2, RS) + trait('M262 186L240 206H268L292 186Z', RC, 2, RS) +
        [[122, 154, 188], [230, 154, 188], [164, 204, 238]].map(function (d) { return trait('M' + d[0] + ' ' + d[1] + 'v11h5v11h-5v12', B, 4); }).join('');
      s += T(374, 172, 'cardiaque') + axe(374, 194, 'strié, un ou deux noyaux au centre') + axe(374, 214, 'disques intercalaires (bleu)') + axe(374, 234, 'automatique, diade');
      s += [[12, 284], [130, 284], [248, 284], [-40, 306], [71, 306], [189, 306], [12, 328], [130, 328], [248, 328]].map(function (c) { if (c[0] < 0) return ''; var x = c[0]; y = c[1]; return trait('M' + x + ' ' + y + 'Q' + (x + 55) + ' ' + (y - 21) + ' ' + (x + 110) + ' ' + y + 'Q' + (x + 55) + ' ' + (y + 21) + ' ' + x + ' ' + y + 'Z', RC, 2, RS) + ell(x + 55, y, 13, 4, NO, NO, 1); }).join('');
      s += T(374, 290, 'lisse') + axe(374, 312, 'pas de stries, un noyau au centre') + axe(374, 332, 'involontaire, tient longtemps') + axe(374, 352, 'calmoduline, MLCK');
      return s + axe(320, 396, 'Trois questions : des stries ? Où sont les noyaux ? Des disques ?', 'middle') + axe(320, 420, 'Réparation : bonne (lisse), limitée (squelettique), presque nulle (cœur).', 'middle'); })()) };

  G.SCHEMAS.nerveux = { t: 'Deux systèmes, deux équipes', s: svg(456, 'À gauche, le système central : un astrocyte entre un capillaire et un neurone, un oligodendrocyte qui myélinise plusieurs axones, une microglie. À droite, le nerf : chaque cellule de Schwann myélinise un seul segment, avec les nœuds de Ranvier entre elles, et trois enveloppes.',
    (function () { var s = L(320, 12, 320, 400, F, 2, '5 6') + T(160, 24, 'central : cerveau, moelle', 'middle') + T(480, 24, 'périphérique : nerfs', 'middle');
      s += trait('M30 60V210', R, 18) + trait('M30 60V210', RO, 11) + axe(12, 232, 'capillaire');
      s += trait('M94 116L42 84M94 116L42 142M94 116L88 76M94 116L104 164M94 116L150 108M94 116L134 152', V, 5) + rond(94, 116, 15, V, VE) + rond(94, 116, 6, NO, NO, 1) + T(98, 190, 'astrocyte', 'middle');
      s += trait('M192 96L166 66M192 96L176 128M192 96L214 58M192 96L236 78', B, 5) + rond(192, 96, 21, B, BL) + rond(192, 96, 8, NO, NO, 1) + T(240, 108, 'neurone') + 
        trait('M270 150q10 -14 14 -2t12 2q-2 14 -12 12t-14 -12Z', R, 2, RO) + rond(283, 157, 4, NO, NO, 1) + T(306, 190, 'microglie', 'end');
      s += [254, 300, 346].map(function (y) { return L(24, y, 300, y, B, 3.4) + bloc(50, y - 9, 96, 18, OR === OR ? '#C7A24A' : I, OR, 9) + bloc(186, y - 9, 96, 18, '#C7A24A', OR, 9) + L(146, y, 186, y, B, 3.4); }).join('') + trait('M166 277L130 262M166 277L130 294M166 277L202 262M166 277L202 294M166 277L134 338M166 277L200 338', '#C7A24A', 3) + rond(166, 277, 13, '#C7A24A', '#fff') + rond(166, 277, 5, NO, NO, 1);
      s += T(160, 380, 'oligodendrocyte :', 'middle') + axe(160, 400, 'plusieurs axones', 'middle');
      s += rond(362, 76, 21, B, BL) + rond(362, 76, 8, NO, NO, 1) + L(383, 76, 624, 76, B, 3.4) + [398, 476, 554].map(function (x) { return bloc(x, 65, 66, 22, '#C7A24A', OR, 10) + L(x, 76, x + 66, 76, B, 2) + ell(x + 33, 64, 9, 4, NO, NO, 1); }).join('') + T(552, 118, 'cellules de Schwann', 'middle') + axe(552, 138, 'une par segment', 'middle') + L(470, 78, 420, 146, G2, 1.2, '3 5') + axe(410, 162, 'nœud de Ranvier', 'middle');
      s += rond(420, 288, 84, G2, '#F1F3F9', 4) + [[388, 252], [458, 262], [416, 328]].map(function (c) { return rond(c[0], c[1], 31, V, '#fff', 3) + suite(5, function (k) { return rond((c[0] + 16 * Math.cos(k * 1.257)).toFixed(1), (c[1] + 16 * Math.sin(k * 1.257)).toFixed(1), 6.5, '#C7A24A', OR, 2.4) + rond((c[0] + 16 * Math.cos(k * 1.257)).toFixed(1), (c[1] + 16 * Math.sin(k * 1.257)).toFixed(1), 2, B, B, 1); }); }).join('');
      s += T(530, 226, 'épinèvre') + L(526, 222, 486, 234, G2, 1.2, '3 5') + T(530, 270, 'périnèvre') + L(526, 266, 490, 264, G2, 1.2, '3 5') + T(530, 314, 'endonèvre') + L(526, 310, 422, 330, G2, 1.2, '3 5');
      return s + axe(420, 396, 'nerf coupé en travers', 'middle') + axe(320, 426, 'Jaune : la myéline. Bleu : le neurone et son axone.', 'middle') + axe(320, 448, 'Un axone repousse dans un nerf, presque jamais dans le centre.', 'middle'); })()) };
})(window);
