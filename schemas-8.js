/* Schémas de la chimie. Mêmes règles que schemas.js, dont il reprend les outils. */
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


  /* une liaison qui vient vers toi (coin plein) ou qui s'éloigne (traits) */
  function coin(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), dx = 5.5 * Math.sin(a), dy = -5.5 * Math.cos(a); return '<path d="M' + x1 + ' ' + y1 + 'L' + (x2 + dx).toFixed(1) + ' ' + (y2 + dy).toFixed(1) + 'L' + (x2 - dx).toFixed(1) + ' ' + (y2 - dy).toFixed(1) + 'Z" fill="' + (c || I) + '"/>'; }
  function loin(x1, y1, x2, y2, c) { return suite(6, function (i) { var t = .3 + i * .13, a = Math.atan2(y2 - y1, x2 - x1), w = 1.5 + i * .8, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; return L((x + w * Math.sin(a)).toFixed(1), (y - w * Math.cos(a)).toFixed(1), (x - w * Math.sin(a)).toFixed(1), (y + w * Math.cos(a)).toFixed(1), c || I, 2); }); }
  function atm(x, y, t, c, f, r) { return rond(x, y, r || 16, c, f, 2.4) + '<text x="' + x + '" y="' + (y + 5.5) + '" text-anchor="middle" class="base">' + t + '</text>'; }

  G.SCHEMAS.atome = { t: 'Remplir les cases, lire le tableau', s: svg(486, 'En haut, les cases de l’oxygène : une paire en 1s, une paire en 2s, puis en 2p une paire et deux électrons célibataires. En bas, le tableau périodique et ses blocs s, p, d et f. L’électronégativité augmente vers la droite et vers le haut, le rayon vers la gauche et vers le bas.',
    (function () { var s = T(20, 26, 'Oxygène, Z = 8 : 1s² 2s² 2p⁴');
      function caisse(x, n) { return '<rect x="' + x + '" y="46" width="42" height="42" fill="#fff" stroke="' + I + '" stroke-width="2.4"/>' + fl(x + (n > 1 ? 14 : 21), 80, x + (n > 1 ? 14 : 21), 54, B) + (n > 1 ? fl(x + 28, 54, x + 28, 80, R) : ''); }
      s += caisse(20, 2) + caisse(96, 2) + caisse(172, 2) + caisse(214, 1) + caisse(256, 1) + axe(41, 110, '1s', 'middle') + axe(117, 110, '2s', 'middle') + axe(235, 110, '2p', 'middle');
      s += T(330, 56, 'Klechkowski') + axe(421, 56, ': le moins d’énergie d’abord') + T(330, 82, 'Pauli') + axe(366, 82, ': deux au plus, spins opposés') + T(330, 108, 'Hund') + axe(371, 108, ': un par case, puis les paires');
      s += L(12, 128, 628, 128, F, 2, '5 6');
      var X = 44, Y = 166, W = 27, H = 26, sym = { '1-1': 'H', '1-18': 'He', '2-14': 'C', '2-15': 'N', '2-16': 'O', '2-17': 'F', '2-18': 'Ne', '3-1': 'Na', '3-2': 'Mg', '3-15': 'P', '3-16': 'S', '3-17': 'Cl', '3-18': 'Ar', '4-1': 'K', '4-2': 'Ca', '4-6': 'Cr', '4-8': 'Fe', '4-11': 'Cu', '4-12': 'Zn', '4-17': 'Br', '5-17': 'I' };
      function cel(l, c, f, y) { var t = sym[l + '-' + c], x = X + (c - 1) * W; return '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" fill="' + f + '" stroke="#AEB7D4" stroke-width="1.2"/>' + (t ? '<text x="' + (x + W / 2) + '" y="' + (y + 18) + '" text-anchor="middle" style="font-size:13px">' + t + '</text>' : ''); }
      suite(7, function (l) { suite(18, function (c) { var L1 = l + 1, C = c + 1, f = ''; if (C <= 2 && !(L1 === 1 && C === 2)) f = BL; else if (C === 18 && L1 === 1) f = BL; else if (C >= 13 && L1 > 1) f = OR; else if (C >= 3 && C <= 12 && L1 > 3) f = VE; if (f) s += cel(L1, C, f, Y + l * H); return ''; }); return ''; });
      suite(2, function (l) { suite(14, function (c) { s += cel(8 + l, c + 4, RO, Y + 7 * H + 12 + l * H); return ''; }); return ''; });
      s += T(238, 184, 'électronégativité', 'middle') + fl(116, 200, 354, 200, R) + fl(548, 344, 548, 172, R) + T(320, 440, 'rayon de l’atome', 'middle') + fl(524, 456, 116, 456, V) + fl(26, 172, 26, 344, V);
      [['s', BL], ['p', OR], ['d', VE], ['f', RO]].forEach(function (e, i) { var y = 180 + i * 38; s += '<rect x="570" y="' + y + '" width="26" height="24" fill="' + e[1] + '" stroke="#AEB7D4" stroke-width="1.4"/>' + T(606, y + 18, e[0]); });
      return s + axe(320, 480, 'Même colonne : même nombre d’électrons de valence, en général.', 'middle'); })()) };

  G.SCHEMAS.geometrie = { t: 'Quatre formes à connaître', s: svg(512, 'Méthane CH₄ : quatre liaisons, un tétraèdre, 109,5 degrés. Ammoniac NH₃ : trois liaisons et un doublet, une pyramide, 107 degrés. Eau H₂O : deux liaisons et deux doublets, une forme coudée, 104,5 degrés. Dioxyde de carbone CO₂ : deux doubles liaisons en ligne, 180 degrés.',
    (function () { var s = '';
      function dbl(x, y, a) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="10" ry="19" transform="rotate(' + a + ' ' + x + ' ' + y + ')" fill="' + OR + '" stroke="' + JA + '" stroke-width="2.4"/><circle cx="' + x + '" cy="' + (y - 5) + '" r="2.6" fill="' + I + '"/><circle cx="' + x + '" cy="' + (y + 5) + '" r="2.6" fill="' + I + '"/>'; }
      function cadre(i, n, f, v, a) { var x = 8 + (i % 2) * 316, y = 8 + (i > 1 ? 222 : 0); s += bloc(x, y, 308, 212, F, i === 0 || i === 3 ? '#F9FAFE' : '#fff', 14) + T(x + 154, y + 26, n, 'middle') + axe(x + 154, y + 178, v, 'middle') + T(x + 146, y + 202, f, 'end') + TC(R, x + 162, y + 202, a); return [x + 154, y + 96]; }
      var p = cadre(0, 'méthane, CH₄', 'tétraèdre', '4 liaisons, aucun doublet non liant', '109,5°');
      s += L(p[0], p[1], p[0], p[1] - 40, I, 3) + L(p[0], p[1], p[0] - 50, p[1] + 26, I, 3) + coin(p[0], p[1], p[0] + 16, p[1] + 48) + loin(p[0], p[1], p[0] + 54, p[1] + 18) + atm(p[0], p[1] - 44, 'H', G2, '#fff', 13) + atm(p[0] - 54, p[1] + 28, 'H', G2, '#fff', 13) + atm(p[0] + 18, p[1] + 52, 'H', G2, '#fff', 13) + atm(p[0] + 60, p[1] + 20, 'H', G2, '#fff', 13) + atm(p[0], p[1], 'C', I, BL, 17);
      p = cadre(1, 'ammoniac, NH₃', 'pyramide', '3 liaisons, 1 doublet non liant', '107°');
      s += dbl(p[0], p[1] - 34, 0) + L(p[0], p[1], p[0] - 50, p[1] + 28, I, 3) + coin(p[0], p[1], p[0] + 12, p[1] + 48) + loin(p[0], p[1], p[0] + 52, p[1] + 22) + atm(p[0] - 54, p[1] + 30, 'H', G2, '#fff', 13) + atm(p[0] + 14, p[1] + 52, 'H', G2, '#fff', 13) + atm(p[0] + 58, p[1] + 25, 'H', G2, '#fff', 13) + atm(p[0], p[1], 'N', B, BL, 17);
      p = cadre(2, 'eau, H₂O', 'coudée', '2 liaisons, 2 doublets non liants', '104,5°');
      s += dbl(p[0] - 20, p[1] - 24, -38) + dbl(p[0] + 20, p[1] - 24, 38) + L(p[0], p[1], p[0] - 47, p[1] + 37, I, 3) + L(p[0], p[1], p[0] + 47, p[1] + 37, I, 3) + trait('M' + (p[0] - 24) + ' ' + (p[1] + 19) + 'A30 30 0 0 0 ' + (p[0] + 24) + ' ' + (p[1] + 19), R, 2.4) + atm(p[0] - 51, p[1] + 40, 'H', G2, '#fff', 13) + atm(p[0] + 51, p[1] + 40, 'H', G2, '#fff', 13) + atm(p[0], p[1], 'O', R, RO, 17);
      p = cadre(3, 'dioxyde de carbone, CO₂', 'linéaire', '2 voisins, aucun doublet sur C', '180°');
      s += [-1, 1].map(function (k) { return L(p[0], p[1] - 4, p[0] + k * 74, p[1] - 4, I, 3) + L(p[0], p[1] + 4, p[0] + k * 74, p[1] + 4, I, 3) + atm(p[0] + k * 78, p[1], 'O', R, RO, 17); }).join('') + atm(p[0], p[1], 'C', I, BL, 17) + fl(p[0] - 26, p[1] + 34, p[0] - 74, p[1] + 34, R) + fl(p[0] + 26, p[1] + 34, p[0] + 74, p[1] + 34, R) + axe(p[0], p[1] + 58, 'les deux effets s’annulent', 'middle');
      s += coin(16, 492, 56, 492) + axe(66, 498, 'trait épais : vers l’avant') + loin(330, 492, 370, 492) + axe(380, 498, 'hachures : vers l’arrière');
      return s + dbl(24, 462, 90) + T(52, 468, 'doublet non liant') + axe(178, 468, ': il prend de la place et resserre les angles.'); })()) };

  G.SCHEMAS.spontane = { t: 'La réaction peut-elle se faire seule ?', s: svg(452, 'Un tableau à quatre cases. ΔH négatif et ΔS positif : spontanée à toute température. ΔH négatif et ΔS négatif : spontanée à basse température. ΔH positif et ΔS positif : spontanée à haute température. ΔH positif et ΔS négatif : jamais spontanée.',
    (function () { var s = bloc(150, 10, 340, 46, B, BL, 12) + '<text x="320" y="40" text-anchor="middle" style="font-size:19px;font-weight:700">ΔG = ΔH − T × ΔS</text>';
      s += T(264, 86, 'ΔS &gt; 0', 'middle') + axe(264, 106, 'le désordre augmente', 'middle') + T(508, 86, 'ΔS &lt; 0', 'middle') + axe(508, 106, 'le désordre diminue', 'middle');
      s += T(12, 176, 'ΔH &lt; 0') + axe(12, 196, 'libère de') + axe(12, 214, 'la chaleur') + T(12, 306, 'ΔH &gt; 0') + axe(12, 326, 'absorbe de') + axe(12, 344, 'la chaleur');
      [[148, 122, V, VE, 'toujours spontanée', 'à toute température', 'le glucose brûle'], [392, 122, JA, OR, 'spontanée', 'à basse température', 'l’eau gèle'], [148, 252, JA, OR, 'spontanée', 'à haute température', 'la glace fond'], [392, 252, R, RO, 'jamais spontanée', 'il faut apporter de l’énergie', 'refaire le glucose']].forEach(function (e) { s += bloc(e[0], e[1], 236, 118, e[2], e[3]) + T(e[0] + 118, e[1] + 36, e[4], 'middle') + T(e[0] + 118, e[1] + 60, e[5], 'middle') + axe(e[0] + 118, e[1] + 94, e[6], 'middle'); });
      return s + axe(320, 402, 'Cases jaunes : le signe change à T = ΔH ÷ ΔS, en kelvins.', 'middle') + T(320, 434, 'ΔG &lt; 0 dit que c’est possible, pas que c’est rapide.', 'middle'); })()) };

  G.SCHEMAS.vitesse = { t: 'La demi-vie et la barrière', s: svg(484, 'À gauche, une réaction d’ordre 1 : la quantité est divisée par deux à chaque demi-vie. À droite, le profil d’énergie : avec un catalyseur, la barrière est plus basse, mais le départ et l’arrivée ne changent pas. En bas, la demi-vie selon l’ordre 0, 1 ou 2.',
    (function () { var s = T(12, 24, 'Ordre 1') + T(338, 24, 'Le catalyseur'), i, d = '';
      s += fl(64, 256, 64, 40, I) + fl(64, 256, 312, 256, I) + axe(312, 296, 'temps', 'end');
      for (i = 0; i <= 60; i++) d += (i ? 'L' : 'M') + (64 + i * 3.8).toFixed(1) + ' ' + (256 - 188 * Math.pow(.5, i * 3.8 / 72)).toFixed(1);
      [[1, '100 %'], [.5, '50 %'], [.25, '25 %'], [.125, '12,5 %']].forEach(function (e, k) { var x = 64 + k * 72, y = 256 - 188 * e[0]; s += (k ? L(64, y, x, y, '#AEB7D4', 1.6, '4 4') + L(x, y, x, 256, '#AEB7D4', 1.6, '4 4') : '') + axe(56, y + 5, e[1], 'end') + (k ? T(x, 276, (k > 1 ? k + ' ' : '') + 't½', 'middle') : ''); });
      s += trait(d, B, 3.4) + [0, 1, 2, 3].map(function (k) { return rond(64 + k * 72, 256 - 188 * Math.pow(.5, k), 5, B, '#fff', 2.6); }).join('');
      s += fl(352, 256, 352, 40, I) + fl(352, 256, 628, 256, I) + axe(362, 50, 'énergie') + axe(628, 278, 'avancée de la réaction', 'end');
      s += trait('M364 186H404C450 186 448 74 488 74S530 224 572 224H616', R, 3.4) + trait('M404 186C452 186 452 126 488 126S526 224 572 224', V, 3.4, 'none', '7 5') + L(488, 186, 404, 186, '#AEB7D4', 1.6, '4 4') + fl(488, 184, 488, 132, V) + TC(R, 512, 78, 'sans') + TC(V, 494, 172, 'Ea') + T(364, 178, 'réactifs') + T(616, 246, 'produits', 'end') + TC(V, 424, 122, 'avec', 'end');
      s += L(12, 310, 628, 310, F, 2, '5 6') + axe(320, 334, 'La demi-vie, t½, selon l’ordre', 'middle');
      [['ordre 0', '[A]₀ ÷ (2k)', 'elle raccourcit'], ['ordre 1', '0,693 ÷ k', 'toujours la même'], ['ordre 2', '1 ÷ (k × [A]₀)', 'elle s’allonge']].forEach(function (e, i) { var x = 12 + i * 212; s += bloc(x, 346, 192, 90, i === 1 ? B : F, i === 1 ? BL : '#F9FAFE') + axe(x + 96, 370, e[0], 'middle') + T(x + 96, 396, e[1], 'middle') + axe(x + 96, 422, e[2], 'middle'); });
      return s + axe(320, 466, 'Le catalyseur ne change ni ΔG, ni K : l’équilibre arrive plus tôt.', 'middle'); })()) };

  G.SCHEMAS.titrage = { t: 'Doser un acide faible par une base forte', s: svg(488, 'Une courbe : le pH part de 2,9, monte doucement, passe par 4,8 à la demi-équivalence, saute à l’équivalence vers 8,7, puis tend vers 12,5. Quatre verres montrent ce qu’il y a en solution : AH, puis AH et A⁻ à parts égales, puis A⁻ seul, puis A⁻ et HO⁻ en trop.',
    (function () { var x0 = 58, y0 = 300, kx = 13.4, ky = 19.6, s = '', d = '', v;
      /* vraie courbe : acide de pKa 4,8 à 0,1 mol/L, 20 mL, dosé par une base forte à 0,1 mol/L */
      function pH(V) { var a = 0, b = 14, k, m, h, na = .1 * V / (20 + V), ca = .1 * 20 / (20 + V), K = Math.pow(10, -4.8); for (k = 0; k < 50; k++) { m = (a + b) / 2; h = Math.pow(10, -m); if (na + h - ca * K / (K + h) - 1e-14 / h > 0) a = m; else b = m; } return m; }
      function X(V) { return x0 + V * kx; } function Y(p) { return y0 - p * ky; }
      s += '<rect x="' + X(2) + '" y="' + Y(5.8) + '" width="' + 16 * kx + '" height="' + 2 * ky + '" fill="' + VE + '"/>';
      for (v = 0; v <= 40; v += (v > 19 && v < 21 ? .05 : .5)) d += (d ? 'L' : 'M') + X(v).toFixed(1) + ' ' + Y(pH(v)).toFixed(1);
      s += fl(x0, y0, x0, 14, I) + fl(x0, y0, 616, y0, I) + axe(68, 26, 'pH') + axe(616, y0 + 22, 'base versée', 'end');
      [2, 4, 7, 10, 12].forEach(function (p) { s += L(x0 - 5, Y(p), x0, Y(p), I, 2) + axe(x0 - 10, Y(p) + 5, String(p), 'end'); });
      s += L(x0, Y(7), 600, Y(7), '#AEB7D4', 1.6, '4 4') + trait(d, B, 3.4);
      s += L(X(10), Y(4.8), X(10), y0, '#AEB7D4', 1.6, '4 4') + L(X(20), Y(pH(20)), X(20), y0, '#AEB7D4', 1.6, '4 4') + rond(X(10), Y(pH(10)), 6, V, '#fff', 2.8) + rond(X(20), Y(pH(20)), 6, R, '#fff', 2.8);
      s += TC(V, X(10), Y(6.2), 'demi-équivalence : pH = pKa', 'middle') + axe(X(10), Y(2.6), 'zone tampon', 'middle') + TC(R, X(21) + 4, Y(8.4), 'équivalence : au-dessus de 7') + axe(X(29), Y(11.2), 'base en trop', 'middle') + axe(X(10), y0 + 22, '½ volume', 'middle') + axe(X(20), y0 + 22, 'volume', 'middle');
      s += L(12, 340, 628, 340, F, 2, '5 6') + axe(320, 364, 'Ce qu’il y a dans le verre', 'middle');
      [['au départ', 'AH', B], ['demi-équivalence', 'AH = A⁻', V], ['équivalence', 'A⁻', R], ['après', 'A⁻ et HO⁻', G2]].forEach(function (e, i) { var x = 12 + i * 156; s += bloc(x, 376, 148, 66, e[2], '#fff') + axe(x + 74, 400, e[0], 'middle') + T(x + 74, 427, e[1], 'middle'); });
      return s + axe(320, 472, 'Acide fort et base forte : l’équivalence est à pH 7.', 'middle'); })()) };

  G.SCHEMAS.pile = { t: 'La pile zinc et cuivre', s: svg(490, 'Deux verres reliés par un pont salin. À gauche, le zinc perd des électrons : c’est l’anode, borne moins. Les électrons passent par le fil vers le cuivre. À droite, les ions Cu²⁺ gagnent des électrons : c’est la cathode, borne plus. Tension : 1,10 volt. En bas, l’échelle des potentiels, du zinc à l’oxygène.',
    (function () { var s = '';
      function verre(x, f, c) { return trait('M' + (x + 3) + ' 172H' + (x + 167) + 'V262Q' + (x + 167) + ' 277 ' + (x + 152) + ' 277H' + (x + 18) + 'Q' + (x + 3) + ' 277 ' + (x + 3) + ' 262Z', f, 0, f) + trait('M' + x + ' 140V264Q' + x + ' 280 ' + (x + 16) + ' 280H' + (x + 154) + 'Q' + (x + 170) + ' 280 ' + (x + 170) + ' 264V140', c, 2.8); }
      s += verre(90, '#EEF0F6', I) + verre(380, BL, I);
      s += '<rect x="126" y="100" width="22" height="146" rx="4" fill="#C9CEDD" stroke="' + I + '" stroke-width="2.4"/><rect x="492" y="100" width="22" height="146" rx="4" fill="#E3A277" stroke="' + I + '" stroke-width="2.4"/>';
      s += trait('M137 100V46H284', I, 2.6) + trait('M356 46H503V100', I, 2.6) + bloc(284, 26, 72, 40, V, VE) + T(320, 52, '1,10 V', 'middle') + fl(176, 34, 256, 34, B) + fl(384, 34, 464, 34, B) + TC(B, 216, 24, 'e⁻', 'middle') + TC(B, 424, 24, 'e⁻', 'middle');
      s += trait('M216 236V128Q216 104 240 104H400Q424 104 424 128V236', JA, 22) + trait('M216 236V128Q216 104 240 104H400Q424 104 424 128V236', OR, 17) + T(320, 110, 'pont salin', 'middle');
      s += axe(137, 268, 'Zn', 'middle') + axe(503, 268, 'Cu', 'middle') + T(178, 214, 'Zn²⁺', 'middle') + T(464, 214, 'Cu²⁺', 'middle');
      s += T(12, 100, 'anode') + axe(12, 120, 'borne −') + T(628, 100, 'cathode', 'end') + axe(628, 120, 'borne +', 'end');
      s += T(175, 306, 'oxydation', 'middle') + axe(175, 328, 'Zn → Zn²⁺ + 2 e⁻', 'middle') + T(465, 306, 'réduction', 'middle') + axe(465, 328, 'Cu²⁺ + 2 e⁻ → Cu', 'middle');
      s += L(12, 348, 628, 348, F, 2, '5 6') + axe(12, 374, 'E° en volts : l’oxydant est de plus en plus fort vers la droite');
      function X(e) { return 70 + (e + .76) * 252; }
      s += fl(24, 418, 626, 418, I);
      [[-.76, '−0,76', 'Zn²⁺/Zn', B], [0, '0', 'H⁺/H₂', G2], [.34, '+0,34', 'Cu²⁺/Cu', R], [.77, '+0,77', 'Fe³⁺/Fe²⁺', G2], [1.23, '+1,23', 'O₂/H₂O', G2]].forEach(function (e) { var x = X(e[0]); s += rond(x, 418, 6, e[3], '#fff', 2.8) + axe(x, 404, e[1], 'middle') + T(x, 444, e[2], 'middle'); });
      return s + axe(320, 478, 'Cu²⁺ est plus à droite que Zn²⁺ : il prend les électrons du zinc.', 'middle'); })()) };

  G.SCHEMAS.isomeres = { t: 'Trier les isomères en deux questions', s: svg(500, 'Même formule brute. Première question : les atomes sont-ils reliés dans le même ordre ? Non : isomères de constitution, de chaîne, de position ou de fonction. Oui : stéréo-isomères. Deuxième question : sont-ils des images en miroir ? Oui : énantiomères, R et S. Non : diastéréo-isomères, comme Z et E.',
    (function () { var s = bloc(200, 8, 240, 38, B, BL) + T(320, 33, 'même formule brute', 'middle') + axe(320, 74, 'Atomes reliés dans le même ordre ?', 'middle');
      s += fl(186, 82, 140, 104, I) + fl(454, 82, 500, 104, I) + TC(R, 146, 88, 'non', 'end') + TC(V, 494, 88, 'oui');
      s += bloc(8, 110, 262, 382, F, '#F9FAFE', 14) + T(139, 136, 'de constitution', 'middle') + bloc(282, 110, 350, 38, B, BL) + T(457, 135, 'stéréo-isomères', 'middle');
      /* trois paires dessinées en traits */
      function z(x, y, n, a) { var d = 'M' + x + ' ' + y, i; for (i = 1; i < n; i++) d += 'L' + (x + i * 20) + ' ' + (y + (i % 2 ? -12 : 0)); return trait(d, I, 2.6) + (a || ''); }
      s += axe(24, 170, 'chaîne') + z(36, 206, 4) + trait('M168 206L188 194L208 206M188 194V172', I, 2.6);
      s += axe(24, 256, 'position') + z(36, 296, 3) + L(76, 296, 96, 284, I, 2.6) + T(100, 288, 'OH', 'start', 'base') + trait('M168 296L188 284L208 296M188 284V268', I, 2.6) + T(188, 262, 'OH', 'middle', 'base');
      s += axe(24, 346, 'fonction') + z(36, 390, 3) + L(76, 390, 96, 378, I, 2.6) + L(78, 394, 98, 382, I, 2.6) + T(101, 384, 'O', 'start', 'base') + trait('M168 390L188 378L208 390', I, 2.6) + L(185, 378, 185, 358, I, 2.6) + L(191, 378, 191, 358, I, 2.6) + T(188, 352, 'O', 'middle', 'base');
      s += axe(139, 424, 'C₄H₁₀, C₃H₈O, C₃H₆O :', 'middle') + axe(139, 444, 'deux molécules différentes', 'middle') + axe(139, 464, 'à chaque fois', 'middle');
      s += axe(457, 174, 'Images en miroir ?', 'middle') + fl(400, 182, 370, 200, I) + fl(514, 182, 544, 200, I) + TC(V, 366, 184, 'oui', 'end') + TC(R, 548, 184, 'non');
      s += bloc(282, 206, 170, 286, F, '#fff', 14) + T(367, 232, 'énantiomères', 'middle') + bloc(462, 206, 170, 286, F, '#fff', 14) + T(547, 232, 'diastéréo-isomères', 'middle');
      function bn(x, y, n, c, f) { return rond(x, y, 10, c, f) + '<text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" style="font-size:13px;font-weight:700;fill:' + (n < 3 ? '#fff' : I) + '">' + n + '</text>'; }
      function tet(x, y, k) { return L(x, y, x, y - 34, I, 3) + L(x, y, x - k * 27, y + 16, I, 3) + coin(x, y, x + k * 8, y + 32) + loin(x, y, x + k * 27, y + 12) + bn(x, y - 39, 1, B, B) + bn(x - k * 28, y + 18, 2, R, R) + bn(x + k * 9, y + 38, 3, JA, OR) + bn(x + k * 28, y + 14, 4, G2, '#fff') + rond(x, y, 5, I, I); }
      s += tet(324, 316, 1) + tet(410, 316, -1) + L(367, 258, 367, 376, G2, 2, '6 5') + T(324, 398, 'S', 'middle') + T(410, 398, 'R', 'middle') + axe(367, 426, '4 est à l’arrière', 'middle') + axe(367, 456, 'à parts égales :', 'middle') + T(367, 478, 'racémique', 'middle');
      function dz(x, y, e) { return L(x - 16, y - 4, x + 16, y - 4, I, 3) + L(x - 16, y + 3, x + 16, y + 3, I, 3) + L(x - 16, y, x - 32, y - 22, I, 3) + rond(x - 34, y - 26, 9, B, B) + L(x + 16, y, x + 32, y + (e ? 22 : -22), I, 3) + rond(x + 34, y + (e ? 26 : -26), 9, R, R); }
      s += dz(547, 294, 0) + T(547, 332, 'Z : même côté', 'middle') + dz(547, 376, 1) + T(547, 430, 'E : de part et d’autre', 'middle') + axe(547, 460, 'ou au moins deux', 'middle') + axe(547, 480, 'C asymétriques', 'middle');
      return s; })()) };

  G.SCHEMAS.substitution = { t: 'Deux façons de remplacer un groupe', s: svg(492, 'SN2 : le nucléophile arrive par l’arrière pendant que le groupe partant s’en va, et le carbone se retourne comme un parapluie. SN1 : le groupe part d’abord, laisse un carbocation plat, et le nucléophile arrive des deux côtés : on obtient un mélange de R et de S.',
    (function () { var s = '', y = 106;
      /* carbone et ses trois groupes, tournés vers la gauche (k = 1) ou vers la droite (k = -1) */
      function c3(x, y, k) { return L(x, y, x - k * 22, y - 34, I, 3) + coin(x, y, x - k * 34, y + 18) + loin(x, y, x - k * 12, y + 38) + rond(x - k * 24, y - 38, 8, B, B) + rond(x - k * 39, y + 20, 8, JA, JA) + rond(x - k * 13, y + 43, 8, G2, '#fff') + atm(x, y, 'C', I, '#fff', 13); }
      s += bloc(8, 8, 624, 212, F, '#F9FAFE', 14) + num(32, 34, 1, B) + T(52, 40, 'SN2 : tout en une étape');
      s += T(34, y + 6, 'HO⁻', 'middle', 'base') + fl(56, y, 80, y, R) + c3(140, y, 1) + L(153, y, 184, y, I, 3) + T(196, y + 6, 'Br', 'middle', 'base') + trait('M168 ' + (y - 10) + 'Q184 ' + (y - 34) + ' 200 ' + (y - 16), R, 2.4) + fl(196, y - 22, 201, y - 14, R);
      s += fl(222, y, 250, y, I) + T(276, y + 6, 'HO', 'middle', 'base') + L(292, y, 322, y, R, 2.6, '5 4') + L(336, y, 336, y - 36, I, 3) + coin(336, y, 328, y + 38) + loin(336, y, 350, y + 34) + rond(336, y - 42, 8, B, B) + rond(327, y + 43, 8, JA, JA) + rond(352, y + 39, 8, G2, '#fff') + atm(336, y, 'C', I, '#fff', 13) + L(349, y, 380, y, R, 2.6, '5 4') + T(394, y + 6, 'Br', 'middle', 'base');
      s += fl(414, y, 442, y, I) + T(466, y + 6, 'HO', 'middle', 'base') + L(482, y, 508, y, I, 3) + c3(520, y, -1) + T(598, y + 6, 'Br⁻', 'middle', 'base');
      s += axe(130, 184, 'l’attaque vient', 'middle') + axe(130, 204, 'de l’arrière', 'middle') + axe(336, 184, 'un instant,', 'middle') + axe(336, 204, 'cinq voisins', 'middle') + T(520, 184, 'carbone retourné', 'middle') + axe(520, 204, 'configuration inversée', 'middle');
      var z = 326;
      s += bloc(8, 230, 624, 222, F, '#fff', 14) + num(32, 256, 2, V) + T(52, 262, 'SN1 : le groupe part d’abord');
      s += c3(76, z, 1) + L(89, z, 118, z, I, 3) + T(131, z + 6, 'Br', 'middle', 'base') + fl(156, z, 196, z, I) + axe(176, z - 14, 'lent', 'middle');
      s += L(256, z, 256, z - 36, I, 3) + coin(256, z, 248, z + 38) + loin(256, z, 270, z + 34) + rond(256, z - 42, 8, B, B) + rond(247, z + 43, 8, JA, JA) + rond(272, z + 39, 8, G2, '#fff') + atm(256, z, 'C⁺', R, RO, 15) + fl(212, z, 236, z, R) + fl(300, z, 276, z, R);
      s += T(318, z + 6, 'HO⁻', 'middle', 'base') + fl(344, z, 380, z, I) + axe(362, z - 14, 'rapide', 'middle');
      s += c3(440, z, 1) + L(453, z, 471, z, I, 3) + T(484, z + 6, 'OH', 'middle', 'base') + T(510, z + 7, '+', 'middle', 'base') + T(533, z + 6, 'HO', 'middle', 'base') + L(546, z, 562, z, I, 3) + c3(574, z, -1);
      s += axe(96, 414, 'carbone tertiaire', 'middle') + T(256, 414, 'carbocation plat', 'middle') + axe(256, 436, 'attaqué des deux côtés', 'middle') + T(520, 414, 'mélange de R et de S', 'middle') + axe(520, 436, 'à parts presque égales', 'middle');
      return s + T(12, 480, 'SN2') + axe(48, 480, ': vitesse = k × [R-Br] × [HO⁻]') + T(360, 480, 'SN1') + axe(394, 480, ': vitesse = k × [R-Br]'); })()) };
})(window);
