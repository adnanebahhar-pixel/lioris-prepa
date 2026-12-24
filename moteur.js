/* Le moteur : les règles, sans aucun affichage. Chargé par la page et par les essais (node).
   Les seuils marqués « départ » sont des réglages choisis, pas des résultats d'étude. */
(function (G) {
  'use strict';
  var R = {
    ecarts: [1, 2, 4, 8, 15],      // J1, J3, J7, J15, J30 : écart avec le passage précédent (départ)
    noms: ['J1', 'J3', 'J7', 'J15', 'J30'],
    entretien: 30,                 // après J30 : une révision par mois (départ)
    seuilHaut: 80, seuilBas: 50,   // (départ)
    plafond: 10, plafondQ: 40,     // par jour : dix révisions, et quarante questions de révision (départ)
    parRevision: 6, parLongue: 10, // 4 simples et 2 au format concours ; un mois après le cours : 6 et 4 (départ)
    solideJours: 7, excellenceJours: 30, seuilExcellence: 90, seuilConcours: 80, // (départ)
    solideEcart: 2, excellenceEcart: 7, // jours sans revoir le chapitre avant une preuve qui compte (départ)
    erreursParJour: 6, cartesParJour: 8,                     // (départ)
    pauseReprise: 3,               // jours sans travail avant la séance de reprise (départ)
    epreuveN: 10, epreuveMin: 12, coursAttend: 3,   // épreuve courte (départ)
    minParQuestion: 1, minCours: 12, minCarte: 0.5           // durées estimées (départ)
  };
  /* Les matières, dans l'ordre où l'app les propose. Un chapitre sans matière appartient à la première. */
  /* direct : matière de première année, neuve pour elle. Pas de test de départ, et les chapitres restent dans l'ordre, car chacun prépare le suivant. */
  var MATIERES = [{ id: 'cellule', nom: 'La cellule', de: 'de la cellule', a: 'à la cellule' }, { id: 'corps', nom: 'Le corps humain', de: 'du corps humain', a: 'au corps humain' }, { id: 'biochimie', nom: 'La biochimie', de: 'de la biochimie', a: 'à la biochimie', direct: true }, { id: 'biocell', nom: 'La biologie cellulaire', de: 'de la biologie cellulaire', a: 'à la biologie cellulaire', direct: true }, { id: 'genome', nom: 'La génétique', de: 'de la génétique', a: 'à la génétique', direct: true }, { id: 'chimie', nom: 'La chimie', de: 'de la chimie', a: 'à la chimie', direct: true }, { id: 'physio', nom: 'La physiologie', de: 'de la physiologie', a: 'à la physiologie', direct: true }, { id: 'histo', nom: 'L’histologie', de: 'de l’histologie', a: 'à l’histologie', direct: true }, { id: 'anat', nom: 'L’anatomie', de: 'de l’anatomie', a: 'à l’anatomie', direct: true }, { id: 'embryo', nom: 'L’embryologie', de: 'de l’embryologie', a: 'à l’embryologie', direct: true }, { id: 'stats', nom: 'Les biostatistiques', de: 'des biostatistiques', a: 'aux biostatistiques', direct: true }, { id: 'biophys', nom: 'La biophysique', de: 'de la biophysique', a: 'à la biophysique', direct: true }, { id: 'medic', nom: 'Le médicament', de: 'du médicament', a: 'au médicament', direct: true }, { id: 'societe', nom: 'La santé publique', de: 'de la santé publique', a: 'à la santé publique', direct: true }];
  function mat(c) { return c.mat || 'cellule'; }
  /* Le programme de sa fac : semestre 1 ou 2 pour chaque matière de première année, 0 si elle n'y est pas. La cellule et le corps humain sont la base : toujours là, toujours d'abord. */
  var SOCLE = ['cellule', 'corps'];
  /* Lu dans les livrets officiels. « s » ne garde que les écarts : une matière absente de la liste est au premier semestre. */
  var FACS = [
    { id: 'bordeaux', nom: 'Bordeaux', an: '2025-2026', lien: 'https://sante.u-bordeaux.fr/application/files/8417/5855/0166/Livret_PASS_2025_au_22-09-2025.pdf', s: { histo: 2, embryo: 2, medic: 2 } },
    { id: 'montpellier', nom: 'Montpellier', an: '2026-2027', lien: 'https://facmedecine.umontpellier.fr/wp-content/uploads/2024/10/Programme-PASS-Universite-de-Montpellier.pdf', s: { stats: 2, biophys: 2, anat: 0 } },
    { id: 'rennes', nom: 'Rennes', an: '2025-2026', lien: 'https://acces-sante.univ-rennes.fr/sites/acces-sante.univ-rennes.fr/files/medias/files/Syllabus%20PASS%2025-26%20def.pdf', s: { physio: 2, anat: 2, biophys: 2 } }
  ];
  function socle(id) { return SOCLE.indexOf(id) >= 0; }
  function semestre(e, id) {
    if (socle(id)) return 1; if (e.mats && e.mats[id] != null) return e.mats[id];
    /* Matière ajoutée à l'app après son choix : on suit le livret de sa fac. */
    var f = FACS.filter(function (x) { return x.id === e.fac; })[0]; return f && f.s[id] != null ? f.s[id] : 1;
  }
  function auProgramme(e, c) { return semestre(e, mat(c)) > 0; }
  /* Deux rythmes (départ). Régulier, pendant le lycée : un cours nouveau par jour, s'il reste deux révisions ou moins. Soutenu, pour les vacances et l'avant-rentrée : deux cours par jour, tant que les révisions tiennent dans leur plafond. */
  var RYTHMES = { 1: { nom: 'Régulier', cours: 1, revisions: 2 }, 2: { nom: 'Soutenu', cours: 2, revisions: 12 } };
  function rythme(e) { return RYTHMES[e.rythme] || RYTHMES[1]; }
  function matieres(C) { return MATIERES.map(function (m) { return { id: m.id, nom: m.nom, de: m.de, a: m.a, direct: !!m.direct, C: C.filter(function (c) { return mat(c) === m.id; }) }; }).filter(function (m) { return m.C.length; }); }
  /* Les matières dans l'ordre de travail : la base, le premier semestre, le second, puis celles qui ne sont pas au programme. */
  function programme(e, C) { var L = matieres(C); L.forEach(function (m, i) { m.s = semestre(e, m.id); m.r = (m.s || 3) * 100 + i; m.socle = socle(m.id); }); return L.sort(function (a, b) { return a.r - b.r; }); }
  function rangMat(e, c) { var s = semestre(e, mat(c)); for (var i = 0; i < MATIERES.length; i++) if (MATIERES[i].id === mat(c)) return (s || 3) * 100 + i; return 999; }
  /* Une question porte le numéro de son chapitre. Une matière retirée du programme ne propose plus rien, mais ce qui a été appris reste gardé. */
  var DE = null;
  function retiree(e, idQ) { if (!DE) { DE = {}; (G.LIO ? G.LIO.chapitres : []).forEach(function (c) { DE[c.id] = mat(c); }); } var m = DE[String(idQ).split(/[qmk]/)[0]]; return !!m && semestre(e, m) === 0; }
  function testee(e, m) { return !!e.test && m.C.some(function (c) { return !!e.test.parChap[c.id]; }); }
  function commencee(e, m) { return m.C.some(function (c) { return !!e.chap[c.id]; }); }
  /* Range les résultats d'un test de départ. Chaque matière a le sien, passé à sa date : on ajoute sans toucher aux autres. */
  function noteTest(e, P, j) {
    var t = e.test = e.test || { d: j, parChap: {}, crans: {} };
    Object.keys(P).forEach(function (id) { var p = P[id]; p.vu = p.n >= 2; p.d = j; t.parChap[id] = p; t.crans[id] = !p.vu ? 0 : p.ok >= 2 ? 2 : 1; });
    return t;
  }
  var CRANS = ['pas encore vu', 'à reprendre', 'fragile', 'solide', 'niveau d’excellence'];

  function jour(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function date(j) { var p = j.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function plus(j, n) { var d = date(j); d.setDate(d.getDate() + n); return jour(d); }
  function ecart(a, b) { return Math.round((date(b) - date(a)) / 864e5); }
  function lundi(j) { return plus(j, -((date(j).getDay() + 6) % 7)); }

  function neuf() {
    return { v: 1, prenom: '', cible: '2027-09-01', fin: '21:30', libres: [6], bareme: 'discordance', objectif: 5, fac: '', mats: {}, rythme: 1,
      test: null, chap: {}, q: {}, err: {}, cartes: {}, perso: [], jours: {}, epreuves: [], bilans: {}, sur: { oui: 0, total: 0 }, toiles: {}, atteints: {}, finies: {} };
  }

  /* Un jour libre ne reçoit pas de révision : elle glisse au lendemain, sans pénalité. */
  function ouvre(e, j) { var k = 0; while (e.libres.indexOf(date(j).getDay()) >= 0 && k++ < 7) j = plus(j, 1); return j; }

  /* --- questions --- */
  function index(C) { var o = {}; C.forEach(function (c) { c.q.forEach(function (q) { o[q.id] = { c: c, q: q, type: 'q' }; }); c.m.forEach(function (m) { o[m.id] = { c: c, q: m, type: 'm' }; }); }); return o; }
  /* rep : pour q, l'indice choisi (0 = juste) ou -1 (je ne sais pas) ; pour m, un tableau de 5 booléens. */
  function points(x, rep, bareme) {
    if (x.type === 'q') return rep === 0 ? 1 : 0;
    var d = fautes(x, rep).length;
    if (bareme === 'tout') return d ? 0 : 1;
    return d === 0 ? 1 : d === 1 ? 0.5 : d === 2 ? 0.2 : 0;
  }
  function fautes(x, rep) { var o = []; if (x.type === 'q') { if (rep !== 0) o.push(rep); } else x.q.p.forEach(function (p, i) { if (!!p[1] !== !!(rep && rep[i])) o.push(i); }); return o; }

  /* Enregistre une réponse. sur : 'sure' | 'hesite' | 'hasard' | null. Rend les erreurs notées. */
  function repond(e, x, rep, sur, j) {
    var id = x.q.id, s = e.q[id] = e.q[id] || { n: 0, ok: 0 }, f = fautes(x, rep), ok = !f.length, notees = [];
    /* Une mauvaise réponse au hasard ne révèle pas une croyance : on note seulement que c'est à apprendre. */
    if (x.type === 'q' && !ok && sur === 'hasard') f = [-1];
    s.n++; if (ok) s.ok++; s.d = j; s.der = ok ? 1 : 0;
    var h = e.jours[j] = e.jours[j] || { q: 0, ok: 0 }; h.q++; if (ok) h.ok++;
    if (sur === 'sure') { e.sur.total++; if (ok) e.sur.oui++; }
    var toutes = x.type === 'q' ? [1, 2, 3, -1] : [0, 1, 2, 3, 4];
    toutes.forEach(function (i) {
      var k = id + ':' + i, a = e.err[k], faux = f.indexOf(i) >= 0;
      if (faux) {
        a = e.err[k] = a || { id: id, i: i, nee: j, n: 0 };
        a.n++; a.dates = []; a.etat = 'active'; a.der = j; a.sure = sur === 'sure'; a.hasard = sur === 'hasard'; a.proch = ouvre(e, plus(j, 1)); delete a.fin; notees.push(k);
      } else if (a && a.etat === 'active' && ok1(x, rep, i)) {
        /* Une erreur s'éteint après deux réussites, deux jours différents, sans compter le jour de l'erreur. Pas en répondant au hasard. */
        if (sur !== 'hasard' && j > (a.der || a.nee) && a.dates.indexOf(j) < 0) { a.dates.push(j); a.proch = ouvre(e, plus(j, 3)); if (a.dates.length >= 2) { a.etat = 'eteinte'; a.fin = j; } }
      }
    });
    return notees;
  }
  function ok1(x, rep, i) { return x.type === 'q' ? rep === 0 : fautes(x, rep).indexOf(i) < 0; }
  function texteErreur(x, i) { return x.type === 'q' ? (i < 0 ? 'Ne pas savoir répondre' : x.q.err[i - 1]) : x.q.p[i][0]; }
  function actives(e) { return Object.keys(e.err).filter(function (k) { return e.err[k].etat === 'active'; }); }
  function eteintes(e) { return Object.keys(e.err).filter(function (k) { return e.err[k].etat === 'eteinte'; }); }
  /* Ordre d'urgence : d'abord ce qu'elle croyait savoir, puis ce qui revient le plus, puis le plus ancien. */
  function urgence(e) { return actives(e).sort(function (a, b) { var A = e.err[a], B = e.err[b]; return (B.sure ? 1 : 0) - (A.sure ? 1 : 0) || B.n - A.n || (A.nee < B.nee ? -1 : A.nee > B.nee ? 1 : 0); }); }

  /* --- chapitres --- */
  function apprend(e, id, score, j) { travaille(e, j); e.chap[id] = { vu: j, etape: 0, proch: ouvre(e, plus(j, R.ecarts[0])), h: [{ d: j, s: score, t: 'cours', x: null }] }; noteToile(e, j); }
  /* Une révision : le score décide de la prochaine date. exc : score au format concours, pour le niveau d'excellence. */
  function revise(e, id, score, exc, j) {
    var c = e.chap[id]; if (!c) return null; travaille(e, j);
    var duree, cas;
    /* En avance sur la date et réussi : on note la preuve, le calendrier ne bouge pas. */
    if (j < c.proch && score >= R.seuilHaut) { c.h.push({ d: j, s: score, t: 'revision', x: exc }); noteToile(e, j); return { cas: 'avance', proch: c.proch }; }
    if (score >= R.seuilHaut) { cas = 'haut'; c.etape = Math.min(c.etape + 1, R.ecarts.length); duree = c.etape >= R.ecarts.length ? R.entretien : R.ecarts[c.etape]; }
    else if (score >= R.seuilBas) { cas = 'milieu'; duree = c.etape >= R.ecarts.length ? R.entretien : R.ecarts[c.etape]; }
    else { cas = 'bas'; c.etape = 0; duree = 1; }
    c.h.push({ d: j, s: score, t: 'revision', x: exc }); c.proch = ouvre(e, plus(j, duree)); noteToile(e, j);
    return { cas: cas, proch: c.proch, duree: duree };
  }
  function nomEtape(c) { return c.etape >= R.noms.length ? 'entretien' : R.noms[c.etape]; }

  /* Le cran d'un chapitre se lit sur des réponses, jamais sur du temps passé ni sur des points. */
  function cran(e, id) {
    var c = e.chap[id];
    /* Trois questions de test ne prouvent pas qu'un chapitre est solide : le test s'arrête à « fragile ». */
    if (!c) { var t = e.test && e.test.parChap[id]; return t && t.vu ? (t.ok >= 2 ? 2 : 1) : 0; }
    /* On rejoue les passages dans l'ordre. Une réussite ne fait jamais baisser. Refaire le même jour ne fait jamais monter. */
    var k = 0;
    c.h.forEach(function (p, i) {
      var age = ecart(c.vu, p.d), vide = i ? ecart(c.h[i - 1].d, p.d) : 0;
      if (p.s < R.seuilBas) k = 1;
      else if (p.s < R.seuilHaut) k = i && vide === 0 ? Math.min(k, 2) : 2;
      else if (i && vide === 0) return;
      else if (age >= R.excellenceJours && vide >= R.excellenceEcart && p.s >= R.seuilExcellence && p.x != null && p.x >= R.seuilConcours) k = 4;
      else if (age >= R.solideJours && vide >= R.solideEcart) k = Math.max(k, 3);
      else k = Math.max(k, 2);
    });
    return k;
  }
  /* Un mois après le cours, la révision passe à dix questions : une seule faute n'écarte plus du niveau d'excellence. */
  function longue(e, id, j) { var c = e.chap[id]; return !!c && ecart(c.vu, j) >= R.excellenceJours; }
  function nbQuestions(e, id, j) { return longue(e, id, j) ? R.parLongue : R.parRevision; }
  /* Trop de retard sur une révision : le cran reste affiché, mais « à confirmer ». */
  function aConfirmer(e, id, j) { var c = e.chap[id]; return !!c && ecart(c.proch, j) > 7; }
  function suite(e, id, j) {
    var c = e.chap[id], k = cran(e, id);
    if (!c) return 'Commence le cours pour lancer les révisions.';
    if (k === 4) return 'Garde-le : une révision par mois.';
    var quand = c.proch > j ? c.proch : j, der = c.h[c.h.length - 1].d, age = ecart(c.vu, quand), vide = ecart(der, quand), rdv = c.proch > j ? 'à la révision du ' + dit(c.proch) : 'à la révision qui t’attend';
    if (k === 1) return 'Fragile : au moins 50 % ' + (der === j && c.proch <= j ? 'demain' : rdv) + '.';
    if (k === 3) return age >= R.excellenceJours && vide >= R.excellenceEcart ? 'Niveau d’excellence : 90 % ' + rdv + ', dix questions dont quatre au format concours.' : age >= R.excellenceJours ? 'Niveau d’excellence : 90 % après une semaine sans revoir le chapitre.' : 'Niveau d’excellence : il faudra 90 % un mois après le cours, soit à partir du ' + dit(plus(c.vu, R.excellenceJours)) + '.';
    return age >= R.solideJours && vide >= R.solideEcart ? 'Solide : 80 % ' + rdv + '.' : age >= R.solideJours ? 'Solide : 80 % après deux jours sans revoir le chapitre.' : 'Solide : 80 % au moins une semaine après le cours, soit à partir du ' + dit(plus(c.vu, R.solideJours)) + '.';
  }
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  function dit(j) { var d = date(j); return (d.getDate() === 1 ? '1er' : d.getDate()) + ' ' + MOIS[d.getMonth()]; }
  function ditLong(j) { return JOURS[date(j).getDay()] + ' ' + dit(j); }

  function crans(e, C) { var o = {}; C.forEach(function (c) { o[c.id] = cran(e, c.id); }); return o; }
  function noteToile(e, j) { if (!G.LIO) return; e.toiles[lundi(j)] = crans(e, G.LIO.chapitres); jalons(e, G.LIO.chapitres); }
  /* La toile à la fin de la dernière semaine travaillée avant celle-ci, sinon celle du test. */
  function toileAvant(e, l) { var S = Object.keys(e.toiles).filter(function (x) { return x < l; }).sort(); return S.length ? e.toiles[S[S.length - 1]] : e.test ? e.test.crans : null; }
  function hist(e, j) { return e.jours[j] = e.jours[j] || { q: 0, ok: 0 }; }
  function travaille(e, j) { hist(e, j).w = 1; }

  /* --- la séance du jour --- */
  function dues(e, C, j) {
    return C.filter(function (c) { return e.chap[c.id] && e.chap[c.id].proch <= j && auProgramme(e, c); }).sort(function (a, b) {
      var A = e.chap[a.id], B = e.chap[b.id], pa = A.etape <= 2 ? 0 : 1, pb = B.etape <= 2 ? 0 : 1;
      return pa - pb || A.h[A.h.length - 1].s - B.h[B.h.length - 1].s || (A.proch < B.proch ? -1 : 1);
    });
  }
  function errDues(e, j) { return urgence(e).filter(function (k) { return e.err[k].proch <= j && !retiree(e, e.err[k].id); }); }
  function questionsErreurs(e, j, n) { var vu = {}, o = []; errDues(e, j).forEach(function (k) { var id = e.err[k].id; if (!vu[id] && o.length < n) { vu[id] = 1; o.push(id); } }); return o; }
  function cartesDues(e, C, j) {
    var o = [];
    C.forEach(function (c) { if (!e.chap[c.id] || !auProgramme(e, c)) return; c.cartes.forEach(function (k, i) { var id = c.id + 'k' + i, s = e.cartes[id]; if ((!s && e.chap[c.id].vu < j) || (s && s.proch <= j)) o.push(id); }); });
    /* Ses propres cartes d'abord, puis celles qui attendent depuis le plus longtemps, puis les nouvelles. */
    o.sort(function (a, b) { var A = e.cartes[a], B = e.cartes[b]; return (A ? 0 : 1) - (B ? 0 : 1) || (A && B ? (A.proch < B.proch ? -1 : A.proch > B.proch ? 1 : 0) : 0); });
    return e.perso.filter(function (k) { var s = e.cartes[k.id]; return !s ? k.cree < j : s.proch <= j; }).map(function (k) { return k.id; }).concat(o);
  }
  function carteJugee(e, id, su, j) { var s = e.cartes[id] = e.cartes[id] || { b: 0 }; s.b = su ? Math.min(s.b + 1, 5) : 0; s.proch = ouvre(e, plus(j, su ? R.ecarts[Math.min(s.b - 1, 4)] : 1)); var h = e.jours[j] = e.jours[j] || { q: 0, ok: 0 }; h.k = (h.k || 0) + 1; }
  function dernierJour(e, j) { var l = Object.keys(e.jours).filter(function (d) { return d < j; }).sort(); return l.length ? l[l.length - 1] : null; }

  function seance(e, C, j) {
    var der = dernierJour(e, j), pause = der ? ecart(der, j) - 1 : 0, faitAuj = e.jours[j] && e.jours[j].q;
    var D = dues(e, C, j), report = Math.max(0, D.length - R.plafond), rev = D.slice(0, R.plafond), L = [];
    var h = e.jours[j] || {};
    /* Une séance par jour. Finie, c'est fini : le reste attend demain. */
    if (h.fini) return { reprise: false, blocs: [], report: D.length, fini: true };
    var revFaites = Object.keys(e.chap).filter(function (id) { var x = e.chap[id].h; return x[x.length - 1].d === j && x[x.length - 1].t === 'revision'; }).length;
    /* Le plafond en questions compte ce qui est déjà fait aujourd'hui. Il garde la séance sous une heure et quart, même quand tout revient en même temps. */
    var reste = R.plafondQ - Object.keys(e.chap).reduce(function (t, id) { var x = e.chap[id].h, p = x[x.length - 1]; return t + (p.d === j && p.t === 'revision' ? nbQuestions(e, id, j) : 0); }, 0);
    rev = D.slice(0, Math.max(0, R.plafond - revFaites)).filter(function (c) { var n = nbQuestions(e, c.id, j); if (reste < n) { reste = 0; return false; } reste -= n; return true; }); report = D.length - rev.length;
    /* Reprise : seulement si du travail attendait. Un creux normal du calendrier n'est pas un arrêt. */
    var attend = D.some(function (c) { return ecart(e.chap[c.id].proch, j) >= R.pauseReprise; });
    if (pause >= R.pauseReprise && !faitAuj && attend) {
      var fort = D.slice().sort(function (a, b) { return cran(e, b.id) - cran(e, a.id); })[0];
      return { reprise: true, pause: pause, blocs: [{ t: 'revision', id: fort.id, n: nbQuestions(e, fort.id, j), min: nbQuestions(e, fort.id, j) }, { t: 'erreurs', ids: questionsErreurs(e, j, 5), min: 5 }].filter(function (b) { return b.t !== 'erreurs' || b.ids.length; }), report: D.length };
    }
    rev.forEach(function (c) { var n = nbQuestions(e, c.id, j); L.push({ t: 'revision', id: c.id, n: n, min: n * R.minParQuestion }); });
    var qe = questionsErreurs(e, j, Math.max(0, R.erreursParJour - (h.e || 0))); if (qe.length) L.push({ t: 'erreurs', ids: qe, min: qe.length * R.minParQuestion });
    var ca = cartesDues(e, C, j).slice(0, Math.max(0, R.cartesParJour - (h.k || 0))); if (ca.length) L.push({ t: 'cartes', ids: ca, min: Math.max(1, Math.round(ca.length * R.minCarte)) });
    /* Un cours nouveau par jour, deux au rythme soutenu, seulement si les révisions laissent de la place (départ). */
    var ry = rythme(e), nouv = prochainCours(e, C), dejaCours = C.filter(function (c) { return e.chap[c.id] && e.chap[c.id].vu === j; }).length;
    /* Une épreuve courte par semaine, dès trois chapitres vus. Ce jour-là, elle prend la place du cours nouveau (départ).
       Garde-fou : si aucun cours n'a été appris depuis plus de trois jours, le cours passe d'abord. Une épreuve jamais faite ne doit pas bloquer la suite. */
    var dc = C.reduce(function (m, c) { var x = e.chap[c.id]; return x && x.vu > m ? x.vu : m; }, '');
    /* D'habitude, rien de nouveau au-delà de deux révisions. Après une semaine sans cours, ou deux sans épreuve, ils passent quand même, car les révisions sont déjà plafonnées : sinon, une période difficile bloque tout (départ). */
    var nr = D.length + revFaites, placeC = nr <= ry.revisions || (!!dc && ecart(dc, j) >= 7), de = e.epreuves.length ? e.epreuves[e.epreuves.length - 1].d : null;
    var repere = de || C.reduce(function (m, c) { var x = e.chap[c.id]; return x && (!m || x.vu < m) ? x.vu : m; }, ''), placeE = nr <= ry.revisions || (!!repere && ecart(repere, j) >= 14);
    var ep = vus(e) >= 3 && (!de || ecart(de, j) >= 7) && !dejaCours && placeE && (!nouv || !placeC || !dc || ecart(dc, j) <= R.coursAttend);
    if (ep) L.push({ t: 'epreuve', min: R.epreuveMin });
    var reste2 = ry.cours - dejaCours - (ep || de === j ? 1 : 0);
    if (nouv && placeC && reste2 > 0) prochainsCours(e, C, reste2).forEach(function (c) { L.push({ t: 'cours', id: c.id, min: R.minCours }); });
    /* Journée légère : on la complète avec ses points faibles, une fois par jour. */
    var tot = L.reduce(function (a, b) { return a + b.min; }, 0);
    if (!nouv && tot < 10 && !(e.faibles === j) && vus(e) >= 2) L.push({ t: 'faibles', n: 8, min: 8 });
    return { reprise: false, blocs: L, report: report };
  }
  /* Le premier chapitre à apprendre : une matière à la fois, puis le plus faible au test de départ, puis l'ordre du programme. */
  function prochainCours(e, C) { return prochainsCours(e, C, 1)[0] || null; }
  /* Au rythme soutenu, le second cours vient d'une autre matière du même semestre : deux matières avancent ensemble, comme à la fac. Pour la base, on reste dans la même. */
  function prochainsCours(e, C, n) {
    var L = C.filter(function (c) { return !e.chap[c.id] && auProgramme(e, c); }).map(function (c, i) { var k = cran(e, c.id); return { c: c, i: i, r: rangMat(e, c), k: k === 0 ? 1.5 : k }; }).sort(function (a, b) { return a.r - b.r || a.k - b.k || a.i - b.i; }).map(function (x) { return x.c; });
    if (n < 2 || L.length < 2) return L.slice(0, 1);
    var a = L[0], s = semestre(e, mat(a)), meme = L.filter(function (c) { return c !== a && mat(c) === mat(a); })[0], autre = socle(mat(a)) ? null : L.filter(function (c) { return mat(c) !== mat(a) && semestre(e, mat(c)) === s; })[0];
    var b = autre || meme || (socle(mat(L[1])) ? null : L[1]);
    return b ? [a, b] : [a];
  }

  /* --- choix des questions --- */
  function melange(t, r) { t = t.slice(); r = r || Math.random; for (var i = t.length - 1; i > 0; i--) { var k = Math.floor(r() * (i + 1)), x = t[i]; t[i] = t[k]; t[k] = x; } return t; }
  function poids(e, id) { var s = e.q[id]; return !s ? 1 : s.der === 0 ? 0 : 2 + Math.min(s.n, 9) / 10; }
  function pioche(e, liste, n, r) { return melange(liste, r).sort(function (a, b) { var A = poids(e, a.id), B = poids(e, b.id); return A - B || ((e.q[a.id] || {}).d || '') .localeCompare((e.q[b.id] || {}).d || ''); }).slice(0, n).map(function (q) { return q.id; }); }
  /* Questions en réserve : jamais vues avant la révision du premier mois. Réussir une question neuve prouve plus que reconnaître une ancienne.
     Elles ne sortent que si le chapitre est resté fermé assez longtemps pour que la preuve compte. */
  function sorties(e, L) { return L.filter(function (q) { return !q.r || e.q[q.id]; }); }
  function neuves(e, L) { return L.filter(function (q) { return q.r && !e.q[q.id]; }); }
  function questionsRevision(e, c, r, j) {
    var l = j && longue(e, c.id, j), h = l && e.chap[c.id].h, ouvre = l && ecart(h[h.length - 1].d, j) >= R.excellenceEcart;
    function prend(L, n) { var a = ouvre ? pioche(e, neuves(e, L), n, r) : []; return a.concat(pioche(e, sorties(e, L), n - a.length, r)); }
    return melange(prend(c.q, l ? 6 : 4), r).concat(prend(c.m, l ? 4 : 2));
  }
  function questionsCours(e, c, r) { return pioche(e, sorties(e, c.q), 4, r); }
  /* Points faibles : les erreurs actives d'abord, puis les chapitres aux crans les plus bas. */
  function pointsFaibles(e, C, n, r) {
    var vu = {}, o = []; urgence(e).forEach(function (k) { var id = e.err[k].id; if (!vu[id] && !retiree(e, id) && o.length < Math.ceil(n * 0.6)) { vu[id] = 1; o.push(id); } });
    var L = C.filter(function (c) { return auProgramme(e, c); }).filter(function (c) { return e.chap[c.id] || (e.test && e.test.parChap[c.id] && e.test.parChap[c.id].vu); }).sort(function (a, b) { return cran(e, a.id) - cran(e, b.id); });
    for (var tour = 0; o.length < n && tour < 8 && L.length; tour++) L.slice(0, 3).forEach(function (c) { if (o.length >= n) return; var x = pioche(e, sorties(e, c.q.concat(c.m)).filter(function (q) { return !vu[q.id]; }), 1, r)[0]; if (x) { vu[x] = 1; o.push(x); } });
    return o;
  }
  function questionsEpreuve(e, C, n, r) { var L = []; C.filter(function (c) { return e.chap[c.id] && auProgramme(e, c); }).forEach(function (c) { L = L.concat(sorties(e, c.m)); }); return melange(pioche(e, L, n, r), r); }

  function vus(e) { return Object.keys(e.chap).length; }
  /* Un jour compte s'il y a eu un cours, une révision, une séance finie, ou cinq réponses. */
  function compte(h) { return !!h && (!!h.w || (h.q || 0) + (h.k || 0) >= 5); }
  function objectif(e) { return Math.max(1, Math.min(e.objectif, 7 - e.libres.length)); }
  function semaine(e, j) { var l = lundi(j), o = []; for (var i = 0; i < 7; i++) { var d = plus(l, i), h = e.jours[d]; o.push({ d: d, fait: compte(h), libre: e.libres.indexOf(date(d).getDay()) >= 0, futur: d > j }); } return o; }
  function semainesTenues(e, j) { var S = {}; Object.keys(e.jours).forEach(function (d) { var h = e.jours[d]; if (compte(h)) { var l = lundi(d); S[l] = (S[l] || 0) + 1; } }); return Object.keys(S).filter(function (l) { return S[l] >= objectif(e); }).length; }

  /* Les jalons : ce qui tient, et la régularité. Jamais des heures ni un nombre de clics. Un jalon atteint le reste. */
  function jalons(e, C) {
    var k = crans(e, C), sol = C.filter(function (c) { return k[c.id] >= 3 && e.chap[c.id]; }).length, exc = C.filter(function (c) { return k[c.id] === 4; }).length, et = eteintes(e).length, ep = e.epreuves, best = ep.reduce(function (m, x) { return Math.max(m, x.note); }, 0);
    var sures = eteintes(e).filter(function (x) { return e.err[x].sure; }).length, st = semainesTenues(e, '9999-12-31');
    var X = programme(e, C).filter(function (m) { return m.s; }).map(function (m) { return [m.nom + ', base solide', 'Les ' + m.C.length + ' chapitres à « solide »', m.C.filter(function (c) { return k[c.id] >= 3 && e.chap[c.id]; }).length, m.C.length, 'm-' + m.id]; }), cel = X.shift() || ['La cellule, base solide', '', 0, 1];
    /* Les huit premiers jalons sont enregistrés par leur rang : ne jamais changer leur ordre. Les suivants ont une clé. */
    return [
      ['Le point de départ est connu', 'Passer le test de départ', e.test ? 1 : 0, 1],
      ['Un chapitre tient une semaine', 'Amener un chapitre à « solide »', Math.min(sol, 1), 1],
      ['Dix erreurs éteintes', 'Réussir deux fois, deux jours différents, ce que tu avais raté', Math.min(et, 10), 10],
      ['Une fausse certitude corrigée', 'Éteindre une erreur dont tu étais sûre', Math.min(sures, 1), 1],
      ['Quatre semaines régulières', 'Travailler ' + objectif(e) + ' jours sur 7, quatre semaines', Math.min(st, 4), 4],
      cel.slice(0, 4),
      ['14 sur 20 au format concours', 'Atteindre 14 à une épreuve courte', Math.min(Math.round(best * 10) / 10, 14), 14],
      ['Un chapitre tient un mois', 'Amener un chapitre au niveau d’excellence', Math.min(exc, 1), 1]
    ].concat(X).map(function (x, i) { var q = x[4] || i; if (x[2] >= x[3]) e.atteints[q] = 1; return { nom: x[0], quoi: x[1], a: x[2], sur: x[3], ok: !!e.atteints[q], cle: q }; });
  }

  /* Une copie abîmée ne doit jamais vider l'écran : on vérifie tout avant de la charger. */
  function valide(d) {
    function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
    function jr(x) { return typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x); }
    if (!obj(d) || d.v !== 1) return false;
    var n = Object.assign(neuf(), d);
    if (![n.chap, n.q, n.err, n.cartes, n.jours, n.bilans, n.toiles, n.sur, n.atteints, n.finies].every(obj)) return false;
    if (!obj(n.mats) || !Object.keys(n.mats).every(function (k) { return [0, 1, 2].indexOf(n.mats[k]) >= 0; }) || !RYTHMES[n.rythme] || typeof n.fac !== 'string') return false;
    if (![n.libres, n.perso, n.epreuves].every(Array.isArray) || !jr(n.cible) || !/^\d\d:\d\d$/.test(n.fin)) return false;
    return Object.keys(n.chap).every(function (k) { var c = n.chap[k]; return obj(c) && jr(c.vu) && jr(c.proch) && typeof c.etape === 'number' && Array.isArray(c.h) && c.h.length > 0 && c.h.every(function (p) { return obj(p) && jr(p.d) && typeof p.s === 'number'; }); }) &&
      Object.keys(n.err).every(function (k) { var a = n.err[k]; return obj(a) && typeof a.id === 'string' && Array.isArray(a.dates) && jr(a.nee) && jr(a.proch); }) &&
      Object.keys(n.jours).every(function (k) { return jr(k) && obj(n.jours[k]); }) && n.epreuves.every(function (x) { return obj(x) && jr(x.d) && typeof x.note === 'number'; }) && n.perso.every(function (x) { return obj(x) && typeof x.id === 'string'; }) &&
      (!n.test || (obj(n.test) && jr(n.test.d) && obj(n.test.parChap) && obj(n.test.crans)));
  }

  G.M = { FACS: FACS, RYTHMES: RYTHMES, rythme: rythme, semestre: semestre, auProgramme: auProgramme, programme: programme, socle: socle, prochainsCours: prochainsCours, mat: mat, matieres: matieres, testee: testee, commencee: commencee, noteTest: noteTest, R: R, CRANS: CRANS, jour: jour, date: date, plus: plus, ecart: ecart, lundi: lundi, dit: dit, ditLong: ditLong, neuf: neuf, ouvre: ouvre, index: index, points: points, fautes: fautes, repond: repond, texteErreur: texteErreur, actives: actives, eteintes: eteintes, urgence: urgence, apprend: apprend, revise: revise, nomEtape: nomEtape, cran: cran, crans: crans, aConfirmer: aConfirmer, suite: suite, dues: dues, errDues: errDues, cartesDues: cartesDues, carteJugee: carteJugee, seance: seance, prochainCours: prochainCours, questionsRevision: questionsRevision, questionsCours: questionsCours, pointsFaibles: pointsFaibles, questionsEpreuve: questionsEpreuve, melange: melange, vus: vus, semaine: semaine, semainesTenues: semainesTenues, jalons: jalons, noteToile: noteToile, toileAvant: toileAvant, travaille: travaille, hist: hist, objectif: objectif, nbQuestions: nbQuestions, valide: valide, sorties: sorties };
})(typeof window !== 'undefined' ? window : globalThis);
