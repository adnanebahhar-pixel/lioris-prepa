/* Les figures du cours « Du gène à la protéine ». Tout est dessiné par le code. Couleurs : ADN en bleu, ARN en rouge, protéine en vert, mutation en jaune.
   Séquences et longueurs réelles : gène de la bêta-globine humaine (HBB, transcrit ENST00000335295) et gène CALCA. */
(function (G) {
  var LIO = G.LIO, F = LIO.figs('c5'), O = LIO.dessin, C = O.C, T = O.T, D = O.D, B = O.B, P = O.P, nom = O.nom, boiteT = O.boiteT, trajet = O.trajet, fleche = O.fleche, ETAT = O.ETAT;
  var ADN = { f: '#DCE5F6', c: C.stylo }, ARN = { f: '#F8DAD4', c: C.rouge }, PRO = { f: '#DDEFE4', c: C.vert }, VIO = '#7A5BA8', MUT = '#FFE45C';
  function rr(x, y, l, h, r, f, b, e) { return '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function rond(x, y, r, f, b, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function trait(d, c, e, p) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + e + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  /* une lettre dans sa case */
  function lettre(x, y, ch, k, o) { o = o || {}; var l = o.l || 20, h = o.h || 25; return B(x, y, l, h, o.m ? MUT : k.f, 'rx="3" stroke="' + (o.m ? C.encre : k.c) + '" stroke-width="' + (o.m ? 2.2 : 1.3) + '"') + T(x + l / 2, y + h / 2 + 5.6, ch, { a: 'middle', t: o.t || 16, g: 700, c: o.m ? C.encre : k.c }); }
  /* une suite de lettres ; une espace sépare deux codons ; m : rangs mutés */
  function seq(x, y, s, k, o) { o = o || {}; var l = o.l || 20, X = x, i = 0, r = ''; s.split('').forEach(function (ch) { if (ch === ' ') { X += o.e == null ? 8 : o.e; return; } r += lettre(X, y, ch, k, { l: l, h: o.h, t: o.t, m: o.m && o.m.indexOf(i) >= 0 }); X += l; i++; }); return r; }
  function sinus(x1, x2, y, a, per, ph) { var L = [], x; for (x = x1; x <= x2; x += 2) L.push([x, y + a * Math.sin((x - x1) / per * 2 * Math.PI + ph)]); return L; }
  function helice(x1, x2, y, a, per, c1, c2) { var s = '', x; for (x = x1 + per / 12; x < x2; x += per / 6) { var v = a * Math.sin((x - x1) / per * 2 * Math.PI); if (Math.abs(v) > a * .3) s += D(x, y - v, x, y + v, { c: '#9FB0DA', e: 2.2 }); } [[Math.PI, c2], [0, c1]].forEach(function (q) { var L = sinus(x1, x2, y, a, per, q[0]); s += P(L, { c: C.encre, e: 7 }) + P(L, { c: q[1], e: 3.8 }); }); return s; }
  function chaine(pts, r, noms, t) { var s = pts.length > 1 ? P(pts, { c: C.vert, e: 5 }) : ''; pts.forEach(function (p, i) { s += rond(p[0], p[1], r, PRO.f, C.vert, 2.4); if (noms) s += T(p[0], p[1] + 5.4, noms[i], { a: 'middle', t: t || 15, g: 700, c: C.vert }); }); return s; }

  /* ---------- 1. le trajet complet dans la cellule ---------- */
  F.trajet = O.schema({ v: [440, 452], nom: 'Le trajet de l’information, du noyau au cytoplasme', s: (function () {
    var s = rr(3, 3, 434, 446, 26, '#FBF5E6', '#C39A72', 4), i;
    s += rr(20, 18, 400, 258, 32, '#EDF1FA', 'none') + '<path d="M52 18H388Q420 18 420 50V246Q420 276 388 276H352M296 276H52Q20 276 20 246V50Q20 18 52 18" fill="none" stroke="' + C.encre + '" stroke-width="9" stroke-linecap="round"/><path d="M52 18H388Q420 18 420 50V246Q420 276 388 276H352M296 276H52Q20 276 20 246V50Q20 18 52 18" fill="none" stroke="#B9C6E6" stroke-width="4" stroke-linecap="round"/>';
    s += B(150, 44, 170, 44, '#FFF3B8', 'rx="6"') + helice(40, 400, 66, 13, 60, '#6D86D6', '#B7C5EE') + nom(34, 42, 'ADN', { c: C.stylo }) + nom(235, 106, 'un gène', { a: 'middle' });
    s += trajet('M66 92V132', 66, 134, 90, C.encre, 3.4) + nom(80, 122, '1. Transcription');
    s += trait('M50 160H392', C.rouge, 3) + [[50, 48], [168, 60], [304, 88]].map(function (e) { return rr(e[0], 151, e[1], 18, 4, ARN.f, C.rouge); }).join('') + nom(392, 144, 'pré-ARN messager', { a: 'end', c: C.rouge });
    s += trajet('M66 178V212', 66, 214, 90, C.encre, 3.4) + nom(80, 204, '2. Maturation');
    s += rond(54, 238, 7, C.rouge) + rr(62, 229, 48, 18, 4, ARN.f, C.rouge) + rr(110, 229, 60, 18, 4, ARN.f, C.rouge) + rr(170, 229, 88, 18, 4, ARN.f, C.rouge) + T(262, 243, 'AAA', { t: 15, g: 700, c: C.rouge }) + nom(400, 222, 'ARN messager', { a: 'end', c: C.rouge });
    s += trajet('M300 238C322 238 324 250 324 268V314', 324, 316, 90, C.encre, 3.4) + nom(338, 308, '3. Sortie') + nom(284, 302, 'pore', { a: 'end', c: C.gris });
    s += nom(404, 44, 'Noyau', { a: 'end', c: C.gris }) + nom(24, 432, 'Cytoplasme', { c: C.gris });
    s += rr(196, 334, 96, 42, 21, '#E9D6B0', C.encre, 2.4) + trait('M60 382H384', C.rouge, 9) + rond(56, 382, 7, C.rouge) + T(390, 387, 'AAA', { t: 15, g: 700, c: C.rouge }) + rr(204, 380, 80, 22, 11, '#F3E6C9', C.encre, 2.4) + nom(244, 424, 'ribosome', { a: 'middle' });
    s += chaine([[222, 342], [202, 326], [180, 318], [157, 322], [136, 334], [114, 340], [92, 334]], 9.5) + nom(62, 312, 'protéine', { c: C.vert }) + nom(424, 354, '4. Traduction', { a: 'end' });
    return s; })() });

  /* ---------- 2. la transcription, pas à pas. Lettres : les 15 premiers nucléotides du vrai ARN messager de la bêta-globine ---------- */
  var COD = 'ACATTTGCTTCTGAC', COMP = { A: 'T', T: 'A', G: 'C', C: 'G' }, VERS = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function tx(o) { return function () {
    var X = function (i) { return 30 + i * 20; }, yT = 210, yC = 184, s = '', i, a = o.b ? o.b[0] : 0, b = o.b ? o.b[1] : -1;
    function lift(i) { if (!o.b || i < a || i > b) return 0; return 74 * Math.min(1, (i - a + 1) / 2.4, (b - i + 1) / 2.4); }
    if (o.pol != null) s += '<ellipse cx="' + o.pol + '" cy="' + (o.py || 172) + '" rx="' + (o.rx || 88) + '" ry="' + (o.ry || 92) + '" fill="#E6DDF3" stroke="' + VIO + '" stroke-width="3"/>';
    s += B(30, yT + 8, 400, 9, '#9FB0DA', 'rx="4"') + P(Array.apply(null, { length: 20 }).map(function (z, k) { return [X(k) + 10, yC + 12.5 - lift(k)]; }), { c: '#9FB0DA', e: 9 });
    for (i = 0; i < 20; i++) { var y = yC - lift(i), t = i - 5; s += i < 5 ? B(X(i), y, 20, 25, '#FCE3B6', 'stroke="' + C.or + '" stroke-width="1.3"') + B(X(i), yT, 20, 25, '#FCE3B6', 'stroke="' + C.or + '" stroke-width="1.3"') : lettre(X(i), y, COD[t], ADN) + lettre(X(i), yT, COMP[COD[t]], { f: '#C3D2EE', c: '#12256E' }); }
    if (o.arn) { var n = o.arn, hs = Math.max(5, n - 6), L = [], g0 = hs === 5 ? X(5) : 40; if (hs > 5) s += '<path d="M' + (g0 + (hs - 5) * 20) + ' 100C' + (X(hs) - 8) + ' 100 ' + (X(hs) - 34) + ' ' + (yC + 12) + ' ' + (X(hs) + 6) + ' ' + (yC + 12) + '" fill="none" stroke="#FFFEF9" stroke-width="13"/>' + trait('M' + (g0 + (hs - 5) * 20) + ' 100C' + (X(hs) - 8) + ' 100 ' + (X(hs) - 34) + ' ' + (yC + 12) + ' ' + (X(hs) + 6) + ' ' + (yC + 12), C.rouge, 6); for (i = 5; i <= n; i++) L.push(i < hs ? [g0 + (i - 5) * 20, 87, i] : [X(i), yC, i]); s += L.map(function (p) { var z = COD[p[2] - 5]; return lettre(p[0], p[1], z === 'T' ? 'U' : z, ARN); }).join('') + nom(L[0][0] - 4, L[0][1] + 17, '5’', { a: 'end', c: C.rouge }) + nom(X(n + 1) + 4, yC + 18, '3’', { c: C.rouge }); }
    if (o.libre) s += trait('M70 84H386', C.rouge, 5) + seq(80, 71, COD.replace(/T/g, 'U'), ARN) + nom(64, 89, '5’', { a: 'end', c: C.rouge }) + nom(392, 89, '3’', { c: C.rouge }) + nom(230, 58, 'ARN libéré', { a: 'middle', c: C.rouge });
    s += T(24, yC + 18, '5’', { a: 'end', g: 700, t: 15, c: C.stylo }) + T(436, yC + 18, '3’', { g: 700, t: 15, c: C.stylo }) + T(24, yT + 18, '3’', { a: 'end', g: 700, t: 15, c: '#12256E' }) + T(436, yT + 18, '5’', { g: 700, t: 15, c: '#12256E' });
    s += nom(o.pl || 24, 254, 'promoteur', { c: C.or }) + nom(430, 254, 'brin modèle', { a: 'end', c: '#12256E' }) + (o.lib2 ? nom(430, 172, 'brin codant', { a: 'end', c: C.stylo }) : '') + (o.pn ? nom(o.pn[0], o.pn[1], 'ARN polymérase', { a: o.pn[2] || 'middle', c: VIO }) : '') + (o.av ? trajet('M170 288H290', 292, 288, 0, VIO, 3.4) + nom(160, 293, 'elle avance', { a: 'end', c: VIO }) : '');
    return s; }; }
  F.transcription = O.etapes({ v: [460, 306], pas: [
    ['L’enzyme trouve le départ.', 'L’ARN polymérase se fixe sur le promoteur, juste avant le gène. Des protéines l’aident à s’y poser. L’ADN est encore fermé.', tx({ pol: 98, rx: 94, ry: 84, py: 200, pl: 62, pn: [110, 104], lib2: 1 })],
    ['Elle ouvre la double hélice.', 'Elle écarte les deux brins sur une dizaine de paires. Aucune amorce n’est nécessaire.', tx({ pol: 174, b: [4, 10], pn: [174, 68], lib2: 1, py: 178 })],
    ['Elle pose les premiers nucléotides.', 'En face du T, elle met un A. En face du A, un U. Compare l’ARN et le brin codant au-dessus : même suite, avec U au lieu de T.', tx({ pol: 174, b: [4, 10], arn: 8, pn: [174, 68], av: 1, lib2: 1, py: 178 })],
    ['Elle avance et l’ARN s’allonge.', 'L’ARN pousse toujours par son bout 3’. Derrière elle, l’ADN se referme et le début de l’ARN se détache.', tx({ pol: 268, rx: 106, b: [8, 17], arn: 15, pn: [300, 68], av: 1, py: 178 })],
    ['Elle s’arrête et libère l’ARN.', 'L’ADN est refermé, intact. La même copie peut être refaite des centaines de fois. (Le vrai gène est bien plus long que ces 15 lettres.)', tx({ libre: 1, lib2: 1 })]
  ] });

  /* ---------- 3. brin codant, brin modèle, ARN, protéine ---------- */
  F.brins = O.schema({ v: [440, 356], nom: 'Les deux brins, l’ARN messager et la protéine, alignés', s: (function () {
    var s = '', x0 = 56, l = 25, e = 8, c = ['ATG', 'GTG', 'CAT', 'CTG'], cx = function (k) { return x0 + k * (3 * l + e) + 1.5 * l; }, i, k;
    function rang(y, t, sq, kk, g, d, col) { return nom(x0, y - 9, t, { c: col }) + seq(x0, y, sq, kk, { l: l, h: 28, e: e, t: 17 }) + T(x0 - 9, y + 20, g, { a: 'end', t: 16, g: 700, c: col }) + T(x0 + 12 * l + 3 * e + 9, y + 20, d, { t: 16, g: 700, c: col }); }
    for (k = 0; k < 4; k++) s += B(x0 + k * (3 * l + e) - 3, 20, 3 * l + 6, 326, k % 2 ? '#FFFEF9' : '#F4F1E6', 'rx="6"');
    s += rang(38, 'Brin codant', c.join(' '), ADN, '5’', '3’', C.stylo);
    for (k = 0; k < 4; k++) for (i = 0; i < 3; i++) { var xx = x0 + k * (3 * l + e) + i * l + l / 2; s += D(xx, 69, xx, 90, { c: '#9FB0DA', e: 2, p: '2 4' }) + D(xx, 154, xx, 177, { c: C.gris, e: 1.6 }); }
    s += rang(122, 'Brin modèle, celui qui est lu', c.map(function (z) { return z.split('').map(function (q) { return COMP[q]; }).join(''); }).join(' '), { f: '#C3D2EE', c: '#12256E' }, '3’', '5’', '#12256E');
    s += rang(206, 'ARN messager', c.join(' ').replace(/T/g, 'U'), ARN, '5’', '3’', C.rouge);
    s += nom(x0, 281, 'Protéine', { c: C.vert }) + P([[cx(0), 315], [cx(3), 315]], { c: C.vert, e: 5 }) + ['Met', 'Val', 'His', 'Leu'].map(function (a, k) { return rr(cx(k) - 28, 298, 56, 34, 17, PRO.f, C.vert, 2.4) + T(cx(k), 321, a, { a: 'middle', t: 17, g: 700, c: C.vert }); }).join('');
    return s; })() });

  /* ---------- 4. le gène de la bêta-globine, à l'échelle (0,25 unité par nucléotide) ---------- */
  F.globine = O.schema({ v: [440, 372], nom: 'Le gène de la bêta-globine à l’échelle', s: (function () {
    var u = .25, x0 = 20, E = [[0, 142], [272, 223], [1345, 263]], s = '', x = function (n) { return x0 + n * u; }, m0 = 96, y1 = 44, y2 = 142, y3 = 240;
    s += nom(x0, 28, 'Le gène : 1 608 paires', { c: C.stylo }) + rr(x0, y1 + 5, 1608 * u, 16, 2, '#EEF2FB', C.stylo, 1.6) + E.map(function (e) { return rr(x(e[0]), y1, e[1] * u, 26, 3, '#A9BCEB', C.stylo); }).join('');
    s += [['exon 1', x(71), 88, 'middle'], ['exon 2', x(383) + 14, 88, 'middle'], ['intron 2', x(920), 88, 'middle'], ['exon 3', x(1476), 88, 'middle']].map(function (q) { return T(q[1], q[2], q[0], { a: q[3], t: 15, g: 600, c: C.gris }); }).join('');
    s += nom(x0, y2 - 12, 'Le pré-ARN messager : 1 608 nucléotides', { c: C.rouge }) + D(x0, y2 + 13, x(1608), y2 + 13, { c: C.rouge, e: 4 }) + E.map(function (e) { return rr(x(e[0]), y2, e[1] * u, 26, 3, '#F0A99B', C.rouge); }).join('');
    var p = m0; E.forEach(function (e) { var l = e[1] * u; s += '<path d="M' + x(e[0]) + ' ' + (y2 + 28) + 'L' + p + ' ' + (y3 - 2) + 'H' + (p + l) + 'L' + x(e[0] + e[1]) + ' ' + (y2 + 28) + 'Z" fill="#F8DAD4" opacity=".55"/>'; p += l; });
    p = m0; s += E.map(function (e) { var l = e[1] * u, r = rr(p, y3, l, 26, 3, '#F0A99B', C.rouge); p += l; return r; }).join('') + rond(m0 - 11, y3 + 13, 9, C.rouge) + trait('M' + p + ' ' + (y3 + 13) + 'h18', C.rouge, 4) + T(p + 22, y3 + 19, 'AAAA…', { t: 16, g: 700, c: C.rouge }) + nom(m0 - 26, y3 + 19, 'coiffe', { a: 'end', c: C.rouge }) + nom(p + 84, y3 + 19, 'queue', { c: C.rouge });
    s += nom(x0, y3 + 50, 'L’ARN messager : 628 nucléotides, sans la queue', { c: C.rouge });
    var a = m0 + 50 * u, b = m0 + 494 * u; s += rr(a, y3 + 72, b - a, 20, 4, PRO.f, C.vert) + D(a, y3 + 60, a, y3 + 70, { c: C.vert, e: 2 }) + D(b, y3 + 60, b, y3 + 70, { c: C.vert, e: 2 }) + nom(x0, y3 + 116, 'La partie traduite : 444 nucléotides, arrêt compris', { c: C.vert });
    return s; })() });

  /* ---------- 5. un gène, deux protéines ---------- */
  F.alternatif = O.schema({ v: [440, 392], nom: 'Épissage alternatif du gène CALCA', s: (function () {
    var K = ['#C9D6F2', '#C9D6F2', '#C9D6F2', '#FFE08A', '#C7E5D3', '#C7E5D3'], s = '';
    function ex(x, y, n, l) { return rr(x, y, l || 44, 32, 5, K[n - 1], C.encre, 2) + T(x + (l || 44) / 2, y + 22, n, { a: 'middle', t: 17, g: 700 }); }
    function xg(n) { return 24 + (n - 1) * 70; }
    s += nom(24, 26, 'Le même pré-ARN messager, six exons', { c: C.rouge }) + D(24, 58, 418, 58, { c: C.rouge, e: 4 }); for (var i = 1; i <= 6; i++) s += ex(xg(i), 42, i);
    s += fleche(120, 88, 104, 128, C.encre) + fleche(320, 88, 336, 128, C.encre);
    [[14, 'Thyroïde', 'cellules C', [1, 2, 3, 4], 'calcitonine', 'une hormone'], [228, 'Neurones', '', [1, 2, 3, 5, 6], 'CGRP', 'dilate les vaisseaux']].forEach(function (q) { var x = q[0], l = q[3].length === 4 ? 44 : 36, w = l * q[3].length; s += rr(x, 134, 198, 248, 12, '#FFFEF9', C.filet, 2) + T(x + 99, 160, q[1], { a: 'middle', t: 17, g: 700 }) + T(x + 99, 181, q[2] || 'système nerveux', { a: 'middle', t: 15, c: C.gris }) + q[3].map(function (n, k) { return ex(x + 99 - w / 2 + k * l, 196, n, l); }).join('') + T(x + 99, 252, 'ARN messager', { a: 'middle', t: 15, g: 700, c: C.rouge }) + fleche(x + 99, 262, x + 99, 292, C.encre) + rr(x + 24, 300, 150, 34, 17, PRO.f, C.vert, 2.4) + T(x + 99, 323, q[4], { a: 'middle', t: 17, g: 700, c: C.vert }) + T(x + 99, 360, q[5], { a: 'middle', t: 15, c: C.gris }); });
    return s; })() });

  /* ---------- 6. le code génétique, à lire du doigt ---------- */
  var BA = 'UCAG', CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', AA = { F: ['Phe', 'phénylalanine'], L: ['Leu', 'leucine'], S: ['Ser', 'sérine'], Y: ['Tyr', 'tyrosine'], C: ['Cys', 'cystéine'], W: ['Trp', 'tryptophane'], P: ['Pro', 'proline'], H: ['His', 'histidine'], Q: ['Gln', 'glutamine'], R: ['Arg', 'arginine'], I: ['Ile', 'isoleucine'], M: ['Met', 'méthionine'], T: ['Thr', 'thréonine'], N: ['Asn', 'asparagine'], K: ['Lys', 'lysine'], V: ['Val', 'valine'], A: ['Ala', 'alanine'], D: ['Asp', 'acide aspartique'], E: ['Glu', 'acide glutamique'], G: ['Gly', 'glycine'] };
  F.code = { trace: function (el) {
    var c = ETAT.code5 || [3, 2, 3];
    function dess() {
      ETAT.code5 = c; var s = '', x0 = 38, w = 100, y0 = 54, h = 92, a = c[0], b = c[1], d = c[2], n = 16 * a + 4 * b + d, q = CODE[n], nb = CODE.split(q).length - 1, mot = BA[a] + BA[b] + BA[d];
      s += nom(x0 + 2 * w, 18, 'Deuxième lettre', { a: 'middle' }) + B(4, y0 + a * h, 34, h, '#FFF3B8') + B(x0 + b * w, 24, w, 30, '#FFF3B8');
      for (var i = 0; i < 4; i++) { s += T(x0 + i * w + w / 2, 46, BA[i], { a: 'middle', t: 20, g: 800, c: C.rouge }) + T(21, y0 + i * h + h / 2 + 7, BA[i], { a: 'middle', t: 20, g: 800, c: C.rouge }); }
      for (var u = 0; u < 4; u++) for (var v = 0; v < 4; v++) { var x = x0 + v * w, y = y0 + u * h; s += B(x, y, w, h, (u + v) % 2 ? '#F7F4EA' : '#FFFEF9', 'stroke="' + C.encre + '" stroke-width="1.4"'); for (var t = 0; t < 4; t++) { var m = 16 * u + 4 * v + t, g = CODE[m], ici = m === n, st = g === '*', yy = y + 4 + t * 21; if (g === q) s += B(x + 3, yy, w - 6, 21, ici ? MUT : '#FFF3B8', ici ? 'rx="4" stroke="' + C.encre + '" stroke-width="2"' : 'rx="4"'); s += T(x + 9, yy + 16, BA[u] + BA[v] + BA[t], { t: 15.5, g: 700, c: C.rouge }) + T(x + 52, yy + 16, st ? 'stop' : AA[g][0], { t: 15.5, g: st || g === 'M' ? 800 : 600, c: st ? C.encre : C.vert }) + '<rect data-c="' + u + v + t + '" x="' + x + '" y="' + yy + '" width="' + w + '" height="21" fill="transparent" style="cursor:pointer"/>'; } }
      s += rr(x0, y0, 4 * w, 4 * h, 0, 'none', C.encre, 2.6).replace('/>', ' pointer-events="none"/>');
      var phrase = q === '*' ? '<b>' + mot + ' : codon stop.</b> Il ne désigne aucun acide aminé. Il y en a trois.' : '<b>' + mot + ' : ' + AA[q][1] + ' (' + AA[q][0] + ').</b> ' + (nb === 1 ? 'C’est son seul codon.' : 'Cet acide aminé a ' + nb + ' codons, surlignés dans le tableau.') + (q === 'M' ? ' C’est aussi le codon de départ.' : '');
      el.innerHTML = '<div class="dessin moyen">' + ['Première', 'Deuxième', 'Troisième'].map(function (z, i) { return '<div class="chips" role="group" aria-label="' + z + ' lettre" style="align-items:center;margin-bottom:8px"><span style="flex:0 0 92px;font-size:16px;font-weight:600">' + z + '</span>' + BA.split('').map(function (l, j) { return '<button type="button" class="chip" data-l="' + i + j + '" aria-pressed="' + (c[i] === j) + '">' + l + '</button>'; }).join('') + '</div>'; }).join('') + '<p aria-live="polite" style="margin:12px 0;font-size:17px;line-height:25px;min-height:50px">' + phrase + '</p><svg viewBox="0 0 442 426" role="img" aria-label="Tableau des 64 codons" font-family="Figtree, system-ui, sans-serif">' + s + '</svg></div>';
    }
    el.addEventListener('click', function (e) { var q = e.target.closest('[data-l],[data-c]'); if (!q) return; if (q.hasAttribute('data-l')) { var z = q.getAttribute('data-l'); c = c.slice(); c[+z[0]] = +z[1]; } else c = q.getAttribute('data-c').split('').map(Number); dess(); if (q.hasAttribute('data-l')) el.querySelector('[data-l="' + q.getAttribute('data-l') + '"]').focus(); }); dess();
  } };

  /* ---------- 7. compter dans les deux sens ---------- */
  F.compte = O.schema({ v: [440, 322], nom: 'Calculer la longueur d’une protéine, et revenir', s: (function () {
    function et(y, t, v, f, b) { return rr(82, y, 276, 62, 10, f, b, 2.4) + T(220, y + 26, v, { a: 'middle', t: 19, g: 800, c: b }) + T(220, y + 48, t, { a: 'middle', t: 15.5, g: 500 }); }
    function op(y, a, b) { return trajet('M60 ' + (y - 30) + 'V' + (y + 26), 60, y + 30, 90, C.encre, 3.6) + T(46, y + 5, a, { a: 'end', t: 18, g: 800 }) + trajet('M380 ' + (y + 34) + 'V' + (y - 22), 380, y - 26, -90, C.stylo, 3.6) + T(394, y + 5, b, { t: 18, g: 800, c: C.stylo }); }
    return et(10, 'dans la partie traduite', '444 nucléotides', ARN.f, C.rouge) + et(128, 'dont le codon stop', '148 codons', '#FFF3B8', C.or) + et(246, 'dans la chaîne', '147 acides aminés', PRO.f, C.vert) + op(100, '÷ 3', '× 3') + op(218, '− 1', '+ 1'); })() });

  /* ---------- 8. l'ARN de transfert ---------- */
  F.arnt = O.schema({ v: [440, 424], nom: 'Un ARN de transfert posé sur son codon', s: (function () {
    var s = '', i; function bar(x1, y1, x2, y2) { return D(x1, y1, x2, y2, { c: '#E5988A', e: 3 }); }
    for (i = 0; i < 6; i++) s += bar(209, 98 + i * 11, 231, 98 + i * 11); for (i = 0; i < 4; i++) s += bar(209, 238 + i * 11, 231, 238 + i * 11) + bar(140 + i * 11, 184, 140 + i * 11, 206) + bar(268 + i * 11, 184, 268 + i * 11, 206);
    var d = 'M231 60V160Q231 180 250 182H304C308 156 356 158 356 195C356 232 308 234 304 208H250Q232 210 232 230V276C262 280 262 332 242 336H198C178 332 178 280 208 276V230Q208 210 190 208H136C132 234 84 232 84 195C84 158 132 156 136 182H190Q209 180 209 160V92';
    s += trait(d, C.encre, 11) + trait(d, '#EE8D7B', 6.5) + D(231, 60, 231, 52, { c: C.encre, e: 4 }) + rond(231, 32, 24, PRO.f, C.vert, 3) + T(231, 38, 'Met', { a: 'middle', t: 16, g: 700, c: C.vert }) + nom(268, 30, 'acide aminé', { c: C.vert }) + T(268, 50, 'accroché au bout 3’', { t: 15, c: C.gris }) + T(200, 90, '5’', { a: 'end', t: 15, g: 700, c: C.rouge });
    s += ['U', 'A', 'C'].map(function (z, k) { return lettre(181 + k * 26, 324, z, ARN, { l: 26, h: 28, t: 18 }); }).join('') + T(172, 344, '3’', { a: 'end', t: 15, g: 700, c: C.rouge }) + T(268, 344, '5’', { t: 15, g: 700, c: C.rouge }) + nom(290, 322, 'anticodon', { c: C.rouge });
    for (i = 0; i < 3; i++) s += D(194 + i * 26, 354, 194 + i * 26, 366, { c: C.encre, e: 2.4, p: '2 4' });
    s += trait('M60 383H380', C.rouge, 6) + seq(181, 369, 'AUG', ARN, { l: 26, h: 28, t: 18 }) + T(50, 389, '5’', { a: 'end', t: 15, g: 700, c: C.rouge }) + T(390, 389, '3’', { t: 15, g: 700, c: C.rouge }) + nom(220, 418, 'codon', { a: 'middle', c: C.rouge }) + nom(66, 370, 'ARN messager', { c: C.rouge });
    return s; })() });

  /* ---------- 9. la traduction, pas à pas ---------- */
  var MSG = ['AUG', 'GUG', 'CAU', 'UAA'], ANTI = ['UAC', 'CAC', 'GUA'], AC = ['Met', 'Val', 'His'];
  function cx(k) { return 132 + k * 70; }
  function arnt(k, x, y, o) { o = o || {}; var s = '<path d="M' + (x - 11) + ' ' + (y + 6) + 'V' + (y + 42) + 'Q' + (x - 30) + ' ' + (y + 44) + ' ' + (x - 30) + ' ' + (y + 58) + 'H' + (x + 30) + 'Q' + (x + 30) + ' ' + (y + 44) + ' ' + (x + 11) + ' ' + (y + 42) + 'V' + (y + 6) + 'Z" fill="#F0A99B" stroke="' + C.rouge + '" stroke-width="2.4" stroke-linejoin="round"/>' + seq(x - 27, y + 58, ANTI[k], ARN, { l: 18, h: 23, t: 15 }); return s; }
  function port(L, x, y) { return chaine(L.map(function (a, i) { return [x, y - (L.length - 1 - i) * 41]; }), 20, L, 15); }
  function trad(o) { return function () {
    var s = '', yM = 306, p = o.p, xa = cx(p) - 108, i;
    if (o.petite) s += rr(cx(o.petite[0]) - 108 + (o.petite[1] || 0), yM - 12 + (o.petite[2] || 0), 216, 72, 30, '#F3E6C9', C.encre, 2.6);
    if (o.grande) { var gx = xa + (o.grande[0] || 0), gy = 124 + (o.grande[1] || 0); s += '<path d="M' + (gx + 34) + ' ' + gy + 'H' + (gx + 182) + 'Q' + (gx + 222) + ' ' + (gy + 30) + ' ' + (gx + 216) + ' ' + (gy + 164) + 'H' + gx + 'Q' + (gx - 6) + ' ' + (gy + 30) + ' ' + (gx + 34) + ' ' + gy + 'Z" fill="#E9D6B0" stroke="' + C.encre + '" stroke-width="2.6" stroke-linejoin="round"/>'; if (!o.vide) for (i = -1; i < 2; i++) s += rr(cx(p + i) - 32, 190, 64, 98, 8, '#F7EDD6', '#B9A06A', 1.4); }
    s += trait('M40 ' + (yM + 12) + 'H392', C.rouge, 6) + rond(34, yM + 12, 8, C.rouge) + T(16, yM + 17, '5’', { a: 'middle', t: 15, g: 700, c: C.rouge }) + T(398, yM + 17, 'AAA', { t: 15, g: 700, c: C.rouge }) + T(448, yM + 17, '3’', { a: 'middle', t: 15, g: 700, c: C.rouge });
    MSG.forEach(function (c, k) { s += seq(cx(k) - 30, yM, c, ARN, { l: 20, h: 25, t: 16 }); });
    if (o.grande && !o.vide) s += ['E', 'P', 'A'].map(function (z, i) { return T(cx(p + i - 1), yM + 47, z, { a: 'middle', t: 17, g: 800, c: C.or }); }).join('');
    (o.t || []).forEach(function (q) { s += arnt(q[0], q[1], q[2]); if (q[3]) s += port(q[3], q[1], q[2] - 12); });
    if (o.fact) s += rr(cx(p + 1) - 31, 214, 62, 84, 12, '#F3C64B', C.encre, 2.4) + T(cx(p + 1), 250, 'facteur', { a: 'middle', t: 15, g: 700 }) + T(cx(p + 1), 270, 'd’arrêt', { a: 'middle', t: 15, g: 700 });
    return '<g transform="translate(0 -76)">' + s + (o.plus || '') + '</g>'; }; }
  var yT = 225;
  F.traduction = O.etapes({ v: [460, 324], pas: [
    ['Le départ est trouvé.', 'La petite sous-unité, chargée de l’ARNt de départ, se fixe près de la coiffe. Elle glisse jusqu’au premier AUG. L’anticodon UAC s’y apparie. Cet ARN messager très court est inventé pour le dessin.', trad({ p: 0, petite: [0], t: [[0, cx(0), yT, ['Met']]], plus: nom(24, 388, 'petite sous-unité') + nom(172, 218, 'ARNt de départ', { c: C.rouge }) })],
    ['La grande sous-unité se pose.', 'Le ribosome est complet. Il a trois places : A, où l’ARNt arrive, P, où il porte la chaîne, E, par où il sort. L’ARNt de départ est le seul à entrer directement en P.', trad({ p: 0, petite: [0], grande: [], t: [[0, cx(0), yT, ['Met']]], plus: nom(262, 150, 'grande sous-unité') })],
    ['Un ARNt entre au site A.', 'Plusieurs se présentent. Seul reste celui dont l’anticodon s’apparie au codon GUG. Il apporte la valine.', trad({ p: 0, petite: [0], grande: [], t: [[0, cx(0), yT, ['Met']], [1, cx(1), yT, ['Val']]] })],
    ['La liaison se fait.', 'Le ribosome détache la méthionine de son ARNt et la lie à la valine. La chaîne est maintenant portée par l’ARNt du site A.', trad({ p: 0, petite: [0], grande: [], t: [[0, cx(0), yT], [1, cx(1), yT, ['Met', 'Val']]] })],
    ['Le ribosome avance d’un codon.', 'Trois nucléotides, vers le bout 3’. L’ARNt vide passe en E et s’en va. Celui qui porte la chaîne passe en P. Le site A est libre.', trad({ p: 1, petite: [1], grande: [], t: [[0, cx(0), yT], [1, cx(1), yT, ['Met', 'Val']]], plus: trajet('M206 392H262', 264, 392, 0, C.encre, 3) })],
    ['Le cycle recommence.', 'Entrée, liaison, avancée. L’histidine a rejoint la chaîne. En face du site A arrive maintenant UAA.', trad({ p: 2, petite: [2], grande: [], t: [[1, cx(1), yT], [2, cx(2), yT, ['Met', 'Val', 'His']]] })],
    ['Codon stop : aucun ARNt ne répond.', 'Une protéine, le facteur d’arrêt, prend la place au site A. Elle fait couper le lien entre la chaîne et son ARNt.', trad({ p: 2, petite: [2], grande: [], fact: 1, t: [[2, cx(2), yT, ['Met', 'Val', 'His']]] })],
    ['La chaîne est libérée.', 'Trois acides aminés pour quatre codons : le stop n’en ajoute pas. Les deux sous-unités se séparent et resserviront.', trad({ p: 2, vide: 1, petite: [0, 0, 26], grande: [30, -38], plus: chaine([[60, 170], [101, 170], [142, 170]], 20, AC, 15) + nom(40, 138, 'la chaîne', { c: C.vert }) })]
  ] });

  /* ---------- 10. cinq versions du même passage ---------- */
  F.mutations = O.schema({ v: [440, 560], nom: 'Effets de quatre mutations sur le même codon', s: (function () {
    var L = [['Séquence normale', 'CCU GAG GAG AAG UCU', [], ['Pro', 'Glu', 'Glu', 'Lys', 'Ser'], []], ['Silencieuse : G remplacé par A', 'CCU GAA GAG AAG UCU', [5], ['Pro', 'Glu', 'Glu', 'Lys', 'Ser'], []], ['Faux sens : A remplacé par U', 'CCU GUG GAG AAG UCU', [4], ['Pro', 'Val', 'Glu', 'Lys', 'Ser'], [1]], ['Non-sens : G remplacé par U', 'CCU UAG GAG AAG UCU', [3], ['Pro', 'stop'], [1]], ['Décalage : le A de GAG a disparu', 'CCU GGG AGA AGU CUG', [], ['Pro', 'Gly', 'Arg', 'Ser', 'Leu'], [1, 2, 3, 4]]], s = '';
    L.forEach(function (q, r) { var y = r * 112 + 4, l = 22, e = 12, x0 = 32; if (r % 2 === 0) s += B(0, y, 440, 108, '#F4F1E6', 'rx="8"'); s += nom(x0, y + 22, q[0], { t: 16.5 }) + seq(x0, y + 32, q[1], ARN, { l: l, h: 27, e: e, m: q[2], t: 16.5 });
      if (r === 4) s += B(x0 + 3 * l + e + l - 3, y + 28, 6, 35, MUT, 'rx="2" stroke="' + C.encre + '" stroke-width="1.6"');
      q[3].forEach(function (a, k) { var c = x0 + k * (3 * l + e) + 1.5 * l, ch = q[4].indexOf(k) >= 0, st = a === 'stop'; s += rr(c - 29, y + 67, 58, 32, st ? 4 : 16, st ? C.encre : ch ? MUT : PRO.f, st ? C.encre : ch ? C.encre : C.vert, 2.4) + T(c, y + 89, a, { a: 'middle', t: 16.5, g: 700, c: st ? '#fff' : ch ? C.encre : C.vert }); }); if (r === 3) s += T(x0 + 2 * 78 + 8, y + 89, 'la chaîne s’arrête ici', { t: 15.5, c: C.gris }); });
    return s; })() });

  /* ---------- 11. deux destins pour une mutation ---------- */
  F.lignees = O.schema({ v: [440, 326], nom: 'Mutation somatique et mutation germinale', s: (function () {
    function cel(x, y, m, r) { r = r || 15; return rond(x, y, r, m ? MUT : '#F1EFE8', C.encre, 2.2) + rond(x, y, r * .42, m ? C.encre : '#B9A06A', C.encre, 1); }
    function lien(a, b) { return D(a[0], a[1], b[0], b[1], { c: C.gris, e: 2 }); }
    function sp(x, y, m) { return trait('M' + x + ' ' + (y + 8) + 'c7 8 -7 14 0 22', C.encre, 2.4) + '<ellipse cx="' + x + '" cy="' + y + '" rx="8" ry="11.5" fill="' + (m ? MUT : '#F1EFE8') + '" stroke="' + C.encre + '" stroke-width="2.2"/>'; }
    var s = B(0, 0, 212, 326, '#F4F1E6', 'rx="10"') + B(228, 0, 212, 326, '#F4F1E6', 'rx="10"') + nom(106, 28, 'Somatique', { a: 'middle', t: 18 }) + T(106, 48, 'une cellule de peau', { a: 'middle', t: 15, c: C.gris }) + nom(334, 28, 'Germinale', { a: 'middle', t: 18 }) + T(334, 48, 'une cellule du testicule', { a: 'middle', t: 15, c: C.gris });
    var b1 = [[62, 140], [150, 140]], c1 = [[36, 206], [84, 206], [128, 206], [176, 206]]; b1.forEach(function (p) { s += lien([106, 82], p); }); [[0, 0], [0, 1], [1, 2], [1, 3]].forEach(function (z) { s += lien(b1[z[0]], c1[z[1]]); }); s += cel(106, 82) + cel(62, 140) + cel(150, 140, 1) + cel(36, 206) + cel(84, 206) + cel(128, 206, 1) + cel(176, 206, 1) + nom(176, 117, 'mutation', { a: 'middle', t: 15 }) + nom(106, 258, 'un clone muté,', { a: 'middle' }) + T(106, 279, 'dans un seul tissu', { a: 'middle', t: 15.5 }) + T(106, 306, 'enfants : non atteints', { a: 'middle', t: 15.5, c: C.gris });
    s += [262, 298, 334, 370, 406].map(function (x, i) { return sp(x, 78, i === 1 || i === 3); }).join('') + trajet('M298 116V134', 298, 136, 90, C.encre, 3) + cel(298, 164, 1, 18) + T(324, 160, 'cellule-œuf', { t: 15.5, g: 700 }) + trajet('M298 188V200', 298, 202, 90, C.encre, 3) + [[274, 226], [298, 220], [322, 226], [286, 242], [310, 242]].map(function (p) { return cel(p[0], p[1], 1, 11); }).join('') + T(342, 232, 'l’enfant', { t: 15.5, g: 700 }) + nom(334, 279, 'dans tout son corps,', { a: 'middle' }) + T(334, 306, 'selon le gamète reçu', { a: 'middle', t: 15.5, c: C.gris });
    return s; })() });

  /* ---------- 12. quels gènes sont lus, dans quelle cellule ---------- */
  F.expression = O.schema({ v: [440, 366], nom: 'Gènes exprimés selon la cellule', s: (function () {
    var col = [['Moelle', 'osseuse'], ['Pancréas', 'cellule bêta'], ['Peau', 'kératinocyte'], ['Cerveau', 'neurone']], L = [['Bêta-globine', [1, 0, 0, 0]], ['Insuline', [0, 1, 0, 0]], ['Kératine', [0, 0, 1, 0]], ['Actine', [1, 1, 1, 1]], ['GAPDH', [1, 1, 1, 1]]], s = '', x = function (k) { return 154 + k * 80; };
    col.forEach(function (c, k) { s += B(x(k) - 38, 4, 76, 316, k % 2 ? '#FFFEF9' : '#F4F1E6', 'rx="8"') + T(x(k), 26, c[0], { a: 'middle', t: 16, g: 700 }) + T(x(k), 45, c[1].length > 9 ? c[1].replace('kératinocyte', 'surface').replace('cellule bêta', 'cellule β') : c[1], { a: 'middle', t: 15, c: C.gris }); });
    L.forEach(function (g, r) { var y = 84 + r * 52; s += (r ? D(8, y - 26, 432, y - 26, { c: C.filet, e: 1.4 }) : '') + T(8, y + 6, g[0], { t: 16, g: 700, c: C.stylo }); g[1].forEach(function (v, k) { s += v ? rr(x(k) - 28, y - 15, 56, 30, 15, ARN.f, C.rouge, 2.4) + T(x(k), y + 6, 'ARN', { a: 'middle', t: 15.5, g: 700, c: C.rouge }) : rond(x(k), y, 8, '#fff', '#9AA3BC', 2); }); });
    return s + rr(8, 330, 40, 22, 11, ARN.f, C.rouge, 2) + T(56, 347, 'gène transcrit', { t: 15.5 }) + rond(208, 341, 7, '#fff', '#9AA3BC', 2) + T(222, 347, 'présent, mais silencieux', { t: 15.5 }); })() });

  /* ---------- 13. un phénotype, trois échelles ---------- */
  F.echelles = O.panneaux({ v: [280, 164], min: 200, nom: 'Le phénotype drépanocytaire à trois échelles', P: (function () {
    var s1 = '', s2 = '', s3 = '', i, j; function hb(x, y) { return '<g transform="translate(' + x + ' ' + y + ')">' + [[-8, -8], [8, -8], [-8, 8], [8, 8]].map(function (p, k) { return rond(p[0], p[1], 9.4, k % 3 ? '#C7E5D3' : '#8FC7A6', C.vert, 1.6); }).join('') + rond(16, 9, 4, MUT, C.encre, 1.4) + rond(-16, -9, 4, MUT, C.encre, 1.4) + '</g>'; }
    for (i = 0; i < 7; i++) for (j = 0; j < 2; j++) s1 += hb(44 + i * 32, 60 + j * 34 + (i % 2 ? 4 : 0)); s1 += nom(140, 28, 'fibre d’hémoglobine S', { a: 'middle', t: 17, c: C.vert }) + rond(38, 142, 5, MUT, C.encre, 1.6) + T(52, 148, 'la valine colle à la voisine', { t: 16.5, c: C.gris });
    function fau(x, y, a, k) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + k + ')"><path d="M34 -52C-28 -46 -50 22 -8 54C-16 20 -6 -24 34 -52Z" fill="#C8503F" stroke="' + C.encre + '" stroke-width="' + 2.6 / k + '" stroke-linejoin="round"/></g>'; }
    s2 = rond(78, 72, 46, '#E27866', C.encre, 2.6) + rond(78, 72, 22, '#EFA193', 'none', 0) + fau(208, 72, 8, .95) + nom(78, 148, 'normal', { a: 'middle', t: 17 }) + nom(204, 148, 'en faucille', { a: 'middle', t: 17 });
    s3 = '<path d="M0 42H122C152 42 154 60 178 60H280V102H178C154 102 152 122 122 122H0Z" fill="#FBE3DD"/>' + trait('M0 42H122C152 42 154 60 178 60H280M0 122H122C152 122 154 102 178 102H280', C.encre, 3) + [[24, 66, 20], [44, 102, 80], [76, 64, 130], [84, 100, 30], [116, 72, 60], [122, 98, 120], [150, 78, 20], [168, 86, 95]].map(function (p) { return fau(p[0], p[1], p[2], .3); }).join('') + nom(8, 28, 'petit vaisseau', { t: 17 }) + nom(232, 88, 'bouché', { a: 'middle', t: 17, c: C.rouge }) + T(140, 150, 'douleurs, anémie', { a: 'middle', t: 16.5, c: C.gris });
    return [['La molécule.', 'Un acide aminé change. Quand l’O₂ baisse, les hémoglobines S s’accrochent en fibres.', s1], ['La cellule.', 'Les fibres déforment le globule rouge, qui devient rigide et fragile.', s2], ['L’organisme.', 'Les globules bouchent de petits vaisseaux et se détruisent trop tôt.', s3]]; })() });
  /* ---------- 14 et 15. les exons 43 à 53 de la dystrophine : longueurs et phases réelles (Ensembl). Bord droit : fin de codon. Pointe : 1 nucléotide de trop. Rond : 2. ---------- */
  var DMD = { 43: [0, 2, 173], 44: [2, 0, 148], 45: [0, 2, 176], 46: [2, 0, 148], 47: [0, 0, 150], 48: [0, 0, 186], 49: [0, 0, 102], 50: [0, 1, 109], 51: [1, 0, 233], 52: [0, 1, 118], 53: [1, 0, 212] };
  function bord(x, y, ph, sens) { var h = 40, a = sens > 0 ? y : y + h, b = sens > 0 ? y + h : y, m = y + h / 2, u = sens > 0 ? 1 : -1; return ph === 0 ? 'L' + x + ' ' + b : ph === 1 ? 'L' + x + ' ' + (m - 10 * u) + 'L' + (x + 10) + ' ' + m + 'L' + x + ' ' + (m + 10 * u) + 'L' + x + ' ' + b : 'L' + x + ' ' + (m - 9 * u) + 'A9 9 0 0 ' + (sens > 0 ? 1 : 0) + ' ' + x + ' ' + (m + 9 * u) + 'L' + x + ' ' + b; }
  function exon(n, x, y, l, f) { var q = DMD[n]; return '<path d="M' + x + ' ' + y + 'L' + (x + l) + ' ' + y + bord(x + l, y, q[1], 1) + 'L' + x + ' ' + (y + 40) + bord(x, y, q[0], -1) + 'Z" fill="' + (f || '#F0A99B') + '" stroke="' + C.rouge + '" stroke-width="2.2" stroke-linejoin="round"/>' + T(x + l / 2 + (q[0] ? 3 : 0), y + 26, n, { a: 'middle', t: 17, g: 700 }); }
  F.exons = O.schema({ v: [440, 118], nom: 'Exons 44 à 52 du gène de la dystrophine, avec leur longueur', s: (function () { var s = ''; for (var n = 44; n <= 52; n++) s += exon(n, 6 + (n - 44) * 47, 14, 47) + T(6 + (n - 44) * 47 + 23.5, 80, DMD[n][2], { a: 'middle', t: 16, g: 700 }); return s + T(220, 106, 'nucléotides dans chaque exon', { a: 'middle', t: 15.5, c: C.gris }); })() });
  F.cadres = O.schema({ v: [360, 344], nom: 'Trois versions de la dystrophine et leur cadre de lecture', s: (function () {
    var s = ''; function rang(y, titre, L, trou, bon, fin) { var x = 12, r = B(0, y, 360, 106, '#F4F1E6', 'rx="8"') + nom(12, y + 24, titre) + L.map(function (n, i) { if (i === trou) x += bon ? 0 : 16; var g = exon(n, x, y + 36, 46, i >= trou && !bon ? '#E4E1D8' : null); x += 46; return g; }).join(''); return r + (bon ? trait('M' + (12 + trou * 46) + ' ' + (y + 30) + 'v52', C.vert, 4) : trait('M' + (12 + trou * 46 + 3) + ' ' + (y + 50) + 'l11 12m0 -12l-11 12', C.rouge, 3.4)) + nom(12, y + 98, fin, { c: bon ? C.vert : C.rouge, t: 15.5 }); }
    return rang(0, 'Premier garçon : 45, 46 et 47 perdus', [43, 44, 48, 49, 50, 51, 52], 2, true, 'les bords s’emboîtent : 3 527 acides aminés') + rang(119, 'Second garçon : 50 perdu', [47, 48, 49, 51, 52, 53], 3, false, 'décalage, puis stop : 2 408 acides aminés') + rang(238, 'Second garçon, exon 51 masqué', [47, 48, 49, 52, 53], 3, true, 'le cadre est rétabli : 3 571 acides aminés'); })() });
})(window);
