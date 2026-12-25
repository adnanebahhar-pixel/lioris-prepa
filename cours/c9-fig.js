/* Les figures du cours « Gènes, cancers et antibiotiques ». Tout est dessiné par le code.
   Couleurs : rouge = malade, muté ou résistant ; bleu = ordinaire ou sensible ; jaune = ce qu'il faut regarder. Une forme double toujours la couleur.
   Séquence réelle : CFTR, transcrit ENST00000003084, codons 506 à 510. Diamètres critiques : EUCAST, tables 16.1 (2026). */
(function (G) {
  var LIO = G.LIO, F = LIO.figs('c9'), O = LIO.dessin, C = O.C, T = O.T, D = O.D, B = O.B, P = O.P, nom = O.nom, boiteT = O.boiteT, trajet = O.trajet, fleche = O.fleche;
  var MUT = '#FFE45C', SAIN = '#FFFEF9', BL = '#DCE5F6', RO = '#F8DAD4', VE = '#DDEFE4', JA = '#FFF3B8', GR = '#F1EFE8', VI = '#E6DDF3';
  function rr(x, y, l, h, r, f, b, e) { return '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function rond(x, y, r, f, b, e) { return '<circle cx="' + O.r1(x) + '" cy="' + O.r1(y) + '" r="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function trait(d, c, e, p, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + e + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function croix(x, y, k, c, e) { return D(x - k, y - k, x + k, y + k, { c: c || C.rouge, e: e || 3.4 }) + D(x - k, y + k, x + k, y - k, { c: c || C.rouge, e: e || 3.4 }); }
  /* un hasard toujours identique, pour que la figure ne change pas d'un affichage à l'autre */
  function hasard(g) { return function () { g = (g * 16807) % 2147483647; return g / 2147483647; }; }

  /* ---------- 1. la mucoviscidose, d'une échelle à l'autre ---------- */
  function codon(x, y, s, m, k) { return s.split('').map(function (ch, i) { var X = x + i * 22, jaune = m && m.indexOf(i) >= 0; return ch === '-' ? rr(X, y, 22, 28, 3, 'none', C.rouge, 1.8).replace('/>', ' stroke-dasharray="4 4"/>') : B(X, y, 22, 28, jaune ? MUT : BL, 'rx="3" stroke="' + (jaune ? C.encre : C.stylo) + '" stroke-width="' + (jaune ? 2.2 : 1.3) + '"') + T(X + 11, y + 20, ch, { a: 'middle', t: 17, g: 700, c: jaune ? C.encre : C.stylo }); }).join(''); }
  function perle(x, y, t, f, b) { return rr(x - 25, y - 16, 50, 32, 16, f || VE, b || C.vert, 2.4) + T(x, y + 6, t, { a: 'middle', t: 16, g: 700, c: b || C.vert }); }
  var X9 = [52, 132, 212, 292, 372];
  function sGene() {
    var s = nom(24, 28, 'Allèle normal', { c: C.stylo }) + ['ATC', 'ATC', 'TTT', 'GGT', 'GTT'].map(function (c, i) { return codon(X9[i] - 33, 42, c, i === 1 ? [2] : i === 2 ? [0, 1] : null) + D(X9[i], 74, X9[i], 84, { c: C.gris, e: 1.8 }) + perle(X9[i], 102, ['Ile', 'Ile', 'Phe', 'Gly', 'Val'][i], i === 2 ? MUT : null, i === 2 ? C.encre : null); }).join('') + [506, 507, 508, 509, 510].map(function (n, i) { return T(X9[i], 138, n, { a: 'middle', t: 15, g: 600, c: C.gris }); }).join('');
    s += nom(24, 180, 'Allèle F508del', { c: C.rouge }) + codon(X9[0] - 33, 194, 'ATC') + codon(X9[1] - 33, 194, 'AT-') + codon(X9[2] - 33, 194, '--T') + codon(X9[3] - 33, 194, 'GGT') + codon(X9[4] - 33, 194, 'GTT');
    s += trait('M99 230V236H245V230', C.gris, 1.8) + D(X9[0], 226, X9[0], 236, { c: C.gris, e: 1.8 }) + D(X9[3], 226, X9[3], 236, { c: C.gris, e: 1.8 }) + D(X9[4], 226, X9[4], 236, { c: C.gris, e: 1.8 }) + perle(X9[0], 254, 'Ile') + perle(172, 254, 'Ile') + perle(X9[3], 254, 'Gly') + perle(X9[4], 254, 'Val') + nom(172, 292, 'ATT, encore Ile', { a: 'middle', c: C.gris, t: 15 });
    return s;
  }
  function canal(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><path d="M-22 -30C-8 -30 -6 -14 -6 0C-6 14 -10 30 -24 30C-34 22 -34 -22 -22 -30Z" fill="' + VE + '" stroke="' + C.vert + '" stroke-width="3" stroke-linejoin="round"/><path d="M22 -30C8 -30 6 -14 6 0C6 14 10 30 24 30C34 22 34 -22 22 -30Z" fill="' + VE + '" stroke="' + C.vert + '" stroke-width="3" stroke-linejoin="round"/></g>'; }
  function froisse(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><path d="M-24 -10C-30 -28 -6 -32 2 -20C14 -32 34 -18 24 -4C36 8 20 28 6 18C-4 32 -28 24 -22 8C-34 4 -32 -8 -24 -10Z" fill="' + RO + '" stroke="' + C.rouge + '" stroke-width="3" stroke-linejoin="round"/><path d="M-10 -8C0 -14 6 0 -4 4M6 -8C16 -4 10 8 4 8" fill="none" stroke="' + C.rouge + '" stroke-width="2.4" stroke-linecap="round"/></g>'; }
  function sProt() {
    return nom(115, 30, 'Normale', { a: 'middle', c: C.vert }) + nom(345, 30, 'Sans Phe 508', { a: 'middle', c: C.rouge }) + D(230, 14, 230, 286, { c: C.filet, e: 2 }) + trait('M50 64C70 50 90 78 110 64S150 50 180 66', C.vert, 5) + trait('M280 64C300 50 320 78 340 64S380 50 410 66', C.rouge, 5) + trajet('M115 88V112', 115, 114, 90, C.encre, 3.4) + trajet('M345 88V112', 345, 114, 90, C.encre, 3.4) + canal(115, 172, 1.35) + froisse(345, 170, 1.3) +
      nom(115, 246, 'bien repliée', { a: 'middle' }) + T(115, 270, 'un canal à chlorure', { a: 'middle', t: 15.5 }) + nom(345, 246, 'mal repliée', { a: 'middle' }) + T(345, 270, 'la cellule la détruit', { a: 'middle', t: 15.5 });
  }
  function cils(x1, x2, y, c) { var s = ''; for (var x = x1; x <= x2; x += 11) s += trait('M' + x + ' ' + y + 'q4 -8 1 -16', c || C.gris, 2); return s; }
  function sCell() {
    function cel(x, mal) {
      var s = B(x, 34, 206, 252, mal ? '#EFE6C8' : '#E8F1FB') + B(x, 34, 206, mal ? 62 : 26, mal ? '#D9C878' : '#F3E9BC') + rr(x + 2, 120, 98, 164, 8, '#FBF1E8', '#B07A56', 3) + rr(x + 106, 120, 98, 164, 8, '#FBF1E8', '#B07A56', 3) + rond(x + 51, 250, 20, '#E3D3E8', '#7A5BA8', 2.4) + rond(x + 155, 250, 20, '#E3D3E8', '#7A5BA8', 2.4);
      s += mal ? cils(x + 14, x + 94, 119) + cils(x + 116, x + 196, 119) + froisse(x + 51, 188, .72) + croix(x + 51, 188, 17) + froisse(x + 155, 188, .72) + croix(x + 155, 188, 17) + nom(x + 103, 72, 'mucus épais', { a: 'middle' }) : cils(x + 8, x + 28, 119) + cils(x + 76, x + 96, 119) + cils(x + 112, x + 132, 119) + cils(x + 180, x + 200, 119) + canal(x + 51, 120, .74) + canal(x + 155, 120, .74) + trajet('M' + (x + 51) + ' 168V92', x + 51, 88, -90, C.stylo, 3) + trajet('M' + (x + 155) + ' 168V92', x + 155, 88, -90, C.stylo, 3) + nom(x + 51, 192, 'Cl⁻', { a: 'middle', c: C.stylo }) + nom(x + 155, 192, 'Cl⁻', { a: 'middle', c: C.stylo }) + nom(x + 103, 54, 'mucus fluide', { a: 'middle', t: 15.5 });
      return s;
    }
    return nom(113, 24, 'Canal en place', { a: 'middle', c: C.vert }) + nom(347, 24, 'Canal absent', { a: 'middle', c: C.rouge }) + cel(10) + cel(244, 1);
  }
  function sOrg() {
    function br(x, mal) { var s = rond(x, 84, 58, '#F2C9BE', '#A5482F', 3) + rond(x, 84, 42, mal ? '#D9C878' : '#F3E9BC', '#A5482F', 2) + (mal ? '<path d="M' + (x - 13) + ' 78q8 -12 18 -5q12 7 4 15q-10 9 -19 3q-9 -5 -3 -13Z" fill="#FFFEF9" stroke="#A5482F" stroke-width="2"/>' : rond(x, 84, 35, SAIN, '#A5482F', 1.4)); if (mal) [[-26, 0], [-20, 20], [0, 30], [22, 18], [28, -6], [14, -26], [-12, -27]].forEach(function (p) { s += '<rect x="' + (x + p[0] - 6) + '" y="' + (84 + p[1] - 3) + '" width="12" height="6" rx="3" fill="#5B3A86" transform="rotate(' + p[0] * 3 + ' ' + (x + p[0]) + ' ' + (84 + p[1]) + ')"/>'; }); return s; }
    function pan(x, mal) { var s = trait('M' + (x - 82) + ' 226H' + (x + 82), '#8F6417', 34) + trait('M' + (x - 82) + ' 226H' + (x + 82), '#F3D79A', 28) + trait('M' + (x - 80) + ' 226H' + (x + 80), SAIN, 14); if (mal) s += trait('M' + (x + 6) + ' 226H' + (x + 60), '#B9A24B', 14); [-76, -58, -40, -22, -6].forEach(function (d, i) { s += rond(x + d, 224 + (i % 2) * 5, 3.6, C.vert, C.vert, 1); }); if (!mal) s += [14, 32].map(function (d, i) { return rond(x + d, 224 + i * 4, 3.6, C.vert, C.vert, 1); }).join('') + trajet('M' + (x + 44) + ' 226H' + (x + 74), x + 76, 226, 0, C.vert, 3); return s; }
    return nom(20, 22, 'Bronche') + br(120) + br(340, 1) + T(120, 162, 'l’air passe', { a: 'middle', t: 15.5 }) + T(340, 162, 'bouchée, infectée', { a: 'middle', t: 15.5 }) + nom(20, 196, 'Canal du pancréas') + pan(120) + pan(340, 1) + T(120, 268, 'les enzymes sortent', { a: 'middle', t: 15.5 }) + T(340, 268, 'elles restent bloquées', { a: 'middle', t: 15.5 }) + nom(120, 292, 'sans la maladie', { a: 'middle', c: C.vert, t: 15 }) + nom(340, 292, 'avec la maladie', { a: 'middle', c: C.rouge, t: 15 });
  }
  function sPers() {
    var s = rond(230, 42, 27, '#FBF1E8', C.encre, 2.6) + trait('M217 70V80C190 84 172 94 168 116L156 206H176L184 148V296H276V148L284 206H304L292 116C288 94 270 84 243 80V70', C.encre, 2.6, '', '#FBF1E8');
    s += trait('M222 104C208 100 194 118 194 148C194 162 206 164 222 158ZM238 104C252 100 266 118 266 148C266 162 254 164 238 158Z', C.rouge, 2.4, '', RO) + trait('M212 186C224 178 248 180 258 188C250 198 226 198 212 194Z', '#8F6417', 2.4, '', '#F3D79A') + trait('M210 214C226 206 252 208 250 222C248 236 212 230 214 246C216 260 250 254 250 266', '#B07A56', 7) + [[178, 104], [283, 104], [178, 130]].map(function (p) { return trait('M' + p[0] + ' ' + p[1] + 'c-5 7 -6 11 0 12c6 -1 5 -5 0 -12Z', C.stylo, 1.6, '', '#A9BCEB'); }).join('');
    s += D(140, 132, 196, 134, { c: C.encre, e: 1.6 }) + nom(134, 118, 'Poumons', { a: 'end', c: C.rouge }) + T(134, 138, 'toux, infections,', { a: 'end', t: 15 }) + T(134, 157, 'souffle qui baisse', { a: 'end', t: 15 });
    s += D(318, 176, 256, 187, { c: C.encre, e: 1.6 }) + nom(322, 170, 'Pancréas', { c: C.or }) + T(322, 190, 'graisses mal', { t: 15 }) + T(322, 209, 'digérées, puis', { t: 15 }) + T(322, 228, 'parfois diabète', { t: 15 });
    s += D(316, 96, 290, 108, { c: C.encre, e: 1.6 }) + nom(322, 82, 'Peau', { c: C.stylo }) + T(322, 102, 'sueur trop salée', { t: 15 });
    s += D(140, 240, 212, 236, { c: C.encre, e: 1.6 }) + nom(134, 226, 'Intestin') .replace('text-anchor="start"', 'text-anchor="end"') + T(134, 246, 'douleurs,', { a: 'end', t: 15 }) + T(134, 265, 'obstruction', { a: 'end', t: 15 });
    return s;
  }
  F.echelles = O.etapes({ v: [460, 300], pas: [
    ['Le gène.', 'Voici les codons 506 à 510 du gène CFTR, brin codant. L’allèle F508del a perdu trois lettres, en jaune. Trois, donc pas de décalage : la suite se lit normalement.', sGene],
    ['La protéine.', 'Il manque un seul acide aminé sur 1 480. Mais il est mal placé : la protéine se replie mal. La cellule la repère et la détruit.', sProt],
    ['La cellule.', 'Le canal n’arrive pas à la membrane. Les ions chlorure ne sortent plus normalement, et l’eau ne suit pas. Le mucus devient épais et collant.', sCell],
    ['L’organe.', 'Le mucus bouche les conduits. Dans la bronche, des bactéries s’installent. Dans le pancréas, les enzymes n’arrivent plus à l’intestin.', sOrg],
    ['La personne.', 'Un seul gène est en cause, et pourtant plusieurs organes souffrent : tous ceux qui utilisent ce canal.', sPers]
  ] });

  /* ---------- 2. le dépistage à la naissance ---------- */
  F.depistage = O.schema({ v: [440, 432], nom: 'Les étapes du dépistage de la mucoviscidose à la naissance', s: (function () {
    var s = boiteT(70, 8, 300, 50, ['Goutte de sang au talon', '48 à 72 heures après la naissance'], { f: GR, t: 16 }) + fleche(220, 60, 220, 82, C.encre) + boiteT(70, 86, 300, 50, ['Dosage de la trypsine', 'haute si le pancréas souffre'], { f: BL, t: 16 });
    s += trajet('M372 111H398V152', 398, 154, 90, C.gris, 2.6) + nom(434, 178, 'basse :', { a: 'end', c: C.gris }) + nom(434, 198, 'arrêt', { a: 'end', c: C.gris }) + nom(232, 158, 'haute', { c: C.rouge }) + fleche(220, 138, 220, 170, C.encre);
    s += boiteT(70, 174, 250, 50, ['Recherche des mutations', 'une trentaine, les plus fréquentes'], { f: VI, t: 16 }).replace(/font-size="16"( text-anchor="middle" font-weight="500")/, 'font-size="15"$1') + nom(232, 246, 'une ou deux trouvées', { c: C.rouge }) + fleche(220, 226, 220, 260, C.encre) + boiteT(70, 264, 300, 50, ['Test de la sueur', 'chlorure, en mmol/L'], { f: JA, t: 16 });
    s += fleche(110, 316, 78, 346, C.encre) + fleche(220, 316, 220, 346, C.encre) + fleche(330, 316, 362, 346, C.encre);
    s += boiteT(8, 350, 130, 72, ['moins de 30', 'normal chez', 'le bébé'], { f: VE, b: C.vert, t: 15.5 }) + boiteT(155, 350, 130, 72, ['30 à 60', 'à refaire,', 'à explorer'], { f: GR, t: 15.5 }) + boiteT(302, 350, 130, 72, ['plus de 60', 'diagnostic', 'confirmé'], { f: RO, b: C.rouge, t: 15.5 });
    return s; })() });

  /* ---------- 3. la thérapie génique, deux chemins ---------- */
  function virus(x, y, r) { var s = '', i; for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += D(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7), { c: '#7A5BA8', e: 2.6 }); } return s + rond(x, y, r, VI, '#7A5BA8', 2.6) + trait('M' + (x - r * .55) + ' ' + y + 'q' + r * .28 + ' ' + -r * .7 + ' ' + r * .55 + ' 0t' + r * .55 + ' 0', C.vert, 3.6); }
  function corps(x, y) { return rond(x, y, 15, '#FBF1E8', C.encre, 2.4) + trait('M' + (x - 24) + ' ' + (y + 66) + 'V' + (y + 38) + 'C' + (x - 24) + ' ' + (y + 14) + ' ' + (x + 24) + ' ' + (y + 14) + ' ' + (x + 24) + ' ' + (y + 38) + 'V' + (y + 66) + 'Z', C.encre, 2.4, '', '#FBF1E8'); }
  function cellule(x, y, r, c) { return rond(x, y, r, c || '#FBF1E8', '#B07A56', 2.6) + rond(x, y, r * .45, '#E3D3E8', '#7A5BA8', 2); }
  F.therapies = O.schema({ v: [440, 420], nom: 'Deux façons d’apporter ou de corriger un gène', s: (function () {
    var s = rr(4, 4, 432, 196, 12, SAIN, C.filet, 2) + rr(4, 214, 432, 202, 12, SAIN, C.filet, 2);
    s += nom(20, 32, 'Dans le corps : l’amyotrophie spinale') + virus(66, 98, 24) + T(66, 158, 'un virus vidé', { a: 'middle', t: 15 }) + T(66, 177, 'porte le gène', { a: 'middle', t: 15 }) + trajet('M112 98H164', 166, 98, 0, C.encre, 3.4) + corps(218, 66) + T(218, 158, 'une seule', { a: 'middle', t: 15 }) + T(218, 177, 'perfusion', { a: 'middle', t: 15 }) + trajet('M268 98H316', 318, 98, 0, C.encre, 3.4) + '<path d="M372 70l9 -20l5 22l20 -10l-10 19l20 8l-21 6l8 20l-19 -11l-8 20l-4 -22l-21 8l12 -18l-19 -9l22 -4l-8 -20Z" fill="#FBF1E8" stroke="#B07A56" stroke-width="2.6" stroke-linejoin="round"/>' + rond(382, 90, 8, '#E3D3E8', '#7A5BA8', 2) + trait('M394 98q4 -8 8 0t8 0', C.vert, 3.2) + T(374, 158, 'neurones du', { a: 'middle', t: 15 }) + T(374, 177, 'mouvement', { a: 'middle', t: 15 });
    s += nom(20, 242, 'Hors du corps : la drépanocytose') + corps(52, 276) + trajet('M88 300H124', 126, 300, 0, C.encre, 3.4) + cellule(160, 292, 20, RO) + cellule(182, 318, 20, RO) + T(168, 366, 'cellules souches', { a: 'middle', t: 15 }) + T(168, 385, 'du sang, prélevées', { a: 'middle', t: 15 }) + trajet('M212 304H250', 252, 304, 0, C.encre, 3.4) + cellule(286, 292, 20, VE) + cellule(308, 318, 20, VE) + T(300, 366, 'ADN modifié', { a: 'middle', t: 15 }) + T(300, 385, 'au laboratoire', { a: 'middle', t: 15 }) + trajet('M338 300H368', 370, 300, 0, C.encre, 3.4) + corps(402, 276) + T(402, 366, 'rendues', { a: 'middle', t: 15 });
    return s; })() });

  /* ---------- arbres généalogiques ---------- */
  function pers(x, y, sexe, o) {
    o = o || {}; var r = 18, s = o.v ? rond(x, y, 26.5, '#FFF3B8', '#E5C73A', 2) : ''; var f = o.m ? C.rouge : SAIN;
    s += sexe === 'h' ? rr(x - r, y - r, 2 * r, 2 * r, 1, f, C.encre, 2.6) : sexe === 'i' ? '<path d="M' + x + ' ' + (y - 22) + 'L' + (x + 22) + ' ' + y + 'L' + x + ' ' + (y + 22) + 'L' + (x - 22) + ' ' + y + 'Z" fill="' + f + '" stroke="' + C.encre + '" stroke-width="2.6"/>' : rond(x, y, r + 1.5, f, C.encre, 2.6);
    if (o.c) s += rond(x, y, 6, C.encre, C.encre, 1); if (o.q) s += T(x, y + 7, '?', { a: 'middle', t: 19, g: 800 });
    if (o.n) s += T(x, y + 41, o.n, { a: 'middle', t: 15, g: 600, c: C.gris }); if (o.g) s += B(x - 24, y + 46, 48, 21, MUT, 'rx="4"') + T(x, y + 62, o.g, { a: 'middle', t: 16, g: 800 }); if (o.g2) s += T(x, y + 60, o.g2, { a: 'middle', t: 15, g: 700 }) ;
    return s;
  }
  function union(x1, x2, y) { return D(x1 + 19, y, x2 - 19, y, { e: 2.6 }); }
  function enfants(xm, y, yb, L, ye) { var s = D(xm, y, xm, yb, { e: 2.6 }), a = Math.min.apply(null, L.concat(xm)), b = Math.max.apply(null, L.concat(xm)); return s + D(a, yb, b, yb, { e: 2.6 }) + L.map(function (x) { return D(x, yb, x, ye - 18, { e: 2.6 }); }).join(''); }
  function gen(L) { return L.map(function (q) { return T(14, q[1] + 6, q[0], { a: 'middle', t: 17, g: 800, c: C.gris }); }).join(''); }
  function tRec(v, g) { return function () {
    var y1 = 34, y2 = 156, y3 = 276, vv = v || [], gg = g || {}, o = function (n, x) { x = x || {}; x.n = n; x.v = vv.indexOf(n) >= 0; x.g = gg[n]; return x; };
    return gen([['I', y1], ['II', y2], ['III', y3]]) + union(80, 160, y1) + union(320, 400, y1) + enfants(120, y1, 116, [80, 160], y2) + enfants(360, y1, 116, [320, 400], y2) + union(160, 320, y2) + enfants(240, y2, 236, [160, 240, 320], y3) +
      pers(80, y1, 'h', o('I-1')) + pers(160, y1, 'f', o('I-2')) + pers(320, y1, 'h', o('I-3')) + pers(400, y1, 'f', o('I-4')) + pers(80, y2, 'f', o('II-1')) + pers(160, y2, 'h', o('II-2')) + pers(320, y2, 'f', o('II-3')) + pers(400, y2, 'h', o('II-4')) + pers(160, y3, 'f', o('III-1', { m: 1 })) + pers(240, y3, 'h', o('III-2')) + pers(320, y3, 'f', o('III-3')); }; }
  function sSignes() {
    var s = pers(70, 50, 'h') + nom(104, 56, 'homme') + pers(270, 50, 'f') + nom(304, 56, 'femme') + pers(70, 116, 'h', { m: 1 }) + nom(104, 122, 'homme atteint') + pers(270, 116, 'f', { m: 1 }) + nom(304, 122, 'femme atteinte');
    s += union(70, 150, 196) + pers(70, 196, 'h') + pers(150, 196, 'f') + nom(184, 202, 'trait horizontal : un couple') + union(70, 150, 262) + enfants(110, 262, 292, [80, 140], 318) + pers(70, 262, 'h') + pers(150, 262, 'f') + pers(80, 318, 'f') + pers(140, 318, 'h') + nom(184, 296, 'leurs enfants, en dessous,') + T(184, 316, 'du plus âgé au plus jeune', { t: 15.5 }); return s;
  }
  F.arbreRec = O.etapes({ v: [460, 346], pas: [
    ['Les signes.', 'Un symbole plein est une personne atteinte. Chaque ligne est une génération, numérotée en chiffres romains. II-3 se lit : deuxième génération, troisième personne.', sSignes],
    ['Cherche un malade et ses deux parents.', 'III-1 est atteinte. Ses parents, II-2 et II-3, ne le sont pas. Tout part de ce trio.', tRec(['III-1', 'II-2', 'II-3'])],
    ['Récessif ou dominant ?', 'III-1 a reçu l’allèle muté d’au moins un parent. Or ses parents sont sains. L’allèle peut donc être présent sans se voir : il est récessif.', tRec(['II-2', 'II-3'])],
    ['Autosome ou chromosome X ?', 'Suppose le gène sur le X. III-1 aurait deux X mutés, dont un venu de son père. Lui n’a qu’un X : il serait atteint. Il est sain. Le gène est donc sur un autosome.', tRec(['III-1', 'II-2'])],
    ['Les génotypes certains.', 'N : allèle normal. m : allèle muté. III-1 a deux allèles mutés, un de chaque parent. Les deux parents sont donc N//m.', tRec([], { 'III-1': 'm//m', 'II-2': 'N//m', 'II-3': 'N//m' })],
    ['Ce que tu ne peux pas savoir.', 'III-2 et III-3 sont sains : N//N ou N//m. On ne tranche pas, on donne une probabilité. Chez les grands-parents, au moins un membre de chaque couple porte l’allèle, sans qu’on sache lequel.', tRec(['III-2', 'III-3'], { 'III-1': 'm//m', 'II-2': 'N//m', 'II-3': 'N//m' })]
  ] });
  var y1 = 34, y2 = 150, y3 = 266;
  var DOM = O.schema({ v: [440, 332], nom: 'Arbre d’une maladie autosomique dominante', s: gen([['I', y1], ['II', y2], ['III', y3]]) + union(170, 250, y1) + enfants(210, y1, 112, [125, 220, 395], y2) + union(60, 125, y2) + enfants(92, y2, 228, [60, 125], y3) + union(220, 295, y2) + enfants(258, y2, 228, [225, 290], y3) +
    pers(170, y1, 'h', { m: 1, n: 'I-1', g2: 'M//n' }) + pers(250, y1, 'f', { n: 'I-2', g2: 'n//n' }) + pers(60, y2, 'h', { n: 'II-1', g2: 'n//n' }) + pers(125, y2, 'f', { m: 1, n: 'II-2', g2: 'M//n' }) + pers(220, y2, 'h', { n: 'II-3', g2: 'n//n' }) + pers(295, y2, 'f', { n: 'II-4', g2: 'n//n' }) + pers(395, y2, 'h', { m: 1, n: 'II-5', g2: 'M//n' }) + pers(60, y3, 'f', { n: 'III-1', g2: 'n//n' }) + pers(125, y3, 'h', { m: 1, n: 'III-2', g2: 'M//n' }) + pers(225, y3, 'h', { n: 'III-3', g2: 'n//n' }) + pers(290, y3, 'f', { n: 'III-4', g2: 'n//n' }) });
  var LX = O.schema({ v: [440, 332], nom: 'Arbre d’une maladie récessive liée à l’X', s: gen([['I', y1], ['II', y2], ['III', y3]]) + union(170, 250, y1) + enfants(210, y1, 112, [60, 215, 310], y2) + union(60, 130, y2) + enfants(95, y2, 228, [62, 128], y3) + union(310, 385, y2) + enfants(348, y2, 228, [275, 345, 412], y3) +
    pers(170, y1, 'h', { n: 'I-1' }) + pers(250, y1, 'f', { c: 1, n: 'I-2' }) + pers(60, y2, 'h', { m: 1, n: 'II-1' }) + pers(130, y2, 'f', { n: 'II-2' }) + pers(215, y2, 'h', { n: 'II-3' }) + pers(310, y2, 'f', { c: 1, n: 'II-4' }) + pers(385, y2, 'h', { n: 'II-5' }) + pers(62, y3, 'f', { c: 1, n: 'III-1' }) + pers(128, y3, 'h', { n: 'III-2' }) + pers(275, y3, 'h', { m: 1, n: 'III-3' }) + pers(345, y3, 'f', { n: 'III-4' }) + pers(412, y3, 'f', { c: 1, n: 'III-5' }) + rond(30, 322, 6, C.encre, C.encre, 1) + nom(44, 327, 'au centre : conductrice', { t: 15 }) });
  F.arbres2 = O.vues({ V: [['Dominante', DOM], ['Liée à l’X', LX]] });

  /* ---------- tableaux de croisement ---------- */
  function sup(x, y, t, o) { o = o || {}; var k = o.t || 18; return '<text x="' + x + '" y="' + y + '" font-size="' + k + '" text-anchor="middle" font-weight="800" fill="' + (o.c || C.encre) + '">' + t.replace(/\^(.)/g, '<tspan dy="-6" font-size="' + Math.round(k * .84) + '">$1</tspan><tspan dy="6" font-size="' + k + '">​</tspan>') + '</text>'; }
  function croise(o) { return O.schema({ v: [440, 330], nom: o.nom, s: (function () {
    var x0 = 118, yy = 86, l = 152, h = 78, s = sup(x0 + l, 22, o.m, { t: 16 }) + '<g transform="rotate(-90 20 ' + (yy + h) + ')">' + sup(20, yy + h + 6, o.p, { t: 16 }) + '</g>';
    o.gm.forEach(function (g, i) { s += rond(x0 + l * (i + .5), 56, 23, g[1] ? RO : BL, g[1] ? C.rouge : C.stylo, 2.4) + sup(x0 + l * (i + .5), 63, g[0]); }); o.gp.forEach(function (g, i) { s += rond(82, yy + h * (i + .5), 23, g[1] ? RO : BL, g[1] ? C.rouge : C.stylo, 2.4) + sup(82, yy + h * (i + .5) + 7, g[0]); });
    o.k.forEach(function (c, i) { var x = x0 + (i % 2) * l, y = yy + Math.floor(i / 2) * h; s += rr(x, y, l, h, 0, c[2] === 2 ? RO : c[2] === 1 ? JA : SAIN, C.encre, 2) + sup(x + l / 2, y + 33, c[0], { t: 19 }) + T(x + l / 2, y + 60, c[1], { a: 'middle', t: 16, g: c[2] === 2 ? 800 : 500, c: c[2] === 2 ? C.rouge : C.encre }); });
    return s + o.b.map(function (t, i) { return nom(220, 274 + i * 24, t, { a: 'middle', c: i ? C.gris : C.encre }); }).join(''); })() }); }
  F.echiquier = O.vues({ V: [
    ['Récessive', croise({ nom: 'Deux parents porteurs sains', m: 'Mère N//m', p: 'Père N//m', gm: [['N'], ['m', 1]], gp: [['N'], ['m', 1]], k: [['N//N', 'sain', 0], ['N//m', 'porteur sain', 1], ['N//m', 'porteur sain', 1], ['m//m', 'atteint', 2]], b: ['Atteint : 1 sur 4', 'Porteur sain : 2 sur 4'] })],
    ['Dominante', croise({ nom: 'Un parent atteint d’une maladie dominante', m: 'Mère M//n, atteinte', p: 'Père n//n', gm: [['M', 1], ['n']], gp: [['n'], ['n']], k: [['M//n', 'atteint', 2], ['n//n', 'sain', 0], ['M//n', 'atteint', 2], ['n//n', 'sain', 0]], b: ['Atteint : 2 sur 4, soit 1 sur 2', 'Aucun porteur sain : l’allèle se voit'] })],
    ['Liée à l’X', croise({ nom: 'Mère conductrice, père sain', m: 'Mère X^N//X^m, conductrice', p: 'Père X^N//Y', gm: [['X^N'], ['X^m', 1]], gp: [['X^N'], ['Y']], k: [['X^N//X^N', 'fille saine', 0], ['X^N//X^m', 'fille conductrice', 1], ['X^N//Y', 'garçon sain', 0], ['X^m//Y', 'garçon atteint', 2]], b: ['Garçon : 1 sur 2 est atteint', 'Fille : 1 sur 2 est conductrice'] })]
  ] });

  /* ---------- risque dans deux groupes : 400 points chacun, comptés exactement ---------- */
  F.groupes = O.schema({ v: [440, 300], nom: 'Quatre cents personnes exposées, quatre cents non exposées', s: (function () {
    function g(x0, k, gr) { var h = hasard(gr), M = {}, n = 0, s = '', i; while (n < k) { i = Math.floor(h() * 400); if (!M[i]) { M[i] = 1; n++; } } for (i = 0; i < 400; i++) { var x = x0 + (i % 20) * 9.9, y = 48 + Math.floor(i / 20) * 9.9; s += M[i] ? '' : '<circle cx="' + O.r1(x) + '" cy="' + O.r1(y) + '" r="3" fill="#9FB0DA"/>'; } for (i = 0; i < 400; i++) if (M[i]) s += '<rect x="' + O.r1(x0 + (i % 20) * 9.9 - 4.6) + '" y="' + O.r1(48 + Math.floor(i / 20) * 9.9 - 4.6) + '" width="9.2" height="9.2" fill="' + C.rouge + '" stroke="' + C.encre + '" stroke-width="1.2"/>'; return s; }
    return nom(108, 28, 'Exposés : 400', { a: 'middle' }) + nom(332, 28, 'Non exposés : 400', { a: 'middle' }) + g(14, 24, 7919) + g(238, 8, 104729) + nom(108, 268, '24 malades : 6 %', { a: 'middle', c: C.rouge }) + nom(332, 268, '8 malades : 2 %', { a: 'middle', c: C.rouge }) + '<rect x="160" y="282" width="10" height="10" fill="' + C.rouge + '" stroke="' + C.encre + '" stroke-width="1.2"/>' + T(178, 292, 'une personne malade', { t: 15 }); })() });
  function brq(L) { return O.barres({ nom: 'Part de malades avec et sans briquet', max: 2.6, L: L }); }
  F.briquet = O.vues({ V: [
    ['Tout le monde', brq([['Avec un briquet', .92, '92 sur 10 000', C.rouge], ['Sans briquet', .38, '38 sur 10 000', C.stylo]])],
    ['Fumeurs', brq([['Avec un briquet', 2, '80 sur 4 000', C.rouge], ['Sans briquet', 2, '20 sur 1 000', C.stylo]])],
    ['Non-fumeurs', brq([['Avec un briquet', .2, '12 sur 6 000', C.rouge], ['Sans briquet', .2, '18 sur 9 000', C.stylo]])]
  ] });

  /* ---------- accélérateurs et freins ---------- */
  function paire(x, y, a, b, c) { function ch(X, m) { return rr(X, y, 18, 78, 9, BL, C.stylo, 2) + rr(X - 3, y + 26, 24, 20, 3, m ? MUT : c, C.encre, 2) + (m ? croix(X + 9, y + 36, 5, C.encre, 2.4) : ''); } return ch(x - 28, a) + ch(x + 10, b); }
  function tas(x, y, n) { var L = [[0, 0], [22, 2], [-21, 3], [11, -18], [-11, -17], [0, 20], [21, 22], [-22, 23], [32, -16]], s = ''; for (var i = 0; i < n; i++) s += rond(x + L[i][0], y + L[i][1], 11, n > 1 ? RO : '#FBF1E8', n > 1 ? C.rouge : '#B07A56', 2.2) + rond(x + L[i][0], y + L[i][1], 4, '#7A5BA8', '#7A5BA8', 1); return s; }
  F.freins = O.panneaux({ v: [190, 176], min: 150, libre: true, nom: 'Accélérateur bloqué, frein perdu', P: [
    ['Un accélérateur bloqué.', 'Un seul allèle muté suffit : la protéine reste active en permanence. C’est un oncogène.', nom(48, 20, 'gène', { a: 'middle', t: 17 }) + paire(48, 34, 0, 1, '#C7E5D3') + trajet('M88 74H112', 114, 74, 0, C.encre, 3) + tas(150, 74, 8) + nom(146, 138, 'divisions', { a: 'middle', t: 16, c: C.rouge }) + nom(146, 158, 'sans ordre', { a: 'middle', t: 16, c: C.rouge })],
    ['Un frein perdu sur deux.', 'Le second allèle fabrique encore la protéine qui freine. La cellule reste sous contrôle.', nom(48, 20, 'gène', { a: 'middle', t: 17 }) + paire(48, 34, 0, 1, '#F0A99B') + trajet('M88 74H112', 114, 74, 0, C.encre, 3) + tas(150, 74, 1) + nom(146, 138, 'encore', { a: 'middle', t: 16, c: C.vert }) + nom(146, 158, 'freinée', { a: 'middle', t: 16, c: C.vert })],
    ['Les deux freins perdus.', 'Plus rien n’arrête la cellule abîmée. Il faut en général perdre les deux allèles.', nom(48, 20, 'gène', { a: 'middle', t: 17 }) + paire(48, 34, 1, 1, '#F0A99B') + trajet('M88 74H112', 114, 74, 0, C.encre, 3) + tas(150, 74, 8) + nom(146, 138, 'plus rien', { a: 'middle', t: 16, c: C.rouge }) + nom(146, 158, 'ne freine', { a: 'middle', t: 16, c: C.rouge })]
  ] });

  /* ---------- la naissance d'un cancer ---------- */
  var NIV = ['#FBF1E8', '#F9D9C9', '#F0A48F', '#D9553C'];
  function cc(x, y, n, r) { r = r || 15; var s = rond(x, y, r, NIV[n], n ? '#8E2A18' : '#B07A56', 2.2), k; for (k = 0; k < n; k++) s += rond(x + (k - (n - 1) / 2) * 7.5, y, 2.7, C.encre, C.encre, .6); return s; }
  function tissu(etages, casse, plus) { return function () {
    var s = B(0, 214, 460, 86, '#FCEDE6') + trait('M0 272H460', '#A5482F', 32) + trait('M0 272H460', '#EE8D7B', 26) + [[40, 268], [120, 277], [300, 268], [410, 276]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="11" ry="7" fill="#C8371F" stroke="#7E1E10" stroke-width="1.6"/>'; }).join('');
    s += casse ? trait('M0 214H176M284 214H460', '#B07A56', 5) : trait('M0 214H460', '#B07A56', 5);
    etages.forEach(function (e) { s += cc(e[0], e[1], e[2]); }); return s + (plus || ''); }; }
  function rang(m) { var L = [], i; for (i = 0; i < 15; i++) L.push([16 + i * 30.6, 196, (m && m[i]) || 0]); return L; }
  function bosse(L, n) { return L.map(function (p) { return [p[0], p[1], p[2] == null ? n : p[2]]; }); }
  var B1 = [[199, 168], [230, 168], [261, 168], [214, 141], [245, 141]], B2 = B1.concat([[169, 170], [291, 170], [184, 143], [276, 143], [199, 115], [230, 114], [261, 115]]), B3 = B2.concat([[139, 171], [321, 171], [154, 146], [306, 146], [169, 118], [291, 118], [214, 88], [245, 88], [184, 91], [276, 91], [230, 62], [200, 65], [260, 65]]);
  function lb(x, y, t, a, c) { return nom(x, y, t, { a: a, c: c }); }
  F.clone = O.etapes({ v: [460, 300], pas: [
    ['Un tissu normal.', 'Une couche de cellules, posée sur une membrane. En dessous, un vaisseau. Une cellule ne se divise que pour remplacer celle qui meurt.', tissu(rang(), 0, lb(20, 160, 'cellules') + lb(20, 236, 'membrane', 'start', '#8A5836') + lb(440, 250, 'vaisseau', 'end', '#A5482F'))],
    ['Une première mutation.', 'Au hasard, dans une cellule, un gène qui pousse à la division reste bloqué en marche. Un point noir marque chaque mutation qui compte. Rien ne se voit encore.', tissu(rang({ 7: 1 }), 0, trajet('M230 118V168', 230, 170, 90, C.encre, 3.4) + lb(230, 106, 'une cellule sur des milliards', 'middle'))],
    ['Un premier clone.', 'Elle se divise un peu plus que ses voisines. Toutes ses descendantes portent la même mutation : c’est un clone. Il forme une petite bosse, bénigne.', tissu(rang({ 5: 1, 6: 1, 7: 1, 8: 1, 9: 1 }).concat(bosse(B1, 1)), 0, lb(230, 106, 'tumeur bénigne', 'middle'))],
    ['Une deuxième mutation, dans ce clone.', 'Plus un clone est grand, plus il a de chances d’être touché à nouveau. Une de ses cellules gagne un second avantage. Son clone prend le dessus.', tissu(rang({ 4: 1, 5: 1, 6: 2, 7: 2, 8: 2, 9: 1, 10: 1 }).concat(bosse(B2.map(function (p, i) { return [p[0], p[1], i < 5 || i > 8 ? 2 : 1]; }))), 0, lb(230, 80, 'un clone dans le clone', 'middle'))],
    ['D’autres mutations s’ajoutent.', 'La réparation de l’ADN ou la mort programmée ne marche plus. Les erreurs s’accumulent plus vite. La tumeur grossit et fait pousser des vaisseaux vers elle.', tissu(rang({ 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 3, 9: 2, 10: 2, 11: 1 }).concat(bosse(B3.map(function (p, i) { return [p[0], p[1], i % 5 === 1 ? 2 : 3]; }))), 0, trait('M330 268C352 220 352 150 318 128C300 116 292 110 284 104', '#C8371F', 6) + lb(362, 150, 'nouveau') + lb(362, 170, 'vaisseau'))],
    ['Elle envahit et se disperse.', 'Des cellules traversent la membrane. La tumeur est devenue maligne : c’est un cancer. Certaines passent dans le sang et s’installent ailleurs : ce sont les métastases.', tissu(rang({ 3: 2, 4: 3, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3, 11: 2 }).concat(bosse(B3, 3)).concat([[199, 226, 3], [230, 228, 3], [261, 226, 3], [214, 250, 3], [246, 252, 3], [250, 274, 3], [345, 272, 3]]), 1, trajet('M366 272H402', 404, 272, 0, C.encre, 3.4) + lb(452, 244, 'vers un autre organe', 'end'))]
  ] });

  /* ---------- deux coups ou un seul ---------- */
  F.deuxcoups = O.schema({ v: [440, 344], nom: 'Un allèle hérité muté fait gagner une étape', s: (function () {
    function cel(x, y, a, b) { return rond(x, y, 42, a && b ? RO : '#FBF1E8', a && b ? C.rouge : '#B07A56', 3) + '<g transform="translate(' + x + ' ' + (y - 31) + ') scale(.8)">' + paire(4.5, 0, a, b, '#F0A99B') + '</g>'; }
    function fl(x1, x2, y, t) { return trajet('M' + x1 + ' ' + y + 'H' + (x2 - 4), x2, y, 0, C.encre, 3.4) + T((x1 + x2) / 2, y - 12, t, { a: 'middle', t: 15, g: 700 }); }
    return rr(4, 4, 432, 160, 12, SAIN, C.filet, 2) + nom(18, 30, 'Sans allèle hérité') + cel(66, 88, 0, 0) + fl(116, 166, 88, 'hasard') + cel(218, 88, 0, 1) + fl(268, 318, 88, 'hasard') + cel(372, 88, 1, 1) + T(66, 152, 'à la naissance', { a: 'middle', t: 15 }) + T(218, 152, 'encore freinée', { a: 'middle', t: 15 }) + T(372, 152, 'plus de frein', { a: 'middle', t: 15 }) +
      rr(4, 178, 432, 160, 12, SAIN, C.filet, 2) + nom(18, 204, 'Avec un allèle hérité muté') + cel(218, 262, 0, 1) + fl(268, 318, 262, 'hasard') + cel(372, 262, 1, 1) + T(218, 326, 'dès la naissance', { a: 'middle', t: 15 }) + T(372, 326, 'plus de frein', { a: 'middle', t: 15 }) + T(20, 252, 'dans toutes', { t: 15 }) + T(20, 272, 'les cellules', { t: 15 }) + T(20, 292, 'du corps', { t: 15 }) + trajet('M112 262H158', 160, 262, 0, C.gris, 2.6); })() });

  /* ---------- bactéries ---------- */
  function bact(x, y, a, r, o) { o = o || {}; var k = o.k || 1; return '<g transform="translate(' + O.r1(x) + ' ' + O.r1(y) + ') rotate(' + Math.round(a) + ') scale(' + k + ')"' + (o.mort ? ' opacity=".38"' : '') + '>' + (r ? '<rect x="-18" y="-10.5" width="36" height="21" rx="10.5" fill="none" stroke="' + C.rouge + '" stroke-width="2.4"/>' : '') + '<rect x="-13" y="-6" width="26" height="12" rx="6" fill="' + (r ? '#E2705A' : '#A9BCEB') + '" stroke="' + (r ? '#7E1E10' : C.stylo) + '" stroke-width="2"/></g>' + (o.mort ? croix(x, y, 6, C.gris, 2) : ''); }
  var POS = (function () { var h = hasard(4243), L = [], i, j; for (j = 0; j < 6; j++) for (i = 0; i < 10; i++) L.push([36 + i * 43 + (h() - .5) * 11, 36 + j * 38.5 + (h() - .5) * 9, h() * 180]); return L; })(), RES = [23, 38];
  function pop(f) { return function () { return rr(4, 4, 452, 256, 26, '#FBF8EE', C.encre, 2.6) + POS.map(function (p, i) { return f(p, i) || ''; }).join('') + bact(52, 284, 0, 0) + T(76, 290, 'sensible', { t: 16, g: 700, c: C.stylo }) + bact(216, 284, 0, 1) + T(244, 290, 'résistante', { t: 16, g: 700, c: C.rouge }); }; }
  F.selection = O.etapes({ v: [460, 304], pas: [
    ['Avant tout traitement.', 'Des millions de bactéries, presque toutes sensibles. Quelques-unes sont déjà résistantes, à cause de mutations dues au hasard. Ici on en montre 2 sur 60. En vrai, elles sont bien plus rares.', pop(function (p, i) { return bact(p[0], p[1], p[2], RES.indexOf(i) >= 0); })],
    ['L’antibiotique arrive.', 'Il tue les sensibles, ou les empêche de se diviser. Il n’a rien changé dans l’ADN des résistantes : elles l’étaient avant.', pop(function (p, i) { return bact(p[0], p[1], p[2], RES.indexOf(i) >= 0, { mort: RES.indexOf(i) < 0 }); })],
    ['Il reste peu de bactéries.', 'Le malade se sent mieux. Souvent, ses défenses éliminent les dernières. Mais les survivantes ont maintenant de la place et de la nourriture.', pop(function (p, i) { return RES.indexOf(i) >= 0 || i === 51 ? bact(p[0], p[1], p[2], i !== 51) : ''; })],
    ['Les résistantes se multiplient.', 'Chaque division donne deux résistantes. La population revient, mais elle a changé : la résistance était rare, elle est devenue la règle.', pop(function (p, i) { return i % 13 === 12 ? '' : bact(p[0], p[1], p[2], i !== 51); })],
    ['Le même antibiotique ne sert plus.', 'Une seconde cure ne fait presque rien. Et ces bactéries peuvent passer à une autre personne, qui n’a jamais pris cet antibiotique.', pop(function (p, i) { return i % 13 === 12 ? '' : bact(p[0], p[1], p[2], i !== 51, { mort: i === 51 }); })]
  ] });
  var EXP = [[0, '1'], [2, '100'], [4, '10⁴'], [6, '10⁶'], [8, '10⁸'], [10, '10¹⁰']];
  function cou(L, plus) { var g = { nom: 'Nombre de bactéries au cours du temps', x: { min: 0, max: 36, t: [0, 6, 12, 18, 24, 30, 36], nom: 'Temps, en heures' }, y: { min: 0, max: 10, t: EXP, nom: 'Nombre de bactéries' }, courbes: L, h: [290, 340] }; Object.keys(plus || {}).forEach(function (k) { g[k] = plus[k]; }); return O.graphe(g); }
  function res(t) { return Math.min(9, 1 + t * Math.LOG10E * Math.LN2 / 1); }
  F.courbes = O.vues({ V: [
    ['Avec l’antibiotique', cou([{ f: function (t) { return Math.max(0, 9 - t / 3); }, a: 27, c: C.stylo, nom: 'sensibles', en: [2.4, 9.3] }, { f: res, c: C.rouge, nom: 'résistantes', en: [21.5, 6.2] }], { zones: [{ x1: 8, x2: 17, c: '#FFF3B8', nom: 'le malade va mieux' }] })],
    ['Sans antibiotique', cou([{ f: function () { return 9; }, c: C.stylo, nom: 'sensibles', en: [4, 9.4] }, { f: function () { return 1; }, c: C.rouge, nom: 'résistantes', en: [4, 1.5] }])]
  ] });

  /* ---------- la copie au tampon ---------- */
  var COL = [[-44, -34], [-8, -50], [34, -40], [54, -4], [18, -8], [-26, -6], [-58, 8], [-36, 36], [0, 30], [38, 34], [10, 58]], CR = [4, 7];
  F.replique = O.schema({ v: [440, 372], nom: 'La copie au tampon des colonies', s: (function () {
    function boite(x, y, f, L, mq) { return rond(x, y, 82, SAIN, C.encre, 2.6) + rond(x, y, 75, f, C.gris, 1.6) + L.map(function (i) { var p = COL[i], r = CR.indexOf(i) >= 0 && mq; return (r ? rond(x + p[0], y + p[1], 14, 'none', C.rouge, 2.4) : '') + rond(x + p[0], y + p[1], 8.5, r ? '#E2705A' : '#F5EBCB', r ? '#7E1E10' : '#8A7A45', 2); }).join(''); }
    var T0 = COL.map(function (p, i) { return i; });
    return nom(98, 22, '1. Sans antibiotique', { a: 'middle' }) + boite(98, 116, '#FBF3DC', T0) + rr(190, 92, 60, 40, 6, VI, '#7A5BA8', 2.4) + T(220, 118, 'tampon', { a: 'middle', t: 15.5, g: 700 }) + trajet('M184 150H252', 254, 150, 0, C.encre, 3.4) + nom(340, 22, '2. Avec antibiotique', { a: 'middle' }) + boite(340, 116, '#E4EEF8', CR, 1) + T(340, 222, 'deux colonies poussent', { a: 'middle', t: 15.5 }) + T(98, 222, 'onze colonies', { a: 'middle', t: 15.5 }) +
      trajet('M340 236V262H256', 252, 262, 180, C.encre, 3.4) + rr(10, 240, 238, 124, 12, JA, C.or, 2) + nom(24, 266, '3. Retour à la boîte 1') + T(24, 290, 'Mêmes places : résistantes.', { t: 15.5 }) + T(24, 312, 'Autres places : sensibles.', { t: 15.5 }) + T(24, 340, 'Elles n’avaient jamais', { t: 15.5, g: 700 }) + T(24, 358, 'rencontré l’antibiotique.', { t: 15.5, g: 700 }) + T(270, 300, 'La résistance', { t: 15.5, c: C.rouge, g: 700 }) + T(270, 320, 'était là avant.', { t: 15.5, c: C.rouge, g: 700 }); })() });

  /* ---------- la conjugaison ---------- */
  function bg(x, y, c) { return rr(x - 40, y - 24, 80, 48, 24, c, C.encre, 2.6) + trait('M' + (x - 24) + ' ' + (y + 4) + 'c4 -14 14 -10 16 -2s12 6 10 -6s-14 -6 -8 8', C.stylo, 2.6); }
  function pl(x, y) { return rond(x, y, 8.5, 'none', C.rouge, 4); }
  F.conjugaison = O.panneaux({ v: [220, 96], min: 210, nom: 'Le transfert d’un plasmide', P: [
    ['Deux bactéries voisines.', 'La première porte un plasmide avec un gène de résistance. La seconde n’en a pas.', bg(50, 48, RO) + pl(72, 48) + bg(170, 48, BL)],
    ['Un pont.', 'La première lance un fin filament, le pilus. Il accroche la seconde et la tire contre elle.', bg(50, 48, RO) + pl(72, 48) + bg(170, 48, BL) + trait('M91 44C104 38 116 50 129 44', C.encre, 4)],
    ['Une copie passe.', 'Un brin du plasmide traverse. Chaque bactérie refait le brin qui lui manque.', bg(64, 48, RO) + pl(86, 48) + bg(156, 48, BL) + D(96, 48, 122, 48, { c: C.rouge, e: 4, p: '3 6' }) + '<path d="M120 42l10 6l-10 6Z" fill="' + C.rouge + '"/>'],
    ['Deux résistantes.', 'Les deux ont le plasmide. Chacune peut recommencer, parfois avec une autre espèce.', bg(50, 48, RO) + pl(72, 48) + bg(170, 48, RO) + pl(192, 48)]
  ] });

  /* ---------- antibiogramme, à l'échelle : 4,4 unités par millimètre, boîte de 90 mm, disque de 6 mm ---------- */
  function gram(V, mes) { return O.schema({ v: [440, 420], nom: 'Boîte d’antibiogramme' + (mes ? ' avec les mesures' : ''), s: (function () {
    var k = 4.4, cx = 220, cy = 210, s = rond(cx, cy, 45 * k, SAIN, C.encre, 3) + rond(cx, cy, 45 * k - 6, '#DCCB93', '#8A7A45', 1.6), h = hasard(911), i; for (i = 0; i < 420; i++) { var a = h() * 6.2832, r = Math.sqrt(h()) * (45 * k - 9); s += '<circle cx="' + O.r1(cx + Math.cos(a) * r) + '" cy="' + O.r1(cy + Math.sin(a) * r) + '" r="1.5" fill="#B7A265"/>'; }
    var Q = V.map(function (v, j) { var a = -Math.PI / 2 + j * Math.PI / 3; return [cx + Math.cos(a) * 28 * k, cy + Math.sin(a) * 28 * k, v]; });
    Q.forEach(function (q) { if (q[2] > 6) s += rond(q[0], q[1], q[2] * k / 2, '#FBF6E4', '#8A7A45', 1.4); });
    Q.forEach(function (q, j) { s += rond(q[0], q[1], 3 * k, '#FFFFFF', C.encre, 2) + T(q[0], q[1] + 6, j + 1, { a: 'middle', t: 17, g: 800 }); if (mes) { var R = q[2] * k / 2; s += (q[2] > 6 ? D(q[0] - R, q[1], q[0] - 15, q[1], { c: C.rouge, e: 2.4 }) + D(q[0] + 15, q[1], q[0] + R, q[1], { c: C.rouge, e: 2.4 }) : '') + nom(q[0], q[1] + 32, q[2] + ' mm', { a: 'middle', c: C.rouge }); } });
    return s; })() }); }
  F.antibio = O.vues({ V: [['La boîte', gram([6, 10, 21, 28, 20, 24])], ['Les diamètres', gram([6, 10, 21, 28, 20, 24], 1)]] });
  F.antibioCas = gram([6, 6, 17, 13, 22, 20], 1);

  /* ---------- l'arbre du cas 1 ---------- */
  F.arbreCas = O.schema({ v: [440, 404], nom: 'La famille d’Anna, quatre générations', s: (function () {
    var a = 34, b = 138, c = 242, d = 346; return gen([['I', a], ['II', b], ['III', c], ['IV', d]]) + union(130, 210, a) + enfants(170, a, 98, [120, 230], b) + union(230, 310, b) + enfants(270, b, 202, [160, 270], c) + union(270, 360, c) + enfants(315, c, 304, [315], d) +
      pers(130, a, 'h', { m: 1, n: 'I-1' }) + pers(210, a, 'f', { n: 'I-2' }) + pers(120, b, 'h', { n: 'II-1' }) + pers(230, b, 'f', { n: 'II-2' }) + pers(310, b, 'h', { n: 'II-3' }) + pers(160, c, 'h', { m: 1, n: 'III-1' }) + pers(270, c, 'f', { n: 'III-2', v: 1 }) + pers(360, c, 'h', { n: 'III-3' }) + pers(315, d, 'i', { q: 1 }) + nom(236, c + 6, 'Anna', { a: 'end' }) + T(284, d - 2, 'enfant à naître,', { a: 'end', t: 15.5 }) + T(284, d + 18, 'sexe inconnu', { a: 'end', t: 15.5 }); })() });
})(window);
