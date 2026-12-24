/* Le moteur de la piste calcul. Se charge après moteur.js, qu'il complète sans le modifier. Aucun affichage ici.
   Les valeurs marquées « départ » sont des réglages choisis, pas des résultats d'étude. */
(function (G) {
  'use strict';
  var M = G.M, R = M.R;
  R.calcEcarts = [3, 7, 14, 30];   // jours avant la prochaine reprise d'un savoir-faire (départ)
  R.calcSemaine = 3;               // séances de calcul par semaine au maximum (départ)
  R.calcRepos = 2;                 // écart minimal entre deux séances, en jours (départ)
  R.calcMin = 1.5; R.calcCours = 5; // minutes par exercice, minutes pour la méthode (estimation, départ)

  var neufAvant = M.neuf, valideAvant = M.valide, jalonsAvant = M.jalons;
  M.neuf = function () { var e = neufAvant(); e.calc = { comp: {}, err: {}, der: null, grn: {} }; return e; };
  M.valide = function (d) {
    if (!valideAvant(d)) return false; var c = d.calc; if (c === undefined) return true;
    function obj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); } function jr(x) { return typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x); }
    return obj(c) && obj(c.comp) && obj(c.err) && (c.grn === undefined || obj(c.grn)) && Object.keys(c.comp).every(function (k) { var x = c.comp[k]; return obj(x) && jr(x.vu) && jr(x.proch) && typeof x.etape === 'number' && Array.isArray(x.h) && x.h.length > 0 && x.h.every(function (p) { return obj(p) && jr(p.d) && typeof p.s === 'number'; }); }) &&
      Object.keys(c.err).every(function (k) { var a = c.err[k]; return obj(a) && typeof a.t === 'string' && typeof a.nom === 'string' && jr(a.nee) && jr(a.der) && Array.isArray(a.dates); });
  };

  /* Un exercice est entièrement décrit par son type et sa graine : le même couple redonne toujours les mêmes nombres. */
  function hasard(g) { return function () { g = (g + 0x6D2B79F5) | 0; var t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function graine() { return Math.floor(Math.random() * 2147483647); }
  function comp(K, id) { return K.filter(function (k) { return k.id === id; })[0]; }
  function type(K, id) { for (var i = 0; i < K.length; i++) for (var j = 0; j < K[i].types.length; j++) if (K[i].types[j].id === id) return { c: K[i], t: K[i].types[j] }; return null; }
  function pres(a, b, tol) { return a === b || Math.abs(a - b) <= Math.max(Math.abs(b) * tol, Math.abs(b) * 1e-9); }
  function exo(K, id, g) {
    var x = type(K, id), r = hasard(g), h = { un: function (L) { return L[Math.floor(r() * L.length)]; }, ent: function (a, b) { return a + Math.floor(r() * (b - a + 1)); } }, e = x.t.f(h), N = G.LIO.calc.net;
    if (e.tol == null) e.tol = 0.005; e.r = N(e.r); e.id = id; e.nom = x.t.nom; e.g = g;
    /* Un résultat faux qui tombe par hasard sur la bonne réponse, ou deux fois sur la même valeur, ne sert à rien. */
    var P = []; e.pieges.forEach(function (p, i) { var v = N(p[0]); if (!isFinite(v) || pres(v, e.r, e.tol) || P.some(function (q) { return pres(v, q.v, Math.max(e.tol, 1e-6)) || pres(q.v, v, Math.max(e.tol, 1e-6)); })) return; P.push({ v: v, nom: p[1], i: i }); }); e.pieges = P;
    return e;
  }
  /* Lit un nombre écrit à la main : virgule ou point, espaces, signe moins, fraction simple. Rend null si ce n'en est pas un. */
  function lit(s) {
    s = String(s == null ? '' : s).replace(/[\s\u00a0\u202f]/g, '').replace(/[−–]/g, '-').replace(/,/g, '.').replace(/%$/, '');
    var f = s.match(/^([-+]?\d*\.?\d+|[-+]?\d+\.)\/(\d*\.?\d+)$/); if (f) return +f[2] ? +f[1] / +f[2] : null;
    var p = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+))(?:[x×*]10\^?\(?([-+]?\d+)\)?|[eE]([-+]?\d+))?$/); if (!p) return null;
    var v = +p[1] * Math.pow(10, +(p[2] || p[3] || 0)); return isFinite(v) ? v : null;
  }
  /* Corrige. a : le nombre écrit. b : l'exposant, seulement pour la saisie a × 10^b. Rend {ok, cas, nom, i}. */
  function corrige(e, a, b) {
    var v = b == null ? a : a * Math.pow(10, b);
    if (pres(v, e.r, e.tol)) { if (e.strict && b != null && (Math.abs(a) < 1 || Math.abs(a) >= 10)) return { ok: false, cas: 'forme', nom: 'Bonne valeur, mais pas en notation scientifique', i: 'f' }; return { ok: true }; }
    for (var i = 0; i < e.pieges.length; i++) if (pres(v, e.pieges[i].v, e.tol || 1e-6)) return { ok: false, cas: 'piege', nom: e.pieges[i].nom, i: e.pieges[i].i };
    return { ok: false, cas: 'autre', nom: 'À reprendre : ' + e.nom.charAt(0).toLowerCase() + e.nom.slice(1), i: 'x' };
  }

  /* Note une réponse. res : le résultat de corrige, ou null pour « je ne sais pas ». */
  function note(e, x, res, j) {
    var c = e.calc, h = M.hist(e, j); h.q++; if (res && res.ok) h.ok++;
    if (res && res.ok) { Object.keys(c.err).forEach(function (k) { var a = c.err[k]; if (a.t !== x.id || a.fin || j <= a.der || a.dates.indexOf(j) >= 0) return; a.dates.push(j); if (a.dates.length >= 2) a.fin = j; }); return; }
    var i = res ? res.i : 'x', k = x.id + ':' + i, a = c.err[k] = c.err[k] || { t: x.id, nee: j, n: 0 };
    a.nom = res ? res.nom : 'À reprendre : ' + x.nom.charAt(0).toLowerCase() + x.nom.slice(1); a.n++; a.der = j; a.dates = []; delete a.fin;
  }
  function pieges(e, finis) { return Object.keys(e.calc.err).map(function (k) { return e.calc.err[k]; }).filter(function (a) { return !!a.fin === !!finis; }).sort(function (a, b) { return b.n - a.n || (a.der < b.der ? 1 : a.der > b.der ? -1 : 0); }); }

  /* Fin d'une série de cinq sur un savoir-faire. Le score décide de la prochaine date, comme pour les chapitres. */
  function fini(e, id, s, cours, j) {
    M.travaille(e, j); var c = e.calc.comp[id], E = R.calcEcarts, cas; e.calc.der = cours ? 'cours' : 'revision';
    if (!c) { e.calc.comp[id] = { vu: j, etape: 0, proch: M.ouvre(e, M.plus(j, s < R.seuilBas ? 2 : E[0])), h: [{ d: j, s: s, x: s }] }; M.noteToile(e, j); return { cas: 'cours', proch: e.calc.comp[id].proch }; }
    if (j < c.proch && s >= R.seuilHaut) { c.h.push({ d: j, s: s, x: s }); return { cas: 'avance', proch: c.proch }; }
    var d; if (s >= R.seuilHaut) { cas = 'haut'; c.etape = Math.min(c.etape + 1, E.length - 1); d = E[c.etape]; } else if (s >= R.seuilBas) { cas = 'milieu'; d = E[c.etape]; } else { cas = 'bas'; c.etape = 0; d = 2; }
    c.h.push({ d: j, s: s, x: s }); c.proch = M.ouvre(e, M.plus(j, d)); return { cas: cas, proch: c.proch };
  }
  /* Même lecture que pour les chapitres : le cran se lit sur les scores et sur le temps passé entre deux essais. */
  function vue(e, avant) { var o = {}; Object.keys(e.calc.comp).forEach(function (k) { var c = e.calc.comp[k], h = avant ? c.h.filter(function (p) { return p.d < avant; }) : c.h; if (h.length) o[k] = { vu: c.vu, proch: c.proch, etape: c.etape, h: h }; }); return { chap: o, test: null }; }
  function cran(e, id, avant) { return M.cran(vue(e, avant), id); }
  function aConfirmer(e, id, j) { return M.aConfirmer(vue(e), id, j); }
  function suite(e, id, j) {
    var c = e.calc.comp[id], k = cran(e, id); if (!c) return 'Commence par la méthode et cinq exercices.';
    var q = c.proch > j ? 'à la reprise du ' + M.dit(c.proch) : 'à la prochaine séance de calcul', quand = c.proch > j ? c.proch : j, age = M.ecart(c.vu, quand), vide = M.ecart(c.h[c.h.length - 1].d, quand);
    if (k === 4) return 'Garde-le : une reprise par mois.'; if (k === 1) return 'Fragile : au moins 3 exercices justes sur 5 ' + q + '.';
    if (k === 2) return age >= R.solideJours && vide >= R.solideEcart ? 'Solide : 4 exercices justes sur 5 ' + q + '.' : 'Solide : 4 exercices justes sur 5, au moins une semaine après le premier jour, soit à partir du ' + M.dit(M.plus(c.vu, R.solideJours)) + '.';
    return age >= R.excellenceJours && vide >= R.excellenceEcart ? 'Niveau d’excellence : 5 sur 5 ' + q + '.' : 'Niveau d’excellence : 5 sur 5 un mois après le premier jour, soit à partir du ' + M.dit(M.plus(c.vu, R.excellenceJours)) + ', après une semaine sans t’exercer dessus.';
  }

  /* --- quand et quoi --- */
  function joursCalcul(e) { var o = {}; Object.keys(e.calc.comp).forEach(function (k) { e.calc.comp[k].h.forEach(function (p) { o[p.d] = 1; }); }); return Object.keys(o).sort(); }
  function semaineCalcul(e, j) { var l = M.lundi(j), f = M.plus(l, 7); return joursCalcul(e).filter(function (d) { return d >= l && d < f; }).length; }
  function duree(b) { return Math.round(b.comp.length * 5 * R.calcMin + (b.cours ? R.calcCours : 0)); }
  function bloc(L, cours) { var b = { t: 'calcul', comp: L, cours: !!cours }; b.min = duree(b); return b; }
  function choix(e, K, j) {
    var c = e.calc.comp, tri = function (a, b) { return cran(e, a.id) - cran(e, b.id) || (c[a.id].proch < c[b.id].proch ? -1 : c[a.id].proch > c[b.id].proch ? 1 : 0); };
    var vus = K.filter(function (k) { return c[k.id]; }), dus = vus.filter(function (k) { return c[k.id].proch <= j; }).sort(tri), neuf = K.filter(function (k) { return !c[k.id]; })[0], ids = function (L) { return L.map(function (k) { return k.id; }); };
    if (dus.length >= 2) return bloc(ids(dus.slice(0, 2)));
    if (dus.length === 1 && (!neuf || e.calc.der === 'cours')) return bloc(ids(dus));
    if (neuf) return bloc([neuf.id], true);
    var L = vus.filter(function (k) { var h = c[k.id].h; return cran(e, k.id) < 4 && M.ecart(h[h.length - 1].d, j) >= 4; }).sort(tri); return L.length ? bloc(ids(L.slice(0, 1))) : null;
  }
  /* La séance du jour avec, deux ou trois fois par semaine, du calcul à la place du cours nouveau. */
  function seanceTout(e, C, K, j) {
    var s = M.seance(e, C, j); if (s.reprise || s.fini || s.examen || s.examens || !K || !K.length) return s;
    /* Pendant un temps fort, le calcul s'ajoute à la dernière séance de la journée. Il ne remplace rien. */
    if (s.fort && !s.der) return s;
    var J = joursCalcul(e), der = J[J.length - 1]; if (!M.vus(e) && !J.length) return s;
    if (der && (M.ecart(der, j) < R.calcRepos) || semaineCalcul(e, j) >= R.calcSemaine) return s;
    /* Avec des jours espacés, le calcul revenait à chaque séance et plus aucun cours ne passait. Le cours et le calcul alternent : après un calcul, le cours d'abord.
       Une épreuve courte en retard de deux semaines passe aussi avant lui, si le dernier calcul est récent. */
    if (!s.fort) {
      var X = Object.keys(e.chap).map(function (k) { return e.chap[k].vu; }).sort(), dc = X[X.length - 1] || '', de = e.epreuves.map(function (x) { return x.d; }).sort().pop() || X[0], a = function (t) { return s.blocs.some(function (x) { return x.t === t; }); };
      if (der && der > dc && a('cours')) return s;
      if (a('epreuve') && de && M.ecart(de, j) >= 14 && der && M.ecart(der, j) <= 2) return s;
    }
    /* Le premier jour est réservé au premier cours. */
    if (!s.fort && Object.keys(e.chap).some(function (k) { return e.chap[k].vu === j; })) return s;
    var b = choix(e, K, j); if (!b) return s;
    if (s.fort) { s.blocs.push(b.comp.length > 1 ? bloc(b.comp.slice(0, 1)) : b); return s; }
    /* Le calcul prend la place d'un cours. Au rythme soutenu, l'autre cours reste. */
    var place = M.rythme(e).cours - 1;
    s.blocs = s.blocs.filter(function (x) { return x.t === 'cours' || x.t === 'epreuve' ? place-- > 0 : x.t !== 'faibles'; });
    /* Journée déjà chargée en révisions : un seul savoir-faire (départ). */
    if (b.comp.length > 1 && s.blocs.reduce(function (a, x) { return a + x.min; }, 0) > 12) b = bloc(b.comp.slice(0, 1));
    s.blocs.push(b); return s;
  }
  /* Cinq exercices par savoir-faire, un de chaque type. À deux savoir-faire, on mélange. */
  /* Tire un exercice différent du dernier du même type. */
  function tire(e, K, t) { var G0 = e.calc.grn = e.calc.grn || {}, a = G0[t] == null ? null : exo(K, t, G0[t]), g, x, n = 0; do { g = graine(); x = a && exo(K, t, g); } while (a && x.q === a.q && x.tab === a.tab && n++ < 30); return G0[t] = g; }
  function serie(e, K, L) { var o = []; L.forEach(function (id) { o = o.concat(comp(K, id).types.map(function (t) { return { t: t.id, g: tire(e, K, t.id) }; })); }); return L.length > 1 ? M.melange(o) : o; }

  M.jalons = function (e, C) {
    var L = jalonsAvant(e, C), K = G.LIO && G.LIO.calculs; if (!K || !K.length || !e.calc) return L;
    var sol = K.filter(function (k) { return cran(e, k.id) >= 3; }).length, et = pieges(e, true).length;
    return L.concat([['Un calcul tient une semaine', 'Amener un savoir-faire de calcul à « solide »', Math.min(sol, 1), 1, 'k1'], ['Cinq pièges de calcul évités', 'Réussir deux fois, deux jours différents, le type d’exercice raté', Math.min(et, 5), 5, 'k2'], ['Le calcul, base solide', 'Les ' + K.length + ' savoir-faire à « solide »', sol, K.length, 'k3']].map(function (x) { if (x[2] >= x[3]) e.atteints[x[4]] = 1; return { nom: x[0], quoi: x[1], a: x[2], sur: x[3], ok: !!e.atteints[x[4]] }; }));
  };
  G.MC = { exo: exo, lit: lit, corrige: corrige, note: note, pieges: pieges, fini: fini, cran: cran, aConfirmer: aConfirmer, suite: suite, joursCalcul: joursCalcul, semaineCalcul: semaineCalcul, choix: choix, bloc: bloc, seanceTout: seanceTout, serie: serie, tire: tire, comp: comp, type: type, graine: graine, pres: pres };
})(typeof window !== 'undefined' ? window : globalThis);
