/* Les figures du cours « ADN, gènes et chromosomes ». Hélice, caryotype et courbes calculés.
   Une couleur, un sens : A vert, T rouge, G violet, C ocre ; brin ancien ou lourd bleu, brin nouveau ou léger orangé en tirets ; amorce noire. */
(function (G) {
  var LIO = G.LIO, F = LIO.figs('c2'), O = LIO.dessin, C = O.C, T = O.T, D = O.D, B = O.B, P = O.P, r1 = O.r1, nom = O.nom, trajet = O.trajet, fleche = O.fleche, boiteT = O.boiteT;
  var BASE = { A: ['#DDEFE4', C.vert], T: ['#F8DAD4', C.rouge], G: ['#E6DDF3', '#5B4A8A'], C: ['#FFF3B8', C.or] }, VIEUX = '#2F4FA8', NEUF = '#C2571A';
  function rond(x, y, r, f, c, e) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + f + '" stroke="' + (c || C.encre) + '" stroke-width="' + (e == null ? 2 : e) + '"/>'; }
  function trace(d, c, e, p, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + e + '" stroke-linecap="' + (p ? 'butt' : 'round') + '" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function neuf(d, e) { return trace(d, NEUF, e || 6, '9 4'); }
  function base(x, y, l, h, b) { return '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="5" fill="' + BASE[b][0] + '" stroke="' + BASE[b][1] + '" stroke-width="2.4"/>' + T(x + l / 2, y + h / 2 + 6, b, { a: 'middle', t: 18, g: 700 }); }

  /* ---------- partie 1 ---------- */
  F.nucleotide = O.schema({ v: [440, 296], nom: 'Un nucléotide : un phosphate, un sucre à cinq carbones numérotés, une base', s:
    D(84, 74, 134, 84, { e: 4 }) + D(134, 84, 142, 146, { e: 4 }) + D(262, 146, 306, 124, { e: 4 }) + D(168, 212, 168, 256, { e: 4 }) +
    '<path d="M202 102L262 146L238 212H168L142 146Z" fill="#F1EFE8" stroke="' + C.encre + '" stroke-width="3" stroke-linejoin="round"/>' + rond(202, 102, 12, '#fff', C.encre, 2) + T(202, 108, 'O', { a: 'middle', t: 16, g: 700 }) +
    rond(58, 68, 30, '#DCE5F6', VIEUX, 3) + T(58, 75, 'P', { a: 'middle', t: 22, g: 700, c: VIEUX }) + nom(58, 124, 'phosphate', { a: 'middle', c: VIEUX }) +
    '<rect x="306" y="78" width="118" height="84" rx="8" fill="#DDEFE4" stroke="' + C.vert + '" stroke-width="3"/>' + T(365, 114, 'base', { a: 'middle', t: 19, g: 700 }) + T(365, 140, 'A, T, G ou C', { a: 'middle', t: 16, g: 600 }) +
    T(202, 166, 'sucre', { a: 'middle', t: 18, g: 700 }) + nom(275, 170, '1’', { t: 17, c: C.rouge }) + nom(246, 232, '2’', { t: 17, c: C.rouge }) + nom(146, 232, '3’', { t: 17, c: C.rouge, a: 'middle' }) + nom(122, 154, '4’', { t: 17, c: C.rouge, a: 'middle' }) + nom(140, 72, '5’', { t: 17, c: C.rouge, a: 'middle' }) +
    nom(168, 280, 'OH', { a: 'middle', t: 18 }) + trace('M192 274H236', C.stylo, 2) + nom(242, 279, 'le suivant se fixe ici', { c: C.stylo, t: 16 }) });
  /* le brin à plat : deux brins de sens opposés */
  var plat = O.schema({ v: [440, 402], nom: 'Deux brins antiparallèles reliés par des liaisons hydrogène', s: (function () {
    var S = 'ATGCCT', K = { A: 'T', T: 'A', G: 'C', C: 'G' }, s = '', i, k, y, n; s += trace('M62 46V350', VIEUX, 9) + trace('M322 46V350', VIEUX, 9);
    for (i = 0; i < 6; i++) { y = 54 + i * 50; n = S[i] === 'A' || S[i] === 'T' ? 2 : 3; s += D(62, y + 18, 82, y + 18, { c: VIEUX, e: 5 }) + D(302, y + 18, 322, y + 18, { c: VIEUX, e: 5 }) + base(82, y, 88, 36, S[i]) + base(214, y, 88, 36, K[S[i]]); for (k = 0; k < n; k++) s += D(175, y + (n === 2 ? 11 + k * 14 : 7 + k * 11), 209, y + (n === 2 ? 11 + k * 14 : 7 + k * 11), { e: 2.6, p: '4 5' }); }
    s += nom(62, 32, '5’', { a: 'middle', t: 20, c: C.rouge }) + nom(62, 384, '3’', { a: 'middle', t: 20, c: C.rouge }) + nom(322, 32, '3’', { a: 'middle', t: 20, c: C.rouge }) + nom(322, 384, '5’', { a: 'middle', t: 20, c: C.rouge });
    s += trajet('M24 66V184', 24, 190, 90, C.rouge, 3.4) + trajet('M356 344V226', 356, 220, -90, C.rouge, 3.4) + T(192, 34, 'les bases', { a: 'middle', t: 16, g: 600, c: C.gris }) + nom(374, 70, '2', { t: 15.5 }) + nom(374, 90, 'liaisons', { t: 15.5 }) + nom(374, 170, '3', { t: 15.5 }) + nom(374, 190, 'liaisons', { t: 15.5 }) + D(334, 72, 368, 72, { c: C.filet, e: 1.6 }) + D(334, 172, 368, 172, { c: C.filet, e: 1.6 }); return s;
  })() });
  /* l'hélice calculée : 1 nm = 46 unités, 0,34 nm entre deux paires, 10 paires par tour, pas à droite, petit et grand sillons */
  var helice = O.schema({ v: [440, 402], nom: 'La double hélice à l’échelle : 2 nm de large, 3,4 nm par tour', s: (function () {
    var nm = 46, cx = 200, R = nm, pas = 3.4 * nm, bas = 376, tours = 2.12, dec = 130 * Math.PI / 180, s = '', i, Lb = 'ATGCCTGATTCGAGCTTACGCA', K = { A: 'T', T: 'A', G: 'C', C: 'G' };
    function X(t, d) { return cx + R * Math.cos(t - d); } function Y(t) { return bas - pas * t / (2 * Math.PI); }
    function brin(d, devant) { var q = '', t, L = [], tm = tours * 2 * Math.PI; for (t = 0; t <= tm + .001; t += .05) { var av = Math.sin(t - d) < 0; if (av === devant) L.push([X(t, d), Y(t)]); else if (L.length) { q += P(L, { c: devant ? C.encre : '#5E77BE', e: devant ? 15 : 11 }) + (devant ? P(L, { c: VIEUX, e: 11 }) : P(L, { c: '#A9BAE6', e: 7.5 })); L = []; } } if (L.length > 1) q += P(L, { c: devant ? C.encre : '#5E77BE', e: devant ? 15 : 11 }) + (devant ? P(L, { c: VIEUX, e: 11 }) : P(L, { c: '#A9BAE6', e: 7.5 })); return q; }
    s += brin(0, false) + brin(dec, false);
    for (i = 0; i <= 21; i++) { var t = i * 2 * Math.PI / 10 + .16, x1 = X(t, 0), x2 = X(t, dec), y = Y(t), m = (x1 + x2) / 2, b = Lb[i]; if (t > tours * 2 * Math.PI) break; s += D(x1, y, m, y, { c: BASE[b][1], e: 5 }) + D(m, y, x2, y, { c: BASE[K[b]][1], e: 5 }); }
    s += brin(0, true) + brin(dec, true);
    var yA = Y(Math.PI * 1.5), yB = Y(Math.PI * 3.5); /* deux passages successifs du même brin devant */
    s += D(cx - R, 30, cx + R, 30, { c: C.rouge, e: 2.6 }) + D(cx - R, 23, cx - R, 37, { c: C.rouge, e: 2.6 }) + D(cx + R, 23, cx + R, 37, { c: C.rouge, e: 2.6 }) + nom(cx, 18, '2 nm', { a: 'middle', c: C.rouge });
    s += D(286, yA, 286, yB, { c: C.stylo, e: 2.6 }) + D(279, yA, 293, yA, { c: C.stylo, e: 2.6 }) + D(279, yB, 293, yB, { c: C.stylo, e: 2.6 }) + nom(298, (yA + yB) / 2 - 12, 'un tour :', { c: C.stylo }) + nom(298, (yA + yB) / 2 + 9, '3,4 nm', { c: C.stylo }) + nom(298, (yA + yB) / 2 + 30, 'soit 10 paires', { c: C.stylo });
    var y1 = Y(12 * 2 * Math.PI / 10 + .16), y2 = Y(13 * 2 * Math.PI / 10 + .16); s += D(134, y1, 134, y2, { c: C.vert, e: 2.6 }) + D(128, y1, 140, y1, { c: C.vert, e: 2 }) + D(128, y2, 140, y2, { c: C.vert, e: 2 }) + nom(122, (y1 + y2) / 2 - 3, '0,34 nm', { a: 'end', c: C.vert }) + nom(122, (y1 + y2) / 2 + 17, 'entre 2 paires', { a: 'end', c: C.vert });
    return s;
  })() });
  F.helice = O.vues({ V: [['À plat', plat], ['En hélice', helice]] });
  F.chargaff = O.schema({ v: [440, 318], nom: 'Proportions des quatre bases dans l’ADN de quatre espèces', s: [['Humain', 30.9, 29.4, 19.9, 19.8], ['Levure', 31.3, 32.9, 18.7, 17.1], ['Colibacille', 24.7, 23.6, 26, 25.7], ['Bacille de la tuberculose', 15.1, 14.6, 34.9, 35.4]].map(function (q, i) {
    var y = 30 + i * 74, x = 14, s = nom(14, y - 8, q[0]); ['A', 'T', 'G', 'C'].forEach(function (b, k) { var l = q[k + 1] * 4.12; s += '<rect x="' + r1(x) + '" y="' + y + '" width="' + r1(l) + '" height="38" fill="' + BASE[b][0] + '" stroke="' + BASE[b][1] + '" stroke-width="2.2"/>' + T(x + l / 2, y + 25, b + ' ' + Math.round(q[k + 1]), { a: 'middle', t: 16.5, g: 700 }); x += l; }); return s; }).join('') });

  /* ---------- partie 3 : un gène dans son chromosome ---------- */
  F.zoom = O.schema({ v: [440, 470], nom: 'Du chromosome 7 au gène CFTR, puis à quelques nucléotides', s: (function () {
    var s = '', X = function (mb) { return 14 + mb * 412 / 159.3; }, g = X(117.6), i;
    s += nom(14, 22, 'Chromosome 7 : 159 millions de paires') + '<path d="M22 36H' + r1(X(57)) + 'Q' + r1(X(59.9)) + ' 47 ' + r1(X(57)) + ' 58H22Q12 58 12 47Q12 36 22 36Z" fill="#C5D1F4" stroke="' + VIEUX + '" stroke-width="2.6"/><path d="M' + r1(X(63)) + ' 36H418Q428 36 428 47Q428 58 418 58H' + r1(X(63)) + 'Q' + r1(X(59.9)) + ' 47 ' + r1(X(63)) + ' 36Z" fill="#C5D1F4" stroke="' + VIEUX + '" stroke-width="2.6"/>' + D(g, 32, g, 62, { c: C.rouge, e: 4 });
    s += '<path d="M' + r1(g) + ' 66L14 128H426Z" fill="#FBE9E4"/>' + nom(14, 122, 'Gène CFTR : 189 000 paires', { c: C.rouge });
    s += D(14, 152, 426, 152, { c: VIEUX, e: 4 }); for (i = 0; i < 27; i++) s += B(17 + i * 15.6 + (i * 7) % 5, 138, i === 10 ? 7 : 3.4, 28, C.rouge);
    s += nom(14, 192, 'En rouge, les 27 morceaux qui codent :', { t: 15.5 }) + nom(14, 212, '4 443 lettres en tout, 2 % du gène', { t: 15.5 });
    s += '<path d="M176 224L14 262H426Z" fill="#FBE9E4"/>';
    var N = 'ATCATCTTTGGT', M = 'ATCATTGGT', l = 34; s += nom(14, 284, 'Allèle courant', { t: 16 }); for (i = 0; i < 12; i++) s += base(16 + i * l, 294, l - 4, 34, N[i]); s += '<rect x="' + (16 + 5 * l - 5) + '" y="288" width="' + (3 * l + 6) + '" height="46" rx="7" fill="none" stroke="' + C.encre + '" stroke-width="3"/>';
    s += nom(16 + 6.5 * l - 2, 356, 'ces trois lettres manquent ici', { a: 'middle', t: 15.5 }) + trajet('M' + (16 + 6.5 * l - 2) + ' 364V376', 16 + 6.5 * l - 2, 380, 90, C.encre, 3);
    s += nom(14, 404, 'Allèle F508del', { t: 16, c: C.rouge }); for (i = 0; i < 9; i++) s += base(16 + i * l, 414, l - 4, 34, M[i]);
    return s;
  })() });

  /* ---------- partie 4 ---------- */
  F.compaction = O.planche({ img: O.img('adn-compaction'), i: [40, 320, 1320, 410], v: [10, 232, 1380, 590], nom: 'Du chromosome à la double hélice', pts: [
    [165, 405, 'Chromosome condensé', 'pendant la division. Il a ici deux chromatides', 255, 330], [80, 610, 'Chromatide', 'une molécule d’ADN entière, avec ses protéines', 80, 770], [125, 505, 'Centromère', 'il relie les deux chromatides', 225, 700], [370, 490, 'Chromatine repliée', 'des nucléosomes serrés en boucles', 400, 375], [535, 512, 'Nucléosome', 'l’ADN fait presque deux tours autour d’une bobine', 535, 395], [616, 565, 'Histones', 'huit protéines forment la bobine', 600, 700], [749, 534, 'ADN entre deux bobines', 'le fil du collier', 790, 700], [1090, 480, 'Double hélice', '2 nm de large', 1090, 365], [1207, 560, 'Paire de bases', 'A et T, ou G et C', 1207, 690]] });
  function chro(x, y, h, c, f, L, deux) { /* L : [[position 0 à 1, lettre], …] ; deux : une ou deux chromatides ; centromère à 40 % */
    var s = '', n = deux ? 2 : 1, i, l = 17, cy = y + h * .4; for (i = 0; i < n; i++) { var x0 = x + (deux ? (i ? 3 : -l - 3) : -l / 2); s += '<rect x="' + x0 + '" y="' + y + '" width="' + l + '" height="' + (h * .4 - 2) + '" rx="8" fill="' + f + '" stroke="' + c + '" stroke-width="2.6"/><rect x="' + x0 + '" y="' + (cy + 2) + '" width="' + l + '" height="' + (h * .6 - 2) + '" rx="8" fill="' + f + '" stroke="' + c + '" stroke-width="2.6"/>'; L.forEach(function (q) { s += B(x0 + 1.5, y + h * q[0] - 4, l - 3, 8, C.encre); }); }
    s += '<ellipse cx="' + x + '" cy="' + cy + '" rx="' + (deux ? 11 : 6) + '" ry="5" fill="' + c + '"/>'; L.forEach(function (q) { s += nom(x + (deux ? 26 : 15) * (q[2] || 1), y + h * q[0] + 6, q[1], { t: 18, a: (q[2] || 1) < 0 ? 'end' : 'start' }); }); return s; }
  var MAT = ['#8E3B5E', '#F0CFDC'], PAT = ['#2F6E7A', '#CDE6EA'];
  F.chromatides = O.panneaux({ v: [170, 176], min: 150, libre: true, nom: 'Un chromosome avant et après réplication, puis une paire d’homologues', P: [
    ['Avant réplication.', '1 chromosome, 1 chromatide, 1 molécule d’ADN.', chro(80, 14, 148, MAT[0], MAT[1], [[.68, 'A']], 0)],
    ['Après réplication.', 'Toujours 1 chromosome, mais 2 chromatides : 2 molécules d’ADN identiques.', chro(80, 14, 148, MAT[0], MAT[1], [[.68, 'A']], 1)],
    ['Deux homologues.', '2 chromosomes, l’un de la mère, l’autre du père. Mêmes gènes, allèles parfois différents.', chro(54, 14, 148, MAT[0], MAT[1], [[.68, 'A', -1]], 0) + chro(112, 14, 148, PAT[0], PAT[1], [[.68, 'a']], 0)]] });

  /* ---------- partie 5 : caryotype calculé. Longueurs GRCh38 en Mb, centromères arrondis ---------- */
  var CH = { 1: [249, 125], 2: [242.2, 93.3], 3: [198.3, 91], 4: [190.2, 50.4], 5: [181.5, 48.4], 6: [170.8, 61], 7: [159.3, 59.9], X: [156, 60.6], 8: [145.1, 45.6], 9: [138.4, 49], 10: [133.8, 40.2], 11: [135.1, 53.7], 12: [133.3, 35.8], 13: [114.4, 17.9], 14: [107, 17.6], 15: [102, 19], 16: [90.3, 36.6], 17: [83.3, 24], 18: [80.4, 17.2], 19: [58.6, 26.5], 20: [64.4, 27.5], 21: [46.7, 13.2], 22: [50.8, 14.7], Y: [57.2, 12.5] };
  function un(x, yc, id, col) { var k = .46, q = CH[id], a = q[1] * k, b = (q[0] - q[1]) * k, s = ''; [-6.2, .6].forEach(function (d) { s += '<rect x="' + r1(x + d) + '" y="' + r1(yc - a) + '" width="5.6" height="' + r1(a - .8) + '" rx="2.8" fill="' + col[1] + '" stroke="' + col[0] + '" stroke-width="1.5"/><rect x="' + r1(x + d) + '" y="' + r1(yc + .8) + '" width="5.6" height="' + r1(b - .8) + '" rx="2.8" fill="' + col[1] + '" stroke="' + col[0] + '" stroke-width="1.5"/>'; }); return s + '<ellipse cx="' + r1(x) + '" cy="' + yc + '" rx="4.4" ry="2.4" fill="' + col[0] + '"/>'; }
  function caryo(sexe, trois) { var R = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 'S']], s = '';
    /* Y : hauteur des centromères de chaque rangée. N : hauteur des numéros */
    var Y = [74, 218, 326, 432], N = [160, 294, 390, 498]; R.forEach(function (r, i) { var n = r.length, pas = 440 / n; r.forEach(function (c, j) { var x = pas * (j + .5), L = c === 'S' ? sexe : c === trois ? [c, c, c] : [c, c], e = 17, x0 = x - e * (L.length - 1) / 2; L.forEach(function (id, k) { s += un(x0 + k * e, Y[i], id, k === 1 ? PAT : MAT); }); s += T(x, N[i], c === 'S' ? (sexe[1] === 'Y' ? 'X  Y' : 'X  X') : c, { a: 'middle', t: 16, g: 700 }); }); }); return s; }
  F.caryotype = O.schema({ v: [440, 510], nom: 'Caryotype de 46 chromosomes, un homme', s: caryo(['X', 'Y']) });

  /* ---------- partie 6 ---------- */
  function mol(x, y, h, a, b) { function br(X, q) { return q === 'v' ? trace('M' + X + ' ' + y + 'V' + (y + h), VIEUX, 7) : q === 'n' ? trace('M' + X + ' ' + y + 'V' + (y + h), NEUF, 7, '9 4') : (function () { var s = '', i, n = 6; for (i = 0; i < n; i++) s += (i + (q === 'm' ? 0 : 1)) % 2 ? trace('M' + X + ' ' + r1(y + i * h / n + 1) + 'V' + r1(y + (i + 1) * h / n - 1), NEUF, 7, '5 3') : D(X, y + i * h / n + 1, X, y + (i + 1) * h / n - 1, { c: VIEUX, e: 7 }).replace('round', 'butt'); return s; })(); } var s = '', i; for (i = 1; i < 6; i++) s += D(x, y + i * h / 6, x + 16, y + i * h / 6, { c: C.gris, e: 1.6 }); return s + br(x, a) + br(x + 16, b); }
  F.modeles = O.panneaux({ v: [150, 150], min: 140, libre: true, nom: 'Trois hypothèses pour la réplication', P: [
    ['Conservative.', 'L’ancienne molécule reste entière. L’autre est toute neuve.', mol(36, 22, 106, 'v', 'v') + mol(98, 22, 106, 'n', 'n')],
    ['Semi-conservative.', 'Chaque molécule garde un brin ancien et reçoit un brin neuf.', mol(36, 22, 106, 'v', 'n') + mol(98, 22, 106, 'n', 'v')],
    ['Dispersive.', 'Chaque brin mélange des morceaux anciens et neufs.', mol(36, 22, 106, 'm', 'w') + mol(98, 22, 106, 'w', 'm')]] });
  F.meselson = O.etapes({ v: [460, 392], fond: function (n) {
    var s = '', y = { leger: 92, moyen: 128, lourd: 164 }, X = [172, 252, 332, 412], bandes = [[['lourd', 1]], [['moyen', 1]], [['moyen', .5], ['leger', .5]], [['moyen', .25], ['leger', .75]]], i;
    s += T(118, y.leger + 5, 'léger', { a: 'end', t: 16, g: 700, c: NEUF }) + T(118, y.moyen + 5, 'intermédiaire', { a: 'end', t: 16, g: 700 }) + T(118, y.lourd + 5, 'lourd', { a: 'end', t: 16, g: 700, c: VIEUX }) + T(118, 30, 'réplications :', { a: 'end', t: 16, g: 600, c: C.gris });
    for (i = 0; i < 4; i++) { var a = i <= n; s += '<path d="M' + (X[i] - 24) + ' 48V182A24 24 0 0 0 ' + (X[i] + 24) + ' 182V48" fill="' + (a ? '#EEF4FB' : '#FAFAF6') + '" stroke="' + (a ? C.encre : C.filet) + '" stroke-width="2.6"/>' + T(X[i], 31, i, { a: 'middle', t: 19, g: 700, c: a ? C.encre : '#8890A8' }); if (a) bandes[i].forEach(function (b) { var h = 5 + 13 * b[1]; s += B(X[i] - 22, y[b[0]] - h / 2, 44, h, b[0] === 'lourd' ? VIEUX : b[0] === 'leger' ? NEUF : '#6B4A6E'); }); }
    [y.leger, y.moyen, y.lourd].forEach(function (v) { s += D(124, v, 142, v, { c: C.gris, e: 1.4 }); }); return s + D(10, 224, 450, 224, { c: C.filet, e: 1.6 });
  }, pas: [
    ['Au départ, tout est lourd.', 'Des bactéries grandissent pendant 14 générations avec de l’azote lourd, ¹⁵N. Leurs deux brins sont lourds : une seule bande, en bas.', mol(222, 244, 108, 'v', 'v') + nom(230, 380, 'deux brins lourds', { a: 'middle' })],
    ['Une réplication dans l’azote léger.', 'On les passe dans l’azote léger, ¹⁴N. Une seule bande, à mi-hauteur. L’hypothèse conservative prévoyait deux bandes : elle est éliminée.', mol(150, 244, 108, 'v', 'n') + mol(294, 244, 108, 'n', 'v') + nom(230, 380, '2 molécules, toutes intermédiaires', { a: 'middle' })],
    ['Deux réplications.', 'Deux bandes de même épaisseur. L’hypothèse dispersive prévoyait une seule bande, de plus en plus haute : elle est éliminée à son tour.', mol(60, 244, 108, 'v', 'n') + mol(164, 244, 108, 'n', 'n') + mol(268, 244, 108, 'n', 'n') + mol(372, 244, 108, 'n', 'v') + nom(230, 380, '2 intermédiaires sur 4, soit la moitié', { a: 'middle' })],
    ['Trois réplications.', 'Les deux brins lourds du départ existent toujours, dans deux molécules sur huit. La bande intermédiaire s’affine, la légère grossit.', ['vn', 'nn', 'nn', 'nn', 'nn', 'nn', 'nn', 'nv'].map(function (q, i) { return mol(20 + i * 56, 244, 108, q[0], q[1]); }).join('') + nom(230, 380, '2 intermédiaires sur 8, soit un quart', { a: 'middle' })]
  ] });

  /* ---------- partie 7 : la fourche avance vers la droite ---------- */
  function amorce(x1, x2, y) { return D(x1, y, x2, y, { c: C.encre, e: 9 }).replace('round', 'butt'); }
  function pointe(x, y, a) { return '<path d="M-3 -9L12 0L-3 9Z" transform="translate(' + x + ' ' + y + ') rotate(' + a + ')" fill="' + NEUF + '"/>'; }
  function poly(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="24" fill="#E6DDF3" fill-opacity=".72" stroke="#5B4A8A" stroke-width="2.6"/>'; }
  F.fourche = O.etapes({ v: [460, 344], fond: function () {
    var s = '', x; for (x = 332; x < 452; x += 14) s += D(x, 158, x, 186, { c: C.gris, e: 2 }); for (x = 28; x < 226; x += 14) s += D(x, 78, x, 90, { c: C.gris, e: 2 }) + D(x, 254, x, 266, { c: C.gris, e: 2 });
    s += trace('M450 156H322C282 156 282 76 232 76H16', VIEUX, 8) + trace('M450 188H322C282 188 282 268 232 268H16', VIEUX, 8);
    return s + nom(16, 60, '3’', { t: 18, c: C.rouge }) + nom(16, 298, '5’', { t: 18, c: C.rouge }) + nom(442, 142, '5’', { t: 18, c: C.rouge, a: 'middle' }) + nom(442, 214, '3’', { t: 18, c: C.rouge, a: 'middle' });
  }, pas: [
    ['L’hélicase ouvre l’ADN.', 'Elle avance vers la droite et sépare les deux brins. Il se forme un Y : la fourche de réplication. Chaque brin devient un modèle.', '<path d="M300 172m-24 0a24 24 0 1 0 48 0a24 24 0 1 0 -48 0" fill="#FFE45C" stroke="' + C.encre + '" stroke-width="2.8"/>' + trajet('M340 236H388', 392, 236, 0, C.encre, 3.4) + nom(266, 178, 'hélicase', { a: 'end' }) + nom(364, 262, 'la fourche avance', { a: 'middle' })],
    ['Une amorce est posée.', 'L’ADN polymérase ne sait pas commencer. Elle sait seulement allonger. Une autre enzyme, la primase, pose un petit début en ARN, en noir.', amorce(24, 58, 98) + amorce(196, 230, 246) + nom(66, 124, 'amorce', { a: 'middle' }) + nom(196, 230, 'amorce', { a: 'middle' })],
    ['Un brin est copié d’un trait.', 'L’ADN polymérase ajoute les nucléotides à l’extrémité 3’ du brin neuf. Du côté du haut, cela va dans le sens de la fourche : un seul long brin.', amorce(24, 58, 98) + neuf('M58 98H232', 8) + poly(236, 96) + pointe(236, 98, 0) + nom(24, 124, '5’', { t: 18, c: C.rouge }) + nom(236, 142, '3’', { t: 18, c: C.rouge, a: 'middle' }) + nom(130, 124, 'brin continu', { a: 'middle', c: NEUF })],
    ['L’autre est copié par morceaux.', 'En bas, le modèle est dans l’autre sens. La copie s’éloigne de la fourche. Il faut recommencer chaque fois qu’un nouveau bout de modèle s’ouvre.', amorce(24, 58, 98) + neuf('M58 98H234', 8) + pointe(234, 98, 0) + amorce(202, 230, 246) + neuf('M202 246H164', 8) + poly(160, 248) + pointe(160, 246, 180) + amorce(108, 132, 246) + neuf('M108 246H34', 8) + pointe(30, 246, 180) + nom(238, 238, '5’', { t: 18, c: C.rouge }) + nom(160, 217, '3’', { t: 18, c: C.rouge, a: 'middle' }) + nom(20, 326, 'brin discontinu, en fragments', { c: NEUF })],
    ['La ligase soude les morceaux.', 'Les amorces sont remplacées par de l’ADN, puis la ligase ferme les coupures. Résultat : deux molécules, chacune avec un brin ancien et un brin neuf.', neuf('M20 98H234', 8) + pointe(234, 98, 0) + neuf('M238 246H128', 8) + neuf('M118 246H20', 8) + rond(123, 246, 13, '#DDEFE4', C.vert, 3) + trace('M117 246l5 5l8 -10', C.vert, 3) + nom(123, 224, 'ligase', { a: 'middle', c: C.vert })]
  ] });
  F.ajout = O.panneaux({ v: [180, 150], min: 140, libre: true, nom: 'Un nucléotide normal et un faux nucléotide', P: [
    ['Nucléotide normal.', 'Son extrémité 3’ porte un OH. Le suivant s’y accroche : la chaîne continue.', 0], ['Aciclovir.', 'Une fois activé, il prend la place d’un G, mais il n’a pas ce OH. Rien ne s’accroche : la copie du virus s’arrête.', 1]].map(function (q) {
    var s = trace('M14 118H166', VIEUX, 8), i, S = 'CTCGA', K = 'GAG'; for (i = 0; i < 5; i++) s += base(16 + i * 31, 82, 26, 30, S[i]); for (i = 0; i < 3; i++) s += i === 2 && q[2] ? '<rect x="78" y="44" width="26" height="30" rx="5" fill="#fff" stroke="' + C.encre + '" stroke-width="2.6" stroke-dasharray="4 3"/>' + T(91, 65, 'G', { a: 'middle', t: 18, g: 700 }) : base(16 + i * 31, 44, 26, 30, K[i]); s += trace('M14 36H' + (q[2] ? 106 : 108), NEUF, 7, '9 4');
    s += q[2] ? trace('M116 26l16 18M132 26l-16 18', C.rouge, 4.4) + nom(124, 66, 'stop', { c: C.rouge, a: 'middle' }) : nom(112, 42, 'OH', { t: 17 }) + trajet('M160 66Q154 50 143 44', 141, 42, 208, C.stylo, 2.8); return [q[0], q[1], s];
  }) });

  /* ---------- partie 8 : la PCR ---------- */
  function brinH(x1, x2, y, c, g, d) { return (c === NEUF ? neuf('M' + x1 + ' ' + y + 'H' + x2, 8) : trace('M' + x1 + ' ' + y + 'H' + x2, c, 8)) + (g ? nom(x1 - 4, y - 12, g, { t: 17, c: C.rouge }) : '') + (d ? nom(x2 + 4, y - 12, d, { t: 17, c: C.rouge, a: 'end' }) : ''); }
  F.pcr = O.etapes({ v: [460, 290], fond: function (n) { return B(150, 16, 160, 258, '#FFF7D6', 'rx="8"') + T(230, 34, 'segment visé', { a: 'middle', t: 15.5, g: 700, c: C.or }); }, pas: [
    ['Le tube au départ.', 'Un ADN à copier, deux amorces d’ADN choisies pour encadrer le segment, les quatre nucléotides et une ADN polymérase qui supporte la chaleur.', brinH(20, 440, 128, VIEUX, '5’', '3’') + brinH(20, 440, 156, VIEUX) + nom(16, 184, '3’', { t: 17, c: C.rouge }) + nom(444, 184, '5’', { t: 17, c: C.rouge, a: 'end' }) + (function () { var s = '', x; for (x = 32; x < 440; x += 14) s += D(x, 132, x, 152, { c: C.gris, e: 2 }); return s; })()],
    ['95 °C : les brins se séparent.', 'La chaleur casse les liaisons hydrogène entre les deux brins. Elle ne casse pas les brins eux-mêmes.', brinH(20, 440, 72, VIEUX, '5’', '3’') + brinH(20, 440, 226, VIEUX, '3’', '5’') + trajet('M230 140V108', 230, 104, -90, C.rouge, 3.6) + trajet('M230 158V190', 230, 194, 90, C.rouge, 3.6) + nom(330, 156, '95 °C', { t: 20, c: C.rouge })],
    ['50 à 60 °C : les amorces se fixent.', 'En refroidissant, chaque amorce trouve sa séquence complémentaire. Une amorce par brin, à chaque bout du segment.', brinH(20, 440, 72, VIEUX, '5’', '3’') + brinH(20, 440, 226, VIEUX, '3’', '5’') + amorce(268, 310, 94) + amorce(150, 192, 204) + nom(316, 104, '5’', { t: 17, c: C.rouge }) + nom(142, 208, '5’', { t: 17, c: C.rouge, a: 'end' }) + nom(289, 122, 'amorce', { a: 'middle' }) + nom(171, 188, 'amorce', { a: 'middle' }) + nom(390, 156, '55 °C', { t: 20, c: C.stylo, a: 'middle' })],
    ['72 °C : la polymérase allonge.', 'Elle ajoute des nucléotides à l’extrémité 3’ de chaque amorce. Les deux copies avancent en sens opposés.', brinH(20, 440, 72, VIEUX, '5’', '3’') + brinH(20, 440, 226, VIEUX, '3’', '5’') + amorce(268, 310, 94) + amorce(150, 192, 204) + neuf('M268 94H112', 8) + pointe(108, 94, 180) + neuf('M192 204H346', 8) + pointe(350, 204, 0) + nom(316, 104, '5’', { t: 17, c: C.rouge }) + nom(142, 208, '5’', { t: 17, c: C.rouge, a: 'end' }) + nom(230, 156, '72 °C', { t: 20, c: C.or, a: 'middle' })],
    ['Un cycle : deux fois plus.', 'Deux molécules au lieu d’une. On recommence : les copies servent à leur tour de modèles. Après quelques cycles, presque toutes ont exactement la longueur du segment.', brinH(20, 440, 72, VIEUX) + neuf('M310 94H20', 8) + brinH(20, 440, 226, VIEUX) + neuf('M150 204H440', 8) + nom(230, 156, '1 molécule → 2 molécules', { a: 'middle', t: 17 })]
  ] });
  F.courbe = O.graphe({ nom: 'Nombre de copies au fil des cycles d’une PCR', x: { min: 0, max: 40, t: [0, 10, 20, 30, 40], nom: 'Cycles' }, y: { min: 0, max: 12.4, t: [[0, '1'], [3, '1 000'], [6, '1 million'], [9, '1 milliard'], [12, '10¹²']], nom: 'Copies, à partir d’une molécule' }, courbes: [{ f: function (n) { return n * Math.log(2) / Math.LN10; }, c: C.stylo, nom: 'théorie : × 2 par cycle', en: [27, 10.6, 'end'] }, { f: function (n) { var L = n * .93 * Math.log(2) / Math.LN10; return L - Math.log(1 + Math.pow(10, (L - 9.6) * 1)) / Math.LN10; }, c: C.rouge, p: '7 5', nom: 'en pratique', en: [40, 6.7, 'end'] }], points: [{ x: 10, y: 3.0103, nom: '1 024', dx: 10, dy: 16 }, { x: 20, y: 6.0206, nom: '1 048 576', dx: 10, dy: 16 }] });

  /* ---------- cas ---------- */
  F.gel = O.schema({ v: [440, 320], nom: 'Électrophorèse de quatre personnes : bandes de 98 et de 95 paires', s: (function () {
    var s = '<rect x="78" y="58" width="348" height="212" rx="8" fill="#26304F"/>', X = [126, 212, 298, 384], N = ['Père', 'Mère', 'Lina', 'Sami'], L = [[1, 1], [1, 1], [1, 0], [0, 1]], y = [158, 206], i;
    for (i = 0; i < 4; i++) { s += T(X[i], 46, N[i], { a: 'middle', t: 17, g: 700 }) + '<rect x="' + (X[i] - 25) + '" y="72" width="50" height="10" rx="2" fill="#0F1630" stroke="#8890A8" stroke-width="1.6"/>'; L[i].forEach(function (b, k) { if (b) s += '<rect x="' + (X[i] - 25) + '" y="' + (y[k] - (L[i][1 - k] ? 4 : 7)) + '" width="50" height="' + (L[i][1 - k] ? 8 : 14) + '" rx="3" fill="#FFE9A0"/>'; }); }
    s += T(70, 164, '98', { a: 'end', t: 18, g: 700 }) + T(70, 212, '95', { a: 'end', t: 18, g: 700, c: C.rouge }) + T(70, 84, 'dépôt', { a: 'end', t: 15.5, c: C.gris, g: 600 }); return s + T(40, 118, '−', { a: 'middle', t: 24, g: 700 }) + trajet('M40 126V134', 40, 137, 90, C.encre, 3) + T(40, 262, '+', { a: 'middle', t: 24, g: 700 }) + T(252, 300, 'les fragments courts vont plus loin', { a: 'middle', t: 16, g: 600 });
  })() });
  F.caryo21 = O.schema({ v: [440, 510], nom: 'Caryotype à lire', s: caryo(['X', 'X'], 21) });
})(window);
