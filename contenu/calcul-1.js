/* La piste calcul : huit savoir-faire. Chaque exercice est fabriqué avec des nombres tirés au sort, donc il ne s'use pas.
   Un exercice : q (énoncé), tab (tableau, facultatif), r (réponse), u (unité), sci (saisie a × 10^b), strict (a doit être entre 1 et 10),
   pas (correction étape par étape), pieges ([résultat faux, nom de l'erreur]).
   Les niveaux viennent des programmes de spécialité physique-chimie de 2019 (première et terminale). */
(function (G) {
  'use strict';
  var LIO = G.LIO = G.LIO || { chapitres: [] };
  function net(v) { return +(+v).toPrecision(10); }
  function nf(v) { v = net(v); var s = Math.abs(v).toString(), n = v < 0 ? '−' : ''; if (s.indexOf('e') >= 0) return sc(v); var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, '\u00a0'); return n + p.join(','); }
  function dix(b) { return '10<sup>' + (b < 0 ? '−' + -b : b) + '</sup>'; }
  function decoupe(v) { if (!v) return [0, 0]; var b = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [net(v / Math.pow(10, b)), b]; }
  function sc(v) { var d = decoupe(v); return nf(d[0]) + ' × ' + dix(d[1]); }
  function tableau(T, L) { return '<table class="tab"><thead><tr>' + T.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + L.map(function (l) { return '<tr>' + l.map(function (x, i) { return i ? '<td>' + x + '</td>' : '<th scope="row">' + x + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  LIO.calc = { net: net, nf: nf, dix: dix, sc: sc, decoupe: decoupe, tableau: tableau };
  var K = LIO.calculs = LIO.calculs || [];

  /* ---------- 1. unités ---------- */
  K.push({
    id: 'k1', titre: 'Unités et puissances de dix', axe: 'Unités', niveau: 'Base de tous les autres calculs',
    methode: '<p>Une <b>unité</b> mal convertie fausse tout le reste. On convertit donc avant de calculer.</p><ul><li>milli (m) = 10<sup>−3</sup></li><li>micro (µ) = 10<sup>−6</sup></li><li>nano (n) = 10<sup>−9</sup></li></ul><p>Pour les volumes : <b>1 L = 1 dm³ = 1 000 cm³</b>, donc 1 cm³ = 1 mL. Et 1 m³ = 1 000 L.</p><p>La <b>notation scientifique</b> s’écrit a × 10<sup>b</sup>, avec a au moins égal à 1 et plus petit que 10.</p><p>Quand on multiplie, les exposants s’<b>additionnent</b>. Quand on divise, ils se <b>soustraient</b>.</p>',
    exemple: ['Écris 40 nm en mètres, en notation scientifique.', ['40 nm = 40 × 10<sup>−9</sup> m', '40 = 4 × 10<sup>1</sup>', '4 × 10<sup>1</sup> × 10<sup>−9</sup> = 4 × 10<sup>−8</sup> m']],
    types: [
      { id: 'k1a', nom: 'Convertir une longueur en mètres', f: function (h) {
        var u = h.un([['mm', -3, 'milli'], ['µm', -6, 'micro'], ['nm', -9, 'nano']]), v = h.un([12, 15, 25, 30, 45, 60, 80, 150, 250, 320, 450]), r = v * Math.pow(10, u[1]), d = decoupe(v);
        return { q: 'Écris ' + v + ' ' + u[0] + ' en mètres, en notation scientifique.', u: 'm', r: r, sci: 1, strict: 1,
          pas: ['1 ' + u[0] + ' = ' + dix(u[1]) + ' m, car « ' + u[2] + ' » veut dire ' + dix(u[1]), v + ' = ' + sc(v), sc(v) + ' × ' + dix(u[1]) + ' = ' + sc(r) + ' m'],
          pieges: [[d[0] * Math.pow(10, u[1]), 'Oublier de décaler l’exposant'], [d[0] * Math.pow(10, u[1] - d[1]), 'Décaler l’exposant dans le mauvais sens'], [v * Math.pow(10, u[1] + 3), u[1] === -3 ? 'Oublier de convertir le préfixe' : 'Se tromper de préfixe'], [v * Math.pow(10, u[1] - 3), 'Se tromper de préfixe'], [v * Math.pow(10, -u[1]), 'Oublier le signe moins de l’exposant']] };
      } },
      { id: 'k1b', nom: 'Convertir un volume', f: function (h) {
        var c = h.un([['cm³', 'L', 1e-3, 'le cm³ est un cube de 1 cm de côté, soit 1 mL', '1 cm³ = 1 mL = 0,001 L'], ['mL', 'L', 1e-3, '', '1 mL = 0,001 L'], ['L', 'cm³', 1e3, '', '1 L = 1 000 cm³'], ['µL', 'mL', 1e-3, '', '1 µL = 0,001 mL'], ['m³', 'L', 1e3, '', '1 m³ = 1 000 dm³ = 1 000 L']]);
        var v = c[2] < 1 ? h.un([25, 50, 75, 120, 150, 250, 350, 400]) : h.un([0.2, 0.25, 0.4, 0.5, 0.75, 1.5, 2.5]), r = v * c[2], cube = c[0] === 'cm³' || c[1] === 'cm³' || c[0] === 'm³';
        return { q: 'Convertis ' + nf(v) + ' ' + c[0] + ' en ' + c[1] + '.', u: c[1], r: r, pas: [c[4], nf(v) + ' × ' + nf(c[2]) + ' = ' + nf(r) + ' ' + c[1]],
          pieges: [[v / c[2], 'Multiplier au lieu de diviser, ou l’inverse'], [v * (c[2] < 1 ? 0.1 : 10), cube ? 'Convertir un volume comme une longueur' : 'Se tromper d’un rang ou deux'], [v * (c[2] < 1 ? 0.01 : 100), cube ? 'Convertir un volume comme une surface' : 'Se tromper d’un rang ou deux'], [v * (c[2] < 1 ? 1e-6 : 1e6), 'Convertir deux fois']] };
      } },
      { id: 'k1c', nom: 'Multiplier des puissances de dix', f: function (h) {
        var a = h.un([2, 3, 4, 5, 6]), b = h.un([1.5, 2, 3, 4, 5]), m = h.un([3, 4, 5, 6, 8]), n = -h.un([2, 7, 9, 10]), r = a * b * Math.pow(10, m + n), p = net(a * b);
        return { q: 'Calcule (' + nf(a) + ' × ' + dix(m) + ') × (' + nf(b) + ' × ' + dix(n) + '). Donne le résultat en notation scientifique.', u: '', r: r, sci: 1, strict: 1,
          pas: [nf(a) + ' × ' + nf(b) + ' = ' + nf(p), 'Les exposants s’additionnent : ' + m + ' + (−' + -n + ') = ' + nf(m + n)].concat(p >= 10 ? [nf(p) + ' × ' + dix(m + n) + ' = ' + sc(r)] : ['Résultat : ' + sc(r)]),
          pieges: [[p * Math.pow(10, m * n), 'Multiplier les exposants au lieu de les additionner'], [p * Math.pow(10, m - n), 'Soustraire les exposants au lieu de les additionner'], [(a + b) * Math.pow(10, m + n), 'Additionner les nombres au lieu de les multiplier'], [p / 10 * Math.pow(10, m + n), p < 10 ? 'Se tromper d’un rang dans l’exposant' : 'Oublier de décaler l’exposant'], p < 10 ? [p * 10 * Math.pow(10, m + n), 'Se tromper d’un rang dans l’exposant'] : [p / 100 * Math.pow(10, m + n), 'Décaler l’exposant dans le mauvais sens']] };
      } },
      { id: 'k1d', nom: 'Diviser des puissances de dix', f: function (h) {
        var b = h.un([2, 3, 4, 5]), q = h.un([1.5, 2, 3, 1.2]), a = net(b * q), m = -h.un([2, 3, 4, 6]), n = h.un([-9, -8, -5, 2, 3]), r = q * Math.pow(10, m - n);
        return { q: 'Calcule (' + nf(a) + ' × ' + dix(m) + ') ÷ (' + nf(b) + ' × ' + dix(n) + '). Donne le résultat en notation scientifique.', u: '', r: r, sci: 1, strict: 1,
          pas: [nf(a) + ' ÷ ' + nf(b) + ' = ' + nf(q), 'Les exposants se soustraient : ' + nf(m) + ' − ' + (n < 0 ? '(' + nf(n) + ')' : n) + ' = ' + nf(m - n), 'Résultat : ' + sc(r)],
          pieges: [[q * Math.pow(10, m + n), 'Additionner les exposants au lieu de les soustraire'], [q * Math.pow(10, n - m), 'Soustraire les exposants dans le mauvais ordre'], [b / a * Math.pow(10, m - n), 'Diviser les deux nombres dans le mauvais sens']] };
      } },
      { id: 'k1e', nom: 'Convertir une masse', f: function (h) {
        var c = h.un([['mg', 'µg', 3], ['g', 'mg', 3], ['µg', 'mg', -3], ['mg', 'g', -3], ['kg', 'mg', 6], ['g', 'µg', 6]]), v = c[2] > 0 ? h.un(c[2] === 6 ? [0.002, 0.005, 0.03, 0.04] : [0.15, 0.25, 0.4, 0.75, 1.2, 2.5]) : h.un([15, 40, 75, 125, 250, 800]), r = v * Math.pow(10, c[2]);
        return { q: 'Convertis ' + nf(v) + ' ' + c[0] + ' en ' + c[1] + '.', u: c[1], r: r, pas: [c[2] > 0 ? '1 ' + c[0] + ' = ' + nf(Math.pow(10, c[2])) + ' ' + c[1] : '1 ' + c[1] + ' = ' + nf(Math.pow(10, -c[2])) + ' ' + c[0] + ', donc on divise', nf(v) + (c[2] > 0 ? ' × ' : ' ÷ ') + nf(Math.pow(10, Math.abs(c[2]))) + ' = ' + nf(r) + ' ' + c[1]],
          pieges: [[v * Math.pow(10, -c[2]), 'Multiplier au lieu de diviser, ou l’inverse'], [v * Math.pow(10, c[2] === 6 ? 3 : c[2] * 2), 'Se tromper de préfixe'], [v * Math.pow(10, c[2] - 1), 'Se tromper d’un rang ou deux'], [v * Math.pow(10, c[2] + 1), 'Se tromper d’un rang ou deux']] };
      } }
    ]
  });

  /* ---------- 2. pourcentages ---------- */
  K.push({
    id: 'k2', titre: 'Proportions et pourcentages', axe: 'Pourcentages', niveau: 'Base du lycée',
    methode: '<p>Prendre 15 % d’un nombre, c’est le multiplier par <b>0,15</b>.</p><p>Augmenter de 15 %, c’est multiplier par <b>1,15</b>. Baisser de 15 %, c’est multiplier par <b>0,85</b>. Ce nombre s’appelle le <b>coefficient multiplicateur</b>.</p><p>Un <b>taux d’évolution</b> se calcule toujours par rapport au départ : (arrivée − départ) ÷ départ.</p><p>Deux évolutions à la suite : on multiplie les coefficients. On n’additionne jamais les pourcentages.</p>',
    exemple: ['Une valeur passe de 50 à 60. De combien de pour cent a-t-elle augmenté ?', ['Écart : 60 − 50 = 10', 'On divise par le départ : 10 ÷ 50 = 0,20', 'Hausse de 20 %']],
    types: [
      { id: 'k2a', nom: 'Prendre une part', f: function (h) {
        var p = h.un([5, 15, 20, 30, 35, 45]), n = h.un([80, 120, 160, 240, 360, 400]), r = n * p / 100, s = h.un([['patients ont participé à une étude', 'ont arrêté avant la fin', 'patients'], ['personnes ont été interrogées', 'ont répondu « oui »', 'personnes'], ['cellules ont été observées', 'sont en division', 'cellules']]);
        return { q: n + ' ' + s[0] + '. ' + p + ' % ' + s[1] + '. Combien de ' + s[2] + ' cela représente-t-il ?', u: s[2], r: r, pas: [p + ' % = ' + nf(p / 100), n + ' × ' + nf(p / 100) + ' = ' + nf(r)],
          pieges: [[n - r, 'Calculer ce qui reste au lieu de la part'], [n / p, 'Diviser par le pourcentage'], [r * 10, 'Se tromper de rang dans le pourcentage'], [r / 10, 'Se tromper de rang dans le pourcentage'], [n - p, 'Soustraire le pourcentage comme un nombre']] };
      } },
      { id: 'k2b', nom: 'Appliquer une hausse ou une baisse', f: function (h) {
        var s = h.un([1, -1]), p = h.un([5, 10, 15, 20, 25, 30]), n = h.un(s > 0 ? [60, 80, 100, 120, 140] : [80, 120, 140, 160]), k = 1 + s * p / 100, r = n * k;
        return { q: 'Une fréquence cardiaque de ' + n + ' battements par minute ' + (s > 0 ? 'augmente' : 'baisse') + ' de ' + p + ' %. Quelle est sa nouvelle valeur ?', u: 'battements par minute', r: r, pas: ['Coefficient : 1 ' + (s > 0 ? '+' : '−') + ' ' + nf(p / 100) + ' = ' + nf(k), n + ' × ' + nf(k) + ' = ' + nf(r)],
          pieges: [[n * p / 100, 'Donner la variation au lieu de la valeur finale'], [n + s * p, 'Ajouter ou soustraire le pourcentage comme un nombre'], [n * (1 - s * p / 100), 'Confondre hausse et baisse'], [n / k, 'Diviser au lieu de multiplier par le coefficient']] };
      } },
      { id: 'k2c', nom: 'Calculer un taux d’évolution', f: function (h) {
        var s = h.un([1, -1]), p = h.un([10, 20, 25, 40, 50]), n = h.un([40, 80, 120, 200, 400]), f = n * (1 + s * p / 100), r = p;
        return { q: 'Une concentration passe de ' + n + ' à ' + nf(f) + ' mg/L. De combien de pour cent a-t-elle ' + (s > 0 ? 'augmenté' : 'baissé') + ' ?', u: '%', r: r, pas: ['Écart : ' + nf(Math.abs(f - n)) + ' mg/L', 'On divise par le départ : ' + nf(Math.abs(f - n)) + ' ÷ ' + n + ' = ' + nf(p / 100), 'Soit ' + p + ' %'],
          pieges: [[Math.round(1000 * Math.abs(f - n) / f) / 10, 'Diviser par l’arrivée au lieu du départ'], [Math.abs(f - n), 'Donner l’écart au lieu du pourcentage'], [100 * f / n, s > 0 ? 'Oublier d’enlever 100 %' : 'Donner ce qui reste au lieu de la baisse'], [p / 100, 'Oublier de multiplier par 100']], tol: 0.02 };
      } },
      { id: 'k2d', nom: 'Retrouver la valeur de départ', f: function (h) {
        var s = h.un([1, -1]), p = h.un([10, 20, 25, 50]), n = h.un([40, 60, 80, 120, 200]), k = 1 + s * p / 100, f = n * k;
        return { q: 'Après une ' + (s > 0 ? 'hausse' : 'baisse') + ' de ' + p + ' %, une dose vaut ' + nf(f) + ' mg. Combien valait-elle avant ?', u: 'mg', r: n, pas: ['départ × ' + nf(k) + ' = ' + nf(f), 'On divise : ' + nf(f) + ' ÷ ' + nf(k) + ' = ' + n + ' mg'],
          pieges: [[f * (1 - s * p / 100), 'Appliquer le pourcentage inverse à l’arrivée'], [f * k, 'Appliquer l’évolution une deuxième fois'], [f - s * p, 'Traiter le pourcentage comme un nombre']] };
      } },
      { id: 'k2e', nom: 'Enchaîner deux évolutions', f: function (h) {
        var a = h.un([10, 20, 50]), b = h.un([10, 20, 50]), s = h.un([[1, -1], [-1, 1], [-1, -1]]), n = h.un([200, 400, 500, 1000]), k = 1 + s[0] * a / 100, l = 1 + s[1] * b / 100, r = n * k * l, m = function (x) { return x > 0 ? 'augmente' : 'baisse'; };
        return { q: 'Une culture contient ' + nf(n) + ' cellules. Leur nombre ' + m(s[0]) + ' de ' + a + ' %, puis ' + m(s[1]) + ' de ' + b + ' %. Combien y en a-t-il à la fin ?', u: 'cellules', r: r, pas: ['Coefficients : ' + nf(k) + ', puis ' + nf(l), nf(n) + ' × ' + nf(k) + ' = ' + nf(n * k), nf(n * k) + ' × ' + nf(l) + ' = ' + nf(r)],
          pieges: [[n * (1 + (s[0] * a + s[1] * b) / 100), 'Additionner les pourcentages'], [n * k, 'S’arrêter après la première évolution'], [n * l, 'Oublier la première évolution']] };
      } }
    ]
  });

  /* ---------- 3. moles ---------- */
  var MOL = [['de glucose', 180], ['d’urée', 60], ['d’éthanol', 46], ['de chlorure de sodium', 58.5], ['de carbonate de calcium', 100], ['d’hydroxyde de sodium', 40], ['d’acide lactique', 90]];
  var FORM = [['du glucose', { C: 6, H: 12, O: 6 }], ['de l’urée', { C: 1, H: 4, N: 2, O: 1 }], ['de l’éthanol', { C: 2, H: 6, O: 1 }], ['de la glycine', { C: 2, H: 5, N: 1, O: 2 }], ['de l’acide lactique', { C: 3, H: 6, O: 3 }], ['du glycérol', { C: 3, H: 8, O: 3 }], ['de l’alanine', { C: 3, H: 7, N: 1, O: 2 }], ['du méthanol', { C: 1, H: 4, O: 1 }], ['de l’acide acétique', { C: 2, H: 4, O: 2 }], ['de l’acide citrique', { C: 6, H: 8, O: 7 }], ['du paracétamol', { C: 8, H: 9, N: 1, O: 2 }], ['de l’aspirine', { C: 9, H: 8, O: 4 }], ['de la caféine', { C: 8, H: 10, N: 4, O: 2 }]], MA = { H: 1, C: 12, N: 14, O: 16 };
  K.push({
    id: 'k3', titre: 'Quantité de matière', axe: 'Moles', niveau: 'Première, spécialité physique-chimie',
    methode: '<p>La <b>mole</b> (mol) est un paquet d’entités : molécules, atomes ou ions. Une mole en contient environ 6,02 × 10<sup>23</sup>. Ce nombre par mole s’appelle la <b>constante d’Avogadro</b>, N<sub>A</sub>.</p><p>La <b>masse molaire</b> M est la masse d’une mole, en g/mol. On l’obtient en additionnant les masses molaires de tous les atomes de la formule.</p><ul><li>n = m ÷ M</li><li>m = n × M</li><li>N = n × N<sub>A</sub></li></ul><p>Vérifie avec les unités : des g divisés par des g/mol donnent des mol. Et des mg divisés par des g/mol donnent des <b>mmol</b>.</p>',
    exemple: ['Combien de moles y a-t-il dans 36 g d’eau (M = 18 g/mol) ?', ['On cherche des mol, on a des g et des g/mol : on divise', 'n = m ÷ M = 36 ÷ 18', 'n = 2 mol']],
    types: [
      { id: 'k3a', nom: 'De la masse à la quantité de matière', f: function (h) {
        var x = h.un(MOL), n = h.un([0.05, 0.1, 0.2, 0.25, 0.5, 1.5]), m = n * x[1];
        return { q: 'Quelle quantité de matière y a-t-il dans ' + nf(m) + ' g ' + x[0] + ' (M = ' + nf(x[1]) + ' g/mol) ?', u: 'mol', r: n, pas: ['n = m ÷ M', nf(m) + ' ÷ ' + nf(x[1]) + ' = ' + nf(n) + ' mol'], pieges: [[x[1] / m, 'Diviser dans le mauvais sens'], [m * x[1], 'Multiplier par la masse molaire au lieu de diviser'], [n * 10, 'Se tromper de rang'], [n / 10, 'Se tromper de rang']] };
      } },
      { id: 'k3b', nom: 'De la quantité de matière à la masse', f: function (h) {
        var x = h.un(MOL), n = h.un([0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), m = n * x[1];
        return { q: 'Quelle masse faut-il peser pour avoir ' + nf(n) + ' mol ' + x[0] + ' (M = ' + nf(x[1]) + ' g/mol) ?', u: 'g', r: m, pas: ['m = n × M', nf(n) + ' × ' + nf(x[1]) + ' = ' + nf(m) + ' g'], pieges: [[x[1] / n, 'Diviser au lieu de multiplier'], [n / x[1], 'Diviser au lieu de multiplier'], [m * 10, 'Se tromper de rang'], [m / 10, 'Se tromper de rang']] };
      } },
      { id: 'k3c', nom: 'Calculer une masse molaire', f: function (h) {
        var x = h.un(FORM), F = x[1], L = Object.keys(F), r = L.reduce(function (a, k) { return a + F[k] * MA[k]; }, 0), une = L.reduce(function (a, k) { return a + MA[k]; }, 0), nbA = L.reduce(function (a, k) { return a + F[k]; }, 0);
        return { q: 'Calcule la masse molaire ' + x[0] + ', de formule ' + L.map(function (k) { return k + (F[k] > 1 ? '<sub>' + F[k] + '</sub>' : ''); }).join('') + '. Données, en g/mol : ' + L.map(function (k) { return k + ' = ' + MA[k]; }).join(', ') + '.', u: 'g/mol', r: r, tol: 0,
          pas: L.map(function (k) { return k + ' : ' + F[k] + ' × ' + MA[k] + ' = ' + F[k] * MA[k]; }).concat(['Total : ' + r + ' g/mol']), pieges: [[une, une === r - 16 * F.O ? 'Compter chaque atome une seule fois, ou oublier les oxygènes' : 'Compter chaque atome une seule fois'], [nbA, 'Compter les atomes au lieu de leurs masses'], [r - F.H, 'Oublier les hydrogènes'], [r - 16 * F.O, 'Oublier les oxygènes']] };
      } },
      { id: 'k3d', nom: 'Compter des molécules', f: function (h) {
        var n = h.un([0.002, 0.003, 0.005, 0.02, 0.03, 0.05, 0.2, 0.3, 0.4, 0.5, 2, 3, 4, 5]), r = n * 6e23;
        return { q: 'Combien de molécules y a-t-il dans ' + nf(n) + ' mol ? Prends N<sub>A</sub> = 6,0 × ' + dix(23) + ' mol<sup>−1</sup>.', u: 'molécules', r: r, sci: 1, pas: ['N = n × N<sub>A</sub>', nf(n) + ' × 6,0 × ' + dix(23) + ' = ' + nf(n * 6) + ' × ' + dix(23)].concat(n * 6 >= 1 && n * 6 < 10 ? [] : ['Soit ' + sc(r)]),
          pieges: [[n / 6e23, 'Diviser par la constante d’Avogadro au lieu de multiplier'], [6e23 / n, 'Diviser dans le mauvais sens'], [decoupe(n * 6)[0] * 1e23, 'Oublier de décaler l’exposant'], [decoupe(n * 6)[0] * Math.pow(10, 23 - decoupe(n * 6)[1]), 'Décaler l’exposant dans le mauvais sens'], [n * 1e23, 'Oublier le 6 de la constante d’Avogadro']] };
      } },
      { id: 'k3e', nom: 'Passer des mg aux mmol', f: function (h) {
        var x = h.un(MOL), n = h.un([0.5, 1.5, 2, 3, 5]), m = n * x[1];
        return { q: 'Un échantillon de ' + nf(m) + ' mg ' + x[0] + ' (M = ' + nf(x[1]) + ' g/mol) contient combien de mmol ?', u: 'mmol', r: n, pas: ['Des mg divisés par des g/mol donnent des mmol', nf(m) + ' ÷ ' + nf(x[1]) + ' = ' + nf(n) + ' mmol'], pieges: [[n / 1000, 'Répondre en mol alors qu’on demande des mmol'], [n * 1000, 'Convertir une fois de trop'], [x[1] / m, 'Diviser dans le mauvais sens'], [m * x[1], 'Multiplier par la masse molaire au lieu de diviser']] };
      } }
    ]
  });

  /* ---------- 4. concentrations ---------- */
  K.push({
    id: 'k4', titre: 'Concentrations et dilutions', axe: 'Concentrations', niveau: 'Première, spécialité physique-chimie',
    methode: '<p>Il y a deux concentrations. La <b>concentration en masse</b>, en g/L : masse ÷ volume. La <b>concentration en quantité de matière</b>, en mol/L : n ÷ volume.</p><p>On passe de l’une à l’autre avec la masse molaire : C = concentration en masse ÷ M.</p><p>Pour calculer une concentration, le volume est celui de la <b>solution</b>, en litres. Pour une dilution, il suffit que les deux volumes soient dans la même unité.</p><p>Quand on <b>dilue</b>, on ajoute du solvant : la quantité de soluté ne change pas. Donc <b>C<sub>mère</sub> × V<sub>prélevé</sub> = C<sub>fille</sub> × V<sub>final</sub></b>.</p><p>Bon réflexe : après une dilution, la concentration doit être plus petite.</p>',
    exemple: ['On prélève 20 mL d’une solution à 0,5 mol/L et on complète à 100 mL. Quelle est la nouvelle concentration ?', ['Facteur de dilution : 100 ÷ 20 = 5', '0,5 ÷ 5 = 0,1 mol/L', 'C’est plus petit que 0,5 : cohérent']],
    types: [
      { id: 'k4a', nom: 'Calculer une concentration en masse', f: function (h) {
        var V = h.un([50, 100, 200, 250, 500]), c = h.un([2, 4, 6, 9, 12, 20, 50]), m = c * V / 1000;
        return { q: 'On dissout ' + nf(m) + ' g de soluté pour obtenir ' + V + ' mL de solution. Quelle est la concentration en masse ?', u: 'g/L', r: c, pas: [V + ' mL = ' + nf(V / 1000) + ' L', nf(m) + ' ÷ ' + nf(V / 1000) + ' = ' + c + ' g/L'], pieges: [[m / V, 'Laisser le volume en mL'], [m * V / 1000, 'Multiplier par le volume au lieu de diviser'], [m * V, 'Multiplier par le volume au lieu de diviser'], [V / 1000 / m, 'Diviser dans le mauvais sens'], [c * 10, 'Se tromper dans la conversion en litres'], [c / 10, 'Se tromper dans la conversion en litres']] };
      } },
      { id: 'k4b', nom: 'Passer des g/L aux mmol/L', f: function (h) {
        var x = h.un([['de glucose', 180], ['d’urée', 60], ['d’acide lactique', 90], ['d’hydroxyde de sodium', 40]]), n = h.un([2, 4, 5, 6, 10]), cm = n * x[1] / 1000;
        return { q: 'Une solution contient ' + nf(cm) + ' g/L ' + x[0] + ' (M = ' + x[1] + ' g/mol). Quelle est sa concentration en mmol/L ?', u: 'mmol/L', r: n, pas: ['C = ' + nf(cm) + ' ÷ ' + x[1] + ' = ' + nf(n / 1000) + ' mol/L', nf(n / 1000) + ' mol/L = ' + n + ' mmol/L'], pieges: [[n / 1000, 'Répondre en mol/L alors qu’on demande des mmol/L'], [cm * x[1], 'Multiplier par la masse molaire au lieu de diviser'], [cm * x[1] * 1000, 'Multiplier par la masse molaire au lieu de diviser'], [x[1] / cm, 'Diviser dans le mauvais sens'], [n * 10, 'Se tromper de rang'], [n / 10, 'Se tromper de rang']] };
      } },
      { id: 'k4c', nom: 'Trouver le volume à prélever', f: function (h) {
        var F = h.un([4, 5, 10, 20, 25]), Vf = h.un([50, 100, 200, 250, 500]), cf = h.un([0.01, 0.02, 0.05, 0.1]), cm = cf * F, r = Vf / F;
        return { q: 'Tu as une solution mère à ' + nf(cm) + ' mol/L. Tu veux ' + Vf + ' mL de solution à ' + nf(cf) + ' mol/L. Quel volume de solution mère prélèves-tu ?', u: 'mL', r: r, pas: ['Facteur de dilution : ' + nf(cm) + ' ÷ ' + nf(cf) + ' = ' + F, Vf + ' ÷ ' + F + ' = ' + nf(r) + ' mL'], pieges: [[Vf * F, 'Multiplier par le facteur de dilution'], [Vf - r, 'Donner le volume d’eau au lieu du volume prélevé'], [r / 1000, 'Répondre en L alors qu’on demande des mL'], [F, 'Donner le facteur de dilution au lieu du volume']] };
      } },
      { id: 'k4d', nom: 'Trouver la concentration après dilution', f: function (h) {
        var F = h.un([4, 5, 10, 20]), Vp = h.un([5, 10, 20, 25]), Vf = Vp * F, cf = h.un([0.02, 0.05, 0.1, 0.15]), cm = cf * F;
        return { q: 'Tu prélèves ' + Vp + ' mL d’une solution à ' + nf(cm) + ' mol/L, puis tu complètes avec de l’eau jusqu’à ' + Vf + ' mL. Quelle est la nouvelle concentration ?', u: 'mol/L', r: cf, pas: ['Facteur de dilution : ' + Vf + ' ÷ ' + Vp + ' = ' + F, nf(cm) + ' ÷ ' + F + ' = ' + nf(cf) + ' mol/L'], pieges: [[cm * F, 'Multiplier par le facteur de dilution'], [net(cm * Vp / (Vf + Vp)), 'Ajouter le volume prélevé au volume final'], [net(cm * Vp / (Vf - Vp)), 'Diviser par le volume d’eau au lieu du volume final'], [cm * Vp, 'Oublier de diviser par le volume final']] };
      } },
      { id: 'k4e', nom: 'Calculer le volume d’une dose', f: function (h) {
        var c = h.un([5, 10, 20, 40, 50]), v = h.un([1.5, 2, 2.5, 3, 4, 6]), d = c * v;
        return { q: 'Exercice de calcul : il faut ' + nf(d) + ' mg d’une substance. La solution contient ' + c + ' mg/mL. Quel volume cela représente-t-il ?', u: 'mL', r: v, pas: ['volume = masse ÷ concentration', nf(d) + ' ÷ ' + c + ' = ' + nf(v) + ' mL'], pieges: [[d * c, 'Multiplier au lieu de diviser'], [c / d, 'Diviser dans le mauvais sens'], [v * 10, 'Se tromper de rang'], [v / 10, 'Se tromper de rang']] };
      } }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
