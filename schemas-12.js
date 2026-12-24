/* Schémas de la santé publique et des sciences humaines. Mêmes règles que schemas.js, dont il reprend les outils. */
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

  /* une personne debout : p = 0 saine, 1 petit point, 2 zone malade */
  function gens(x, y, c, p) { return rond(x, y, 13, c, '#fff', 2.4) + trait('M' + (x - 24) + ' ' + (y + 66) + 'V' + (y + 36) + 'Q' + (x - 24) + ' ' + (y + 20) + ' ' + (x - 8) + ' ' + (y + 20) + 'H' + (x + 8) + 'Q' + (x + 24) + ' ' + (y + 20) + ' ' + (x + 24) + ' ' + (y + 36) + 'V' + (y + 66) + 'Z', c, 2.4, '#fff') + (p === 1 ? rond(x + 6, y + 42, 4.5, R, R) : p === 2 ? '<path d="M' + (x - 14) + ' ' + (y + 38) + 'q14 -14 28 2q4 18 -14 18q-18 0 -14 -20Z" fill="' + RO + '" stroke="' + R + '" stroke-width="2.4"/>' : ''); }

  G.SCHEMAS.determinants = { t: 'Ce qui fait la santé', s: svg(436, 'Un arc-en-ciel. Au centre, l’individu : âge, sexe, hérédité. Puis quatre couches, du plus proche au plus lointain : le mode de vie ; l’entourage ; les conditions de vie et de travail ; la société, avec son économie, sa culture et son environnement.',
    (function () { var s = '', C = [[310, 372, '#EEF1F8', G2], [258, 298, RO, R], [206, 224, BL, B], [154, 152, VE, V], [96, 80, OR, JA]];
      s += C.map(function (c) { return '<path d="M' + (320 - c[0]) + ' 412A' + c[0] + ' ' + c[1] + ' 0 0 1 ' + (320 + c[0]) + ' 412Z" fill="' + c[2] + '" stroke="' + c[3] + '" stroke-width="2.4"/>'; }).join('');
      s += T(320, 74, 'la société', 'middle') + axe(320, 96, 'économie, culture, environnement', 'middle');
      s += T(320, 154, 'conditions de vie et de travail', 'middle') + axe(320, 175, 'logement, emploi, accès aux soins', 'middle');
      s += T(320, 221, 'l’entourage', 'middle') + axe(320, 243, 'famille, amis, voisins', 'middle');
      s += T(320, 292, 'le mode de vie', 'middle') + axe(320, 314, 'tabac, sport, sommeil', 'middle');
      return s + T(320, 372, 'l’individu', 'middle') + axe(320, 394, 'âge, sexe, hérédité', 'middle'); })()) };

  G.SCHEMAS.prevention = { t: 'Trois moments pour prévenir', s: svg(424, 'Trois moments, de gauche à droite. La maladie n’est pas là : prévention primaire, on évite la maladie, par exemple par un vaccin. La maladie commence, sans signe : prévention secondaire, on la trouve tôt, c’est le dépistage. La maladie est installée : prévention tertiaire, on évite les complications, par exemple par la rééducation. À tout moment, la prévention quaternaire évite un excès de soins.',
    (function () { var s = '', X = [112, 320, 528], E = [['pas de maladie', 'primaire', ['éviter la maladie', 'vaccin, arrêt du tabac'], V, VE], ['elle commence, sans signe', 'secondaire', ['la trouver tôt', 'dépistage'], JA, OR], ['elle est installée', 'tertiaire', ['éviter les complications', 'rééducation'], R, RO]];
      s += fl(24, 152, 616, 152, I);
      s += E.map(function (e, i) { var x = X[i]; return gens(x, 42, I, i) + L(x, 146, x, 158, I, 2.4) + axe(x, 182, e[0], 'middle') + L(x, 194, x, 212, G2, 2) + bloc(x - 98, 212, 196, 118, e[3], e[4]) + TC(e[3] === JA ? '#7A5A12' : e[3], x, 242, 'prévention ' + e[1], 'middle') + T(x, 276, e[2][0], 'middle') + axe(x, 306, e[2][1], 'middle'); }).join('');
      return s + bloc(14, 350, 612, 56, G2, '#fff') + T(32, 384, 'quaternaire, à tout moment :') + axe(254, 384, 'éviter un excès de soins, comme un examen inutile'); })()) };

  G.SCHEMAS.systeme = { t: 'Qui paie ? Qui fait quoi ?', s: svg(500, 'Une consultation à 30 euros chez son médecin traitant : la Sécurité sociale verse 19 euros, la complémentaire santé peut payer 9 euros, le patient garde 2 euros à sa charge. Les agences : la HAS évalue et recommande ; l’ANSM autorise et surveille les médicaments ; Santé publique France surveille la santé de la population ; l’Agence de la biomédecine s’occupe des greffes, de la procréation et de la génétique ; l’ARS organise les soins dans sa région.',
    (function () { var s = T(20, 28, 'Une consultation à 30 € chez son médecin traitant'), y = 46, A = [['HAS', 'évalue et recommande'], ['ANSM', 'autorise et surveille les médicaments'], ['Santé publique France', 'surveille la santé de la population'], ['Agence de la biomédecine', 'greffes, procréation, génétique'], ['ARS', 'organise les soins dans sa région']];
      s += bloc(20, y, 380, 54, B, BL, 6) + bloc(400, y, 180, 54, V, VE, 6) + bloc(580, y, 40, 54, R, RO, 6);
      s += T(210, y + 33, '19 €', 'middle', 'base') + T(490, y + 33, '9 €', 'middle', 'base') + T(600, y + 33, '2 €', 'middle', 'base');
      s += TC(B, 210, y + 78, 'Sécurité sociale', 'middle') + TC(V, 490, y + 78, 'complémentaire', 'middle') + TC(R, 620, y + 78, 'patient', 'end');
      s += axe(210, y + 98, '70 %, moins 2 €', 'middle') + axe(490, y + 98, '30 % : ticket modérateur', 'middle');
      s += L(20, 172, 620, 172, F, 2) + T(20, 204, 'Les agences');
      return s + A.map(function (a, i) { var u = 220 + i * 54, r = i === 4; return bloc(20, u, 600, 44, r ? JA : B, r ? OR : '#fff', 8) + T(38, u + 27, a[0]) + axe(262, u + 27, a[1]) + axe(604, u + 27, r ? '1 région' : '', 'end'); }).join(''); })()) };

  G.SCHEMAS.ages = { t: 'Cinq mortalités, cinq limites d’âge', s: svg(410, 'Une ligne de vie, sans échelle. Mortalité périnatale : enfants nés sans vie, ou morts avant 7 jours. Néonatale : de la naissance à 28 jours. Infantile : de la naissance à 1 an. Prématurée : avant 65 ans. Évitable : avant 75 ans.',
    (function () { var s = '', X = { d: 176, n: 226, j7: 290, j28: 354, an: 418, a65: 506, a75: 580 }, E = [['périnatale', X.d, X.j7, R, RO], ['néonatale', X.n, X.j28, B, BL], ['infantile', X.n, X.an, V, VE], ['prématurée', X.n, X.a65, JA, OR], ['évitable', X.n, X.a75, G2, '#EEF1F8']];
      s += [['naissance', X.n], ['7 jours', X.j7], ['28 jours', X.j28], ['1 an', X.an], ['65 ans', X.a65], ['75 ans', X.a75]].map(function (a) { return L(a[1], 48, a[1], 340, a[0] === 'naissance' ? I : F, a[0] === 'naissance' ? 2.4 : 2, a[0] === 'naissance' ? '' : '5 5') + (a[0] === 'naissance' ? axe(a[1] + 8, 34, a[0], 'end') : T(a[1], 34, a[0], 'middle')); }).join('');
      s += E.map(function (e, i) { var y = 62 + i * 54; return T(20, y + 24, e[0]) + bloc(e[1], y, e[2] - e[1], 38, e[3], e[4], 6); }).join('');
      s += L(150, 340, 620, 340, I, 2.4) + axe(620, 362, 'La ligne n’est pas à l’échelle.', 'end');
      return s + rond(30, 384, 6, R, RO, 2.4) + axe(44, 389, 'La périnatale compte aussi les enfants nés sans vie.'); })()) };

  G.SCHEMAS.consentement = { t: 'Qui décide d’un soin ?', s: svg(500, 'Le patient adulte peut-il s’exprimer ? Oui : lui seul décide, après une information claire. Non : y a-t-il une urgence vitale ? Oui : on soigne d’abord. Non : on cherche ce qu’il aurait voulu, dans l’ordre : ses directives anticipées, sa personne de confiance, sa famille ou un proche.',
    (function () { var s = boite(150, 16, 340, 46, 'Cet adulte peut-il s’exprimer ?', I, '#fff');
      s += trait('M230 62V84H150V104', V, 2.4) + fl(150, 90, 150, 116, V) + TC(V, 176, 80, 'oui', 'middle') + trait('M410 62V84H470V104', R, 2.4) + fl(470, 90, 470, 116, R) + TC(R, 446, 80, 'non', 'middle');
      s += bloc(24, 116, 252, 88, V, VE) + T(150, 150, 'Lui seul décide', 'middle') + axe(150, 178, 'après une information claire', 'middle');
      s += boite(330, 116, 280, 46, 'Y a-t-il une urgence vitale ?', R, '#fff');
      s += trait('M390 162V184H352V204', JA, 2.4) + fl(352, 196, 352, 230, JA) + TC('#7A5A12', 360, 180, 'oui', 'end').replace('x="360"', 'x="380"') + fl(520, 162, 520, 230, R) + TC(R, 536, 200, 'non');
      s += bloc(280, 230, 144, 70, JA, OR) + T(352, 260, 'On soigne', 'middle') + T(352, 282, 'd’abord', 'middle');
      s += bloc(440, 230, 180, 70, R, RO) + T(530, 260, 'On cherche ce', 'middle') + T(530, 282, 'qu’il aurait voulu', 'middle') + trait('M530 300V322H320', R, 2.4) + fl(320, 322, 320, 344, R);
      return s + bloc(24, 344, 592, 138, R, '#fff') + [['ses directives anticipées', 'ce qu’il a écrit lui-même'], ['sa personne de confiance', 'elle dit ce qu’il voulait'], ['sa famille, ou un proche', 'elle dit ce qu’elle sait']].map(function (e, i) { var y = 372 + i * 41; return num(50, y, i + 1, R) + T(74, y + 6, e[0]) + axe(312, y + 6, e[1]); }).join(''); })()) };

  G.SCHEMAS.principes = { t: 'Quatre principes, un patient', s: svg(440, 'Au centre, un patient. Autour, quatre principes. Autonomie : que veut-il ? Bienfaisance : qu’est-ce qui lui fait du bien ? Non-malfaisance : qu’est-ce qui peut lui nuire ? Justice : est-ce équitable pour les autres patients ? Quand deux principes s’opposent, c’est un dilemme : on en discute.',
    (function () { var s = '';
      function carte(x, y, c, f, t, q, m) { return bloc(x, y, 270, 132, c, f) + TC(c === JA ? '#7A5A12' : c, x + 18, y + 34, t) + T(x + 18, y + 72, q) + axe(x + 18, y + 104, m); }
      s += L(170, 90, 470, 290, F, 3) + L(470, 90, 170, 290, F, 3);
      s += carte(16, 16, B, BL, 'autonomie', 'Que veut-il ?', 'respecter son choix');
      s += carte(354, 16, V, VE, 'bienfaisance', 'Qu’est-ce qui l’aide ?', 'agir pour son bien');
      s += carte(16, 212, R, RO, 'non-malfaisance', 'Qu’est-ce qui peut lui nuire ?', 'ne pas faire de mal');
      s += carte(354, 212, JA, OR, 'justice', 'Et les autres patients ?', 'répartir équitablement');
      s += rond(320, 180, 40, I, '#fff', 2.4) + rond(320, 166, 10, I, '#fff', 2.4) + trait('M300 200Q300 182 320 182Q340 182 340 200', I, 2.4);
      return s + bloc(16, 364, 608, 58, G2, '#fff') + T(34, 399, 'deux principes s’opposent') + fl(224, 393, 262, 393, G2) + T(276, 399, 'un dilemme') + fl(364, 393, 402, 393, G2) + axe(416, 399, 'on en discute à plusieurs'); })()) };

  G.SCHEMAS.coping = { t: 'Le stress, deux questions', s: svg(516, 'Une situation arrive. Évaluation primaire : est-ce une menace pour moi ? Si non, pas de stress. Si oui, évaluation secondaire : ai-je les moyens d’y répondre ? Si oui, peu de stress. Si non, le stress monte. On y fait face de deux façons : agir sur le problème, ou agir sur l’émotion. Puis on évalue de nouveau.',
    (function () { var s = boite(220, 14, 200, 40, 'une situation', I, '#fff') + fl(320, 54, 320, 82, I);
      s += bloc(130, 82, 380, 72, B, BL) + TC(B, 320, 110, 'évaluation primaire', 'middle') + axe(320, 136, 'Est-ce une menace pour moi ?', 'middle');
      s += fl(320, 154, 320, 196, R) + TC(R, 334, 180, 'oui') + trait('M510 118H560', V, 2.4) + fl(552, 118, 572, 118, V) + TC(V, 534, 106, 'non', 'middle') + T(580, 112, 'pas de') + T(580, 132, 'stress');
      s += bloc(130, 196, 380, 72, B, BL) + TC(B, 320, 224, 'évaluation secondaire', 'middle') + axe(320, 250, 'Ai-je les moyens d’y répondre ?', 'middle');
      s += fl(320, 268, 320, 310, R) + TC(R, 334, 294, 'non') + fl(510, 232, 572, 232, V) + TC(V, 534, 220, 'oui', 'middle') + T(580, 226, 'peu de') + T(580, 246, 'stress');
      s += boite(235, 310, 170, 40, 'le stress monte', R, RO) + trait('M320 350V366M180 366H460', I, 2.4) + fl(180, 366, 180, 390, I) + fl(460, 366, 460, 390, I);
      s += bloc(70, 390, 220, 72, JA, OR) + T(180, 418, 'agir sur le problème', 'middle') + axe(180, 444, 'faire un planning', 'middle');
      s += bloc(350, 390, 220, 72, JA, OR) + T(460, 418, 'agir sur l’émotion', 'middle') + axe(460, 444, 'respirer, se confier', 'middle');
      return s + trait('M180 462V476M460 462V476M460 476H40V118H124', G2, 2, 'none', '6 5') + fl(116, 118, 130, 118, G2) + '<text transform="translate(30 272) rotate(-90)" text-anchor="middle" class="axe">puis on évalue de nouveau</text>' + axe(320, 504, 'Faire face au stress s’appelle le coping.', 'middle'); })()) };

  G.SCHEMAS.troismots = { t: 'Disease, illness, sickness', s: svg(500, 'Trois cercles qui se croisent. Disease : l’anomalie vue par le médecin, par exemple une tension haute sans signe. Illness : la maladie vécue par la personne, par exemple une douleur avec des examens normaux. Sickness : la maladie reconnue par la société, avec un arrêt de travail. Au milieu, les trois à la fois : une grippe, avec un virus, de la fièvre et un arrêt de travail.',
    (function () { var s = '', C = [[228, 176, B, 'rgba(29,59,184,.10)'], [412, 176, R, 'rgba(200,69,47,.10)'], [320, 326, V, 'rgba(31,107,74,.10)']];
      s += C.map(function (c) { return rond(c[0], c[1], 146, c[2], c[3], 2.6); }).join('');
      s += TC(B, 166, 116, 'disease', 'middle') + axe(166, 138, 'le médecin', 'middle') + axe(150, 186, 'tension haute,', 'middle') + axe(150, 206, 'aucun signe', 'middle');
      s += TC(R, 474, 116, 'illness', 'middle') + axe(474, 138, 'la personne', 'middle') + axe(478, 186, 'douleur,', 'middle') + axe(478, 206, 'examens normaux', 'middle');
      s += TC(V, 320, 396, 'sickness', 'middle') + axe(320, 418, 'la société', 'middle') + axe(320, 442, 'arrêt de travail', 'middle');
      return s + T(320, 212, 'les trois', 'middle') + axe(320, 234, 'une grippe', 'middle'); })()) };
})(window);
