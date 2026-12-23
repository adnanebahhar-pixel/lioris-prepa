/* Schémas dessinés pour l'app. Les textes de classe « leg » se masquent pour s'entraîner à légender. */
(function (G) {
  'use strict';
  var I = '#17203A', B = '#1D3BB8', R = '#C8452F', F = '#D5DBEC', V = '#1F6B4A';
  function T(x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" class="' + (c || 'leg') + '">' + t + '</text>'; }
  function L(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || I) + '" stroke-width="' + (w || 1.3) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; }
  function fl(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), k = 8; return L(x1, y1, x2, y2, c, 2) + '<path d="M' + (x2 - k * Math.cos(a - .5)).toFixed(1) + ' ' + (y2 - k * Math.sin(a - .5)).toFixed(1) + 'L' + x2 + ' ' + y2 + 'L' + (x2 - k * Math.cos(a + .5)).toFixed(1) + ' ' + (y2 - k * Math.sin(a + .5)).toFixed(1) + '" fill="none" stroke="' + (c || I) + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function svg(h, alt, s) { return '<svg class="schema" viewBox="0 0 640 ' + h + '" role="img" aria-label="' + alt + '">' + s + '</svg>'; }
  function mito(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><ellipse rx="34" ry="16" fill="#FCEBE7" stroke="' + R + '" stroke-width="2"/><path d="M-24 3q4-14 8 0t8 0t8 0t8 0t8 0t8 0" fill="none" stroke="' + R + '" stroke-width="1.6"/></g>'; }
  /* un chromosome : n chromatides, couleur */
  function chr(x, y, n, c, t) { t = t || 17; return n === 1 ? L(x, y - t, x, y + t, c, 6) + '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="#fff" stroke="' + c + '" stroke-width="2"/>' : '<path d="M' + (x - 7) + ' ' + (y - t) + 'Q' + (x + 4) + ' ' + y + ' ' + (x - 7) + ' ' + (y + t) + 'M' + (x + 7) + ' ' + (y - t) + 'Q' + (x - 4) + ' ' + y + ' ' + (x + 7) + ' ' + (y + t) + '" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="3.4" fill="#fff" stroke="' + c + '" stroke-width="2"/>'; }
  function cel(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#FFFEF9" stroke="' + I + '" stroke-width="2"/>'; }

  G.SCH = { T: T, L: L, fl: fl, svg: svg, I: I, B: B, R: R, F: F, V: V };
  G.SCHEMAS = {
    cellule: { t: 'Une cellule animale', s: svg(350, 'Schéma d’une cellule animale avec sa membrane, son noyau, ses mitochondries, le réticulum endoplasmique, l’appareil de Golgi et les ribosomes.',
      '<path d="M320 28C420 20 492 80 494 168C496 262 424 322 318 322C214 322 146 260 148 172C150 86 226 34 320 28Z" fill="#F4F6FC" stroke="' + I + '" stroke-width="3"/>' +
      '<circle cx="300" cy="168" r="58" fill="#E8EDFB" stroke="' + B + '" stroke-width="2.4"/><circle cx="312" cy="180" r="14" fill="#C9D4F5"/><path d="M272 146q12-12 22 2t22-4M268 168q10 10 20 0" fill="none" stroke="' + B + '" stroke-width="2"/>' +
      '<path d="M372 122q18 46 0 94M388 114q20 54 0 110M404 108q22 60 0 122" fill="none" stroke="' + V + '" stroke-width="2.4"/>' +
      [[378, 134], [382, 160], [381, 188], [396, 128], [401, 156], [400, 188], [396, 212]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="' + I + '"/>'; }).join('') +
      '<path d="M286 262q34 14 68 0M282 274q38 16 76 0M286 286q34 14 68 0" fill="none" stroke="#8A6A3B" stroke-width="3" stroke-linecap="round"/><circle cx="372" cy="268" r="5" fill="none" stroke="#8A6A3B" stroke-width="2"/><circle cx="380" cy="284" r="5" fill="none" stroke="#8A6A3B" stroke-width="2"/>' +
      mito(216, 104, -35) + mito(240, 280, 18) + mito(396, 72, 18) +
      L(148, 172, 120, 172) + T(114, 177, 'membrane', 'end') + T(114, 194, 'plasmique', 'end') + L(196, 92, 124, 62) + T(118, 66, 'mitochondrie', 'end') + L(262, 210, 124, 290) + T(118, 295, 'noyau', 'end') +
      L(410, 140, 520, 104) + T(526, 100, 'réticulum') + T(526, 117, 'endoplasmique') + L(401, 188, 520, 192) + T(526, 197, 'ribosome') + L(352, 278, 520, 282) + T(526, 278, 'appareil') + T(526, 295, 'de Golgi')) },
    adn: { t: 'La réplication de l’ADN', s: svg(290, 'Une molécule d’ADN à deux brins anciens donne deux molécules, chacune formée d’un brin ancien et d’un brin nouveau.',
      (function () { var P = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G'], ['A', 'T']], s = '';
        function mol(x, c1, c2) { var o = L(x, 40, x, 236, c1, 5) + L(x + 66, 40, x + 66, 236, c2, 5); P.forEach(function (p, i) { var y = 60 + i * 39; o += L(x + 4, y, x + 62, y, F, 2) + '<circle cx="' + (x + 18) + '" cy="' + y + '" r="12" fill="#fff" stroke="' + c1 + '" stroke-width="1.6"/><circle cx="' + (x + 48) + '" cy="' + y + '" r="12" fill="#fff" stroke="' + c2 + '" stroke-width="1.6"/>' + T(x + 18, y + 5, p[0], 'middle', 'base') + T(x + 48, y + 5, p[1], 'middle', 'base'); }); return o; }
        s = mol(60, I, I) + fl(166, 138, 262, 138) + T(214, 124, 'phase S', 'middle') + mol(304, I, B) + mol(470, B, I) + T(93, 268, 'molécule de départ', 'middle') + T(420, 268, 'deux molécules identiques', 'middle') + L(374, 134, 388, 134, B, 2) + T(423, 130, 'brin', 'middle') + T(423, 147, 'nouveau', 'middle') + L(560, 180, 540, 180, I) + T(566, 176, 'brin') + T(566, 193, 'ancien'); return s; })()) },
    mitose: { t: 'La quantité d’ADN pendant un cycle', s: svg(320, 'Graphique : la quantité d’ADN vaut Q en G1, double en phase S, reste à 2Q en G2, puis revient à Q après la mitose.',
      L(70, 230, 620, 230, I, 1.8) + L(70, 230, 70, 40, I, 1.8) + L(70, 90, 620, 90, F, 1.3, '4 5') + L(70, 170, 620, 170, F, 1.3, '4 5') + T(60, 95, '2Q', 'end') + T(60, 175, 'Q', 'end') + T(70, 26, 'quantité d’ADN par cellule', 'start', 'axe') +
      '<path d="M70 170H210L320 90H500V170H610" fill="none" stroke="' + B + '" stroke-width="3.4" stroke-linejoin="round"/>' +
      [210, 320, 430, 520].map(function (x) { return L(x, 230, x, 50, F, 1.3); }).join('') + T(140, 252, 'G1', 'middle') + T(265, 252, 'S', 'middle') + T(375, 252, 'G2', 'middle') + T(475, 252, 'mitose', 'middle') + T(568, 252, 'G1', 'middle') +
      chr(140, 288, 1, R) + chr(375, 288, 2, R) + chr(568, 288, 1, R)) },
    meiose: { t: 'La méiose, sur une paire de chromosomes', s: svg(330, 'Une cellule diploïde réplique son ADN, puis deux divisions donnent quatre cellules haploïdes. La première sépare les homologues, la seconde les chromatides.',
      cel(62, 160, 44) + chr(48, 160, 1, B) + chr(76, 160, 1, R) + fl(112, 160, 158, 160) + T(137, 96, 'réplication', 'middle') + cel(212, 160, 48) + chr(194, 160, 2, B) + chr(230, 160, 2, R) +
      fl(262, 138, 330, 92) + fl(262, 182, 330, 228) + T(286, 60, 'division 1', 'middle') + cel(376, 84, 40) + chr(376, 84, 2, B) + cel(376, 236, 40) + chr(376, 236, 2, R) +
      fl(420, 72, 494, 46) + fl(420, 96, 494, 120) + fl(420, 224, 494, 200) + fl(420, 248, 494, 274) + T(452, 30, 'division 2', 'middle') +
      cel(530, 42, 30) + chr(530, 42, 1, B, 14) + cel(530, 122, 30) + chr(530, 122, 1, B, 14) + cel(530, 200, 30) + chr(530, 200, 1, R, 14) + cel(530, 278, 30) + chr(530, 278, 1, R, 14) +
      T(62, 232, '2n', 'middle') + T(212, 236, '2n', 'middle') + T(376, 164, 'n', 'middle') + T(584, 164, 'n', 'middle') + T(212, 262, 'homologues', 'middle') + T(212, 279, 'appariés', 'middle')) },
    expression: { t: 'Du gène à la protéine', s: svg(320, 'Dans le noyau, l’ADN est transcrit en ARN messager. L’ARN messager sort dans le cytoplasme, où un ribosome le traduit en protéine.',
      '<rect x="16" y="30" width="270" height="260" rx="60" fill="#E8EDFB" stroke="' + B + '" stroke-width="2.4"/>' + T(150, 60, 'noyau', 'middle') + T(470, 60, 'cytoplasme', 'middle') +
      L(56, 110, 246, 110, I, 5) + L(56, 126, 246, 126, I, 5) + [70, 92, 114, 136, 158, 180, 202, 224].map(function (x) { return L(x, 110, x, 126, I, 1.6); }).join('') + T(150, 98, 'ADN', 'middle') +
      fl(150, 140, 150, 194) + T(162, 172, 'transcription') + L(56, 216, 246, 216, R, 5) + [70, 92, 114, 136, 158, 180, 202, 224].map(function (x) { return L(x, 216, x, 226, R, 1.8); }).join('') + T(150, 252, 'ARN', 'middle') +
      fl(252, 216, 330, 216, R) + L(344, 216, 604, 216, R, 5) + [356, 372, 388, 412, 428, 444, 468, 484, 500, 524, 540, 556].map(function (x) { return L(x, 216, x, 226, R, 1.8); }).join('') + T(372, 248, 'codon', 'middle') + '<path d="M354 230v5h36v-5" fill="none" stroke="' + I + '" stroke-width="1.3"/>' + T(636, 198, 'ARN messager', 'end') +
      '<path d="M428 210q0-46 48-46t48 46z" fill="#F7E9C9" stroke="' + I + '" stroke-width="2"/><path d="M438 230h76q-4 22-38 22t-38-22z" fill="#F7E9C9" stroke="' + I + '" stroke-width="2"/>' + T(476, 278, 'ribosome', 'middle') +
      [[470, 154], [452, 138], [430, 128], [406, 122], [382, 124], [360, 132]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#fff" stroke="' + V + '" stroke-width="2.4"/>'; }).join('') + T(396, 100, 'protéine', 'middle') + T(540, 150, 'traduction')) },
    energie: { t: 'Du glucose à l’ATP', s: svg(340, 'Dans le cytoplasme, la glycolyse transforme le glucose en pyruvate. Avec dioxygène, le pyruvate entre dans la matrice de la mitochondrie, où a lieu le cycle de Krebs. La chaîne respiratoire est sur la membrane interne. Sans dioxygène, le pyruvate donne du lactate.',
      T(20, 28, 'cytoplasme', 'start') + '<rect x="256" y="30" width="374" height="244" rx="90" fill="#FCEBE7" stroke="' + R + '" stroke-width="2.6"/><rect x="274" y="48" width="338" height="192" rx="76" fill="#FFF8F6" stroke="' + R + '" stroke-width="1.8"/>' + T(443, 78, 'mitochondrie', 'middle') + T(520, 122, 'matrice', 'middle') +
      T(66, 100, 'glucose', 'middle') + fl(66, 112, 66, 176) + T(76, 140, 'glycolyse') + T(76, 158, '+ 2 ATP', 'start', 'leg vert') + T(66, 200, 'pyruvate', 'middle') +
      fl(108, 192, 308, 152) + '<circle cx="352" cy="146" r="40" fill="#fff" stroke="' + I + '" stroke-width="2"/>' + T(352, 143, 'cycle', 'middle') + T(352, 160, 'de Krebs', 'middle') + fl(352, 106, 352, 88) + T(322, 104, 'CO₂', 'end') +
      fl(388, 166, 424, 212) + T(420, 176, 'NADH, H⁺') + '<rect x="384" y="216" width="112" height="46" rx="6" fill="#fff" stroke="' + I + '" stroke-width="2"/>' + T(440, 235, 'chaîne', 'middle') + T(440, 252, 'respiratoire', 'middle') + T(546, 212, 'O₂ → H₂O', 'middle') +
      fl(440, 264, 440, 300) + T(440, 322, 'la plus grande partie de l’ATP', 'middle', 'leg vert') +
      fl(66, 212, 66, 284) + T(76, 244, 'fermentation') + T(76, 261, 'sans dioxygène') + T(66, 306, 'lactate', 'middle')) }
  };
})(window);
