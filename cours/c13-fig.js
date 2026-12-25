/* Les figures du cours « Glycémie et diabètes ». Trois dessins d'anatomie sans texte, légendés ici ; tout le reste est dessiné ou calculé par le code.
   Couleurs : glucose en jaune, insuline en bleu, glucagon en orange, danger ou maladie en rouge. */
(function (G) {
  var LIO = G.LIO, F = LIO.figs('c13'), O = LIO.dessin, C = O.C, T = O.T, D = O.D, B = O.B, P = O.P, nom = O.nom, boiteT = O.boiteT, trajet = O.trajet, fleche = O.fleche;
  var BL = '#DCE5F6', RO = '#F8DAD4', VE = '#DDEFE4', JA = '#FFF3B8', GR = '#F1EFE8', ORA = '#FBE0C4', OR = '#B4560B', SAIN = '#FFFEF9';
  function rr(x, y, l, h, r, f, b, e) { return '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" rx="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function rond(x, y, r, f, b, e) { return '<circle cx="' + O.r1(x) + '" cy="' + O.r1(y) + '" r="' + r + '" fill="' + f + '" stroke="' + (b || C.encre) + '" stroke-width="' + (e || 2) + '"/>'; }
  function trait(d, c, e, p, f) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + c + '" stroke-width="' + e + '" stroke-linecap="round" stroke-linejoin="round"' + (p ? ' stroke-dasharray="' + p + '"' : '') + '/>'; }
  /* un glucose : un petit hexagone jaune ; une insuline : un rond bleu ; */
  function glu(x, y, r) { r = r || 8; var L = [], i; for (i = 0; i < 6; i++) L.push([x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]); return P(L, { f: C.jaune, c: C.encre, e: 1.8, ferme: 1 }); }
  function ins(x, y, r) { return rond(x, y, r || 7, '#5B7BE0', '#12256E', 1.8); }

  /* ---------- 1. une journée ordinaire ---------- */
  F.journee = O.graphe({ nom: 'Glycémie d’une personne en bonne santé pendant vingt-quatre heures', x: { min: 6, max: 30, t: [[6, '6 h'], [12, '12 h'], [18, '18 h'], [24, '0 h'], [30, '6 h']], nom: 'Heure' }, y: { min: 0, max: 2, t: [0, [.7, '0,70'], 1, [1.4, '1,40'], 2], nom: 'Glycémie, en g/L' }, h: [280, 330],
    zones: [{ x1: 7.5, x2: 8.1, c: '#FFE9A8' }, { x1: 12.4, x2: 13.2, c: '#FFE9A8' }, { x1: 19.4, x2: 20.2, c: '#FFE9A8' }], lignes: [{ y: 1.4 }, { y: .7 }],
    courbes: [{ pts: [[6, .88], [7.5, .9], [8.4, 1.28], [9.3, 1.02], [10.5, .92], [12.4, .87], [13.4, 1.34], [14.5, 1.05], [16, .92], [19.4, .87], [20.4, 1.3], [21.6, 1.03], [23, .93], [26, .87], [30, .88]], c: C.stylo }] });

  /* ---------- 2. les organes ---------- */
  F.organes = O.planche({ img: O.img('organes-energie'), i: [90, 110, 1190, 840], v: [70, 95, 1230, 870], nom: 'Six consommateurs de glucose', pts: [
    [230, 285, 'Foie', 'stocke le glucose après les repas, en fabrique, et en rend au sang'], [700, 245, 'Cerveau', 'prend environ 120 g de glucose par jour, avec ou sans insuline'], [1170, 370, 'Cœur', 'brûle surtout des acides gras, et aussi du glucose'], [255, 760, 'Muscle', 'stocke beaucoup de glucose, mais le garde pour lui'], [703, 750, 'Tissu adipeux', 'transforme et stocke l’énergie en graisse'], [1062, 748, 'Globules rouges', 'n’ont pas de mitochondries : ils ne vivent que de glucose']] });

  /* ---------- 3. les réserves, à la même échelle ---------- */
  F.reserves = O.barres({ nom: 'Réserves d’énergie d’un adulte de 70 kg, en grammes', max: 14500, L: [['Glucose du sang', 5, '5 g', C.or], ['Glycogène du foie', 100, '70 à 100 g', C.rouge], ['Glycogène des muscles', 400, '120 à 400 g', C.rouge], ['Graisse', 12000, '12 000 g', C.encre]] });

  /* ---------- 4. d'où vient le glucose à jeun : mesures de Landau et collègues, 1996 ---------- */
  F.jeune = O.graphe({ nom: 'Part du glucose neuf selon la durée du jeûne', x: { min: 12, max: 44, t: [14, 22, 30, 42], nom: 'Heures depuis le dernier repas' }, y: { min: 0, max: 100, t: [[0, '0'], [25, '25'], [50, '50'], [75, '75'], [100, '100 %']], nom: 'Part du glucose libéré dans le sang' }, h: [280, 330],
    courbes: [{ pts: [[14, 47], [22, 67], [42, 93]], c: C.vert, nom: 'glucose neuf', en: [26, 86, 'middle'] }, { pts: [[14, 53], [22, 33], [42, 7]], c: C.rouge, nom: 'glycogène du foie', en: [26.5, 34] }], points: [{ x: 14, y: 47, c: C.vert }, { x: 22, y: 67, c: C.vert }, { x: 42, y: 93, c: C.vert }] });

  /* ---------- 5 et 6. le pancréas, l'îlot ---------- */
  F.pancreas = O.planche({ img: O.img('pancreas'), i: [130, 130, 1140, 800], v: [100, 100, 1200, 850], nom: 'Le pancréas et ses voisins', pts: [
    [450, 725, 'Tête', 'logée dans la boucle du duodénum'], [690, 415, 'Corps', 'derrière l’estomac, retiré ici pour voir'], [1035, 375, 'Queue', 'elle touche la rate. C’est la partie la plus riche en îlots'], [800, 487, 'Canal pancréatique', 'il emporte les enzymes vers l’intestin', 900, 660], [285, 668, 'Ouverture dans le duodénum', 'la bile et le suc pancréatique arrivent au même endroit', 165, 870], [250, 370, 'Duodénum', 'le début de l’intestin grêle, coupé pour voir l’intérieur'], [385, 250, 'Canal de la bile', 'il vient du foie et de la vésicule', 520, 200], [1195, 290, 'Rate', 'un organe voisin, sans rôle dans la digestion']] });
  F.ilot = O.planche({ img: O.img('ilot-langerhans'), i: [160, 80, 1080, 870], v: [140, 60, 1120, 910], nom: 'Un îlot de Langerhans et les cellules qui l’entourent', pts: [
    [700, 560, 'Cellules bêta', 'en bleu. Les plus nombreuses : elles sécrètent l’insuline'], [893, 440, 'Cellules alpha', 'en orange. Elles sécrètent le glucagon', 1010, 330], [812, 604, 'Capillaire', 'il apporte le glucose à mesurer et emporte les hormones', 830, 790], [1040, 605, 'Acinus', 'cellules exocrines, avec leurs grains d’enzymes'], [330, 372, 'Petit canal', 'il conduit les enzymes vers le canal pancréatique', 215, 130]] });

  /* ---------- 7. la cellule bêta, pas à pas ---------- */
  function mito(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-38" y="-20" width="76" height="40" rx="20" fill="#F6C9A8" stroke="#A5482F" stroke-width="2.6"/><path d="M-26 -8C-20 14 -14 -16 -8 8S4 -14 10 8S20 -10 27 6" fill="none" stroke="#A5482F" stroke-width="2.4" stroke-linecap="round"/></g>'; }
  function porte(x, y, ouvert, f, b) { var e = ouvert ? 9 : 1; return rr(x - 15 - e, y - 17, 15, 34, 6, f, b, 2.4) + rr(x + e, y - 17, 15, 34, 6, f, b, 2.4); }
  function gran(x, y) { return rond(x, y, 14, '#EEF2FB', '#12256E', 2) + ins(x - 4, y - 3, 3.6) + ins(x + 5, y, 3.6) + ins(x - 1, y + 6, 3.6); }
  function beta(n) { return function () {
    var s = B(0, 268, 460, 48, '#F7C6BC') + D(0, 268, 460, 268, { c: '#A5482F', e: 3 }) + rr(44, 44, 372, 196, 34, '#EAF1FC', C.stylo, 4.5), k;
    s += rond(230, 142, 31, '#E3D3E8', '#7A5BA8', 2.4) + T(230, 147, 'noyau', { a: 'middle', t: 15, c: '#5B3A86' });
    (n ? [[36, 292], [66, 284], [92, 298], [132, 296], [158, 284], [184, 296]] : [[66, 290]]).forEach(function (p) { s += glu(p[0], p[1]); }); if (!n) s += nom(84, 296, 'peu de glucose');
    s += porte(104, 240, true, VE, C.vert) + porte(150, 44, n < 3, ORA, OR) + porte(322, 44, n >= 4, RO, C.rouge) + mito(116, 148);
    if (n >= 1) s += trajet('M104 274V214', 104, 210, -90, C.encre, 3.4) + glu(104, 194) + (n === 1 ? nom(130, 212, 'le glucose entre') : '');
    if (n >= 2) s += nom(116, 118, 'ATP', { a: 'middle', c: C.rouge, t: n === 2 ? 21 : 16 }) + (n === 2 ? nom(168, 86, 'l’ATP monte') : '');
    if (n < 3) s += trajet('M150 76V16', 150, 12, -90, OR, 3) + nom(166, 22, 'K⁺ sort', { c: OR });
    if (n === 3) s += nom(168, 22, 'fermé : K⁺ reste', { c: OR }) + trajet('M124 104C130 88 138 80 144 70', 146, 66, -62, C.rouge, 3) + nom(196, 84, 'l’intérieur devient') + nom(196, 104, 'moins négatif');
    if (n >= 4) { for (k = 0; k < 3; k++) s += rond(300 + k * 20, 90 + (k % 2) * 12, 5, C.rouge, '#7E1E10', 1.4); s += trajet('M322 10V70', 322, 74, 90, C.rouge, 3) + nom(338, 24, 'Ca²⁺ entre', { c: C.rouge }); }
    s += n < 5 ? gran(300, 196) + gran(336, 206) + gran(384, 178) + (n < 4 ? nom(330, 170, 'granules', { a: 'middle', c: C.stylo }) : '') : gran(388, 176) + [286, 338].map(function (x) { return '<path d="M' + (x - 15) + ' 242C' + (x - 17) + ' 212 ' + (x + 17) + ' 212 ' + (x + 15) + ' 242" fill="' + SAIN + '" stroke="#12256E" stroke-width="2.6"/>' + ins(x, 232, 4.4) + ins(x - 5, 246, 4.4) + ins(x + 6, 254, 4.4); }).join('') + [250, 282, 312, 344, 376].map(function (x, i) { return ins(x, 288 + (i % 2) * 9, 5); }).join('') + trajet('M396 292H436', 440, 292, 0, C.stylo, 3) + nom(310, 204, 'l’insuline sort', { a: 'middle', c: C.stylo });
    return s + nom(n ? 222 : 232, 302, 'sang', { a: 'middle', c: '#A5482F' }); }; }
  F.beta = O.etapes({ v: [460, 318], pas: [
    ['À jeun.', 'La glycémie est basse. Peu de glucose entre. Un canal laisse sortir des ions potassium : l’intérieur reste négatif. L’insuline attend dans ses granules.', beta(0)],
    ['Après un repas, le glucose entre.', 'La porte du glucose est toujours ouverte dans cette cellule. Plus il y a de glucose dans le sang, plus il en entre. C’est ce qui fait d’elle un capteur.', beta(1)],
    ['La cellule le brûle.', 'La dégradation du glucose donne de l’ATP, surtout dans les mitochondries. Plus de glucose, plus d’ATP.', beta(2)],
    ['Un canal se ferme.', 'L’ATP ferme le canal à potassium. Les charges positives restent dedans : l’intérieur devient moins négatif.', beta(3)],
    ['Le calcium entre.', 'Ce changement électrique ouvre un autre canal. Des ions calcium entrent d’un coup.', beta(4)],
    ['L’insuline sort.', 'Le calcium fait s’ouvrir les granules dans le sang. Quand la glycémie redescend, tout s’inverse et la sécrétion ralentit.', beta(5)]
  ] });

  /* ---------- 8. la cellule musculaire et l'insuline ---------- */
  function trans(x, y) { return rr(x - 13, y - 17, 10, 34, 5, VE, C.vert, 2.4) + rr(x + 3, y - 17, 10, 34, 5, VE, C.vert, 2.4); }
  function vesi(x, y) { return rond(x, y, 21, '#F4FAF6', C.vert, 2.4) + '<g transform="translate(' + x + ' ' + (y - 19) + ') scale(.62)">' + trans(0, 0) + '</g><g transform="translate(' + x + ' ' + (y + 19) + ') scale(.62)">' + trans(0, 0) + '</g>'; }
  function musc(n) { return function () {
    var s = B(0, 0, 460, 104, '#FDEFEA') + B(0, 104, 460, 196, '#FBE3DC') + D(0, 104, 460, 104, { c: '#A5482F', e: 9 }) + D(0, 104, 460, 104, { c: '#F2B9AA', e: 4 }), i;
    s += nom(12, 24, 'sang et liquide autour', { c: '#A5482F' }) + nom(12, 290, 'cellule du muscle', { c: '#A5482F' });
    s += trait('M70 122V96M70 96C58 90 54 78 56 68M70 96C82 90 86 78 84 68', '#12256E', 7) + trait('M70 122V96M70 96C58 90 54 78 56 68M70 96C82 90 86 78 84 68', '#8FA6E6', 3) + (n ? ins(70, 72, 10) : nom(70, 148, 'récepteur', { a: 'middle', c: C.stylo }));
    if (n >= 1) s += trajet('M70 130V168C70 190 90 196 118 196', 122, 196, 0, C.stylo, 3.2) + (n === 1 ? nom(100, 62, 'insuline', { c: C.stylo }) + nom(20, 224, 'signal', { c: C.stylo }) : '');
    var pl = [212, 300, 388]; [[188, 40], [232, 62], [276, 38], [330, 66], [366, 36], [420, 58]].forEach(function (p, k) { if (n < 3 || k % 3 !== 1) s += glu(p[0], p[1]); });
    if (n < 2) s += [[190, 206], [280, 234], [370, 200]].map(function (p) { return vesi(p[0], p[1]); }).join('') + nom(280, 152, n ? 'les réserves bougent' : 'transporteurs en réserve', { a: 'middle', c: C.vert }) + (n ? trajet('M190 180V140', 190, 136, -90, C.vert, 3) + trajet('M370 174V140', 370, 136, -90, C.vert, 3) : '');
    else { s += pl.map(function (x) { return trans(x, 104); }).join(''); if (n === 2) s += nom(300, 150, 'transporteurs en place', { a: 'middle', c: C.vert }); }
    if (n === 3) { pl.forEach(function (x) { s += trajet('M' + x + ' 78V146', x, 150, 90, C.encre, 3) + glu(x, 168); }); s += trajet('M300 184V204', 300, 208, 90, C.encre, 3); [[232, 230], [252, 242], [272, 230], [292, 242], [312, 230], [332, 242], [352, 230], [262, 258], [302, 258], [342, 258]].forEach(function (p) { s += glu(p[0], p[1]); }); s += nom(372, 252, 'glycogène', { c: C.or }); }
    return s; }; }
  F.muscle = O.etapes({ v: [460, 300], pas: [
    ['Sans insuline.', 'Le glucose est là, mais il ne traverse pas seul la membrane. Les transporteurs, nommés GLUT4, sont rangés dans la cellule. Peu de glucose entre.', musc(0)],
    ['L’insuline se fixe.', 'Elle se loge dans son récepteur, à la surface. Elle n’entre pas : elle déclenche un signal à l’intérieur.', musc(1)],
    ['Les transporteurs montent.', 'Les réserves fusionnent avec la membrane. La cellule a maintenant beaucoup plus de portes.', musc(2)],
    ['Le glucose entre.', 'Il suit son gradient, sans dépense d’énergie. Il est aussitôt utilisé ou accroché en glycogène. Quand l’insuline s’en va, les portes sont rangées.', musc(3)]
  ] });

  /* ---------- 9. la boucle ---------- */
  function boucle(o) { return O.schema({ v: [440, 442], nom: o.nom, s: (function () {
    function b(x, y, l, t, f, bo) { return boiteT(x, y, l, 66, t, { f: f, b: bo, t: 16.5 }); }
    return b(130, 8, 180, o.a, JA, C.encre) + trajet('M314 41H362V104', 362, 108, 90, C.encre, 3.6) + b(284, 114, 150, o.b, o.f, o.c) + nom(278, 142, 'capteur', { a: 'end', c: C.gris }) + trajet('M362 184V220', 362, 224, 90, C.encre, 3.6) + b(284, 230, 150, o.d, o.f, o.c) + nom(278, 258, 'message', { a: 'end', c: C.gris }) + trajet('M362 300V384H318', 314, 384, 180, C.encre, 3.6) + b(130, 350, 180, o.e, VE, C.vert) + nom(220, 436, 'effecteurs', { a: 'middle', c: C.gris }) + trajet('M126 384H78V300', 78, 296, -90, C.encre, 3.6) + b(6, 226, 144, o.g, JA, C.encre) + trajet('M78 222V41H122', 126, 41, 0, C.rouge, 3.6) + rond(78, 128, 21, SAIN, C.rouge, 3) + D(68, 128, 88, 128, { c: C.rouge, e: 4.5 }) + nom(106, 124, 'l’écart', { c: C.rouge }) + nom(106, 144, 's’annule', { c: C.rouge }); })() }); }
  F.boucle = O.vues({ V: [
    ['Trop haute', boucle({ nom: 'Boucle quand la glycémie monte', a: ['Glycémie haute', 'après un repas'], b: ['Cellules β', 'du pancréas'], d: ['Insuline', 'augmente'], e: ['Foie, muscle, graisse', 'prennent le glucose'], g: ['La glycémie', 'baisse'], f: BL, c: C.stylo })],
    ['Trop basse', boucle({ nom: 'Boucle quand la glycémie descend', a: ['Glycémie basse', 'à jeun, à l’effort'], b: ['Cellules α', 'du pancréas'], d: ['Glucagon', 'augmente'], e: ['Foie', 'libère du glucose'], g: ['La glycémie', 'remonte'], f: ORA, c: OR })]
  ] });

  /* ---------- 10. un repas, trois courbes ---------- */
  function rp(o) { return O.graphe({ nom: o.nom, x: { min: -60, max: 300, t: [[-60, '−1 h'], [0, '0'], [60, '1 h'], [120, '2 h'], [180, '3 h'], [240, '4 h'], [300, '5 h']], nom: 'Temps depuis le repas' }, y: o.y, h: [260, 310], lignes: [{ x: 0, nom: 'repas' }], courbes: [{ pts: o.p, c: o.c }] }); }
  F.repas = O.vues({ V: [
    ['Glycémie', rp({ nom: 'Glycémie après un repas', y: { min: .6, max: 1.6, t: [.6, .8, 1, 1.2, 1.4, 1.6], nom: 'Glycémie, en g/L' }, c: C.or, p: [[-60, .89], [0, .88], [30, 1.28], [45, 1.35], [60, 1.3], [90, 1.1], [120, .97], [180, .87], [240, .87], [300, .88]] })],
    ['Insuline', rp({ nom: 'Insuline après un repas', y: { min: 0, max: 70, t: [0, 20, 40, 60], nom: 'Insuline du sang, en mU/L' }, c: C.stylo, p: [[-60, 7], [0, 7], [30, 46], [45, 56], [60, 52], [90, 36], [120, 23], [180, 10], [240, 7], [300, 6]] })],
    ['Glucagon', rp({ nom: 'Glucagon après un repas', y: { min: 40, max: 110, t: [40, 60, 80, 100], nom: 'Glucagon, en % du niveau à jeun' }, c: OR, p: [[-60, 100], [0, 100], [30, 84], [60, 72], [90, 74], [120, 80], [180, 92], [240, 99], [300, 103]] })]
  ] });

  /* ---------- 11. le type 1, en silence d'abord ---------- */
  F.type1 = O.graphe({ nom: 'Cellules bêta au cours d’un diabète de type 1', x: { min: 0, max: 10, t: [[0, ''], [10, '']], nom: 'Mois, ou années' }, y: { min: 0, max: 110, t: [[0, 'aucune'], [50, 'la moitié'], [100, 'toutes']], nom: 'Cellules β en vie' }, h: [300, 340],
    zones: [{ x1: 2, x2: 5, c: '#EAF1FC', nom: 'stade 1' }, { x1: 5, x2: 7.2, c: '#FFF3B8', nom: 'stade 2' }, { x1: 7.2, x2: 10, c: '#F8DAD4', nom: 'stade 3' }], courbes: [{ pts: [[0, 100], [1.6, 100], [2.6, 94], [5, 62], [7.2, 27], [8.6, 14], [10, 8]], c: C.rouge }], points: [{ x: 2, y: 98.5, nom: 'l’attaque commence', dx: 8, dy: -9 }, { x: 7.2, y: 27, nom: 'premiers signes', dx: -12, dy: 12, a: 'end' }] });

  /* ---------- 12. le type 2, résistance puis épuisement ---------- */
  F.type2 = O.graphe({ nom: 'Résistance, insuline et glycémie au cours d’un diabète de type 2', x: { min: -12, max: 14, t: [[-10, '−10 ans'], [0, 'diagnostic'], [10, '+10 ans']], nom: 'Temps' }, y: { min: 0, max: 3, t: [[0, ''], [1, 'normal'], [2, '×2'], [3, '×3']], nom: 'Par rapport à la normale' }, h: [310, 350],
    zones: [{ x1: -12, x2: 0, c: '#F4F6FB', nom: 'silence' }], courbes: [{ pts: [[-12, 1.05], [-8, 1.6], [-4, 2.15], [0, 2.4], [6, 2.5], [14, 2.55]], c: C.encre, p: '7 6', nom: 'résistance', en: [13.6, 2.7, 'end'] }, { pts: [[-12, 1.02], [-8, 1.5], [-4, 1.95], [-1.5, 2.02], [2, 1.65], [7, 1.02], [14, .55]], c: C.stylo, nom: 'insuline', en: [13.6, .28, 'end'] }, { pts: [[-12, 1], [-6, 1.02], [-3, 1.1], [0, 1.42], [5, 1.85], [14, 2.2]], c: C.or, nom: 'glycémie', en: [13.6, 1.8, 'end'] }] });

  /* ---------- 13. l'hyperglycémie provoquée ---------- */
  F.hgpo = O.graphe({ nom: 'Hyperglycémie provoquée chez trois personnes', x: { min: 0, max: 120, t: [0, 30, 60, 90, 120], nom: 'Minutes après 75 g de glucose' }, y: { min: .5, max: 3, t: [.5, 1, [1.4, '1,40'], [2, '2,00'], 2.5, 3], nom: 'Glycémie, en g/L' }, h: [330, 370],
    lignes: [{ y: 2 }, { y: 1.4 }], courbes: [{ pts: [[0, .88], [30, 1.38], [60, 1.28], [90, 1.1], [120, .98]], c: C.vert, nom: 'A', en: [55, 1.08] }, { pts: [[0, 1.12], [30, 1.68], [60, 1.86], [90, 1.78], [120, 1.64]], c: C.or, nom: 'B', en: [64, 1.62] }, { pts: [[0, 1.42], [30, 2.2], [60, 2.72], [90, 2.74], [120, 2.55]], c: C.rouge, nom: 'C', en: [56, 2.82] }],
    points: [{ x: 120, y: .98, c: C.vert, nom: '0,98', dx: -10, dy: -10, a: 'end' }, { x: 120, y: 1.64, c: C.or, nom: '1,64', dx: -10, dy: 20, a: 'end' }, { x: 120, y: 2.55, c: C.rouge, nom: '2,55', dx: -10, dy: 20, a: 'end' }] });

  /* ---------- 14. l'HbA1c et la glycémie moyenne : 28,7 × HbA1c − 46,7, en mg/dL ---------- */
  function moy(a) { return (28.7 * a - 46.7) / 100; }
  F.hba1c = O.graphe({ nom: 'Glycémie moyenne selon l’HbA1c', x: { min: 4.5, max: 11, t: [5, 6, 7, 8, 9, 10, 11], nom: 'HbA1c, en %' }, y: { min: .5, max: 3, t: [.5, 1, 1.5, 2, 2.5, 3], nom: 'Glycémie moyenne, en g/L' }, h: [290, 340], zones: [{ x1: 4.5, x2: 7, c: '#E9F5ED' }], courbes: [{ f: moy, c: C.stylo }], points: [{ x: 5, y: moy(5), nom: '0,97', dx: 12, dy: 8 }, { x: 7, y: moy(7), nom: '1,54', dx: 10, dy: 17 }, { x: 9, y: moy(9), nom: '2,12', dx: 10, dy: 17 }] });

  /* ---------- 15. le surrisque, Santé publique France ---------- */
  F.surrisque = O.barres({ nom: 'Risque relatif chez les personnes diabétiques traitées', max: 3.6, L: [['Sans diabète, pour comparer', 1, '1', C.gris], ['Amputation de jambe ou de pied', 2.7, '2,7', C.rouge], ['Infarctus du myocarde', 2.1, '2,1', C.rouge], ['Dialyse ou greffe de rein', 1.5, '1,5', C.rouge], ['Accident vasculaire cérébral', 1.4, '1,4', C.rouge]] });

  /* ---------- 16. la boucle fermée ---------- */
  F.fermee = O.schema({ v: [440, 372], nom: 'La boucle fermée : capteur, programme, pompe', s: (function () {
    var s = trait('M150 372V196C150 160 176 146 220 146S290 160 290 196V372', C.encre, 2.6, '', '#FBF1E8') + trait('M204 146V120H236V146', C.encre, 2.6, '', '#FBF1E8') + rond(220, 92, 34, '#FBF1E8', C.encre, 2.6);
    s += rr(162, 236, 32, 32, 9, BL, C.stylo, 2.6) + rond(178, 252, 5, C.stylo, C.stylo, 1) + rr(248, 276, 34, 42, 7, ORA, OR, 2.6) + trait('M264 276C262 252 244 250 238 262', OR, 2.8) + rond(237, 265, 4.5, OR, OR, 1);
    s += boiteT(6, 150, 122, 66, ['1. Capteur', 'sous la peau'], { f: BL, b: C.stylo, t: 16 }) + D(128, 200, 162, 244, { c: C.stylo, e: 1.8 }) + boiteT(312, 226, 122, 66, ['3. Pompe', 'à insuline'], { f: ORA, b: OR, t: 16 }) + D(312, 270, 284, 290, { c: OR, e: 1.8 }) + boiteT(292, 40, 142, 66, ['2. Programme', 'calcule la dose'], { f: '#E6DDF3', b: '#7A5BA8', t: 16 });
    s += trajet('M66 146V34C66 18 78 14 92 14H350C360 14 362 18 362 26V30', 362, 33, 90, C.encre, 3) + trajet('M372 110V218', 372, 222, 90, C.encre, 3) + trajet('M372 296V340C372 350 366 354 356 354H82C72 354 66 350 66 340V226', 66, 222, -90, C.rouge, 3) + nom(220, 342, 'le glucose change', { a: 'middle', c: C.rouge });
    return s; })() });

  /* ---------- 17. le tracé du cas 3 ---------- */
  F.capteur = O.graphe({ nom: 'Tracé du capteur d’Inès, un jour de sport', x: { min: 12, max: 24, t: [[12, '12 h'], [15, '15 h'], [18, '18 h'], [21, '21 h'], [24, '0 h']], nom: 'Heure' }, y: { min: 0, max: 2.5, t: [0, [.7, '0,70'], 1.2, [1.8, '1,80'], 2.5], nom: 'Glucose du capteur, en g/L' }, h: [310, 350], zones: [{ x1: 17, x2: 18.5, c: '#DDEFE4', nom: 'sport' }], lignes: [{ y: 1.8 }, { y: .7 }],
    courbes: [{ pts: [[12, 1.15], [12.7, 1.2], [13.8, 1.95], [15, 1.65], [16, 1.35], [17, 1.2], [18, .85], [18.7, .55], [19.1, .62], [19.6, 1.1], [20.2, 1.35], [21, 1.6], [22, 1.35], [23, 1.05], [24, .82]], c: C.stylo }], points: [{ x: 12.7, y: 1.2, nom: 'repas', dx: 8, dy: 18 }, { x: 18.7, y: .55, c: C.rouge, nom: '18 h 45', dx: -4, dy: 26 }] });
})(window);
