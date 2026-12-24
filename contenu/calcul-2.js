/* La piste calcul, suite : pH, demi-vie, pression et débit, probabilités. Même format que calcul-1.js. */
(function (G) {
  'use strict';
  var LIO = G.LIO, K = LIO.calculs, O = LIO.calc, net = O.net, nf = O.nf, dix = O.dix, sc = O.sc, H3O = 'H<sub>3</sub>O<sup>+</sup>';

  /* ---------- 5. pH ---------- */
  K.push({
    id: 'k5', titre: 'pH et logarithme', axe: 'pH', niveau: 'Terminale, spécialité physique-chimie',
    methode: '<p>Le <b>logarithme décimal</b>, noté log, donne l’exposant de 10 : log(10<sup>3</sup>) = 3.</p><p>Le <b>pH</b> mesure l’acidité : <b>pH = −log([' + H3O + '] ÷ c°)</b>, avec c° = 1 mol/L. En pratique, on prend le log du nombre qui exprime la concentration en mol/L. Dans l’autre sens : [' + H3O + '] = 10<sup>−pH</sup> mol/L.</p><ul><li>Plus il y a d’ions ' + H3O + ', plus le pH est <b>petit</b>.</li><li>Une unité de pH en moins, c’est <b>dix fois plus</b> d’ions ' + H3O + '.</li></ul><p>Règle utile : log(a × b) = log a + log b. Donc log(2 × 10<sup>−3</sup>) = log 2 − 3.</p><p>Pour un acide fort, diluer 10 fois fait monter le pH de 1. Cela ne marche plus quand on approche de 7 : une solution d’acide diluée ne devient jamais basique.</p>',
    exemple: ['[' + H3O + '] = 2 × 10<sup>−3</sup> mol/L. Calcule le pH (log 2 ≈ 0,3).', ['log(2 × 10<sup>−3</sup>) = 0,3 − 3 = −2,7', 'pH = −(−2,7) = 2,7', 'Le pH est bien entre 2 et 3']],
    types: [
      { id: 'k5a', nom: 'Du 10 puissance au pH', f: function (h) {
        var n = h.un([1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12]);
        return { q: 'Une solution a une concentration [' + H3O + '] = ' + dix(-n) + ' mol/L. Quel est son pH ?', u: '', r: n, tol: 0, pas: ['log(' + dix(-n) + ') = −' + n, 'pH = −(−' + n + ') = ' + n], pieges: [[-n, 'Oublier le signe moins de la formule'], [14 - n, 'Confondre les ions H₃O<sup>+</sup> et HO<sup>−</sup>'], [Math.pow(10, -n), 'Recopier la concentration au lieu du pH']] };
      } },
      { id: 'k5b', nom: 'Du pH à la concentration', f: function (h) {
        var n = h.un([1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12]);
        return { q: 'Une solution a un pH de ' + n + '. Quelle est sa concentration en ions ' + H3O + ' ?', u: 'mol/L', r: Math.pow(10, -n), sci: 1, pas: ['[' + H3O + '] = 10<sup>−pH</sup>', '[' + H3O + '] = 1 × ' + dix(-n) + ' mol/L'], pieges: [[Math.pow(10, n), 'Oublier le signe moins de l’exposant'], [Math.pow(10, 1 - n), 'Taper 10 × ' + dix(-n) + ' au lieu de 1 × ' + dix(-n)], [Math.pow(10, n - 14), 'Confondre les ions H₃O<sup>+</sup> et HO<sup>−</sup>']] };
      } },
      { id: 'k5c', nom: 'Comparer deux acidités', f: function (h) {
        var a = h.un([1, 2, 3, 4, 5, 6]), d = h.un([2, 3, 4]), b = a + d, r = Math.pow(10, d);
        return { q: 'Une solution A a un pH de ' + a + '. Une solution B a un pH de ' + b + '. Combien de fois plus d’ions ' + H3O + ' y a-t-il dans un litre de A que dans un litre de B ?', u: 'fois', r: r, pas: ['Écart de pH : ' + b + ' − ' + a + ' = ' + d, 'Chaque unité de pH compte pour un facteur 10', dix(d) + ' = ' + nf(r) + ' fois plus'], pieges: [[d, 'Donner l’écart de pH au lieu du facteur'], [b / a, 'Diviser les pH entre eux'], [10 * d, 'Additionner les 10 (' + Array(d + 1).join('10 + ').slice(0, -3) + ') au lieu de les multiplier (' + Array(d + 1).join('10 × ').slice(0, -3) + ')'], [1 / r, 'Inverser les deux solutions']], tol: 0.01 };
      } },
      { id: 'k5d', nom: 'Calculer un pH avec un logarithme', f: function (h) {
        var x = h.un([[2, 0.3], [3, 0.5], [4, 0.6], [5, 0.7]]), n = h.un([2, 3, 4, 5, 6]), r = n - x[1];
        return { q: '[' + H3O + '] = ' + x[0] + ' × ' + dix(-n) + ' mol/L. Calcule le pH. Donnée : log ' + x[0] + ' ≈ ' + nf(x[1]) + '.', u: '', r: r, tol: 0.003, pas: ['log(' + x[0] + ' × ' + dix(-n) + ') = ' + nf(x[1]) + ' − ' + n + ' = ' + nf(x[1] - n), 'pH = ' + nf(r), 'Vérification : la concentration est entre ' + dix(-n) + ' et ' + dix(1 - n) + ', donc le pH est entre ' + (n - 1) + ' et ' + n], pieges: [[n + x[1], 'Ajouter le logarithme au lieu de le retrancher'], [n, 'Oublier le nombre devant la puissance de dix'], [-r, 'Oublier le signe moins de la formule'], [n * x[1], 'Multiplier au lieu d’additionner les logarithmes']] };
      } },
      { id: 'k5e', nom: 'Diluer un acide fort', f: function (h) {
        var p = h.un([1, 2, 3]), d = h.un(p === 3 ? [1, 2] : [1, 2, 3]), f = Math.pow(10, d), r = p + d;
        return { q: 'Une solution d’acide fort a un pH de ' + p + '. On la dilue ' + nf(f) + ' fois. Quel est son nouveau pH ?', u: '', r: r, tol: 0, pas: ['[' + H3O + '] est divisée par ' + nf(f) + ', soit ' + dix(d), dix(-p) + ' ÷ ' + dix(d) + ' = ' + dix(-r), 'pH = ' + r + ' : la solution est moins acide, le pH monte'], pieges: [[p - d, 'Faire baisser le pH en diluant'], [p * f, 'Multiplier le pH par le facteur de dilution'], [p / f, 'Diviser le pH par le facteur de dilution'], [p, 'Croire que la dilution ne change pas le pH']] };
      } }
    ]
  });

  /* ---------- 6. demi-vie ---------- */
  K.push({
    id: 'k6', titre: 'Décroissance et demi-vie', axe: 'Demi-vie', niveau: 'Terminale, spécialité physique-chimie',
    methode: '<p>La <b>demi-vie</b> T, ou temps de demi-vie, est la durée au bout de laquelle la moitié des noyaux présents se sont désintégrés.</p><p>À chaque demi-vie, on <b>divise par 2 ce qui reste</b>, pas la quantité de départ.</p><ul><li>après 1 T : 1/2, soit 50 %</li><li>après 2 T : 1/4, soit 25 %</li><li>après 3 T : 1/8, soit 12,5 %</li><li>après 4 T : 1/16, soit 6,25 %</li></ul><p>La formule générale : N = N<sub>0</sub> × e<sup>−λt</sup>. λ est la <b>constante radioactive</b>, et λ = ln 2 ÷ T. Une activité, en becquerels (Bq, nombre de désintégrations par seconde), suit la même loi.</p>',
    exemple: ['Un échantillon a une activité de 800 Bq. Sa demi-vie est de 5 h. Quelle est son activité après 15 h ?', ['15 ÷ 5 = 3 demi-vies', '800 → 400 → 200 → 100', '100 Bq']],
    types: [
      { id: 'k6a', nom: 'Calculer ce qui reste', f: function (h) {
        var n = h.un([3, 4]), T = h.un([2, 3, 6, 8, 12]), A = h.un([160, 240, 320, 400, 640, 800]), r = A / Math.pow(2, n);
        return { q: 'Un échantillon radioactif a une activité de ' + A + ' Bq. Sa demi-vie est de ' + T + ' h. Quelle est son activité après ' + n * T + ' h ?', u: 'Bq', r: r, pas: [n * T + ' ÷ ' + T + ' = ' + n + ' demi-vies', 'On divise ' + n + ' fois par 2, donc par ' + Math.pow(2, n), A + ' ÷ ' + Math.pow(2, n) + ' = ' + nf(r) + ' Bq'], pieges: [[A / (2 * n), 'Diviser par 2 × n au lieu de 2 puissance n'], [A / n, 'Diviser par le nombre de demi-vies'], [A - r, 'Donner ce qui a disparu au lieu de ce qui reste'], [A / 2, 'S’arrêter à une seule demi-vie'], [r * 2, 'Se tromper d’une demi-vie'], [r / 2, 'Se tromper d’une demi-vie'], [0, 'Croire que tout disparaît en deux demi-vies']] };
      } },
      { id: 'k6b', nom: 'Trouver la durée', f: function (h) {
        var n = h.un([2, 3, 4]), T = h.un([2, 3, 5, 6, 8, 10]), f = Math.pow(2, n);
        return { q: 'La demi-vie d’un noyau est de ' + T + ' jours. Au bout de combien de temps reste-t-il un ' + { 4: 'quart', 8: 'huitième', 16: 'seizième' }[f] + ' des noyaux de départ ?', u: 'jours', r: n * T, pas: ['1/' + f + ' = (1/2)<sup>' + n + '</sup>, donc ' + n + ' demi-vies', n + ' × ' + T + ' = ' + n * T + ' jours'], pieges: [[f * T, 'Multiplier la demi-vie par ' + f], [f / 2 * T, 'Compter ' + f + ' ÷ 2 = ' + f / 2 + ' demi-vies au lieu de chercher la puissance de 2'], [(n - 1) * T, 'Se tromper d’une demi-vie'], [(n + 1) * T, 'Se tromper d’une demi-vie'], [T / f, 'Diviser la demi-vie au lieu de compter les demi-vies']] };
      } },
      { id: 'k6c', nom: 'Trouver la demi-vie', f: function (h) {
        var n = h.un([2, 3, 4]), T = h.un([2, 3, 5, 6, 10]), A = h.un([320, 480, 640, 800, 1600]), f = Math.pow(2, n), t = n * T;
        return { q: 'L’activité d’un échantillon passe de ' + nf(A) + ' à ' + nf(A / f) + ' Bq en ' + t + ' h. Quelle est la demi-vie ?', u: 'h', r: T, pas: [nf(A) + ' ÷ ' + nf(A / f) + ' = ' + f + ' = 2<sup>' + n + '</sup>, donc ' + n + ' demi-vies', t + ' ÷ ' + n + ' = ' + T + ' h'], pieges: [[t / f, 'Diviser la durée par le facteur au lieu du nombre de demi-vies'], [t / 2, 'Diviser la durée par 2 sans compter les demi-vies'], [t, 'Donner la durée totale'], [t * n, 'Multiplier au lieu de diviser par le nombre de demi-vies']] };
      } },
      { id: 'k6d', nom: 'Calculer un pourcentage disparu', f: function (h) {
        var n = h.un([2, 3, 4]), T = h.un([2, 4, 6, 8]), reste = 100 / Math.pow(2, n), r = 100 - reste;
        return { q: 'Un échantillon contient des noyaux radioactifs de demi-vie ' + T + ' h. Quel pourcentage de ces noyaux s’est désintégré après ' + n * T + ' h ?', u: '%', r: r, pas: [n * T + ' h = ' + n + ' demi-vies', 'Il reste 100 ÷ ' + Math.pow(2, n) + ' = ' + nf(reste) + ' %', '100 − ' + nf(reste) + ' = ' + nf(r) + ' % se sont désintégrés'], pieges: [[reste, 'Donner ce qui reste au lieu de ce qui a disparu'], [50 * n, 'Ajouter 50 % à chaque demi-vie'], [50, 'S’arrêter à une seule demi-vie'], [r / 100, 'Répondre en nombre décimal au lieu d’un pourcentage']] };
      } },
      { id: 'k6e', nom: 'Calculer la constante radioactive', f: function (h) {
        var T = h.un([2, 3, 5, 6, 10, 20, 30]), r = net(0.69 / T), hh = h.un(['h', 'jours']), u = hh === 'h' ? 'h<sup>−1</sup>' : 'jour<sup>−1</sup>';
        return { q: 'La demi-vie d’un noyau est de ' + T + ' ' + hh + '. Calcule sa constante radioactive λ, en ' + u + '. Prends ln 2 ≈ 0,69.', u: u, r: r, tol: 0.015, pas: ['λ = ln 2 ÷ T', '0,69 ÷ ' + T + ' = ' + nf(r) + ' ' + u], pieges: [[T / 0.69, 'Diviser dans le mauvais sens'], [1 / T, 'Oublier ln 2'], [0.69 * T, 'Multiplier au lieu de diviser'], [0.5 / T, 'Prendre 1/2 au lieu de ln 2']] };
      } }
    ]
  });

  /* ---------- 7. pression et débit ---------- */
  K.push({
    id: 'k7', titre: 'Pression et débit', axe: 'Pression', niveau: 'Première (pression) et terminale (débit), spécialité physique-chimie',
    methode: '<p>La <b>pression</b> est une force répartie sur une surface : <b>P = F ÷ S</b>. F en newtons, S en m², P en pascals (Pa). Attention : <b>1 cm² = 10<sup>−4</sup> m²</b>.</p><p>Dans un liquide au repos, la pression augmente avec la profondeur : <b>ΔP = ρ × g × h</b>. ρ (rhô) est la masse volumique en kg/m³, h la hauteur en mètres.</p><p>Le <b>débit volumique</b> est le volume qui passe par unité de temps : <b>D = V ÷ t</b>. C’est aussi <b>D = v × S</b>, vitesse × section.</p><p>Si le liquide ne se comprime pas et que l’écoulement est régulier, le débit est le même partout dans un tuyau. Donc quand le tuyau se rétrécit, le liquide <b>accélère</b>.</p>',
    exemple: ['Quelle différence de pression y a-t-il entre la surface et 2 m de profondeur dans l’eau ? (ρ = 1 000 kg/m³, g ≈ 10 N/kg)', ['h est déjà en mètres', 'ΔP = 1 000 × 10 × 2', 'ΔP = 20 000 Pa']],
    types: [
      { id: 'k7a', nom: 'Calculer une pression', f: function (h) {
        var F = h.un([10, 20, 30, 50, 60]), S = h.un([1, 2, 4, 5]), r = F / S * 1e4;
        return { q: 'Une force de ' + F + ' N appuie sur une surface de ' + S + ' cm². Quelle est la pression, en pascals ?', u: 'Pa', r: r, sci: 1, pas: [S + ' cm² = ' + S + ' × ' + dix(-4) + ' m²', 'P = ' + F + ' ÷ (' + S + ' × ' + dix(-4) + ') = ' + nf(F / S) + ' × ' + dix(4) + ' Pa'].concat(F / S < 10 ? [] : ['Soit ' + sc(r) + ' Pa']), pieges: [[F / S, 'Laisser la surface en cm²'], [F / S * 100, 'Convertir une surface comme une longueur'], [F / S * 1e-4, 'Convertir la surface dans le mauvais sens'], [F * S * 1e-4, 'Multiplier par la surface au lieu de diviser'], [F * S, 'Multiplier par la surface au lieu de diviser'], [F / S * 1000, 'Se tromper de rang'], [F / S * 1e5, 'Se tromper de rang'], [F / S * 1e6, 'Convertir une surface comme un volume']] };
      } },
      { id: 'k7b', nom: 'Pression dans un liquide', f: function (h) {
        var c = h.un([12, 15, 18, 20, 25, 30, 35, 40, 50, 60, 75, 80, 90, 120, 150]), r = 1000 * 10 * c / 100;
        return { q: 'Quelle différence de pression y a-t-il entre le haut et le bas d’une colonne d’eau de ' + c + ' cm de hauteur ? Données : ρ = 1 000 kg/m³, g ≈ 10 N/kg.', u: 'Pa', r: r, tol: 0.001, pas: [c + ' cm = ' + nf(c / 100) + ' m', 'ΔP = 1 000 × 10 × ' + nf(c / 100) + ' = ' + nf(r) + ' Pa'], pieges: [[r * 100, 'Laisser la hauteur en cm'], [r / 10, 'Oublier g'], [r * 10, 'Se tromper dans la conversion en mètres'], [r / 1000, 'Oublier la masse volumique'], [r + 101300, 'Ajouter la pression de l’air alors qu’on demande une différence']] };
      } },
      { id: 'k7c', nom: 'Passer des mmHg aux pascals', f: function (h) {
        var p = h.un([20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]), r = p * 133;
        return { q: 'Une pression vaut ' + p + ' mmHg. Convertis-la en pascals. Donnée : 1 mmHg ≈ 133 Pa.', u: 'Pa', r: r, tol: 0.01, pas: ['Chaque mmHg vaut 133 Pa : on multiplie', p + ' × 133 = ' + nf(r) + ' Pa'], pieges: [[net(p / 133), 'Diviser au lieu de multiplier'], [r / 1000, 'Répondre en kPa alors qu’on demande des Pa'], [r * 10, 'Se tromper de rang'], [r / 10, 'Se tromper de rang'], [p + 133, 'Additionner au lieu de multiplier']] };
      } },
      { id: 'k7d', nom: 'Calculer un débit', f: function (h) {
        var D = h.un([60, 90, 120, 150, 240, 300]), t = h.un([10, 20, 30, 40, 50]), V = D * t / 60;
        return { q: 'Il s’écoule ' + nf(V) + ' mL de liquide en ' + t + ' minutes, à débit constant. Quel est le débit, en mL/h ?', u: 'mL/h', r: D, pas: ['Débit par minute : ' + nf(V) + ' ÷ ' + t + ' = ' + nf(D / 60) + ' mL/min', 'Une heure = 60 minutes : ' + nf(D / 60) + ' × 60 = ' + D + ' mL/h'], pieges: [[D / 60, 'Répondre en mL/min alors qu’on demande des mL/h'], [V * t, 'Multiplier par la durée au lieu de diviser'], [t / V * 60, 'Diviser dans le mauvais sens'], [t / V, 'Diviser dans le mauvais sens'], [D / 3600, 'Diviser par 60 au lieu de multiplier'], [V, 'Recopier le volume']] };
      } },
      { id: 'k7e', nom: 'Conserver le débit', f: function (h) {
        var k = h.un([2, 3, 4, 5]), s = h.un([1, -1]), S2 = h.un(s > 0 ? [2, 3] : [1, 2, 3]), v = h.un([5, 10, 20, 30]), S1 = S2 * k, a = s > 0 ? S1 : S2, b = s > 0 ? S2 : S1, r = s > 0 ? v * k : v / k; if (s < 0) { v = v * k; r = v / k; }
        return { q: 'Un liquide coule à ' + v + ' cm/s dans un tuyau de section ' + a + ' cm². Le tuyau ' + (s > 0 ? 'se rétrécit' : 's’élargit') + ' : sa section passe à ' + b + ' cm². Quelle est la nouvelle vitesse ?', u: 'cm/s', r: r, pas: ['Le débit est conservé : ' + v + ' × ' + a + ' = ' + v * a + ' cm³/s', 'vitesse = ' + v * a + ' ÷ ' + b + ' = ' + nf(r) + ' cm/s', s > 0 ? 'Plus étroit, donc plus rapide' : 'Plus large, donc plus lent'], pieges: [[net(v * b / a), 'Croire que la vitesse suit la section'], [v, 'Croire que la vitesse ne change pas'], [v * a, 'Donner le débit au lieu de la vitesse'], [r * k, 'Appliquer le rapport des sections deux fois'], [r / k, 'Appliquer le rapport des sections deux fois']] };
      } }
    ]
  });

  /* ---------- 8. probabilités ---------- */
  /* On évite les tableaux où une confusion donnerait par hasard la bonne réponse. */
  function test(h) { do { var a = h.un([[80, 20], [90, 10], [60, 40], [45, 5], [40, 10], [70, 30]]), b = h.un([[180, 20], [160, 40], [270, 30], [380, 20], [190, 10], [340, 60]]); } while (a[1] === b[1] || a[0] / (a[0] + a[1]) === b[0] / (b[0] + b[1])); return { vp: a[0], fn: a[1], vn: b[0], fp: b[1], n: a[0] + a[1] + b[0] + b[1] }; }
  function tab(x) { return O.tableau(['', 'Malades', 'Non malades'], [['Test positif', x.vp, x.fp], ['Test négatif', x.fn, x.vn]]); }
  function pc(a, b) { return Math.round(1000 * a / b) / 10; }
  K.push({
    id: 'k8', titre: 'Probabilités et tests médicaux', axe: 'Probabilités', niveau: 'Première pour les probabilités conditionnelles, avec le vocabulaire de la fac',
    methode: '<p>Une <b>probabilité conditionnelle</b> répond à la question « parmi qui ? ». On divise par ce groupe-là, pas par tout le monde.</p><ul><li><b>Sensibilité</b> : parmi les <b>malades</b>, quelle proportion a un test positif ?</li><li><b>Spécificité</b> : parmi les <b>non-malades</b>, quelle proportion a un test négatif ?</li><li><b>Valeur prédictive positive</b> (VPP) : parmi les personnes qui ont un <b>test positif</b>, quelle proportion est malade ?</li></ul><p>Sur un <b>arbre</b> : on multiplie le long d’un chemin, on additionne les chemins.</p><p>Un bon test peut avoir une VPP faible si la maladie est rare : les faux positifs peuvent devenir plus nombreux que les vrais.</p>',
    exemple: ['Sur 50 malades, 40 ont un test positif. Quelle est la sensibilité ?', ['Parmi qui ? Parmi les 50 malades', '40 ÷ 50 = 0,80', 'Sensibilité : 80 %']],
    types: [
      { id: 'k8a', nom: 'Calculer une sensibilité', f: function (h) {
        var x = test(h), m = x.vp + x.fn, r = 100 * x.vp / m;
        return { q: 'Voici les résultats d’un test. Quelle est sa sensibilité, en pourcentage ?', tab: tab(x), u: '%', r: r, tol: 0.006, pas: ['Parmi les malades : ' + x.vp + ' + ' + x.fn + ' = ' + m, x.vp + ' ÷ ' + m + ' = ' + nf(r / 100) + ', soit ' + nf(r) + ' %'], pieges: [[pc(x.vp, x.vp + x.fp), 'Confondre sensibilité et valeur prédictive positive'], [pc(x.vn, x.vn + x.fp), 'Confondre sensibilité et spécificité'], [pc(x.vp, x.n), 'Diviser par tout le monde au lieu des malades'], [100 - r, 'Compter les faux négatifs au lieu des vrais positifs'], [r / 100, 'Répondre en nombre décimal au lieu d’un pourcentage']] };
      } },
      { id: 'k8b', nom: 'Calculer une spécificité', f: function (h) {
        var x = test(h), s = x.vn + x.fp, r = 100 * x.vn / s;
        return { q: 'Voici les résultats d’un test. Quelle est sa spécificité, en pourcentage ?', tab: tab(x), u: '%', r: r, tol: 0.006, pas: ['Parmi les non-malades : ' + x.vn + ' + ' + x.fp + ' = ' + s, x.vn + ' ÷ ' + s + ' = ' + nf(r / 100) + ', soit ' + nf(r) + ' %'], pieges: [[pc(x.vn, x.vn + x.fn), 'Diviser par les tests négatifs au lieu des non-malades'], [pc(x.vp, x.vp + x.fn), 'Confondre spécificité et sensibilité'], [pc(x.vn, x.n), 'Diviser par tout le monde au lieu des non-malades'], [100 - r, 'Compter les faux positifs au lieu des vrais négatifs'], [r / 100, 'Répondre en nombre décimal au lieu d’un pourcentage']] };
      } },
      { id: 'k8c', nom: 'Calculer une valeur prédictive positive', f: function (h) {
        var a = h.un([[80, 20], [90, 60], [60, 40], [45, 15], [40, 60], [30, 70], [70, 30], [18, 72]]), fn = h.un([5, 10, 20].filter(function (x) { return x !== a[1]; })), vn = h.un([240, 380, 560, 740]), x = { vp: a[0], fp: a[1], fn: fn, vn: vn, n: a[0] + a[1] + fn + vn }, r = 100 * a[0] / (a[0] + a[1]);
        return { q: 'Voici les résultats d’un test. Une personne a un test positif. Quelle est la probabilité qu’elle soit malade, en pourcentage ?', tab: tab(x), u: '%', r: r, tol: 0.006, pas: ['Parmi les tests positifs : ' + x.vp + ' + ' + x.fp + ' = ' + (x.vp + x.fp), x.vp + ' ÷ ' + (x.vp + x.fp) + ' = ' + nf(r / 100) + ', soit ' + nf(r) + ' %'], pieges: [[pc(x.vp, x.vp + x.fn), 'Confondre valeur prédictive positive et sensibilité'], [pc(x.vp, x.n), 'Diviser par tout le monde au lieu des tests positifs'], [100 - r, 'Compter les faux positifs au lieu des malades'], [pc(x.vn, x.vn + x.fp), 'Confondre valeur prédictive positive et spécificité'], [r / 100, 'Répondre en nombre décimal au lieu d’un pourcentage']] };
      } },
      { id: 'k8d', nom: 'Multiplier le long d’un arbre', f: function (h) {
        var p = h.un([5, 10, 20, 40]), s = h.un([80, 90, 60, 70]), r = p * s / 100;
        return { q: 'Dans un groupe, ' + p + ' % des personnes sont malades. Le test est positif chez ' + s + ' % des malades. On choisit une personne au hasard. Quelle est la probabilité, en pourcentage, qu’elle soit malade et que son test soit positif ?', u: '%', r: r, pas: ['On suit un seul chemin : malade, puis test positif', nf(p / 100) + ' × ' + nf(s / 100) + ' = ' + nf(r / 100), 'Soit ' + nf(r) + ' %'], pieges: [[s, 'Répondre « parmi les malades » alors qu’on part de tout le groupe'], [p + s, 'Additionner le long d’un chemin'], [p * s, 'Oublier de diviser par 100'], [r / 100, 'Répondre en nombre décimal au lieu d’un pourcentage'], [p * (100 - s) / 100, 'Prendre le mauvais chemin de l’arbre'], [net(100 * p / s), 'Diviser au lieu de multiplier']] };
      } },
      { id: 'k8e', nom: 'Compter tous les tests positifs', f: function (h) {
        var p = h.un([1, 2, 5, 10]), s = h.un([80, 90, 100]), f = h.un(p === 1 || p === 5 ? [10, 20] : [5, 10, 20]), n = 1000, m = n * p / 100, vp = m * s / 100, fp = (n - m) * f / 100, r = vp + fp;
        return { q: 'Sur 1 000 personnes, ' + p + ' % sont malades. Le test est positif chez ' + s + ' % des malades et chez ' + f + ' % des non-malades. Combien de personnes ont un test positif, en moyenne ?', u: 'personnes', r: r, tol: 0.006, pas: ['Malades : ' + m + '. Non-malades : ' + (n - m), 'Vrais positifs : ' + m + ' × ' + nf(s / 100) + ' = ' + nf(vp), 'Faux positifs : ' + (n - m) + ' × ' + nf(f / 100) + ' = ' + nf(fp), 'Total : ' + nf(vp) + ' + ' + nf(fp) + ' = ' + nf(r)], pieges: [[vp, 'Oublier les faux positifs'], [fp, 'Oublier les vrais positifs'], [vp + n * f / 100, 'Prendre les faux positifs sur tout le monde'], [n * (s + f) / 100, 'Additionner les pourcentages sans regarder les groupes'], [m, 'Compter les malades au lieu des tests positifs']] };
      } }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
