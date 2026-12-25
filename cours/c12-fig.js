/* Les figures du cours « Le muscle et son énergie ». Sarcomère à l'échelle, courbes calculées.
   Une couleur, un sens : myosine rouge, actine bleue, calcium jaune, ATP vert, voies sans dioxygène orangé, respiration rouge sombre. */
(function (G) {
  var LIO = G.LIO, F = LIO.figs('c12'), O = LIO.dessin, C = O.C, T = O.T, D = O.D, B = O.B, P = O.P, r1 = O.r1, nom = O.nom, trajet = O.trajet, fleche = O.fleche, boiteT = O.boiteT;
  var MYO = '#C8371F', ACT = '#2F4FA8', CA = '#FFD23F', ANA = '#B4530A', AERO = '#8E1F2F';
  function rond(x, y, r, f, c, e) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + f + '" stroke="' + (c || C.encre) + '" stroke-width="' + (e == null ? 2 : e) + '"/>'; }
  function trace(d, c, e, p, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + e + '" stroke-linecap="' + (p ? 'butt' : 'round') + '" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  function ell(x, y, a, b, f, c, e, t) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(a) + '" ry="' + r1(b) + '" fill="' + f + '" stroke="' + (c || C.encre) + '" stroke-width="' + (e == null ? 2 : e) + '"' + (t ? ' transform="rotate(' + t + ' ' + r1(x) + ' ' + r1(y) + ')"' : '') + '/>'; }
  function calcium(x, y, r) { return rond(x, y, r || 8, CA, C.encre, 1.8); }

  /* ---------- partie 1 ---------- */
  F.niveaux = O.planche({ img: O.img('muscle-niveaux'), i: [40, 200, 1320, 390], v: [20, 100, 1360, 620], nom: 'Du muscle à la myofibrille, quatre niveaux emboîtés', pts: [
    [175, 400, 'Tendon', 'il attache le muscle à l’os'],
    [330, 400, 'Muscle', 'ici coupé au milieu de son ventre'],
    [548, 262, 'Faisceau, vu en coupe', 'un paquet de fibres', 548, 170],
    [606, 355, 'Enveloppe du faisceau', 'du tissu conjonctif, tiré comme une manche', 690, 220],
    [780, 420, 'Faisceau, sorti du muscle', 'des dizaines de fibres côte à côte', 740, 590],
    [700, 370, 'Capillaires', 'ils courent entre les fibres et leur livrent le dioxygène', 640, 640],
    [960, 420, 'Fibre musculaire', 'une seule cellule, très longue', 930, 590],
    [868, 368, 'Noyau', 'une fibre en a beaucoup, juste sous sa membrane', 880, 230],
    [1112, 380, 'Myofibrilles, vues en coupe', 'elles remplissent presque toute la fibre', 1090, 240],
    [1230, 405, 'Myofibrille', 'un cordon rayé, d’environ 1 µm de large', 1240, 300]] });
  /* un ventre de muscle : volume constant, donc plus court = plus épais */
  function ventre(x1, y1, x2, y2, cx, cy, ep, actif) { var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, i, a = [], b = []; function pt(t, d) { var s = 1 - t, X = s * s * x1 + 2 * s * t * cx + t * t * x2, Y = s * s * y1 + 2 * s * t * cy + t * t * y2; return [X - uy * d, Y + ux * d]; }
    for (i = 0; i <= 24; i++) { var t = .16 + .68 * i / 24, h = ep * Math.sin(Math.PI * i / 24); a.push(pt(t, h)); b.unshift(pt(t, -h)); }
    var q = []; for (i = 0; i <= 20; i++) q.push(pt(i / 20, 0)); return P(q, { c: C.encre, e: 9 }) + P(q, { c: '#F4F1E6', e: 5.5 }) + P(a.concat(b), { ferme: 1, f: actif ? '#E58B78' : '#F6D9D2', c: C.encre, e: 2.6 }); }
  function bras(n) { var fl = n === 1, ang = (fl ? -38 : 62) * Math.PI / 180, ex = 210, ey = 262, dx = Math.cos(ang), dy = Math.sin(ang), s = '', L = 176;
    /* os : omoplate, humérus, avant-bras ; l'olécrâne dépasse derrière le coude */
    s += trace('M210 74L' + ex + ' ' + (ey - 6), C.encre, 25) + trace('M210 74L' + ex + ' ' + (ey - 6), '#F4EBD3', 20) + ell(196, 52, 46, 24, '#F4EBD3', C.encre, 2.6, -18);
    s += trace('M' + r1(ex - 24 * dx) + ' ' + r1(ey - 24 * dy) + 'L' + r1(ex + L * dx) + ' ' + r1(ey + L * dy), C.encre, 23) + trace('M' + r1(ex - 24 * dx) + ' ' + r1(ey - 24 * dy) + 'L' + r1(ex + L * dx) + ' ' + r1(ey + L * dy), '#F4EBD3', 18) + rond(ex, ey, 7, '#fff', C.encre, 2.4);
    var bx = ex + 40 * dx, by = ey + 40 * dy, tx = ex - 26 * dx, ty = ey - 26 * dy;
    s += ventre(226, 48, bx, by, fl ? 268 : 262, 160, fl ? 27 : 17, fl) + ventre(203, 92, tx, ty, fl ? 146 : 160, 180, fl ? 14 : 24, n === 2); return s; }
  F.antagonistes = O.etapes({ v: [460, 440], fond: function (n) { return bras(n); }, pas: [
    ['Bras tendu, au repos.', 'Deux muscles se font face. Le biceps passe devant l’os du bras, le triceps derrière. Chacun franchit le coude et s’attache sur l’avant-bras.', nom(286, 140, 'biceps') + nom(140, 200, 'triceps', { a: 'end' }) + nom(196, 270, 'coude', { a: 'end' }) + nom(60, 40, 'épaule')],
    ['Plier : le biceps se contracte.', 'Il raccourcit, s’épaissit et tire l’avant-bras vers le haut. Le triceps se relâche et se laisse étirer.', nom(300, 100, 'biceps contracté', { c: MYO }) + nom(150, 170, 'triceps', { a: 'end' }) + nom(150, 190, 'relâché', { a: 'end' }) + trajet('M398 258Q414 208 398 158', 397, 154, -100, C.stylo, 3.6)],
    ['Tendre : le triceps se contracte.', 'Il tire l’olécrâne, la pointe du coude, vers le haut. L’avant-bras descend. Le biceps n’a pas poussé : il s’est laissé étirer.', nom(290, 140, 'biceps') + nom(290, 160, 'relâché') + nom(132, 190, 'triceps', { a: 'end', c: MYO }) + nom(132, 210, 'contracté', { a: 'end', c: MYO }) + trajet('M392 330Q388 390 350 424', 346, 427, 142, C.stylo, 3.6)]
  ] });

  /* ---------- partie 2 : le sarcomère à l'échelle. 100 unités = 1 µm ; myosine 1,6 µm ; actine 1,0 µm de chaque côté ---------- */
  var U = 100, MYL = 1.6, ACL = 1.0, CX = 230;
  function sarco(S) { var s = '', Y = [64, 104, 144], x, k, z = CX + S / 2 * U, z2 = CX - S / 2 * U, i, j; s += '<clipPath id="cadresarco"><rect x="8" y="20" width="444" height="300"/></clipPath><g clip-path="url(#cadresarco)">';
    [-1, 0, 1].forEach(function (d) { var c = CX + d * S * U; Y.forEach(function (y) { s += '<rect x="' + r1(c - MYL * U / 2) + '" y="' + (y - 5) + '" width="' + MYL * U + '" height="10" rx="5" fill="' + MYO + '"/>'; for (k = 0; k < 7; k++) [-1, 1].forEach(function (g) { var hx = c + g * (16 + k * 9.6); s += '<circle cx="' + r1(hx) + '" cy="' + (y + (k % 2 ? 9 : -9)) + '" r="3.6" fill="' + MYO + '"/>'; }); }); });
    [-1, 0, 1, 2].forEach(function (d) { var zx = CX + (d - .5) * S * U; [44, 84, 124, 164].forEach(function (y) { s += D(zx - ACL * U, y, zx + ACL * U, y, { c: ACT, e: 5 }); }); s += '<path d="M' + r1(zx) + ' 32l5 8l-10 8l10 8l-10 8l10 8l-10 8l10 8l-10 8l10 8l-10 8l10 8l-10 8l10 8l-10 8l10 8l-5 8" fill="none" stroke="' + C.encre + '" stroke-width="4" stroke-linejoin="round"/>'; });
    /* la photo : bande A sombre, zone H un peu plus claire, bande I claire, strie Z noire */
    s += B(8, 188, 444, 30, '#F3EFE4'); [-1, 0, 1].forEach(function (d) { var c = CX + d * S * U; s += B(c - MYL * U / 2, 188, MYL * U, 30, '#5D6480'); if (S > 2 * ACL) s += B(c - (S - 2 * ACL) * U / 2, 188, (S - 2 * ACL) * U, 30, '#9DA4BC'); }); [-1, 0, 1, 2].forEach(function (d) { s += B(CX + (d - .5) * S * U - 2, 188, 4, 30, C.encre); }); s += '</g>';
    function cote(a, b, y, c) { return D(a, y, b, y, { c: c, e: 2.4 }) + D(a, y - 6, a, y + 6, { c: c, e: 2.4 }) + D(b, y - 6, b, y + 6, { c: c, e: 2.4 }); }
    var v = O.virgule; s += cote(z2, z, 240, C.encre) + nom(CX, 260, 'sarcomère : ' + v(S, 1) + ' µm', { a: 'middle' });
    s += cote(CX - 80, CX + 80, 282, MYO) + nom(CX, 302, 'bande A : 1,6 µm', { a: 'middle', c: MYO }); var H = S - 2 * ACL, I = S - MYL;
    s += cote(z - I * U / 2, z + I * U / 2, 282, ACT) + nom(446, 326, 'bande I : ' + v(I, 1) + ' µm', { a: 'end', c: ACT }) + nom(16, 326, H > .001 ? 'zone H : ' + v(H, 1) + ' µm' : 'zone H : 0', { c: C.gris }); return s; }
  F.sarcomere = O.etapes({ v: [460, 336], fond: function (n) { return sarco([3, 2.5, 2.2, 2][n]) + T(CX + [3, 2.5, 2.2, 2][n] * U / 2, 18, 'strie Z', { a: 'middle', t: 15, g: 700 }) + T(CX - [3, 2.5, 2.2, 2][n] * U / 2, 18, 'strie Z', { a: 'middle', t: 15, g: 700 }); }, pas: [
    ['Étiré.', 'Le muscle est tiré de l’extérieur. Les filaments se recouvrent peu : 0,3 µm de chaque côté. La zone H est large.', ''],
    ['Au repos.', 'Les stries Z se sont rapprochées. Compare les traits rouges et bleus : aucun n’a changé de longueur.', ''],
    ['La contraction avance.', 'L’actine glisse vers le centre des deux côtés. Les bandes claires se resserrent, la bande sombre garde sa largeur.', ''],
    ['Contracté.', 'Les filaments d’actine se touchent au centre : la zone H a disparu. La bande I est passée de 0,9 à 0,4 µm. La bande A mesure toujours 1,6 µm.', '']
  ] });
  /* trois coupes en travers : un gros filament est entouré de six fins, un fin est entre trois gros */
  function coupe(m, a) { var s = '', L = 40, i, j, R = []; for (j = -2; j <= 2; j++) for (i = -2; i <= 2; i++) { var x = 80 + i * L + (j % 2 ? L / 2 : 0), y = 74 + j * L * .866; R.push([x, y]); } s += '<clipPath id="cp' + m + a + '"><circle cx="80" cy="74" r="66"/></clipPath>' + rond(80, 74, 66, '#FBF7EE', C.encre, 2.4) + '<g clip-path="url(#cp' + m + a + ')">';
    R.forEach(function (p) { if (a) [[0, 23.1], [20, 11.5]].forEach(function (d) { s += rond(p[0] + d[0], p[1] + d[1], 4.4, ACT, ACT, 0); }); if (m) s += rond(p[0], p[1], 8.6, MYO, MYO, 0); }); return s + '</g>'; }
  F.coupes = O.panneaux({ v: [160, 146], min: 130, libre: true, nom: 'Trois coupes en travers d’une myofibrille', P: [
    ['Dans la bande I.', 'Seulement des filaments fins.', coupe(0, 1)], ['Dans la zone H.', 'Seulement des filaments épais.', coupe(1, 0)], ['Dans le recouvrement.', 'Les deux. Chaque filament de myosine a six voisins d’actine.', coupe(1, 1)]] });

  /* ---------- partie 3 : le cycle. L'actine avance vers la droite, vers le centre du sarcomère ---------- */
  function cyc(n) { var att = n === 1 || n === 2, tour = n >= 2, dep = n >= 2 ? 55 : 0, s = '', i, ay = 92; /* une boule d'actine : 30 unités pour 5,5 nm, donc 55 unités pour 10 nm */
    s += '<clipPath id="ca' + n + '"><rect x="10" y="50" width="440" height="80"/></clipPath><g clip-path="url(#ca' + n + ')">'; for (i = -3; i < 17; i++) { var x = 20 + i * 30 + dep, mk = i === 5; s += rond(x, ay, 15.5, mk ? '#FFE45C' : '#C5D1F4', ACT, 2.6); } s += '</g>';
    var mx = tour && n < 4 ? 225 : 170, my = att ? 134 : n === 3 ? 156 : 152, ax = 158, ayy = 214; if (n === 4) mx = 170;
    s += D(10, 236, 450, 236, { c: '#8E2413', e: 25 }) + D(12, 236, 448, 236, { c: MYO, e: 20 }) + D(ax, ayy + 14, ax, ayy, { c: '#8E2413', e: 12 });
    s += D(ax, ayy, mx, my, { c: '#8E2413', e: 14 }) + D(ax, ayy, mx, my, { c: '#EFA08F', e: 9 }) + ell(mx, my, 34, 24, '#EFA08F', '#8E2413', 3.2) + rond(ax, ayy, 7, '#fff', '#8E2413', 3);
    s += nom(446, 40, 'vers le centre du sarcomère →', { a: 'end', t: 15.5, c: C.gris }) + nom(16, 40, 'actine', { c: ACT }) + nom(16, 276, 'filament de myosine', { c: MYO }); return s; }
  function pastille(x, y, t, c, f) { var l = t.length * 9.6 + 18; return '<rect x="' + r1(x - l / 2) + '" y="' + (y - 15) + '" width="' + r1(l) + '" height="28" rx="14" fill="' + f + '" stroke="' + c + '" stroke-width="2.4"/>' + T(x, y + 5, t, { a: 'middle', t: 16, g: 700, c: c }); }
  F.cycle = O.etapes({ v: [460, 290], fond: cyc, pas: [
    ['La tête est armée.', 'Elle est dressée, comme un ressort tendu. Elle porte encore l’ADP et le phosphate de l’ATP qu’elle vient de couper. Elle attend une place libre sur l’actine.', pastille(300, 168, 'ADP + Pi', C.vert, '#DDEFE4') + D(238, 166, 206, 158, { c: C.vert, e: 2 })],
    ['Elle s’accroche.', 'Le calcium a libéré les places : tu verras comment à la partie suivante. La tête se fixe à l’actine : c’est un pont. Repère la boule jaune, tu vas la voir avancer.', pastille(300, 168, 'ADP + Pi', C.vert, '#DDEFE4') + D(238, 164, 206, 146, { c: C.vert, e: 2 }) + nom(92, 158, 'pont', { a: 'middle' }) + D(112, 152, 138, 138, { e: 2 })],
    ['Elle pivote et tire.', 'Le phosphate part, la tête bascule, l’ADP part ensuite. L’actine a avancé d’environ 10 nanomètres. C’est ici que la force est produite.', trajet('M176 64H220', 224, 64, 0, C.stylo, 4) + nom(306, 178, 'Pi, puis ADP', { c: C.vert }) + trajet('M264 144Q282 148 292 158', 295, 161, 45, C.vert, 2.6) + nom(238, 62, '10 nm', { c: C.stylo })],
    ['Un ATP neuf la détache.', 'Un ATP se fixe sur la tête. Elle lâche aussitôt l’actine. Sans ATP, elle resterait accrochée ici.', pastille(330, 172, 'ATP', C.vert, '#DDEFE4') + trajet('M304 170H270', 266, 169, 184, C.vert, 3)],
    ['L’ATP est coupé, elle se réarme.', 'La tête coupe l’ATP en ADP et phosphate. L’énergie libérée la redresse. Elle est prête pour la place suivante, plus loin sur l’actine.', pastille(306, 168, 'ADP + Pi', C.vert, '#DDEFE4') + D(244, 166, 206, 156, { c: C.vert, e: 2 }) + trajet('M232 200Q216 178 196 184', 192, 186, 158, C.stylo, 3)]
  ] });

  /* ---------- partie 4 ---------- */
  function filamentFin(ca) { var s = '', i, x, y = 120; /* deux chaînes torsadées, sites sombres, ruban, troponine tous les 7 */
    function yt(x, d) { return y + d * Math.cos((x - 30) * Math.PI / 210) * 17; }
    for (i = 0; i < 15; i++) { x = 30 + i * 28.5; s += rond(x + 12, yt(x + 12, -1), 16.5, '#A9BAE6', ACT, 2.2); } for (i = 0; i < 15; i++) { x = 30 + i * 28.5; s += rond(x, yt(x, 1), 16.5, '#C5D1F4', ACT, 2.4) + (Math.abs(Math.cos((x - 30) * Math.PI / 210)) > .3 ? rond(x, yt(x, 1) - (Math.cos((x - 30) * Math.PI / 210) > 0 ? 7 : -7), 4.6, C.encre, C.encre, 0) : ''); }
    var L = [], dec = ca ? 15 : 0; for (x = 18; x <= 442; x += 4) { var c = Math.cos((x - 30) * Math.PI / 210); L.push([x, yt(x, 1) - (c > 0 ? 1 : -1) * (7 - (ca ? 19 : 0)) * Math.min(1, Math.abs(c) * 2.4)]); } s += P(L, { c: C.encre, e: 11 }) + P(L, { c: '#7FB79A', e: 7 });
    [66, 266].forEach(function (tx) { s += ell(tx, ca ? 82 : 92, 27, 16, '#E6DDF3', '#5B4A8A', 2.8, -8); if (ca) s += calcium(tx - 10, 80, 8) + calcium(tx + 11, 78, 8); }); return s; }
  F.filament = O.vues({ V: [['Sans calcium', O.schema({ v: [460, 236], nom: 'Filament fin sans calcium : la tropomyosine cache les sites', s: filamentFin(0) + nom(66, 62, 'troponine', { a: 'middle', c: '#5B4A8A' }) + nom(330, 48, 'tropomyosine', { a: 'middle', c: C.vert }) + D(330, 54, 336, 122, { c: C.vert, e: 2 }) + nom(230, 186, 'elle couvre les places de la myosine', { a: 'middle' }) + nom(230, 212, 'pas de pont : le muscle est relâché', { a: 'middle', c: C.gris }) })],
    ['Avec calcium', O.schema({ v: [460, 236], nom: 'Filament fin avec calcium : la tropomyosine s’est déplacée, les sites sont libres', s: filamentFin(1) + nom(66, 48, 'calcium', { a: 'middle', c: C.or }) + nom(340, 48, 'places libres', { a: 'middle' }) + D(330, 54, 315, 128, { e: 2 }) + nom(230, 186, 'la troponine a tiré le ruban de côté', { a: 'middle' }) + nom(230, 212, 'les têtes de myosine s’accrochent', { a: 'middle', c: MYO }) })]] });
  function cellule(n) { var s = B(10, 46, 440, 298, '#FBF1EC'), i, ouvert = n >= 2 && n <= 3, S = n === 3 ? 0 : 1;
    s += trace('M10 46H206V214H254V46H450', C.encre, 10) + trace('M10 46H206V214H254V46H450', '#E9B9A8', 5.5) + B(211, 40, 38, 172, '#EAF1FA');
    [0, 1].forEach(function (k) { var x = k ? 286 : 48, l = 126; s += '<rect x="' + x + '" y="92" width="' + l + '" height="112" rx="20" fill="#FFF3B8" stroke="' + C.or + '" stroke-width="4"/>'; var N = n >= 2 && n <= 3 ? 5 : 12; for (i = 0; i < N; i++) s += calcium(x + 22 + (i % 4) * 28, 114 + Math.floor(i / 4) * 32, 6.4); });
    /* le canal, au bord du sac côté tubule */
    [174, 286].forEach(function (x, k) { s += '<rect x="' + (x - 7) + '" y="126" width="14" height="40" rx="5" fill="' + (ouvert ? '#fff' : '#5B4A8A') + '" stroke="#5B4A8A" stroke-width="3.4"/>'; });
    /* la myofibrille : deux stries Z qui se rapprochent */
    var e = n === 3 ? 26 : 0; s += D(70 + e, 262, 70 + e, 322, { c: C.encre, e: 6 }) + D(390 - e, 262, 390 - e, 322, { c: C.encre, e: 6 }); [276, 308].forEach(function (y) { s += D(73 + e, y, 193 + e, y, { c: ACT, e: 6 }) + D(267 - e, y, 387 - e, y, { c: ACT, e: 6 }); }); s += D(134, 292, 326, 292, { c: MYO, e: 12 });
    if (n === 2 || n === 3) [[110, 236], [160, 244], [214, 246], [246, 246], [300, 244], [352, 236], [136, 256], [326, 256]].forEach(function (p) { s += calcium(p[0], p[1], 6.4); }); return s; }
  F.couplage = O.etapes({ v: [460, 372], fond: function (n) { return cellule(n) + nom(230, 364, 'myofibrille', { a: 'middle' }); }, pas: [
    ['Au repos.', 'La membrane plonge dans la fibre : c’est un tubule transverse. De chaque côté, un sac du réticulum sarcoplasmique, plein de calcium. Les canaux sont fermés.', nom(24, 30, 'membrane') + nom(230, 30, 'tubule', { a: 'middle' }) + nom(436, 30, 'réticulum', { a: 'end', c: C.or }) + D(390, 36, 350, 88, { c: C.or, e: 2 })],
    ['Le message arrive.', 'Le potentiel d’action, venu du nerf, court sur la membrane et descend dans le tubule. Il atteint le cœur de la fibre en quelques millièmes de seconde.', trajet('M30 24H190', 196, 24, 0, C.stylo, 4.4) + trajet('M230 62V178', 230, 184, 90, C.stylo, 4.4) + nom(270, 30, 'potentiel d’action', { c: C.stylo })],
    ['Les canaux s’ouvrent.', 'Une protéine du tubule sent le signal électrique et ouvre les canaux du réticulum. Le calcium est bien plus concentré dans le sac : il se déverse.', trajet('M184 146Q194 150 193 176V220', 193, 225, 90, C.or, 3.2) + trajet('M276 146Q266 150 267 176V220', 267, 225, 90, C.or, 3.2) + nom(230, 30, 'canaux ouverts', { a: 'middle', c: '#5B4A8A' })],
    ['La fibre se contracte.', 'Le calcium se fixe à la troponine, tout le long des filaments. Les ponts se forment, les stries Z se rapprochent.', trajet('M40 292H74', 79, 292, 0, MYO, 4) + trajet('M420 292H386', 381, 292, 180, MYO, 4) + nom(230, 30, 'contraction', { a: 'middle', c: MYO })],
    ['Les pompes ramènent le calcium.', 'Le message a cessé. Des pompes renvoient le calcium dans le réticulum. Elles dépensent un ATP pour deux ions. Les places se referment : la fibre se relâche.', trajet('M96 250V212', 96, 207, -90, C.vert, 4) + trajet('M364 250V212', 364, 207, -90, C.vert, 4) + nom(118, 240, 'ATP', { c: C.vert }) + nom(342, 240, 'ATP', { a: 'end', c: C.vert }) + nom(230, 30, 'pompes', { a: 'middle', c: C.vert })]
  ] });

  /* ---------- partie 5 : la secousse du mollet. Maximum à 112 ms, retour à la moitié en 95 ms environ (Sale et coll., 1982) ---------- */
  function sec(t) { if (t <= 0) return 0; var u = t / 112; return Math.pow(u * Math.exp(1 - u), 3); }
  function ca(t) { if (t <= 0) return 0; var u = t / 18; return Math.pow(u * Math.exp(1 - u), 1.4); }
  F.secousse = O.graphe({ nom: 'Calcium et force pendant une secousse', x: { min: 0, max: 400, t: [0, 100, 200, 300, 400], nom: 'Temps après le stimulus, en ms' }, y: { min: 0, max: 112, t: [0, 50, 100], nom: 'En % du maximum de la secousse' }, courbes: [
    { f: function (t) { return 100 * ca(t - 4); }, c: C.or, p: '7 5', nom: 'calcium', en: [36, 104] }, { f: function (t) { return 100 * sec(t - 8); }, c: MYO, e: 3.2, nom: 'force', en: [196, 74] }], points: [{ x: 120, y: 100, nom: 'maximum', dx: 12, dy: -4, c: '#E58B78' }, { x: 215, y: 50, nom: 'moitié perdue', dx: 12, dy: 4, c: '#E58B78' }] });
  function train(f) { var pas = 1000 / f, s = '', x0 = 34, l = 178, y0 = 14, h = 116, i, L = [], tm = 900; function tot(t) { var S = 0, k; for (k = 0; k * pas < 700; k++) S += sec(t - 8 - k * pas); var q = S * S; return 104 * q / (q + 4.1); }
    [0, 50, 100].forEach(function (v) { var y = y0 + h - h * v / 104; s += D(x0, y, x0 + l, y, { c: C.filet, e: 1.2 }) + T(x0 - 5, y + 5, v, { a: 'end', t: 15, c: C.gris }); }); for (i = 0; i <= 220; i++) { var t = tm * i / 220; L.push([x0 + l * t / tm, y0 + h - h * tot(t) / 104]); } s += P(L, { c: MYO, e: 3.2 }); for (i = 0; i * pas < 700; i++) { var x = x0 + l * i * pas / tm; s += D(x, y0 + h + 6, x, y0 + h + 16, { c: C.stylo, e: f > 30 ? 2 : 3 }); } return s; }
  F.frequences = O.panneaux({ v: [220, 154], min: 150, libre: true, nom: 'Force d’un muscle stimulé à quatre fréquences', P: [
    ['2 par seconde.', 'Des secousses isolées. Le muscle se relâche entre deux.', train(2)], ['7 par seconde.', 'Elles commencent à s’additionner : tétanos imparfait.', train(7)], ['15 par seconde.', 'La force monte encore. Il reste de petites vagues.', train(15)], ['60 par seconde.', 'Les vagues ont disparu : tétanos parfait, force maximale.', train(60)]] });
  F.unites = O.schema({ v: [440, 330], nom: 'Deux unités motrices dans un muscle', s: (function () {
    var s = '', cx = 318, cy = 178, R = 22, i, j, k = 0, A = { 4: 1, 9: 1, 14: 1 }, BB = { 1: 1, 2: 1, 5: 1, 7: 1, 11: 1, 13: 1, 16: 1, 18: 1 }, pa = [], pb = [];
    s += rond(cx, cy, 116, '#FBF1EC', C.encre, 2.6); for (j = -2; j <= 2; j++) { var n = 5 - Math.abs(j); for (i = 0; i < n; i++) { var x = cx + (i - (n - 1) / 2) * 44, y = cy + j * 38, a = A[k], b = BB[k]; if (a) pa.push([x, y]); if (b) pb.push([x, y]); s += rond(x, y, 20, a ? '#C5D1F4' : b ? '#F9DDBF' : '#F1EFE8', a ? ACT : b ? ANA : '#AAB0C2', a || b ? 3 : 1.8) + (a || b ? T(x, y + 6, a ? 'A' : 'B', { a: 'middle', t: 17, g: 700, c: a ? ACT : ANA }) : ''); k++; } }
    s += rond(52, 104, 20, '#C5D1F4', ACT, 3.2) + rond(52, 104, 7, '#fff', ACT, 2) + rond(52, 236, 27, '#F9DDBF', ANA, 3.4) + rond(52, 236, 9, '#fff', ANA, 2) + trace('M73 104C130 104 150 132 200 146', ACT, 4) + trace('M80 236C130 236 150 216 200 206', ANA, 6.4);
    s += nom(14, 72, 'neurone A', { c: ACT }) + nom(14, 292, 'neurone B', { c: ANA }) + nom(96, 90, '3 fibres', { c: ACT }) + nom(96, 266, '8 fibres', { c: ANA }) + nom(cx, 44, 'le muscle, en coupe', { a: 'middle' }) + nom(cx, 318, 'en gris : d’autres unités', { a: 'middle', c: C.gris, t: 15.5 }); return s; })() });

  /* ---------- partie 6 ---------- */
  F.voies = O.schema({ v: [440, 372], nom: 'Trois voies refont l’ATP que la myosine et les pompes dépensent', s:
    boiteT(12, 40, 196, 70, ['phosphocréatine', 'une réaction'], { f: '#F9DDBF', b: ANA }) + boiteT(12, 134, 196, 70, ['glycogène → lactate', 'cytoplasme, sans O₂'], { f: '#F9DDBF', b: ANA, t: 15.5 }) + boiteT(12, 228, 196, 92, ['glucose et graisses', 'mitochondrie, avec O₂'], { f: '#F3D3D6', b: AERO, t: 15.5 }) +
    trajet('M214 75C262 75 288 100 294 124', 295, 128, 76, ANA, 6) + trajet('M214 172H246', 250, 172, 0, ANA, 5) + trajet('M214 274C262 274 288 250 294 224', 295, 220, -76, AERO, 4) +
    ell(300, 176, 38, 34, '#DDEFE4', C.vert, 3.6) + T(300, 183, 'ATP', { a: 'middle', t: 20, g: 700, c: C.vert }) + trajet('M340 160L366 128', 369, 124, -51, C.vert, 4) + trajet('M340 192L366 224', 369, 228, 51, C.vert, 4) + nom(432, 92, 'têtes de', { a: 'end' }) + nom(432, 112, 'myosine', { a: 'end' }) + nom(432, 252, 'pompes', { a: 'end' }) + nom(432, 272, 'à calcium', { a: 'end' }) + nom(110, 28, 'refabriquer', { a: 'middle', c: C.gris }) + nom(396, 28, 'dépenser', { a: 'middle', c: C.gris }) + nom(220, 356, 'plus la flèche est grosse, plus la voie est rapide', { a: 'middle', t: 15.5 }) });
  /* Gastin et Suppiah, Sports Medicine 2026, équation du modèle : part de la respiration selon la durée d'un effort maximal */
  function fPart(t) { return 71.32 * (1 - Math.exp(-.01345 * t)) + 28.68 * (1 - Math.exp(-.001662 * t)); }
  F.parts = O.graphe({ nom: 'Part de l’énergie fournie avec et sans dioxygène selon la durée', x: { min: 5, max: 900, log: true, t: [[5, '5 s'], [10, '10 s'], [30, '30 s'], [60, '1 min'], [120, '2 min'], [300, '5 min'], [900, '15 min']], nom: 'Durée de l’effort maximal' }, y: { min: 0, max: 100, t: [0, 25, 50, 75, 100], nom: 'Part de l’énergie totale, en %' }, courbes: [
    { f: fPart, c: AERO, e: 3.2, nom: 'avec O₂', en: [300, 68, 'start'] }, { f: function (t) { return 100 - fPart(t); }, c: ANA, e: 3.2, p: '8 5', nom: 'sans O₂', en: [8, 76, 'start'] }], points: [{ x: 78.6, y: 50, nom: 'égalité, 79 s', dx: 14, dy: 5 }], h: [290, 340] });

  /* ---------- partie 7 ---------- */
  function section(x, y, r, lente) { var s = '', i, k = 0, a, d; s += rond(x, y, r, lente ? '#D9705E' : '#F8DDD5', C.encre, 3); var N = lente ? 46 : 9; for (i = 0; i < N; i++) { a = i * 2.39996; d = (r - 11) * Math.sqrt((i + .5) / N); s += ell(x + d * Math.cos(a), y + d * Math.sin(a), 5.2, 3, '#7A1F14', '#4B0F08', .8, a * 57); } s += ell(x + r - 3, y - 8, 4.4, 10, '#5E77BE', C.encre, 1.6) + ell(x - r + 3, y + 10, 4.4, 10, '#5E77BE', C.encre, 1.6);
    var cap = lente ? [20, 95, 160, 235, 300] : [40, 215]; cap.forEach(function (g) { var t = g * Math.PI / 180; s += rond(x + (r + 12) * Math.cos(t), y + (r + 12) * Math.sin(t), 8.4, '#fff', C.rouge, 3.4); }); return s; }
  F.fibres = O.panneaux({ v: [200, 190], min: 150, libre: true, nom: 'Une fibre lente et une fibre rapide, en coupe', P: [
    ['Fibre lente.', 'Fine, rouge, pleine de mitochondries (points sombres) et entourée de capillaires (anneaux rouges).', section(100, 95, 56, 1)], ['Fibre rapide.', 'Épaisse, pâle, avec peu de mitochondries et peu de capillaires. Elle est bourrée de myofibrilles.', section(100, 95, 72, 0)]] });
  function membrane(mal) { var s = B(0, 0, 210, 74, '#EAF1FA') + B(0, 98, 210, 122, '#FBF1EC'), i; for (i = 0; i < 6; i++) s += trace('M' + (8 + i * 36) + ' ' + (20 + (i % 2) * 14) + 'q18 -14 40 2', '#B79A5E', 4.4);
    var bord = mal ? 'M0 86H74M128 86H210' : 'M0 86H210'; s += trace(bord, C.encre, 24).replace('round', 'butt') + trace(bord, '#E9B9A8', 19).replace('round', 'butt');
    [166, 194].forEach(function (y) { s += D(6, y, 204, y, { c: ACT, e: 7 }); });
    if (!mal) [52, 154].forEach(function (x) { s += '<rect x="' + (x - 13) + '" y="52" width="26" height="60" rx="11" fill="#E6DDF3" stroke="#5B4A8A" stroke-width="3"/>' + trace('M' + x + ' 114C' + (x + 14) + ' 128 ' + (x - 14) + ' 142 ' + x + ' 160', C.encre, 11) + trace('M' + x + ' 114C' + (x + 14) + ' 128 ' + (x - 14) + ' 142 ' + x + ' 160', C.vert, 6.5); });
    else { s += '<rect x="34" y="52" width="26" height="60" rx="11" fill="#F1EFE8" stroke="#8890A8" stroke-width="3" stroke-dasharray="5 4"/>'; [[88, 60], [112, 78], [96, 104], [118, 126], [92, 138]].forEach(function (p) { s += calcium(p[0], p[1], 7); }); s += trajet('M101 30V46', 101, 50, 90, C.or, 3.4); } return s; }
  F.dystrophine = O.panneaux({ v: [210, 220], min: 150, libre: true, nom: 'Le lien entre l’intérieur de la fibre et la matrice, avec et sans dystrophine', P: [
    ['Avec dystrophine.', 'En vert, la dystrophine. Elle relie l’actine, en bleu, à un complexe de la membrane, en violet, lui-même attaché à la matrice du dehors, en beige.', membrane(0)], ['Sans dystrophine.', 'Le lien manque. À chaque contraction, la membrane tire et se déchire. Le calcium entre, la fibre s’abîme.', membrane(1)]] });

  /* ---------- partie 8 ---------- */
  function vo(vmax) { return function (v) { var x = 3.5 * v, k = 1.4; return vmax - k * Math.log(1 + Math.exp((vmax - x) / k)); }; }
  F.vo2 = O.graphe({ nom: 'Consommation de dioxygène selon la vitesse de course', x: { min: 6, max: 22, t: [6, 10, 14, 18, 22], nom: 'Vitesse de course, en km/h' }, y: { min: 0, max: 80, t: [0, 20, 40, 60, 80], nom: 'O₂ consommé, en mL/min/kg' }, courbes: [
    { f: vo(63), c: AERO, e: 3, nom: 'entraînée : 63', en: [22, 67, 'end'] }, { f: vo(42), c: ANA, e: 3, p: '8 5', nom: 'peu active : 42', en: [22, 46, 'end'] }], points: [{ x: 12, y: 40.6, nom: '', c: '#F9DDBF' }, { x: 18, y: 61.6, nom: '', c: '#F3D3D6' }] });
  F.partage = O.schema({ v: [440, 324], nom: 'Le débit du cœur et son partage, au repos et à l’effort maximal', s: (function () {
    var s = '', k = 412 / 17500, L = [['Au repos : 5,8 L/min', 5800, [['muscles', 1200, '#D9705E'], ['cœur', 250, '#8E1F2F'], ['cerveau', 750, '#E6DDF3'], ['peau', 500, '#F9DDBF'], ['reins, tube digestif, foie', 3100, '#DDEFE4']], 30], ['À l’effort maximal : 17,5 L/min', 17500, [['muscles', 12500, '#D9705E'], ['cœur', 750, '#8E1F2F'], ['cerveau', 750, '#E6DDF3'], ['peau', 1900, '#F9DDBF'], ['reins, tube digestif, foie', 1600, '#DDEFE4']], 146]];
    L.forEach(function (q) { var x = 14, y = q[3]; s += nom(14, y - 8, q[0]); q[2].forEach(function (p) { var l = p[1] * k; s += B(x, y, l, 48, p[2], 'stroke="' + C.encre + '" stroke-width="1.8"'); if (l > 80) s += T(x + l / 2, y + 30, 'muscles ' + Math.round(100 * p[1] / q[1]) + ' %', { a: 'middle', t: 17, g: 700, c: '#fff' }); x += l; }); });
    s += nom(48, 98, '21 % : muscles', { t: 15.5 }) + D(28, 80, 42, 92, { e: 2 }); [['muscles', '#D9705E', 14, 232], ['cœur', '#8E1F2F', 130, 232], ['cerveau', '#E6DDF3', 230, 232], ['peau', '#F9DDBF', 344, 232], ['reins, tube digestif, foie', '#DDEFE4', 14, 264]].forEach(function (q) { s += B(q[2], q[3], 18, 18, q[1], 'stroke="' + C.encre + '" stroke-width="1.6"') + T(q[2] + 25, q[3] + 14, q[0], { t: 15.5, g: 600 }); });
    return s + T(14, 310, 'Même échelle pour les deux barres.', { t: 15.5, c: C.gris }); })() });

  /* ---------- cas 1 : une fibre sans membrane. Valeurs d'exercice ---------- */
  function monte(t, t0, a, b, k) { return t < t0 ? a : b + (a - b) * Math.exp(-(t - t0) / k); }
  F.casfibre = O.graphe({ nom: 'Tension d’une fibre sans membrane selon les ajouts', x: { min: 0, max: 60, t: [0, 10, 20, 30, 40, 50, 60], nom: 'Temps, en s' }, y: { min: 0, max: 118, t: [0, 50, 100], nom: 'Tension, en % du maximum' }, courbes: [{ f: function (t) { return t < 10 ? 0 : t < 24 ? monte(t, 10, 0, 100, 1.6) : t < 34 ? monte(t, 24, 100, 0, 1.5) : t < 44 ? monte(t, 34, 0, 100, 1.6) : t < 52 ? 100 + 0 * t : monte(t, 52, 100, 0, 1.3); }, c: MYO, e: 3.2 }],
    lignes: [{ x: 10, nom: '1' }, { x: 24, nom: '2' }, { x: 34, nom: '3' }, { x: 44, nom: '4' }, { x: 52, nom: '5' }] });
})(window);
