/* Schémas du médicament. Mêmes règles que schemas.js, dont il reprend les outils. */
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

  G.SCHEMAS.statuts = { t: 'Quatre statuts, deux questions', s: svg(520, 'Comment le produit agit-il surtout, et que promet-il ? Médicament : il agit sur une cible du corps ou dit soigner une maladie. Dispositif médical : il agit de façon physique ou mécanique. Complément alimentaire : il complète les repas. Cosmétique : il nettoie ou protège la surface du corps. En cas de doute, la loi choisit le statut de médicament.',
    (function () { var s = boite(140, 14, 360, 40, 'Comment agit-il surtout, et que promet-il ?', I, '#fff') + L(320, 54, 320, 344, I, 2) + L(314, 164, 326, 164, I, 2) + L(314, 344, 326, 344, I, 2);
      function carte(x, y, c, f, t, l) { return bloc(x, y, 298, 164, c, f) + TC(c === JA ? '#7A5A12' : c, x + 70, y + 40, t) + l.map(function (u, i) { return axe(x + 18, y + 84 + i * 22 + (i > 1 ? 8 : 0), u); }).join(''); }
      s += carte(16, 82, JA, OR, 'Médicament', ['agit sur une cible du corps,', 'ou dit soigner une maladie', 'vaccin, pilule, DIU hormonal']);
      s += carte(326, 82, B, BL, 'Dispositif médical', ['agit de façon physique', 'ou mécanique', 'lunettes, prothèse, DIU au cuivre']);
      s += carte(16, 262, V, VE, 'Complément alimentaire', ['complète les repas,', 'n’a pas le droit de dire qu’il soigne', 'vitamines, minéraux, plantes']);
      s += carte(326, 262, R, RO, 'Cosmétique', ['nettoie, parfume ou protège', 'la surface du corps', 'shampooing, crème solaire']);
      // les quatre petites images : gélule, lunettes, pot, flacon
      s += '<g transform="rotate(-35 50 117)"><rect x="30" y="107" width="40" height="20" rx="10" fill="#fff" stroke="' + JA + '" stroke-width="2.4"/><path d="M50 107H40A10 10 0 0 0 40 127H50Z" fill="' + JA + '"/></g>';
      s += rond(349, 118, 9, B, '#fff', 2.6) + rond(375, 118, 9, B, '#fff', 2.6) + trait('M358 116Q362 112 366 116M340 115L335 108M384 115L389 108', B, 2.6);
      s += '<rect x="36" y="288" width="28" height="30" rx="5" fill="#fff" stroke="' + V + '" stroke-width="2.4"/><rect x="33" y="280" width="34" height="9" rx="3" fill="' + V + '"/>' + trait('M50 311C42 303 45 297 57 296C58 306 55 311 50 311', V, 2, V);
      s += '<rect x="348" y="292" width="26" height="28" rx="5" fill="#fff" stroke="' + R + '" stroke-width="2.4"/>' + L(361, 292, 361, 282, R, 2.6) + L(352, 281, 366, 281, R, 3.4);
      return s + bloc(16, 446, 608, 56, JA, '#fff') + axe(40, 480, 'Médicament ou autre statut ?') + fl(262, 474, 318, 474, JA) + T(334, 480, 'En cas de doute : médicament.'); })()) };

  G.SCHEMAS.parcours = { t: 'De la molécule au générique', s: svg(560, 'Huit étapes de haut en bas : essais précliniques, phase 1 (tolérance), phase 2 (dose), phase 3 (comparaison), autorisation de mise sur le marché, remboursement et prix, vente et phase 4, puis génériques. De la découverte à la pharmacie : 10 à 15 ans. Le brevet, déposé au début, dure 20 ans.',
    (function () { var s = '', E = [['Essais précliniques', 'cellules, puis animaux', BL, B], ['Phase 1', 'quelques dizaines de volontaires : tolérance', BL, B], ['Phase 2', 'une à quelques centaines de malades : dose', BL, B], ['Phase 3', 'jusqu’à des milliers de malades : comparaison', BL, B], ['AMM', 'qualité, sécurité, efficacité', OR, JA], ['SMR, ASMR, prix', 'remboursé ou non, et combien', OR, JA], ['Vente et phase 4', 'vie réelle : les effets rares', VE, V], ['Génériques', 'même substance, autres marques', '#fff', G2]];
      s += E.map(function (e, i) { var y = 20 + i * 62; return bloc(92, y, 434, 50, e[3], e[2]) + num(118, y + 25, i + 1, e[3] === JA ? '#9A7420' : e[3]) + T(142, y + 21, e[0]) + axe(142, y + 40, e[1]) + (i < 7 ? L(309, y + 50, 309, y + 62, G2, 2) : ''); }).join('');
      // à gauche, la durée jusqu'à la pharmacie ; à droite, le brevet
      s += trait('M72 22H58V378H72', I, 2.4) + '<text transform="translate(42 200) rotate(-90)" text-anchor="middle" class="leg">10 à 15 ans</text>';
      s += trait('M546 22H560V440H546', R, 2.4) + '<text transform="translate(584 231) rotate(90)" text-anchor="middle" class="leg" style="fill:' + R + '">brevet : 20 ans</text>';
      return s + axe(320, 540, 'Les étapes ne sont pas à l’échelle du temps.', 'middle'); })()) };

  /* la courbe dose-réponse : x en puissances de 10, m = effet maximal, d = décalage en puissances de 10 */
  function dose(x0, w, y0, h, a, b, m, d) { var p = [], n = 70, i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; p.push((x0 + w * i / n).toFixed(1) + ' ' + (y0 - h * m / (1 + Math.pow(10, d - x))).toFixed(1)); } return 'M' + p.join('L'); }
  G.SCHEMAS.dosereponse = { t: 'La courbe dose-réponse', s: svg(470, 'À gauche, une courbe en S : la hauteur du plateau est l’Emax, qui mesure l’efficacité. La concentration qui donne la moitié de cet effet est la CE50, qui mesure la puissance. À droite, trois courbes : l’agoniste seul ; avec un antagoniste compétitif, la courbe glisse à droite avec le même plateau ; avec un antagoniste non compétitif, le plateau baisse.',
    (function () { var s = T(170, 26, 'Lire la courbe', 'middle') + T(486, 26, 'Ajouter un antagoniste', 'middle'), y0 = 300, h = 210;
      [40, 356].forEach(function (x) { s += L(x, 52, x, y0, I, 2.4) + L(x, y0, x + 268, y0, I, 2.4); });
      s += '<text transform="translate(26 176) rotate(-90)" text-anchor="middle" class="axe">effet</text><text transform="translate(342 176) rotate(-90)" text-anchor="middle" class="axe">effet</text>';
      s += axe(308, 326, 'concentration (échelle logarithmique)', 'end') + axe(624, 326, 'concentration (échelle logarithmique)', 'end');
      s += suite(5, function (i) { return L(52.2 + i * 60.9, y0, 52.2 + i * 60.9, y0 + 6, I, 2); }) + suite(6, function (i) { return L(365.9 + i * 49.63, y0, 365.9 + i * 49.63, y0 + 6, I, 2); });
      s += L(40, y0 - h, 308, y0 - h, G2, 1.8, '6 6') + L(40, y0 - h / 2, 174, y0 - h / 2, G2, 1.8, '6 6') + L(174, y0 - h / 2, 174, y0, G2, 1.8, '6 6');
      s += trait(dose(40, 268, y0, h, -2.2, 2.2, 1, 0), B, 4) + rond(174, y0 - h / 2, 6, R, R);
      s += T(50, y0 - h - 10, 'Emax : efficacité') + axe(50, y0 - h / 2 - 9, 'moitié') + TC(R, 184, y0 - 14, 'CE50 : puissance');
      s += trait(dose(356, 268, y0, h, -2.2, 3.2, 1, 0), B, 4) + trait(dose(356, 268, y0, h, -2.2, 3.2, 1, 1), JA, 4) + trait(dose(356, 268, y0, h, -2.2, 3.2, 0.5, 0), R, 4);
      s += TC(B, 366, 132, 'seul') + L(404, 134, 474, 168, B, 1.6);
      s += L(20, 346, 620, 346, F, 2);
      s += rond(34, 374, 7, B, B) + T(52, 380, 'agoniste seul') + rond(34, 408, 7, JA, JA) + T(52, 414, 'avec un antagoniste compétitif') + axe(300, 414, 'glisse à droite, même plateau');
      return s + rond(34, 442, 7, R, R) + T(52, 448, 'avec un antagoniste non compétitif') + axe(330, 448, 'plateau plus bas'); })()) };

  G.SCHEMAS.concentration = { t: 'Prises régulières, puis arrêt', s: svg(430, 'La concentration dans le sang au fil du temps, compté en demi-vies. À chaque prise elle monte, puis redescend. Elle atteint un plateau après 5 demi-vies, dans la zone utile, sous la zone toxique. Après l’arrêt, il faut encore 5 demi-vies pour que le médicament ait presque disparu.',
    (function () { var x0 = 60, u = 46, y0 = 320, k = 62, s, p = [], c = 0, t, pas = 0.5, r = Math.pow(2, -0.05), i, j;
      function X(t) { return x0 + t * u; } function Y(c) { return y0 - c * k; }
      s = '<rect x="' + x0 + '" y="40" width="560" height="' + (Y(3.75) - 40).toFixed(1) + '" fill="' + RO + '"/><rect x="' + x0 + '" y="' + Y(3.75) + '" width="560" height="' + (1.65 * k).toFixed(1) + '" fill="' + VE + '"/>';
      s += L(x0, Y(3.75), 620, Y(3.75), R, 1.8, '7 5') + L(x0, Y(2.1), 620, Y(2.1), V, 1.8, '7 5') + TC(R, 612, 64, 'zone toxique', 'end') + TC(V, 612, Y(3.75) + 22, 'zone utile', 'end') + axe(612, Y(2.1) + 22, 'sans effet', 'end');
      for (i = 0; i < 24; i++) { if (i < 14) { c += 1; } for (j = 0; j <= 10; j++) { t = (i + j / 10) * pas; p.push(X(t).toFixed(1) + ' ' + Y(c * Math.pow(2, -j / 10 * pas)).toFixed(1)); } c *= Math.pow(2, -pas); }
      s += trait('M' + X(0) + ' ' + y0 + 'L' + p.join('L'), B, 3) + L(x0, 40, x0, y0, I, 2.4) + L(x0, y0, 620, y0, I, 2.4);
      s += suite(13, function (n) { return L(X(n), y0, X(n), y0 + 7, G2, 2) + axe(X(n), y0 + 25, String(n), 'middle'); }) + axe(340, y0 + 48, 'temps, en demi-vies', 'middle') + '<text transform="translate(36 180) rotate(-90)" text-anchor="middle" class="axe">concentration</text>';
      s += L(X(7), Y(3.95), X(7), y0, I, 2, '3 5') + T(X(7), Y(3.95) - 8, 'arrêt', 'middle');
      s += trait('M' + X(0) + ' 382V394H' + (X(5) - 2) + 'V382', B, 2.4) + T(X(2.5), 416, '5 demi-vies : plateau', 'middle');
      return s + trait('M' + (X(7) + 2) + ' 382V394H' + X(12) + 'V382', B, 2.4) + T(X(9.5), 416, '5 demi-vies : presque parti', 'middle'); })()) };

  G.SCHEMAS.voies = { t: 'Par où passe le médicament', s: svg(520, 'Six portes d’entrée vers la circulation générale. La veine : tout de suite, 100 %. Le muscle ou sous la peau, sous la langue et le patch : sans passer d’abord par le foie. Le rectum : une partie seulement évite le premier passage. La bouche : l’intestin, puis le foie, qui peut détruire une partie du médicament.',
    (function () { var s = bloc(462, 22, 162, 470, R, RO) + TC(R, 543, 230, 'circulation', 'middle') + TC(R, 543, 252, 'générale', 'middle') + axe(543, 284, 'le sang qui va', 'middle') + axe(543, 304, 'à tous les organes', 'middle');
      [['veine', 'tout de suite, 100 %'], ['muscle, sous la peau', 'le temps de rejoindre le sang'], ['sous la langue', 'en quelques minutes'], ['peau : patch', 'peu à peu, pendant des heures']].forEach(function (v, i) { var y = 22 + i * 66; s += boite(16, y, 180, 44, v[0], B, BL) + fl(200, y + 22, 456, y + 22, B) + axe(328, y + 14, v[1], 'middle'); });
      s += boite(16, 300, 180, 44, 'rectum', JA, OR) + fl(200, 322, 456, 322, JA) + axe(250, 314, 'une partie') + trait('M200 334C250 340 296 356 318 388', JA, 2.4, 'none', '6 5') + fl(312, 378, 320, 392, JA);
      s += boite(16, 400, 100, 60, 'bouche', G2, '#fff') + fl(118, 430, 146, 430, G2) + boite(150, 400, 104, 60, 'intestin', G2, '#fff') + fl(256, 430, 286, 430, G2) + bloc(290, 396, 112, 68, '#8A4B2A', '#F3E3D8') + T(346, 436, 'foie', 'middle') + fl(406, 430, 456, 430, G2);
      return s + axe(16, 494, 'Premier passage : le foie peut détruire une partie de la dose.'); })()) };

  G.SCHEMAS.interactions = { t: 'Quand un produit change une enzyme, à dose égale', s: svg(480, 'Trois situations, à dose égale. Normal : trois enzymes actives, la concentration du médicament est dans la zone utile. Avec un inhibiteur comme le pamplemousse : deux enzymes sur trois sont bloquées, la concentration devient trop forte. Avec un inducteur comme la rifampicine ou le millepertuis : il y a plus d’enzymes, la concentration devient trop faible.',
    (function () { var s = '', X = [20, 228, 436], K = [['normal', 'le bon niveau', V, 3, 0, 92], ['inhibiteur', 'trop : surdosage', R, 3, 2, 148], ['inducteur', 'trop peu : sans effet', JA, 6, 0, 36]];
      K.forEach(function (k, i) { var x = X[i], c = k[2] === JA ? '#7A5A12' : k[2];
        s += T(x + 92, 26, i ? 'avec un ' + k[0] : 'sans interaction', 'middle') + axe(x + 92, 48, ['aucun autre produit', 'pamplemousse', 'rifampicine, millepertuis'][i], 'middle');
        // le niveau du médicament dans le sang
        s += '<rect x="' + (x + 22) + '" y="' + (240 - k[5]) + '" width="140" height="' + k[5] + '" fill="' + (k[2] === JA ? OR : k[2] === R ? '#F3B7AB' : '#BFE0CD') + '"/>' + trait('M' + (x + 22) + ' 72V240H' + (x + 162) + 'V72', I, 2.6) + L(x + 14, 118, x + 170, 118, R, 1.8, '6 5') + L(x + 14, 184, x + 170, 184, V, 1.8, '6 5');
        s += fl(x + 92, 246, x + 92, 280, G2);
        s += suite(k[3], function (n) { var cx = x + 92 + ((n % 3) - 1) * 44, cy = 308 + Math.floor(n / 3) * 42, b = n < k[4]; return rond(cx, cy, 16, b ? G2 : B, b ? '#E3E6EF' : BL, 2.4) + (b ? L(cx - 9, cy - 9, cx + 9, cy + 9, R, 3) + L(cx + 9, cy - 9, cx - 9, cy + 9, R, 3) : ''); });
        s += TC(c, x + 92, 408, k[1], 'middle'); });
      return s + L(20, 430, 620, 430, F, 2) + L(24, 456, 52, 456, R, 1.8, '6 5') + axe(62, 461, 'seuil toxique') + L(196, 456, 224, 456, V, 1.8, '6 5') + axe(234, 461, 'seuil utile') + rond(362, 456, 9, B, BL, 2.4) + axe(380, 461, 'enzyme qui détruit le médicament'); })()) };
})(window);
