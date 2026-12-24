/* Schémas de la physiologie. Mêmes règles que schemas.js, dont il reprend les outils. */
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

  G.SCHEMAS.eau = { t: 'Où est l’eau, et vers où elle va', s: svg(430, 'En haut, les 42 litres d’eau d’un homme de 70 kg : 28 litres dans les cellules, 10,5 litres entre les cellules, 3,5 litres de plasma. En bas, une cellule dans trois liquides : isotonique elle ne change pas, eau pure elle gonfle, sel concentré elle rétrécit.',
    axe(20, 22, 'Homme de 70 kg : 42 L d’eau') +
    bloc(20, 34, 400, 78, B, BL, 8) + bloc(420, 34, 150, 78, V, VE, 8) + bloc(570, 34, 50, 78, R, RO, 8) +
    T(220, 68, 'dans les cellules', 'middle') + T(220, 92, '28 L', 'middle') + T(495, 68, 'entre les cellules', 'middle') + T(495, 92, '10,5 L', 'middle') + T(595, 82, '3,5 L', 'middle') +
    T(620, 136, 'plasma', 'end') + axe(220, 136, 'surtout du potassium', 'middle') + axe(450, 136, 'surtout du sodium', 'middle') +
    L(20, 164, 620, 164, F, 2, '5 6') + axe(320, 190, 'L’eau va du côté le plus concentré', 'middle') +
    [[110, 34, 'isotonique', 'elle reste pareille'], [320, 46, 'eau pure', 'elle gonfle'], [530, 24, 'sel concentré', 'elle rétrécit']].map(function (c, i) {
      var x = c[0], r = c[1], t = bloc(x - 92, 208, 184, 134, F, '#FBFCFF', 14);
      t += suite(i === 0 ? 9 : i === 1 ? 2 : 20, function (k) { var a = k * 2.4 + 0.5, d = 60 + (k % 3) * 9, px = x + d * Math.cos(a), py = 275 + d * 0.8 * Math.sin(a); return rond(px.toFixed(1), py.toFixed(1), 3, JA, JA, 1); });
      t += rond(x, 275, r, B, BL, 3) + suite(6, function (k) { return rond((x + r * 0.55 * Math.cos(k * 1.047)).toFixed(1), (275 + r * 0.55 * Math.sin(k * 1.047)).toFixed(1), 3, JA, JA, 1); });
      if (i === 1) t += fl(x - 88, 275, x - 50, 275, B) + fl(x + 88, 275, x + 50, 275, B);
      if (i === 2) t += fl(x - 28, 275, x - 62, 275, B) + fl(x + 28, 275, x + 62, 275, B);
      return t + T(x, 366, c[2], 'middle') + axe(x, 388, c[3], 'middle'); }).join('') +
    axe(320, 418, 'Points : particules qui ne passent pas. Flèches bleues : l’eau.', 'middle')) };

  G.SCHEMAS.potentiel = { t: 'Un potentiel d’action, ion par ion', s: svg(456, 'Courbe de la tension d’un neurone en fonction du temps : repos à −70 mV, seuil à −55, montée à +30 quand le sodium entre, descente quand le potassium sort, passage sous le repos, puis retour. En bas, les périodes réfractaires absolue et relative.',
    (function () { function y(v) { return 230 - v * 1.75; } var s = L(80, 40, 80, 392, I, 1.8) + L(80, 392, 624, 392, I, 1.8);
      [30, 0, -55, -70].forEach(function (v) { s += L(80, y(v), 624, y(v), F, 1.3, '4 5') + T(70, y(v) + 5, (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v), 'end'); });
      s += axe(80, 26, 'tension, en mV') + axe(624, 414, 'temps : 1 à 2 ms en tout', 'end');
      s += bloc(212, 44, 108, 348, 'none', '#FDF1EE', 0) + bloc(320, 44, 104, 348, 'none', '#EEF2FD', 0);
      s += trait('M80 ' + y(-70) + 'H170C196 ' + y(-70) + ' 204 ' + y(-64) + ' 216 ' + y(-55) + 'C246 ' + y(-36) + ' 268 ' + y(30) + ' 306 ' + y(30) + 'C346 ' + y(30) + ' 372 ' + y(-60) + ' 408 ' + y(-74) + 'C446 ' + y(-86) + ' 500 ' + y(-71) + ' 548 ' + y(-70) + 'H620', B, 4);
      s += T(94, 338, 'repos') + axe(94, 374, 'canaux de fuite') + T(204, 316, 'seuil', 'end') + rond(216, y(-55), 5, R, R);
      s += TC(R, 266, 72, 'Na⁺ entre', 'middle') + axe(266, 94, 'dépolarisation', 'middle') + TC(B, 372, 72, 'K⁺ sort', 'middle') + axe(372, 94, 'repolarisation', 'middle');
      s += axe(528, 314, 'sous le repos', 'middle') + L(486, 318, 456, 360, G2, 1.2, '3 5');
      s += bloc(212, 424, 180, 24, R, RO, 6) + bloc(392, 424, 150, 24, JA, OR, 6) + axe(302, 441, 'réfractaire absolue', 'middle') + axe(467, 441, 'relative', 'middle');
      return s; })()) };

  G.SCHEMAS.plaque = { t: 'La plaque motrice, et où frappent les poisons', s: svg(470, 'Une terminaison nerveuse remplie de vésicules libère l’acétylcholine vers une fibre musculaire. Trois points numérotés : la libération, bloquée par la toxine botulique ; le récepteur, bloqué par le curare et attaqué dans la myasthénie ; l’enzyme, bloquée par les organophosphorés. En bas : tubule T, calcium, troponine.',
    (function () { var s = trait('M150 14V44Q60 60 58 120Q58 166 110 168H290Q342 166 342 120Q340 60 250 44V14', B, 3, BL);
      s += T(20, 32, 'neurone moteur') + fl(200, 22, 200, 78, B);
      s += [[116, 112], [150, 96], [160, 134], [236, 100], [276, 116], [244, 138]].map(function (p) { return rond(p[0], p[1], 13, V, VE) + suite(4, function (k) { return rond(p[0] + 5 * Math.cos(k * 1.57 + .7), p[1] + 5 * Math.sin(k * 1.57 + .7), 2, V, V, 1); }); }).join('');
      s += trait('M184 168V158A16 16 0 0 1 216 158V168', V, 2.4, '#fff') + suite(7, function (k) { return rond(182 + (k % 4) * 12, 180 + (k > 3 ? 12 : 0), 2.6, V, V, 1); });
      s += fl(30, 104, 74, 118, R) + TC(R, 10, 96, 'Ca²⁺');
      s += trait('M20 216H96Q104 216 104 226V244H132V226Q132 216 140 216H180Q188 216 188 226V244H216V226Q216 216 224 216H260Q268 216 268 226V244H296V226Q296 216 304 216H380V300H20Z', '#C98A9B', 3, '#FBE4EA');
      s += [[118, 0], [160, 1], [244, 1], [282, 0]].map(function (p) { var x = p[0]; return p[1] ? bloc(x - 9, 206, 7, 20, I, '#fff', 3) + bloc(x + 2, 206, 7, 20, I, '#fff', 3) : ''; }).join('') + rond(202, 236, 7, JA, OR) + fl(160, 226, 160, 262, R) + TC(R, 150, 282, 'Na⁺', 'middle');
      s += num(240, 190, '1', B) + num(250, 262, '2', I) + L(246, 250, 244, 230, I, 1.2, '3 4') + num(202, 268, '3', JA) + L(202, 256, 202, 246, JA, 1.2, '3 4') + T(330, 288, 'muscle', 'middle');
      [[56, '1', B, 'libérer', 'toxine botulique'], [136, '2', I, 'recevoir', 'curare, myasthénie'], [216, '3', JA, 'détruire', 'organophosphorés']].forEach(function (e) { s += num(424, e[0], e[1], e[2]) + T(446, e[0] + 1, e[3]) + axe(446, e[0] + 22, e[4]); });
      s += T(20, 332, 'Puis, dans la fibre :');
      [['tubule T', 'le signal plonge', B, BL], ['Ca²⁺ sort', 'du réticulum', R, RO], ['troponine', 'dégage l’actine', JA, OR], ['myosine', 'tire : la force', V, VE]].forEach(function (e, i) { var x = 12 + i * 158; s += boite(x, 346, 136, 40, e[0], e[2], e[3]) + axe(x + 68, 408, e[1], 'middle') + (i < 3 ? fl(x + 138, 366, x + 155, 366, I) : ''); });
      return s + axe(320, 444, 'Toxine, curare : trop peu de signal, paralysie molle.', 'middle') + axe(320, 464, 'Organophosphorés : trop d’acétylcholine.', 'middle'); })()) };

  G.SCHEMAS.autonome = { t: 'Accélérer ou se reposer', s: svg(480, 'Deux voies à deux neurones. Sympathique : départ de la moelle entre T1 et L2 ou L3, ganglion près de la colonne, noradrénaline à l’organe. Parasympathique : départ du tronc cérébral et de S2 à S4, ganglion près de l’organe, acétylcholine à l’organe. En dessous, leurs effets organe par organe.',
    (function () { var s = '';
      [[30, 'sympathique', R, RO, 'T1 à L2 ou L3', 236], [126, 'parasympathique', B, BL, ['tronc cérébral,', 'S2 à S4'], 404]].forEach(function (e) { var y = e[0] + 30;
        s += TC(e[2], 12, e[0] - 6, e[1]) + boite(12, y - 21, 126, 42, e[4], e[2], e[3]) + L(140, y, e[5] - 13, y, e[2], 3) + rond(e[5], y, 13, e[2], e[3]) + fl(e[5] + 13, y, 530, y, e[2]) + boite(534, y - 20, 94, 40, 'organe', e[2], '#fff');
        s += axe(e[5], y - 22, 'ganglion', 'middle'); });
      s += axe(236, 96, 'acétylcholine', 'middle') + axe(478, 96, 'noradrénaline', 'middle') + axe(404, 192, 'acétylcholine', 'middle') + axe(526, 192, 'acétylcholine', 'middle');
      s += L(12, 214, 628, 214, F, 2, '5 6') + TC(R, 292, 238, 'sympathique', 'middle') + TC(B, 508, 238, 'parasympathique', 'middle');
      [['pupille', 'élargie (α1)', 'rétrécie'], ['cœur', 'plus vite, plus fort (β1)', 'plus lent'], ['bronches', 'ouvertes (β2)', 'resserrées'], ['intestin', 'ralenti', 'activé'], ['vaisseaux de la peau', 'resserrés (α1)', 'presque pas reliés']].forEach(function (e, i) { var y = 252 + i * 38; s += bloc(12, y, 616, 32, F, i % 2 ? '#fff' : '#F6F8FE', 8) + T(24, y + 21, e[0]) + axe(292, y + 21, e[1], 'middle') + axe(508, y + 21, e[2], 'middle'); });
      return s + axe(320, 466, 'Médullosurrénale : adrénaline dans le sang, tout le corps en alerte.', 'middle'); })()) };

  G.SCHEMAS.ecg = { t: 'Un battement : électricité, puis pression', s: svg(474, 'En haut, un électrocardiogramme : onde P, intervalle PR, complexe QRS, onde T. En dessous, à la même échelle de temps, la pression du ventricule gauche et celle de l’aorte : la valve mitrale se ferme au premier bruit, la valve aortique s’ouvre puis se referme au deuxième bruit.',
    (function () { var s = '', i; for (i = 0; i <= 26; i++) s += L(60 + i * 21, 34, 60 + i * 21, 174, '#F3D3CC', i % 5 ? .7 : 1.8); for (i = 0; i <= 6; i++) s += L(60, 34 + i * 23.3, 606, 34 + i * 23.3, '#F3D3CC', .8);
      s += trait('M60 128H102C110 128 114 106 124 106S138 128 146 128H172L178 136L190 46L202 150L210 128H284C304 128 314 88 336 88S366 128 384 128H606', I, 3);
      s += T(124, 98, 'P', 'middle') + T(212, 58, 'QRS') + T(336, 80, 'T', 'middle');
      s += L(102, 158, 172, 158, B, 2) + L(102, 152, 102, 164, B, 2) + L(172, 152, 172, 164, B, 2) + T(98, 163, 'PR', 'end') + axe(60, 24, 'électrocardiogramme : un grand carreau = 0,20 s');
      s += [186, 226, 368, 402].map(function (x) { return L(x, 178, x, 404, F, 1.4, '4 5'); }).join('');
      function y(p) { return 398 - p * 1.5; }
      s += L(60, y(0), 606, y(0), I, 1.8) + L(60, y(0), 60, y(128), I, 1.8) + [0, 80, 120].map(function (v) { return T(52, y(v) + 5, v, 'end'); }).join('') + axe(66, 206, 'mmHg');
      s += trait('M60 ' + y(90) + 'C110 ' + y(86) + ' 170 ' + y(81) + ' 226 ' + y(80) + 'C252 ' + y(108) + ' 272 ' + y(120) + ' 300 ' + y(120) + 'C334 ' + y(120) + ' 354 ' + y(106) + ' 366 ' + y(98) + 'Q371 ' + y(92) + ' 377 ' + y(98) + 'C420 ' + y(98) + ' 520 ' + y(88) + ' 606 ' + y(84), R, 3, 'none', '7 6');
      s += trait('M60 ' + y(5) + 'H128Q142 ' + y(11) + ' 156 ' + y(8) + 'L186 ' + y(9) + 'C204 ' + y(20) + ' 212 ' + y(66) + ' 226 ' + y(80) + 'C252 ' + y(110) + ' 272 ' + y(122) + ' 300 ' + y(122) + 'C334 ' + y(122) + ' 354 ' + y(108) + ' 368 ' + y(96) + 'C380 ' + y(70) + ' 388 ' + y(20) + ' 402 ' + y(6) + 'Q412 ' + y(2) + ' 440 ' + y(4) + 'H606', B, 4);
      s += TC(R, 598, 256, 'aorte', 'end') + TC(B, 420, 360, 'ventricule gauche');
      s += T(182, 424, 'B1', 'middle') + T(368, 424, 'B2', 'middle') + axe(120, 424, 'remplissage', 'middle') + axe(290, 424, 'éjection', 'middle') + axe(500, 424, 'remplissage', 'middle');
      return s + axe(320, 448, 'B1 : la valve mitrale se ferme. B2 : la valve aortique se ferme.', 'middle') + axe(320, 468, 'Entre deux traits serrés : tout est fermé, le volume ne change pas.', 'middle'); })()) };

  G.SCHEMAS.pression = { t: 'Où la pression tombe, comment elle se corrige', s: svg(486, 'En haut, la pression moyenne le long des vaisseaux : haute dans l’aorte et les artères, elle chute surtout dans les artérioles, puis reste basse dans les capillaires et les veines. En pointillé, la vitesse du sang, minimale dans les capillaires. En bas, la boucle du baroréflexe.',
    (function () { var s = '', X = [60, 172, 284, 396, 508, 620]; function y(p) { return 226 - p * 1.75; }
      ['aorte', 'artères', 'artérioles', 'capillaires', 'veines'].forEach(function (n, i) { s += bloc(X[i], 40, 112, 186, 'none', i % 2 ? '#fff' : '#F6F8FE', 0) + T(X[i] + 56, 250, n, 'middle'); });
      s += L(60, 226, 620, 226, I, 1.8) + L(60, 226, 60, 40, I, 1.8) + [0, 50, 100].map(function (v) { return T(52, y(v) + 5, v, 'end') + (v ? L(60, y(v), 620, y(v), F, 1.2, '4 5') : ''); }).join('') + axe(60, 26, 'pression moyenne, en mmHg');
      s += trait('M60 ' + y(95) + 'C140 ' + y(95) + ' 220 ' + y(92) + ' 284 ' + y(85) + 'C322 ' + y(76) + ' 350 ' + y(42) + ' 396 ' + y(33) + 'C440 ' + y(24) + ' 470 ' + y(18) + ' 508 ' + y(14) + 'C550 ' + y(9) + ' 590 ' + y(5) + ' 620 ' + y(3), R, 4);
      s += trait('M60 78C130 80 200 92 284 150C330 186 360 214 396 217H508C550 214 580 176 620 150', B, 3, 'none', '7 6') + TC(R, 356, 112, 'pression') + TC(B, 612, 140, 'vitesse', 'end');
      s += L(12, 270, 628, 270, F, 2, '5 6') + axe(320, 294, 'Tu te lèves : la pression baisse', 'middle');
      s += boite(12, 310, 180, 52, ['barorécepteurs :', 'moins de messages'], V, VE) + fl(196, 336, 226, 336, I) + boite(230, 310, 180, 52, ['bulbe : sympathique', 'activé, vague freiné'], I, OR) + fl(414, 336, 444, 336, I) + boite(448, 310, 180, 52, ['cœur plus vite,', 'vaisseaux resserrés'], R, RO);
      s += trait('M538 364V396H102V366', V, 2.4) + fl(102, 384, 102, 366, V) + T(320, 418, 'la pression remonte', 'middle');
      return s + axe(320, 450, 'Baroréflexe : en secondes. Rein, rénine, aldostérone : sur la durée.', 'middle') + axe(320, 474, 'Rayon divisé par 2 : résistance multipliée par 16.', 'middle'); })()) };

  G.SCHEMAS.poumon = { t: 'De l’air au sang', s: svg(462, 'Une alvéole avec une PO2 de 100 et une PCO2 de 40 mmHg. Le sang veineux arrive avec une PO2 de 40 et une PCO2 de 46, repart avec 95 et 40. En bas, une respiration de 500 mL : 150 restent dans l’espace mort, 350 atteignent les alvéoles.',
    (function () { var s = '<defs><linearGradient id="gradSang" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="390" y2="0"><stop offset="0" stop-color="#8E9BD8"/><stop offset="1" stop-color="#EFA392"/></linearGradient></defs>';
      s += trait('M292 14V70Q292 84 270 92A92 92 0 1 0 370 92Q348 84 348 70V14', I, 3, '#F3F7FF') + fl(312, 22, 312, 62, I) + fl(330, 62, 330, 22, I);
      s += T(320, 140, 'alvéole', 'middle') + T(320, 170, 'PO₂ 100', 'middle') + T(320, 192, 'PCO₂ 40', 'middle');
      s += trait('M32 300H190C240 300 250 285 320 285S400 300 450 300H608', '#C98A9B', 40) + trait('M32 300H190C240 300 250 285 320 285S400 300 450 300H608', 'url(#gradSang)', 32);
      s += fl(300, 212, 300, 288, R) + TC(R, 290, 228, 'O₂', 'end') + fl(340, 288, 340, 212, B) + TC(B, 350, 228, 'CO₂');
      s += T(20, 196, 'sang veineux') + axe(20, 220, 'PO₂ 40') + axe(20, 242, 'PCO₂ 46') + fl(24, 300, 92, 300, '#fff') + T(620, 196, 'sang artériel', 'end') + axe(620, 220, 'PO₂ 95', 'end') + axe(620, 242, 'PCO₂ 40', 'end') + fl(540, 300, 608, 300, '#fff');
      s += axe(20, 34, 'pressions en mmHg') + L(12, 336, 628, 336, F, 2, '5 6');
      s += T(20, 362, 'Une respiration : 500 mL') + bloc(20, 374, 180, 38, JA, OR, 8) + bloc(200, 374, 420, 38, B, BL, 8) + T(110, 399, '150 : espace mort', 'middle') + T(410, 399, '350 : jusqu’aux alvéoles', 'middle');
      return s + axe(320, 442, '350 mL × 12 respirations = 4,2 L par minute vraiment utiles', 'middle'); })()) };

  G.SCHEMAS.rein = { t: 'Un néphron, segment par segment', s: svg(490, 'Le trajet de l’urine : glomérule qui filtre, tube proximal qui reprend deux tiers du sodium, tout le glucose et le bicarbonate, anse de Henle un quart, tube distal 5 %, canal collecteur réglé par l’aldostérone et l’ADH. Le milieu est de plus en plus concentré vers la profondeur, de 300 à 1200 mOsm par litre.',
    (function () { var s = '<defs><linearGradient id="gradRein" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#F3D9A4"/></linearGradient></defs><rect x="150" y="196" width="478" height="222" fill="url(#gradRein)"/>' + L(12, 196, 628, 196, F, 2, '5 6') + axe(16, 188, 'cortex') + axe(16, 218, 'médullaire');
      s += trait('M42 70H86', R, 9) + trait('M42 112H86', R, 6) + axe(12, 58, 'entrée') + axe(12, 140, 'sortie');
      s += rond(106, 92, 36, B, '#F3F7FF', 3) + trait('M84 74Q104 58 112 76T128 88T108 100T96 112T86 104T100 88T90 78', R, 5);
      s += trait('M142 92H168Q180 92 180 78Q180 60 196 60T212 78V108Q212 124 228 124T244 108V78Q244 60 260 60T276 78V380Q276 402 298 402T320 380V120', B, 13) + trait('M142 92H168Q180 92 180 78Q180 60 196 60T212 78V108Q212 124 228 124T244 108V78Q244 60 260 60T276 78V380Q276 402 298 402T320 380V120', BL, 8);
      s += trait('M320 120V84Q320 62 338 62T356 84V104Q356 122 374 122T392 104V84Q392 62 412 62H440V426', V, 13) + trait('M320 120V84Q320 62 338 62T356 84V104Q356 122 374 122T392 104V84Q392 62 412 62H440V426', VE, 8) + fl(440, 434, 440, 458, V);
      s += T(106, 30, 'glomérule', 'middle') + T(230, 28, 'tube proximal', 'middle') + axe(230, 48, 'deux tiers du sodium', 'middle') + T(390, 28, 'tube distal', 'middle') + axe(390, 48, '5 %', 'middle') + T(462, 78, 'canal collecteur') + axe(462, 100, 'réglage fin') + axe(462, 122, 'par les hormones');
      s += T(262, 300, 'anse de', 'end') + T(262, 320, 'Henle', 'end') + fl(334, 268, 378, 268, R) + axe(334, 256, 'sodium : ¼') + axe(334, 290, 'sans eau');
      s += fl(456, 236, 508, 236, B) + T(514, 233, 'eau') + axe(514, 253, 'si ADH') + fl(456, 300, 508, 300, R) + T(514, 297, 'sodium') + axe(514, 317, 'aldostérone') + fl(508, 362, 456, 362, G2) + T(514, 359, 'potassium') + axe(514, 379, 'sort dans l’urine');
      s += axe(160, 214, '300') + axe(160, 410, '1 200 mOsm/L') + T(454, 452, 'urine');
      return s + axe(320, 480, 'Furosémide : anse. Thiazidiques : tube distal.', 'middle'); })()) };

  G.SCHEMAS.davenport = { t: 'La carte des troubles acide-base', s: svg(474, 'Diagramme de Davenport : pH en abscisse, bicarbonate en ordonnée. Trois isobares, pour une PCO2 de 60, 40 et 20 mmHg, montent vers la droite. La droite tampon descend. Le point normal est à pH 7,40 et bicarbonate 24. Quatre troubles autour.',
    (function () { var s = ''; function x(p) { return 70 + (p - 7) * 680; } function y(b) { return 388 - b * 7.4; }
      function iso(c, col, w, p0) { var d = '', p, b; for (p = p0 || 7.0; p <= 7.801; p += .02) { b = .03 * c * Math.pow(10, p - 6.1); if (b > 45.5) break; d += (d ? 'L' : 'M') + x(p).toFixed(1) + ' ' + y(b).toFixed(1); } return trait(d, col, w); }
      s += L(70, 388, 614, 388, I, 1.8) + L(70, 388, 70, 44, I, 1.8) + [7, 7.2, 7.4, 7.6, 7.8].map(function (p) { return L(x(p), 388, x(p), 394, I, 1.6) + T(x(p), 412, p.toFixed(2).replace('.', ','), 'middle'); }).join('') + [12, 24, 36].map(function (b) { return L(70, y(b), 614, y(b), F, 1.2, '4 5') + T(60, y(b) + 5, b, 'end'); }).join('') + axe(70, 30, 'bicarbonate, mmol/L') + axe(614, 434, 'pH', 'end');
      s += '<rect x="' + x(7.35) + '" y="48" width="' + (x(7.45) - x(7.35)) + '" height="340" fill="#EAF5EF"/>';
      s += iso(60, G2, 2.4) + iso(40, I, 3.4) + iso(20, G2, 2.4, 7.18);
      s += L(x(7.13), y(32.6), x(7.72), y(13.7), B, 3, '8 6');
      s += axe(x(7.55) - 4, 62, '60', 'end') + axe(528, 66, '40') + axe(614, 200, '20', 'end') + axe(x(7.02), y(38) - 24, 'isobares : même PCO₂');
      s += rond(x(7.4), y(24), 8, V, V) + TC(V, x(7.4), y(24) + 34, 'normal', 'middle');
      s += TC(R, 82, y(29) + 2, 'acidose') + TC(R, 82, y(29) + 21, 'respiratoire') + TC(R, 82, 350, 'acidose') + TC(R, 82, 369, 'métabolique');
      s += TC(B, 606, y(19.4), 'alcalose', 'end') + TC(B, 606, y(19.4) + 19, 'respiratoire', 'end') + TC(B, 610, 104, 'alcalose', 'end') + TC(B, 610, 123, 'métabolique', 'end');
      s += axe(x(7.72) - 6, y(11.4) + 14, 'droite tampon', 'end');
      return s + axe(320, 456, 'Métabolique : on glisse sur l’isobare 40. Respiratoire : sur la droite tampon.', 'middle'); })()) };

  G.SCHEMAS.hormones = { t: 'Lire un axe, puis la grossesse', s: svg(500, 'Trois échelles de l’axe thyroïdien : hypothalamus, hypophyse, thyroïde. Normale, avec un frein de la T4. Thyroïde en panne : TSH haute, T4 basse. Hypophyse en panne : TSH basse, T4 basse. En bas, la grossesse : plasma, débit cardiaque et filtration du rein augmentent, la PCO2 baisse.',
    (function () { var s = '';
      [[12, 'normal', V, 0], [224, 'thyroïde en panne', R, 1], [436, 'hypophyse en panne', R, 2]].forEach(function (c) { var x = c[0], k = c[3], cx = x + 88;
        s += TC(c[2], x + 96, 24, c[1], 'middle') + boite(x + 22, 38, 132, 36, 'hypothalamus', I, '#fff') + fl(cx, 76, cx, 104, I) + axe(cx + 10, 94, 'TRH');
        s += boite(x + 22, 108, 132, 36, 'hypophyse', k === 2 ? R : I, k === 2 ? RO : '#fff') + fl(cx, 146, cx, 186, I) + T(cx + 10, 171, k === 0 ? 'TSH' : k === 1 ? 'TSH haute' : 'TSH basse');
        s += boite(x + 22, 190, 132, 36, 'thyroïde', k === 1 ? R : I, k === 1 ? RO : '#fff') + fl(cx, 228, cx, 262, I) + T(cx + 10, 252, k === 0 ? 'T4' : 'T4 basse');
        s += trait('M' + (cx - 8) + ' 256H' + (x + 4) + 'V126H' + (x + 18), k ? F : V, k ? 1.6 : 2.4, 'none', k ? '4 5' : '') + (k ? '' : L(x + 18, 118, x + 18, 134, V, 3)); });
      s += axe(320, 288, 'Vert : la T4 freine l’hypophyse. En pointillé : le frein manque.', 'middle') + L(12, 306, 628, 306, F, 2, '5 6') + T(320, 332, 'Enceinte, par rapport à avant', 'middle');
      [['plasma', '+ 40 à 50 %', 50], ['débit du cœur', '+ 30 à 50 %', 40], ['filtration du rein', '+ 30 à 50 %', 40], ['PCO₂', '40 vers 30 mmHg', -25]].forEach(function (e, i) { var y = 346 + i * 32, w = Math.abs(e[2]) * 2.6; s += T(196, y + 18, e[0], 'end') + (e[2] > 0 ? bloc(290, y + 2, w, 22, V, VE, 5) : bloc(290 - w, y + 2, w, 22, B, BL, 5)) + axe(436, y + 18, e[1]); });
      s += L(290, 342, 290, 472, I, 2);
      return s + axe(320, 492, 'Hémoglobine plus basse par dilution, créatinine plus basse aussi.', 'middle'); })()) };
})(window);
