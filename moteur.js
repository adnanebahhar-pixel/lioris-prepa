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
    epreuveN: 10, epreuveMin: 12,   // épreuve courte (départ)
    examenTard: 14, examenTardJours: 4, // elle ne travaille jamais le jour prévu : après deux semaines de retard et quatre jours travaillés, l'examen change de jour (départ)
    examensJours: 14,              // durée supposée d'une série d'examens, tant qu'elle n'a pas donné le dernier jour (départ)
    examenVus: 8, examenEcart: { 1: 28, 2: 14 }, examenRevisions: 2, examenFinal: 60, // examen long : dès huit chapitres ; toutes les quatre semaines au rythme régulier, toutes les deux au rythme soutenu, chaque semaine dès la rentrée et pendant les temps forts (départ)
    minParQuestion: 1, minCours: 12, minCarte: 0.5,          // durées estimées (départ)
    lecture: { 1: 30, 2: 60 }, lectureAvance: 120, lectureSeance: 60, lectureParties: 5, // minutes de cours complet par jour, selon le rythme ; pendant la pré-rentrée ; par séance (départ)
    seanceMax: { 1: 60, 2: 90 }, lectureAttente: 3,           // la lecture remplit la séance jusqu'à une heure, une heure et demie au rythme soutenu ; après trois jours sans lire, une partie passe quand même (départ)
    lectureRetard: 3, lectureFile: 6,                         // trois cours complets en attente : pas de chapitre nouveau, on lit d'abord ; plus de six, les plus fragiles d'abord (départ)
    reprises: { 1: 3, 2: 5 }, minReprise: 3, repriseEcart: { 0: 1, 1: 3, 2: 7 } // questions à rédiger manquées : trois par jour, cinq au rythme soutenu ; elles reviennent après un, trois ou sept jours (départ)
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
    { id: 'rennes', nom: 'Rennes', an: '2025-2026', lien: 'https://acces-sante.univ-rennes.fr/sites/acces-sante.univ-rennes.fr/files/medias/files/Syllabus%20PASS%2025-26%20def.pdf', s: { physio: 2, anat: 2, biophys: 2 }, note: ' Pour 2027, Rennes annonce toute la santé au second semestre : c’est encore à voter.' }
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
  /* Les temps forts (départ). Avance : la pré-rentrée, trois séances par jour, jusqu'à quatre cours nouveaux. Révision : les trois semaines avant les examens, deux séances par jour, tout le semestre repasse, les plus fragiles d'abord.
     q : questions de révision par jour ; qSeance : par séance, pour rester autour d'une heure ; cours : nouveaux par séance. */
  var FORTS = { avance: { seances: 3, cours: [2, 2, 0], parJour: 4, q: 100, qSeance: 40, erreurs: 12, cartes: 16 }, revision: { seances: 2, cours: [1, 0], parJour: 1, q: 80, qSeance: 40, erreurs: 12, cartes: 16 } };
  var NF = { aout: 'La pré-rentrée d’août', ex1: 'Avant les examens du premier semestre', janvier: 'La pré-rentrée de janvier', ex2: 'Avant les examens du second semestre' };
  /* Les quatre temps forts et leurs dates. La pré-rentrée se choisit. Avant les examens, il suffit d'en donner la date. */
  function forts(e) {
    var f = e.forts, l = lundi(e.cible), L = [{ id: 'aout', type: 'avance', s: 1, du: plus(l, -21), au: plus(l, -1), ok: f.aout === 1 }], x;
    if (f.ex1) L.push({ id: 'ex1', type: 'revision', s: 1, du: plus(f.ex1, -21), au: plus(f.ex1, -1), ok: true });
    if (f.s2) { x = lundi(f.s2); L.push({ id: 'janvier', type: 'avance', s: 2, du: plus(x, -14), au: plus(x, -1), ok: f.janvier === 1 }); }
    if (f.ex2) L.push({ id: 'ex2', type: 'revision', s: 2, du: plus(f.ex2, -21), au: plus(f.ex2, -1), ok: true });
    return L.map(function (p) { p.nom = NF[p.id]; p.F = FORTS[p.type]; return p; });
  }
  /* Celui du jour, ou null. Si deux se croisent, les révisions passent d'abord. */
  function periode(e, j) { return forts(e).filter(function (p) { return p.ok && p.du <= j && j <= p.au; }).sort(function (a, b) { return a.type < b.type ? 1 : -1; })[0] || null; }
  /* Pendant les examens, du premier au dernier jour : rien de nouveau. Sans dernier jour donné, on compte deux semaines, sauf si une pré-rentrée choisie commence avant. */
  function enExamens(e, j) {
    var f = e.forts; return ['ex1', 'ex2'].some(function (k) { if (!f[k] || j < f[k]) return false; if (f[k + 'f']) return j <= f[k + 'f']; return j < plus(f[k], R.examensJours) && !(k === 'ex1' && f.s2 && j >= f.s2) && !periode(e, j); });
  }
  /* Les chapitres que la période travaille. Sans fac choisie, on ne connaît pas les semestres : au second, tout compte. */
  function dansFort(e, c, p) { return !socle(mat(c)) && (semestre(e, mat(c)) === p.s || p.s === 2 && !e.fac && semestre(e, mat(c)) > 0); }
  /* Les jours où elle travaille vraiment, de j à la fin : ni jour libre, ni jour d'examen long. */
  function joursUtiles(e, p, j) { var o = [], w = jourExamen(e), pret = examenPret(e); for (var d = j > p.du ? j : p.du; d <= p.au; d = plus(d, 1)) { var x = date(d).getDay(); if (e.libres.indexOf(x) < 0 && !(pret && x === w)) o.push(d); } return o; }
  /* Les chapitres à découvrir pendant une pré-rentrée : la base, puis ceux du semestre. */
  function aDecouvrir(e, C, p) { return C.filter(function (c) { return !e.chap[c.id] && (socle(mat(c)) || dansFort(e, c, p)); }); }
  /* On étale ce qui reste sur les jours qui restent, sans dépasser quatre par jour. */
  function coursParJour(e, C, p, j) {
    var faits = C.filter(function (c) { return e.chap[c.id] && e.chap[c.id].vu === j; }).length, n = joursUtiles(e, p, j).length, reste = aDecouvrir(e, C, p).length + faits;
    if (p.type === 'revision') return n > 8 ? Math.min(p.F.parJour, reste) : 0;
    return n ? Math.min(p.F.parJour, Math.ceil(reste / n)) : 0;
  }
  /* La base d'abord. Ensuite, chaque cours vient de la matière la moins avancée du semestre : elle aura commencé partout avant la rentrée. */
  function coursForts(e, C, p, n) {
    var o = [], pris = {}, b = prochainsCours(e, C.filter(function (c) { return socle(mat(c)); }), n); if (b.length) return b.slice(0, n);
    var X = matieres(C).filter(function (m) { return dansFort(e, m.C[0], p); });
    while (o.length < n) {
      var L = X.map(function (m, i) { var r = m.C.filter(function (c) { return !e.chap[c.id] && !pris[c.id]; }), k = o.filter(function (c) { return mat(c) === m.id; }).length; return { c: r[0], t: k * 10 + 1 - r.length / m.C.length, i: i }; }).filter(function (x) { return x.c; }).sort(function (a, b) { return a.t - b.t || a.i - b.i; });
      if (!L.length) break; pris[L[0].c.id] = 1; o.push(L[0].c);
    }
    return o;
  }
  /* Le programme jour par jour, si tout se passe bien. Il se recalcule chaque jour. */
  function programmeFort(e, C, p, j) {
    var x = { chap: {}, libres: e.libres, mats: e.mats, fac: e.fac, test: e.test, exam: e.exam, epreuves: e.epreuves, forts: e.forts, cible: e.cible, rythme: e.rythme }, o = [], d;
    Object.keys(e.chap).forEach(function (k) { x.chap[k] = e.chap[k]; }); d = j > p.du ? j : p.du;
    for (; d <= p.au; d = plus(d, 1)) {
      var w = date(d).getDay(), l = { d: d, libre: e.libres.indexOf(w) >= 0, examen: false, cours: [] };
      if (!l.libre && examenPret(x) && w === jourExamen(e)) { l.examen = true; l.final = dernierExamen(e, p) === d; }
      else if (!l.libre) { coursForts(x, C, p, coursParJour(x, C, p, d)).forEach(function (c) { l.cours.push(c.id); x.chap[c.id] = { vu: d, h: [] }; }); }
      o.push(l);
    }
    return o;
  }
  /* Le dernier jour d'examen de la période : l'examen final, plus long. */
  function dernierExamen(e, p) { var d = p.au, w = jourExamen(e), k = 0; while (date(d).getDay() !== w && k++ < 7) d = plus(d, -1); return d >= p.du ? d : null; }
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
    return { v: 1, prenom: '', cible: '2027-09-01', fin: '21:30', libres: [6], bareme: 'discordance', objectif: 5, fac: '', mats: {}, rythme: 1, exam: { n: 40, s: 75 }, doutes: [], schemas: {}, voix: 1, parc: {}, copie: '', forts: { aout: 0, janvier: 0, ex1: '', ex1f: '', s2: '', ex2: '', ex2f: '' },
      test: null, chap: {}, q: {}, err: {}, cartes: {}, perso: [], jours: {}, epreuves: [], bilans: {}, sur: { oui: 0, total: 0 }, toiles: {}, atteints: {}, finies: {}, lect: {} };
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
    else if (score >= R.seuilBas) { cas = 'milieu'; duree = R.ecarts[Math.min(c.etape, R.ecarts.length - 1)]; }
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
    var p = periode(e, j);
    return C.filter(function (c) { return e.chap[c.id] && auProgramme(e, c) && (e.chap[c.id].proch <= j || resteAuTour(e, c, p)); }).sort(function (a, b) {
      var A = e.chap[a.id], B = e.chap[b.id], pa = A.etape <= 2 ? 0 : 1, pb = B.etape <= 2 ? 0 : 1;
      return pa - pb || A.h[A.h.length - 1].s - B.h[B.h.length - 1].s || (A.proch < B.proch ? -1 : 1);
    });
  }
  /* Le tour complet : un chapitre du semestre pas encore revu depuis le début des révisions. */
  function resteAuTour(e, c, p) { var x = e.chap[c.id]; return !!p && p.type === 'revision' && !!x && dansFort(e, c, p) && x.h[x.h.length - 1].d < p.du; }
  function tour(e, C, p) { var L = C.filter(function (c) { return e.chap[c.id] && dansFort(e, c, p); }); return { sur: L.length, fait: L.filter(function (c) { return !resteAuTour(e, c, p); }).length }; }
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
    var pj = periode(e, j); if (h.fini >= (pj ? pj.F.seances : 1)) return { reprise: false, blocs: [], report: D.length, fini: true, fort: pj };
    var revFaites = Object.keys(e.chap).filter(function (id) { var x = e.chap[id].h; return x[x.length - 1].d === j && x[x.length - 1].t === 'revision'; }).length;
    /* Le plafond en questions compte ce qui est déjà fait aujourd'hui. Il garde la séance sous une heure et quart, même quand tout revient en même temps. */
    var reste = R.plafondQ - Object.keys(e.chap).reduce(function (t, id) { var x = e.chap[id].h, p = x[x.length - 1]; return t + (p.d === j && p.t === 'revision' ? nbQuestions(e, id, j) : 0); }, 0);
    rev = D.slice(0, Math.max(0, R.plafond - revFaites)).filter(function (c) { var n = nbQuestions(e, c.id, j); if (reste < n) { reste = 0; return false; } reste -= n; return true; }); report = D.length - rev.length;
    /* Reprise : seulement si du travail attendait. Un creux normal du calendrier n'est pas un arrêt. */
    var attend = D.some(function (c) { return ecart(e.chap[c.id].proch, j) >= R.pauseReprise; });
    if (pause >= R.pauseReprise && !habituel(e, j, pause) && !faitAuj && attend) {
      var fort = D.slice().sort(function (a, b) { return cran(e, b.id) - cran(e, a.id); })[0];
      return { reprise: true, pause: pause, blocs: [{ t: 'revision', id: fort.id, n: nbQuestions(e, fort.id, j), min: nbQuestions(e, fort.id, j) }, { t: 'erreurs', ids: questionsErreurs(e, j, 5), min: 5 }].filter(function (b) { return b.t !== 'erreurs' || b.ids.length; }), report: D.length };
    }
    var pf = periode(e, j); if (pf) return seanceForte(e, C, j, pf, D);
    /* Le jour de l'examen long, il passe en premier, à froid. Deux révisions au plus ensuite, rien de nouveau : le reste attend demain (départ).
       Garde-fou : après dix jours sans cours nouveau, le cours passe d'abord. Un examen jamais fait ne doit pas bloquer la suite. */
    var exFait = epreuves(e, true).some(function (x) { return x.d === j; }), dn = C.reduce(function (t, c) { var x = e.chap[c.id]; return x && x.vu > t ? x.vu : t; }, '');
    var dx = epreuves(e, true).map(function (x) { return x.d; }).sort().pop(), exJour = prochainExamen(e, j) === j && (!prochainCours(e, C) || ecart(dn, j) <= 10 || dx && ecart(dx, j) >= 42);
    if (exFait || exJour) rev = rev.slice(0, Math.max(0, R.examenRevisions - revFaites));
    if (!exFait && exJour) L.push({ t: 'examen', min: examenMin(e, C) });
    rev.forEach(function (c) { var n = nbQuestions(e, c.id, j); L.push({ t: 'revision', id: c.id, n: n, min: n * R.minParQuestion }); });
    if (exFait || exJour) return { reprise: false, examen: true, blocs: L, report: D.length - rev.length };
    var qe = questionsErreurs(e, j, Math.max(0, R.erreursParJour - (h.e || 0))); if (qe.length) L.push({ t: 'erreurs', ids: qe, min: qe.length * R.minParQuestion });
    var ca = cartesDues(e, C, j).slice(0, Math.max(0, R.cartesParJour - (h.k || 0))); if (ca.length) L.push({ t: 'cartes', ids: ca, min: Math.max(1, Math.round(ca.length * R.minCarte)) });
    if (enExamens(e, j)) return { reprise: false, examens: true, blocs: L, report: report };
    /* Un cours nouveau par jour, deux au rythme soutenu, seulement si les révisions laissent de la place (départ). */
    var ry = rythme(e), nouv = prochainCours(e, C), dejaCours = C.filter(function (c) { return e.chap[c.id] && e.chap[c.id].vu === j; }).length;
    /* Une épreuve courte par semaine, dès trois chapitres vus. Ce jour-là, elle prend la place du cours nouveau (départ).
       Garde-fou : elle vient seulement le lendemain d'un cours. Remise à plus tard, elle laisse passer le cours suivant. Une épreuve jamais faite ne doit pas bloquer la suite. */
    var dc = C.reduce(function (m, c) { var x = e.chap[c.id]; return x && x.vu > m ? x.vu : m; }, '');
    /* D'habitude, rien de nouveau au-delà de deux révisions. Après une semaine sans cours, ou deux sans épreuve, ils passent quand même, car les révisions sont déjà plafonnées : sinon, une période difficile bloque tout (départ). */
    var nr = D.length + revFaites, placeC = nr <= ry.revisions || (!!dc && ecart(dc, j) >= 7), de = e.epreuves.length ? e.epreuves[e.epreuves.length - 1].d : null;
    var repere = de || C.reduce(function (m, c) { var x = e.chap[c.id]; return x && (!m || x.vu < m) ? x.vu : m; }, ''), placeE = nr <= ry.revisions || (!!repere && ecart(repere, j) >= 14);
    var ep = vus(e) >= 3 && (!de || ecart(de, j) >= 7) && !dejaCours && placeE && e.exam.sautE !== j && (!nouv || !placeC || !dc || der === dc);
    if (ep) L.push({ t: 'epreuve', min: R.epreuveMin });
    var reste2 = ry.cours - dejaCours - (ep || de === j ? 1 : 0);
    if (nouv && placeC && reste2 > 0) prochainsCours(e, C, reste2).forEach(function (c) { L.push({ t: 'cours', id: c.id, min: R.minCours }); });
    /* Journée légère : on la complète avec ses points faibles, une fois par jour. */
    var tot = L.reduce(function (a, b) { return a + b.min; }, 0);
    if (!nouv && tot < 10 && !(e.faibles === j) && vus(e) >= 2) L.push({ t: 'faibles', n: 8, min: 8 });
    return { reprise: false, blocs: L, report: report };
  }
  /* Un jour de temps fort : plusieurs séances d'une heure environ. Chacune part de ce qui est déjà fait dans la journée. */
  function seanceForte(e, C, j, p, D) {
    var h = e.jours[j] || {}, F = p.F, t = h.fini || 0, L = [], fait = 0, min = function () { return L.reduce(function (a, b) { return a + b.min; }, 0); };
    Object.keys(e.chap).forEach(function (id) { var x = e.chap[id].h, y = x[x.length - 1]; if (y && y.d === j && y.t === 'revision') fait += nbQuestions(e, id, j); });
    var exFait = epreuves(e, true).some(function (x) { return x.d === j; }), exJour = !exFait && prochainExamen(e, j) === j, der = t >= F.seances - 1;
    if (exJour) { var n60 = examenFinal(e, j) ? R.examenFinal : e.exam.n, CE = pourExamen(e, C, j); L.push({ t: 'examen', final: examenFinal(e, j), n: tailleExamen(e, CE, n60), min: examenMin(e, CE, n60) }); return { reprise: false, examen: true, fort: p, tour: t, der: der, blocs: L, report: 0 }; }
    /* Avant des examens, tout le semestre doit repasser : chaque jour prend d'abord sa part du tour, puis les plus fragiles. */
    if (p.type === 'revision') {
      var T = D.filter(function (c) { return resteAuTour(e, c, p); }), auj = C.filter(function (c) { var x = e.chap[c.id] && e.chap[c.id].h, n = x && x.length; return n > 1 && dansFort(e, c, p) && x[n - 1].d === j && x[n - 2].d < p.du; }).length;
      var part = T.slice(0, Math.max(0, Math.ceil((T.length + auj) / Math.max(1, joursUtiles(e, p, j).length)) - auj)); D = part.concat(D.filter(function (c) { return part.indexOf(c) < 0; }));
    }
    var place = Math.min(F.qSeance, F.q - fait), rev = D.filter(function (c) { var n = nbQuestions(e, c.id, j); if (place < n) { place = 0; return false; } place -= n; return true; });
    rev.forEach(function (c) { var n = nbQuestions(e, c.id, j); L.push({ t: 'revision', id: c.id, n: n, min: n * R.minParQuestion }); });
    /* Le jour d'un examen long, rien de nouveau. Quand les révisions débordent, un seul cours par séance. */
    var deja = C.filter(function (c) { return e.chap[c.id] && e.chap[c.id].vu === j; }).length, n = exFait ? 0 : Math.min(F.cours[t] || 0, coursParJour(e, C, p, j) - deja), trop = D.reduce(function (a, c) { return a + nbQuestions(e, c.id, j); }, fait) > F.q;
    if (n > 0) coursForts(e, C, p, trop ? 1 : n).forEach(function (c) { L.push({ t: 'cours', id: c.id, min: R.minCours }); });
    /* La dernière séance ferme la journée : erreurs, flashcards, points faibles. */
    if (!L.length) der = true;
    if (der) {
      var qe = questionsErreurs(e, j, Math.max(0, F.erreurs - (h.e || 0))); if (qe.length) L.push({ t: 'erreurs', ids: qe, min: qe.length * R.minParQuestion });
      var ca = cartesDues(e, C, j).slice(0, Math.max(0, F.cartes - (h.k || 0))); if (ca.length) L.push({ t: 'cartes', ids: ca, min: Math.max(1, Math.round(ca.length * R.minCarte)) });
      if (min() < 50 && e.faibles !== j && vus(e) >= 2) L.push({ t: 'faibles', n: 8, min: 8 });
    }
    return { reprise: false, fort: p, tour: t, der: der, blocs: L, report: Math.max(0, D.length - rev.length) };
  }
  /* --- la lecture des cours complets ---
     P : le plan des cours complets, { c43: { t: [[titre, minutes, questions], …] } }. La fiche ouvre le chapitre et lance ses révisions. Le cours complet se lit ensuite, une ou plusieurs parties par jour. Il ne bloque jamais la suite. */
  function lecture(e, id) { return e.lect[id] || { l: [], s: {}, p: 0, d: '' }; }
  function ouvreLecture(e, id) { return e.lect[id] = e.lect[id] || { l: [], s: {}, p: 0, d: '' }; }
  function coursLu(e, P, id) { return !!P[id] && lecture(e, id).l.length >= P[id].t.length; }
  function partieLue(e, P, id, i, j) { var x = ouvreLecture(e, id), h; if (x.l.indexOf(i) >= 0) return; x.l.push(i); x.d = j; travaille(e, j); h = hist(e, j); h.l = (h.l || 0) + P[id].t[i][1]; }
  /* Les cours à lire : celui qui est commencé, puis les chapitres déjà ouverts, dans l'ordre. Quand il y en a trop, les plus fragiles d'abord. */
  function aLire(e, C, P, enPlus) {
    var L = C.filter(function (c) { return P[c.id] && (e.chap[c.id] || (enPlus || []).indexOf(c.id) >= 0 || lecture(e, c.id).l.length) && auProgramme(e, c) && !lecture(e, c.id).passe && !coursLu(e, P, c.id); });
    var trop = L.length > R.lectureFile, vu = function (c) { return e.chap[c.id] ? e.chap[c.id].vu : '9999'; }, com = L.filter(function (c) { return lecture(e, c.id).l.length; }).sort(function (a, b) { return lecture(e, a.id).d < lecture(e, b.id).d ? 1 : -1; });
    var att = L.filter(function (c) { return com.indexOf(c) < 0; }).sort(function (a, b) { return trop && e.chap[a.id] && e.chap[b.id] && cran(e, a.id) - cran(e, b.id) || (vu(a) < vu(b) ? -1 : vu(a) > vu(b) ? 1 : 0); });
    return com.concat(att);
  }
  /* Une question à rédiger : juste du premier coup, elle ne revient pas. Ratée, elle revient, puis s'éteint après deux réussites. À moitié : une seule suffit. */
  function noteRedigee(e, id, k, v, j) {
    var x = ouvreLecture(e, id), s = x.s[k], prec = s && s.d === j ? s.avant : s ? { v: s.v, n: s.n, m: s.m, proch: s.proch } : null, du = !!(prec && prec.proch), n = v === 2 && du ? (prec.n || 0) + 1 : 0, m = v === 0 ? 2 : Math.max(v === 1 ? 1 : 0, du ? prec.m || 1 : 0);
    x.s[k] = { v: v, d: j, n: n, m: m, avant: prec, proch: v < 2 ? ouvre(e, plus(j, R.repriseEcart[v])) : n < m ? ouvre(e, plus(j, R.repriseEcart[2])) : null };
  }
  function redigeesDues(e, C, P, j) {
    var o = []; C.forEach(function (c) { if (!P[c.id] || !e.lect[c.id] || !auProgramme(e, c)) return; var S = e.lect[c.id].s; Object.keys(S).forEach(function (k) { var a = k.split('.'), t = P[c.id].t[+a[0]]; if (S[k].proch && S[k].proch <= j && t && +a[1] < t[2]) o.push([c.id + '/' + k, S[k]]); }); });
    return o.sort(function (a, b) { return a[1].v - b[1].v || (a[1].proch < b[1].proch ? -1 : 1); }).map(function (x) { return x[0]; });
  }
  /* Complète la séance du jour : les questions à rédiger qui reviennent, puis la lecture, dans le temps qui reste. */
  function avecLecture(e, C, P, j, s) {
    if (!P || s.fini || s.reprise || s.examen || s.examens) return s;
    /* Trop de cours complets attendent : on les lit avant d'ouvrir un chapitre de plus. Mieux vaut moins de chapitres, vraiment sus. Pas pendant un temps fort : la date commande. */
    if (!s.fort && aLire(e, C, P).length >= R.lectureRetard) s.blocs = s.blocs.filter(function (b) { return b.t !== 'cours'; });
    var h = e.jours[j] || {}, tot = s.blocs.reduce(function (a, b) { return a + b.min; }, 0), revise = s.fort && s.fort.type === 'revision';
    var rd = redigeesDues(e, C, P, j).slice(0, Math.max(0, (s.fort ? R.reprises[2] : R.reprises[e.rythme] || R.reprises[1]) - (h.r || 0)));
    if (rd.length) { var ou = s.blocs.findIndex(function (b) { return b.t === 'cours' || b.t === 'calcul'; }), br = { t: 'redigees', ids: rd, min: rd.length * R.minReprise }; if (ou < 0) s.blocs.push(br); else s.blocs.splice(ou, 0, br); tot += br.min; }
    if (revise) return s;
    var quota = Math.min(R.lectureSeance, (s.fort ? R.lectureAvance : R.lecture[e.rythme] || R.lecture[1]) - (h.l || 0)), place = Math.min(quota, (s.fort ? R.seanceMax[2] : R.seanceMax[e.rythme] || R.seanceMax[1]) - tot), D = Object.keys(e.lect).map(function (k) { return e.lect[k].d; }).sort().pop() || '';
    var c = aLire(e, C, P, s.blocs.filter(function (b) { return b.t === 'cours'; }).map(function (b) { return b.id; }))[0];
    if (!c || quota <= 0) return s;
    var ouvert = Object.keys(e.chap).map(function (k) { return e.chap[k].vu; }).sort()[0], attend = D || ouvert, T = P[c.id].t, l = lecture(e, c.id).l, L = [], m = 0;
    if (place < 5 && !(attend && ecart(attend, j) >= R.lectureAttente)) return s;
    for (var i = 0; i < T.length && L.length < R.lectureParties; i++) if (l.indexOf(i) < 0) { if (L.length && m + T[i][1] > place) break; L.push(i); m += T[i][1]; }
    if (L.length) s.blocs.push({ t: 'lecture', id: c.id, p: L, min: m });
    return s;
  }

  /* --- l'examen long --- */
  var EX_N = [20, 40, 60], EX_S = [60, 75, 90];   // nombre de questions, et secondes par question : elle met le format de sa fac
  /* Une note d'examen long ne se compare qu'à une autre : les deux formats se suivent à part. */
  function epreuves(e, long) { return e.epreuves.filter(function (x) { return !!x.long === !!long; }); }
  function examenPret(e) { return vus(e) >= R.examenVus; }
  /* Le samedi, sinon le dimanche, sinon le dernier jour travaillé avant eux. */
  function jourExamen(e) { return [6, 0, 5, 4, 3, 2, 1].filter(function (d) { return e.libres.indexOf(d) < 0; })[0]; }
  /* Avant l'été, le bac d'abord : l'examen reste rare. Dès la rentrée, et pendant un temps fort, il passe à chaque semaine, comme le demande le plan. */
  function ecartExamen(e, j) { return j >= e.cible || periode(e, j) ? 7 : R.examenEcart[e.rythme] || 7; }
  /* Avant les examens d'un semestre, l'examen long ne porte que sur ce semestre. */
  function pourExamen(e, C, j) { var p = periode(e, j), L; if (!p || p.type !== 'revision') return C; L = C.filter(function (c) { return dansFort(e, c, p); }); return L.filter(function (c) { return e.chap[c.id]; }).length >= R.examenVus ? L : C; }
  function examenFinal(e, j) { var p = periode(e, j); return !!p && p.type === 'avance' && dernierExamen(e, p) === j; }
  /* La date du prochain examen long, ou null tant qu'il est trop tôt. Remis à plus tard, il revient la semaine suivante. */
  /* Deux pauses aussi longues dans les cinq dernières semaines : c'est son rythme (mercredi et dimanche, par exemple), pas une interruption. */
  function habituel(e, j, pause) {
    var T = Object.keys(e.jours).filter(function (x) { return ecart(x, j) <= 35 && x < j && compte(e.jours[x]); }).sort();
    return pause <= 7 && T.filter(function (x, i) { return i && ecart(T[i - 1], x) - 1 >= pause; }).length >= 2;
  }
  function prochainExamen(e, j) {
    if (!examenPret(e)) return null;
    var L = epreuves(e, true), d = L.length ? plus(L[L.length - 1].d, ecartExamen(e, j) - 3) : j, w = jourExamen(e), k = 0;
    if (enExamens(e, j)) return null;
    /* Elle ne travaille jamais ce jour-là : l'examen passe au jour de la semaine où elle travaille le plus souvent, d'après les semaines finies. */
    var du = L.length ? d : Object.keys(e.chap).map(function (x) { return e.chap[x].vu; }).sort()[R.examenVus - 1];
    if (ecart(du, j) >= R.examenTard) {
      var T = Object.keys(e.jours).filter(function (x) { return x >= du && x < lundi(j) && compte(e.jours[x]); }).map(function (x) { return date(x).getDay(); }), nb = function (x) { return T.filter(function (y) { return y === x; }).length; };
      if (T.length >= R.examenTardJours && !nb(w)) w = [6, 0, 5, 4, 3, 2, 1].filter(function (x) { return e.libres.indexOf(x) < 0; }).sort(function (a, b) { return nb(b) - nb(a); })[0];
    }
    if (e.exam.saut === j) d = d > j ? d : plus(j, 1);
    if (d < j) d = j; while (date(d).getDay() !== w && k++ < 7) d = plus(d, 1); return d;
  }
  /* Des questions à cinq propositions, prises à tour de rôle dans tous les chapitres appris, puis rangées par matière, comme à la fac. Les jamais vues d'abord, puis les plus anciennes. La réserve reste fermée. */
  function questionsExamen(e, C, n, r) {
    var V = melange(C.filter(function (c) { return e.chap[c.id] && auProgramme(e, c); }), r), T = {}, o = [], t, i, q;
    V.forEach(function (c) { T[c.id] = melange(sorties(e, c.m), r).sort(function (a, b) { var x = e.q[a.id], y = e.q[b.id]; return (x ? 1 : 0) - (y ? 1 : 0) || (x && y ? (x.d || '').localeCompare(y.d || '') : 0); }); });
    for (t = 0; t < 10 && o.length < n; t++) for (i = 0; i < V.length && o.length < n; i++) { q = T[V[i].id][t]; if (q) o.push({ id: q.id, r: rangMat(e, V[i]), k: o.length }); }
    return o.sort(function (a, b) { return a.r - b.r || a.k - b.k; }).map(function (x) { return x.id; });
  }
  function tailleExamen(e, C, n) { return Math.min(n || e.exam.n, C.reduce(function (t, c) { return t + (e.chap[c.id] && auProgramme(e, c) ? sorties(e, c.m).length : 0); }, 0)); }
  function examenMin(e, C, n) { return Math.round(tailleExamen(e, C, n) * e.exam.s / 60); }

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

  /* Les jalons : ce qui tient, et la régularité. Jamais des heures ni un nombre de clics. Un jalon atteint n'est jamais perdu. */
  function jalons(e, C) {
    var k = crans(e, C), sol = C.filter(function (c) { return k[c.id] >= 3 && e.chap[c.id]; }).length, exc = C.filter(function (c) { return k[c.id] === 4; }).length, et = eteintes(e).length, ep = e.epreuves, best = ep.reduce(function (m, x) { return Math.max(m, x.note); }, 0);
    var sures = eteintes(e).filter(function (x) { return e.err[x].sure; }).length, st = semainesTenues(e, '9999-12-31');
    var X = programme(e, C).filter(function (m) { return m.s; }).map(function (m) { return [m.nom + ', base solide', 'Les ' + m.C.length + ' chapitres à « solide »', m.C.filter(function (c) { return k[c.id] >= 3 && e.chap[c.id]; }).length, m.C.length, 'm-' + m.id]; }), cel = X.shift() || ['La cellule, base solide', '', 0, 1];
    /* Les huit premiers jalons sont enregistrés par leur rang : ne jamais changer leur ordre. Les suivants ont une clé. */
    return [
      ['Le point de départ est connu', 'Faire le test de départ', e.test ? 1 : 0, 1],
      ['Un chapitre tient une semaine', 'Amener un chapitre à « solide »', Math.min(sol, 1), 1],
      ['Dix erreurs éteintes', 'Réussir deux fois, deux jours différents, ce que tu avais raté', Math.min(et, 10), 10],
      ['Une fausse certitude corrigée', 'Éteindre une erreur dont tu étais sûre', Math.min(sures, 1), 1],
      ['Quatre semaines régulières', 'Travailler ' + objectif(e) + ' jours sur 7, quatre semaines', Math.min(st, 4), 4],
      cel.slice(0, 4),
      ['14 sur 20 au format concours', 'Atteindre 14 à une épreuve', Math.min(Math.round(best * 10) / 10, 14), 14],
      ['Un chapitre tient un mois', 'Amener un chapitre au niveau d’excellence', Math.min(exc, 1), 1]
    ].concat(X, [['Trois examens longs', 'Aller au bout de trois examens longs, d’une traite', Math.min(epreuves(e, true).length, 3), 3, 'x1'], ['12 sur 20 à un examen long', 'Toutes tes matières ensemble, dans le temps', Math.min(Math.round(epreuves(e, true).reduce(function (t, x) { return Math.max(t, x.note); }, 0) * 10) / 10, 12), 12, 'x2']]).map(function (x, i) { var q = x[4] || i; if (x[2] >= x[3]) e.atteints[q] = 1; return { nom: x[0], quoi: x[1], a: x[2], sur: x[3], ok: !!e.atteints[q], cle: q }; });
  }

  /* Une copie abîmée ne doit jamais vider l'écran : on vérifie tout avant de la charger. */
  function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function jr(x) { return typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x); }
  /* Une date saisie à la main : une année à cinq chiffres ou une rentrée en 1927 ne passent pas. */
  function dateSure(x) { return jr(x) && x >= '2026-01-01' && x <= '2035-12-31' && jour(date(x)) === x; }
  function chapOk(c) { return obj(c) && jr(c.vu) && jr(c.proch) && typeof c.etape === 'number' && Array.isArray(c.h) && c.h.length > 0 && c.h.every(function (p) { return obj(p) && jr(p.d) && typeof p.s === 'number'; }); }
  function lectOk(x) { return obj(x) && Array.isArray(x.l) && x.l.every(function (n) { return typeof n === 'number'; }) && obj(x.s) && Object.keys(x.s).every(function (k) { return obj(x.s[k]) && [0, 1, 2].indexOf(x.s[k].v) >= 0 && (!x.s[k].proch || jr(x.s[k].proch)); }); }
  function schOk(x) { return obj(x) && typeof x.n === 'number' && typeof x.sur === 'number' && jr(x.d); }
  function errOk(a) { return obj(a) && typeof a.id === 'string' && Array.isArray(a.dates) && jr(a.nee) && jr(a.proch); }
  /* Une sauvegarde presque bonne : on remet ce qui est illisible à sa valeur de départ, on garde tout le reste. Rend null si rien n'est récupérable. */
  function repare(d) {
    if (!obj(d) || d.v !== 1) return null;
    var N = G.M.neuf(), n = Object.assign(G.M.neuf(), JSON.parse(JSON.stringify(d))), o = 0;
    function remet(k, ok) { if (!ok) { n[k] = N[k]; o++; } }
    function trie(m, ok) { Object.keys(m).forEach(function (k) { if (!ok(m[k], k)) { delete m[k]; o++; } }); }
    function filtre(k, ok) { var a = n[k].length; n[k] = n[k].filter(ok); o += a - n[k].length; }
    ['chap', 'q', 'err', 'cartes', 'jours', 'bilans', 'toiles', 'sur', 'atteints', 'finies', 'mats', 'schemas', 'parc', 'forts', 'exam', 'calc', 'lect'].forEach(function (k) { remet(k, obj(n[k])); });
    ['libres', 'perso', 'epreuves', 'doutes'].forEach(function (k) { remet(k, Array.isArray(n[k])); });
    remet('cible', jr(n.cible)); remet('fin', /^\d\d:\d\d$/.test(n.fin)); remet('rythme', !!RYTHMES[n.rythme]); remet('fac', typeof n.fac === 'string'); remet('voix', typeof n.voix === 'number'); remet('prenom', typeof n.prenom === 'string'); remet('debut', n.debut === undefined || jr(n.debut)); remet('copie', n.copie === '' || jr(n.copie));
    remet('exam', EX_N.indexOf(n.exam.n) >= 0 && EX_S.indexOf(n.exam.s) >= 0);
    ['ex1', 'ex1f', 's2', 'ex2', 'ex2f'].forEach(function (k) { if (n.forts[k] && !jr(n.forts[k])) { n.forts[k] = ''; o++; } });
    trie(n.mats, function (x) { return [0, 1, 2].indexOf(x) >= 0; }); trie(n.schemas, schOk); trie(n.q, obj); trie(n.cartes, obj); trie(n.chap, chapOk); trie(n.lect, lectOk); trie(n.err, errOk); trie(n.jours, function (x, k) { return jr(k) && obj(x); });
    filtre('epreuves', function (x) { return obj(x) && jr(x.d) && typeof x.note === 'number'; }); filtre('perso', function (x) { return obj(x) && typeof x.id === 'string'; });
    filtre('doutes', function (x) { return obj(x) && typeof x.id === 'string' && typeof x.t === 'string'; }); n.doutes.forEach(function (x) { if (!jr(x.d)) { x.d = jour(); o++; } });
    if (n.test && !(obj(n.test) && jr(n.test.d) && obj(n.test.parChap) && obj(n.test.crans))) { n.test = null; o++; }
    if (!G.M.valide(n)) { n.calc = N.calc; o++; }
    if (!n.debut) n.debut = Object.keys(n.jours).sort()[0] || (vus(n) ? jour() : undefined);
    return G.M.valide(n) ? { e: n, retires: o } : null;
  }
  function valide(d) {
    if (!obj(d) || d.v !== 1) return false;
    var n = Object.assign(neuf(), d);
    if (![n.chap, n.q, n.err, n.cartes, n.jours, n.bilans, n.toiles, n.sur, n.atteints, n.finies, n.lect].every(obj) || !Object.keys(n.lect).every(function (k) { return lectOk(n.lect[k]); })) return false;
    if (!(n.debut === undefined || jr(n.debut)) || !(n.copie === '' || jr(n.copie)) || !(n.prenom === undefined || typeof n.prenom === 'string') || !obj(n.schemas) || !Object.keys(n.schemas).every(function (k) { return schOk(n.schemas[k]); })) return false;
    if (!obj(n.mats) || !Object.keys(n.mats).every(function (k) { return [0, 1, 2].indexOf(n.mats[k]) >= 0; }) || !RYTHMES[n.rythme] || typeof n.fac !== 'string') return false;
    if (!Array.isArray(n.doutes) || !n.doutes.every(function (x) { return obj(x) && typeof x.id === 'string' && typeof x.t === 'string' && jr(x.d); }) || !obj(n.schemas) || !obj(n.parc) || typeof n.voix !== 'number') return false;
    if (!obj(n.forts) || !['ex1', 'ex1f', 's2', 'ex2', 'ex2f'].every(function (k) { return !n.forts[k] || jr(n.forts[k]); })) return false;
    if (!obj(n.exam) || EX_N.indexOf(n.exam.n) < 0 || EX_S.indexOf(n.exam.s) < 0) return false;
    if (![n.libres, n.perso, n.epreuves].every(Array.isArray) || !jr(n.cible) || !/^\d\d:\d\d$/.test(n.fin)) return false;
    return Object.keys(n.chap).every(function (k) { return chapOk(n.chap[k]); }) &&
      Object.keys(n.err).every(function (k) { return errOk(n.err[k]); }) &&
      Object.keys(n.jours).every(function (k) { return jr(k) && obj(n.jours[k]); }) && n.epreuves.every(function (x) { return obj(x) && jr(x.d) && typeof x.note === 'number'; }) && n.perso.every(function (x) { return obj(x) && typeof x.id === 'string'; }) &&
      (!n.test || (obj(n.test) && jr(n.test.d) && obj(n.test.parChap) && obj(n.test.crans)));
  }

  G.M = { lecture: lecture, ouvreLecture: ouvreLecture, coursLu: coursLu, partieLue: partieLue, aLire: aLire, noteRedigee: noteRedigee, redigeesDues: redigeesDues, avecLecture: avecLecture, dansFort: dansFort, FORTS: FORTS, forts: forts, periode: periode, joursUtiles: joursUtiles, aDecouvrir: aDecouvrir, coursParJour: coursParJour, coursForts: coursForts, programmeFort: programmeFort, dernierExamen: dernierExamen, examenFinal: examenFinal, pourExamen: pourExamen, tour: tour, EX_N: EX_N, EX_S: EX_S, epreuves: epreuves, examenPret: examenPret, ecartExamen: ecartExamen, jourExamen: jourExamen, prochainExamen: prochainExamen, questionsExamen: questionsExamen, tailleExamen: tailleExamen, examenMin: examenMin, FACS: FACS, RYTHMES: RYTHMES, rythme: rythme, semestre: semestre, auProgramme: auProgramme, programme: programme, socle: socle, prochainsCours: prochainsCours, mat: mat, matieres: matieres, testee: testee, commencee: commencee, noteTest: noteTest, R: R, CRANS: CRANS, jour: jour, date: date, plus: plus, ecart: ecart, lundi: lundi, dit: dit, ditLong: ditLong, neuf: neuf, ouvre: ouvre, index: index, points: points, fautes: fautes, repond: repond, texteErreur: texteErreur, actives: actives, eteintes: eteintes, urgence: urgence, apprend: apprend, revise: revise, nomEtape: nomEtape, cran: cran, crans: crans, aConfirmer: aConfirmer, suite: suite, dues: dues, errDues: errDues, cartesDues: cartesDues, carteJugee: carteJugee, seance: seance, prochainCours: prochainCours, questionsRevision: questionsRevision, questionsCours: questionsCours, pointsFaibles: pointsFaibles, questionsEpreuve: questionsEpreuve, melange: melange, vus: vus, semaine: semaine, semainesTenues: semainesTenues, jalons: jalons, noteToile: noteToile, toileAvant: toileAvant, travaille: travaille, hist: hist, objectif: objectif, nbQuestions: nbQuestions, valide: valide, repare: repare, dateSure: dateSure, enExamens: enExamens, sorties: sorties };
})(typeof window !== 'undefined' ? window : globalThis);
