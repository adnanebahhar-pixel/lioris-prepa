/* Les écrans. Toutes les données restent dans ce navigateur (localStorage). Aucun envoi. */
(function () {
  'use strict';
  var C = LIO.chapitres, I = M.index(C), CLE = 'lioris-prepa-v1', page = document.getElementById('page'), nav = document.getElementById('nav'), reg = document.getElementById('reg');
  var E = charge(), minuteur = null;
  function charge() { try { var s = localStorage.getItem(CLE); if (s) { var d = JSON.parse(s); if (M.valide(d)) return Object.assign(M.neuf(), d); localStorage.setItem(CLE + '-abime', s); } } catch (x) { } return M.neuf(); }
  function garde() { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (x) { dis('La sauvegarde a échoué : l’espace de ce navigateur est plein ou bloqué.'); } }
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dis(t) { document.getElementById('annonce').textContent = t; }
  function auj() { return M.jour(window.LIO_DATE ? new Date(window.LIO_DATE) : new Date()); }
  function chap(id) { return C.filter(function (c) { return c.id === id; })[0]; }
  function nb(n, s, p) { return n + ' ' + (n > 1 ? (p || s + 's') : s); }
  function virg(n) { return (Math.round(n * 10) / 10).toString().replace('.', ','); }
  function va(r) { if (location.hash !== '#' + r) history[location.hash === '#travail' ? 'replaceState' : 'pushState'](null, '', '#' + r); rend(); }
  window.addEventListener('popstate', function () { rend(); });

  /* ---------- navigation ---------- */
  var MENU = [['jour', 'Aujourd’hui'], ['chapitres', 'Chapitres'], ['erreurs', 'Erreurs'], ['progres', 'Progression']];
  function menu(r) { nav.hidden = !E.debut; nav.innerHTML = MENU.map(function (m) { return '<a href="#' + m[0] + '"' + (r === m[0] ? ' aria-current="page"' : '') + '>' + m[1] + '</a>'; }).join('') ; reg.hidden = !E.debut; if (r === 'reglages') reg.setAttribute('aria-current', 'page'); else reg.removeAttribute('aria-current'); document.body.classList.toggle('au-travail', r === 'travail'); }
  /* espaces insécables devant : ; ? % » et après « */
  function typo(s) { return s.replace(/ ([:;?%»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
  function affiche(html, sansHaut) { page.innerHTML = typo(html); if (!sansHaut) { window.scrollTo(0, 0); page.focus({ preventScroll: true }); } }
  function rend() {
    clearInterval(minuteur); var r = (location.hash || '#jour').slice(1).split('/'), n = r[0];
    if (!E.debut) { menu(''); return accueil(); }
    menu(n === 'chapitre' ? 'chapitres' : n);
    var T = { jour: jour, chapitres: chapitres, chapitre: function () { chapitre(r[1]); }, erreurs: erreurs, progres: progres, reglages: reglages, travail: travail, groupe: groupe, bilan: bilan, carte: nouvelleCarte, regles: regles };
    (T[n] || jour)();
  }
    /* Un double clic sur un bouton qui avance ne doit pas sauter un écran. */
  var AVANCE = ['testSuite', 'epSuite', 'suite', 'coursSuite', 'blocSuite', 'carteVoir', 'carteJuge', 'valide'], dernier = { a: '', t: 0 };
  document.addEventListener('click', function (ev) { var b = ev.target.closest('[data-a]'); if (!b || b.disabled) return; ev.preventDefault(); var n = b.getAttribute('data-a'), t = Date.now(), av = AVANCE.indexOf(n) >= 0; if (av && (ev.detail > 1 || (dernier.a === n && t - dernier.t < 300))) return; dernier = { a: n, t: t }; A[n](b.getAttribute('data-v'), b); });

  /* ---------- première ouverture ---------- */
  var JN = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  function casesJours(L) { return '<div class="cases">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<label><input type="checkbox" name="libre" value="' + d + '"' + (L.indexOf(d) >= 0 ? ' checked' : '') + '><span>' + JN[d] + '</span></label>'; }).join('') + '</div>'; }
  function accueil() {
    affiche('<div class="etroit"><p class="etiq">Ta prépa médecine, à la maison</p><h1>On part de tes erreurs, pas du programme.</h1>' +
      '<p>D’abord un test court. Il montre ce que tu sais déjà et ce qui te fait perdre des points. Ensuite, l’app prépare ta séance chaque jour.</p>' +
      '<form id="f" class="papier" style="margin-top:32px"><label class="champ" style="margin-top:0">Ton prénom<input type="text" id="prenom" autocomplete="given-name" maxlength="30"></label>' +
      '<fieldset><legend>Tes jours sans révision</legend>' + casesJours([6]) + '<p class="petit" style="margin-top:10px">Garde au moins un jour libre, cinq au plus. Tu pourras changer.</p></fieldset>' +
      '<div class="actions"><button class="btn" type="submit">Passer le test de départ</button><button class="lien" type="button" data-a="sansTest">Commencer sans le test</button></div></form><p style="margin-top:20px">Tu as déjà commencé sur un autre appareil ? <label class="lien" style="position:relative;display:inline-block">Reprendre une copie<input type="file" id="imp" accept="application/json,.json" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%"></label></p><p id="okd" class="petit" role="status"></p>' +
      '<p class="petit" style="margin-top:24px">18 questions, une quinzaine de minutes. Tes réponses restent sur cet appareil.</p></div>');
    document.getElementById('f').addEventListener('submit', function (e) { e.preventDefault(); debut(); lanceTest(); }); importe(); limite();
  }
  function debut() { E.prenom = document.getElementById('prenom').value.trim(); E.libres = lisJours(); E.debut = auj(); garde(); }
  function lisJours() { var L = [].map.call(document.querySelectorAll('[name=libre]:checked'), function (x) { return +x.value; }); return L.slice(0, 5); }
  /* Au-delà de cinq jours libres, il ne reste plus assez de jours pour espacer : les autres cases se bloquent. */
  function limite() { var T = [].slice.call(document.querySelectorAll('[name=libre]')); function f() { var n = T.filter(function (x) { return x.checked; }).length; T.forEach(function (x) { x.disabled = n >= 5 && !x.checked; }); } T.forEach(function (x) { x.addEventListener('change', f); }); f(); }
  function lanceTest() { var L = []; C.forEach(function (c) { c.q.forEach(function (q) { if (q.t) L.push(q.id); }); }); lance([{ t: 'test', ids: L }]); }

  /* ---------- aujourd'hui ---------- */
  function titreBloc(b) {
    var c = b.id && chap(b.id);
    if (b.t === 'revision') return ['Réviser : ' + c.titre, 'Cours fermé, ' + (b.n || 6) + ' questions'];
    if (b.t === 'cours') return ['Apprendre : ' + c.titre, 'Cours en 4 étapes, puis 4 questions'];
    if (b.t === 'erreurs') return ['Reprendre tes erreurs', nb(b.ids.length, 'question') + ' déjà ratée' + (b.ids.length > 1 ? 's' : '')];
    if (b.t === 'cartes') return ['Flashcards à compléter', nb(b.ids.length, 'carte')];
    if (b.t === 'faibles') return ['Tes points faibles', 'Jusqu’à 8 questions choisies d’après tes réponses'];
    if (b.t === 'epreuve') return ['Épreuve courte', '10 questions au format concours, 12 minutes'];
    return ['Test de départ', '18 questions'];
  }
  function axes() { var av = E.test ? E.test.crans : null; if (!av) { var S = Object.keys(E.toiles).sort(); av = S.length > 1 ? E.toiles[S[0]] : null; } return C.map(function (c) { return { nom: c.axe, k: M.cran(E, c.id), avant: av ? av[c.id] : null, flou: M.aConfirmer(E, c.id, auj()) }; }); }
  function soir() { var d = window.LIO_DATE ? new Date(window.LIO_DATE) : new Date(), t = E.fin.split(':'), m = d.getHours() * 60 + d.getMinutes(), f = +t[0] * 60 + +t[1]; return f < 720 ? m >= f && m < 300 : m >= f || m < 300; }
  /* Au retour : on ferme ce qui était fini, et on garde le bloc entamé si le jour a changé. */
  function range(j) {
    var S = E.encours; if (!S) return;
    if (S.bilanBloc) { S.bilanBloc = null; S.b++; if (S.b >= S.blocs.length) return ferme(); ouvreBloc(); S = E.encours; if (!S.blocs[S.b]) return ferme(); }
    var b = S.blocs[S.b], entame = S.c ? S.c.e > 0 || S.c.rep != null : S.quiz ? (S.quiz.k > 0 || S.quiz.etat === 'corrige') : false;
    if (S.jour !== j && b.t !== 'test') { if ((b.t === 'cours' || b.t === 'revision') && entame) { S.blocs = [b]; S.b = 0; S.seance = false; S.jour = j; } else { E.encours = E.encours && E.encours.attente || null; if (E.encours) return range(j); } }
    garde();
  }
  function ferme() { var S = E.encours; if (S && S.seance) { M.travaille(E, auj()); M.hist(E, auj()).fini = 1; } E.encours = E.encours && E.encours.attente || null; garde(); }
  function jour() {
    var j = auj(); range(j); var s = M.seance(E, C, j), total = s.blocs.reduce(function (a, b) { return a + b.min; }, 0), enc = E.encours && E.encours.blocs[0].t !== 'test' ? E.encours : null, encT = E.encours && E.encours.blocs[0].t === 'test' ? E.encours : null, libre = E.libres.indexOf(M.date(j).getDay()) >= 0, fini = E.finies && E.finies[j] || [];
    var nom = E.prenom ? h(E.prenom) + ', ' : '', titre, corps;
    if (encT) { titre = 'Ton test t’attend.'; corps = '<p>Tu t’es arrêtée à la question ' + (encT.quiz.k + 1) + ' sur ' + encT.quiz.ids.length + '. Tes réponses sont gardées.</p><div class="actions"><button class="btn" data-a="reprend">Reprendre le test</button></div>'; }
    else if (enc && soir()) { titre = 'Ta journée est finie.'; corps = '<p>Ta séance est en pause, elle est gardée. Ce qui reste attend demain, sans pénalité.</p><div class="actions"><button class="lien" data-a="reprend">Reprendre quand même</button></div>'; }
    else if (enc) { titre = 'On reprend où tu en étais.'; corps = listeBlocs(enc.blocs, enc.b) + (enc.seance ? '' : '<p class="petit">Ta séance du jour vient ensuite.</p>') + '<div class="actions"><button class="btn" data-a="reprend">Reprendre</button></div>'; }
    else if (!s.blocs.length) { titre = fini.length ? 'C’est fait pour aujourd’hui.' : 'Rien à revoir aujourd’hui.'; corps = (fini.length ? '<ul class="sujet">' + fini.map(function (t) { return '<li class="fait"><i>' + coche() + '</i><div><b>' + h(t) + '</b></div><em></em></li>'; }).join('') + '</ul>' : '') + '<p style="margin-top:16px">' + prochaine(j) + '</p>' + (aTravailler() ? '<div class="actions"><button class="btn trait" data-a="faibles">Travailler mes points faibles</button></div>' : ''); }
    else if (soir() || (libre && !fini.length)) { titre = libre ? 'Aujourd’hui, c’est libre.' : 'Ta journée est finie.'; corps = '<p>' + (libre ? 'Tu as choisi ce jour sans révision. Rien ne sera compté comme un retard.' : 'Il est plus de ' + h(E.fin.replace(':', ' h ')) + '. Ce qui reste attend demain, sans pénalité.') + '</p><div class="actions"><button class="lien" data-a="seance">Travailler quand même, ' + total + ' minutes</button></div>'; }
    else if (s.reprise) { titre = 'On reprend doucement.'; corps = '<p>Quelques jours sans l’app, ça arrive. Voici une séance courte pour repartir. Le reste attendra demain.</p>' + listeBlocs(s.blocs, -1) + '<div class="actions"><button class="btn" data-a="seance">Reprendre, ' + total + ' minutes</button></div>'; }
    else { titre = (fini.length ? 'Encore ' : 'Ta séance du jour, ') + total + ' minutes.'; corps = listeBlocs(s.blocs, -1) + (s.report ? '<p class="petit">' + nb(s.report, 'révision') + ' passe' + (s.report > 1 ? 'nt' : '') + ' à demain. Dix par jour suffisent.</p>' : '') + '<div class="actions"><button class="btn" data-a="seance">' + (fini.length ? 'Continuer' : 'Commencer la séance') + '</button></div>'; }
    var U = M.urgence(E)[0], w = M.semaine(E, j), faits = w.filter(function (x) { return x.fait; }).length, k = M.crans(E, C), vus = C.some(function (c) { return k[c.id]; });
    affiche('<p class="etiq">' + (nom ? nom : '') + M.ditLong(j) + '</p><h1>' + titre + '</h1><div class="deux"><div><section class="papier">' + corps + '</section>' +
      (M.date(j).getDay() === 0 && M.vus(E) ? '<section class="papier"><h3>Bilan de la semaine</h3><p>Dix minutes pour voir ce qui a bougé et choisir une chose à changer.</p><a class="btn trait court" href="#bilan">Faire le bilan</a></section>' : '') +
      '<section class="bloc"><h3 style="margin-bottom:10px">Cette semaine : ' + nb(faits, 'jour travaillé', 'jours travaillés') + ' sur ' + M.objectif(E) + ' visés</h3>' + bande(w, j) + '</section></div>' +
      '<div><section class="papier"><div class="tete"><h2>La toile</h2><a href="#progres">Voir en détail</a></div>' + (vus ? toile(axes(), true) + conseil() : '<p>' + (E.test ? 'Rien n’a encore été vu en classe, c’est noté. Elle se dessinera dès ton premier cours.' : 'Elle se dessine dès ton premier cours, ou après le test.') + '</p>' + (E.test ? '' : '<button class="btn trait court" data-a="test">Passer le test de départ</button>')) + '</section>' +
      (U ? '<section class="papier"><p class="petit" style="margin:0">L’erreur à éteindre en premier</p><p class="note-rouge" style="margin:8px 0 10px;font-size:28px;line-height:31px">' + nomErreur(U) + '</p><p class="petit">' + contexte(U) + '</p><a href="#erreurs">Voir la carte des erreurs</a></section>' : '') + '</div></div>' + route(j));
  }
  function coche() { return '<svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true"><path d="M3 11l5 6L19 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  function listeBlocs(L, b) { return '<ol class="sujet">' + L.map(function (x, i) { var t = titreBloc(x), f = i < b; return '<li' + (f ? ' class="fait"' : '') + '><i>' + (f ? coche() : i + 1) + '</i><div><b>' + h(t[0]) + '</b><small>' + h(t[1]) + '</small></div><em>' + (x.min ? x.min + ' min' : '') + '</em></li>'; }).join('') + '</ol>'; }
  function aTravailler() { return M.pointsFaibles(E, C, 1).length > 0; }
  function prochaine(j) { var L = C.filter(function (c) { return E.chap[c.id]; }).map(function (c) { return E.chap[c.id].proch; }).sort(), n = M.prochainCours(E, C); return L.length ? 'Prochaine révision : ' + (L[0] <= j ? 'dès ta prochaine séance' : M.ditLong(L[0])) + '.' + (n ? ' Prochain cours : ' + h(n.titre) + '.' : '') : ''; }
  function bande(w, j) { return '<div class="semaine" role="img" aria-label="Jours travaillés : ' + (w.filter(function (x) { return x.fait; }).map(function (x) { return M.ditLong(x.d); }).join(', ') || 'aucun') + '">' + w.map(function (x) { return '<div' + (x.d === j ? ' class="auj"' : '') + '>' + 'LMMJVSD'[(M.date(x.d).getDay() + 6) % 7] + '<svg viewBox="0 0 26 24">' + (x.fait ? '<path d="M4 13l6 7L22 4" fill="none" stroke="#1D3BB8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : x.libre ? '<text x="13" y="16" text-anchor="middle" font-size="11" fill="#5A6480">libre</text>' : '<circle cx="13" cy="12" r="1.8" fill="#A9B2CB"/>') + '</svg></div>'; }).join('') + '</div>'; }
  function conseil() { var L = C.filter(function (c) { return M.cran(E, c.id) > 0; }).sort(function (a, b) { return M.cran(E, a.id) - M.cran(E, b.id); }), c = L[0]; if (!c || M.cran(E, c.id) >= 3) return '<p class="petit" style="margin-top:10px">Tout ce que tu as vu est solide. Continue d’espacer.</p>'; return '<p style="margin-top:10px"><b>Le chapitre à renforcer : ' + h(c.titre.charAt(0).toLowerCase() + c.titre.slice(1)).replace(/^aDN/, 'ADN') + '.</b></p>'; }
  function route(j) {
    var n = M.ecart(j, E.cible), sem = Math.max(0, Math.round(n / 7)), k = M.crans(E, C), sol = C.filter(function (c) { return E.chap[c.id] && k[c.id] >= 3; }).length, base = sol === C.length;
    var L = [['Test de départ', E.test ? 'Passé le ' + M.dit(E.test.d) : 'À passer', !!E.test], ['La cellule', sol + ' chapitre' + (sol > 1 ? 's' : '') + ' solide' + (sol > 1 ? 's' : '') + ' sur ' + C.length, base], ['Bases du lycée', 'Maths, physique-chimie, reste de la SVT. À venir dans l’app', false], ['Pré-rentrée', 'Premiers chapitres de fac. À venir dans l’app', false], ['Le concours', 'Classement sur les notes de l’année', false]], ici = L.findIndex(function (x) { return !x[2]; });
    return '<section class="bloc"><h2>La route vers le concours</h2><p>' + (n > 0 ? 'Environ ' + nb(sem, 'semaine') + ' avant la rentrée. La date se règle dans les réglages.' : 'La rentrée est passée. Mets la date à jour dans les réglages.') + '</p><ol class="route">' + L.map(function (x, i) { return '<li class="' + (x[2] ? 'fait' : i === ici ? 'ici' : '') + '"><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('') + '</ol></section>';
  }

  /* ---------- chapitres ---------- */
  function cranHTML(id) { var k = M.cran(E, id); return '<span class="cran k' + k + '">' + M.CRANS[k].charAt(0).toUpperCase() + M.CRANS[k].slice(1) + (M.aConfirmer(E, id, auj()) ? ', à confirmer' : '') + '</span>'; }
  function chapitres() {
    affiche('<p class="etiq">Biologie, niveau lycée</p><h1>La cellule, en six chapitres.</h1><ul class="liste">' + C.map(function (c, i) { var x = E.chap[c.id]; return '<li><a class="rang" href="#chapitre/' + c.id + '"><i>' + (i + 1) + '</i><div><b>' + h(c.titre) + '</b><small>' + h(c.niveau) + (x ? (x.proch <= auj() ? '. Révision à faire' : '. Prochaine révision : ' + M.dit(x.proch)) : '. Cours pas encore commencé') + '</small></div>' + cranHTML(c.id) + '</a></li>'; }).join('') + '</ul>' +
      '<section class="bloc deux"><div><h2>S’entraîner autrement</h2><div class="actions" style="margin-top:0"><button class="btn trait" data-a="faibles"' + (aTravailler() ? '' : ' disabled') + '>Mes points faibles</button><button class="btn trait" data-a="epreuve"' + (M.vus(E) >= 3 ? '' : ' disabled') + '>Épreuve courte</button><a class="btn trait" href="#groupe">Séance à plusieurs</a><a class="btn trait" href="#carte">Créer une flashcard</a></div>' + (M.vus(E) >= 3 ? '' : '<p class="petit" style="margin-top:12px">L’épreuve courte s’ouvre après trois chapitres appris.</p>') + '</div><div><h2>La suite</h2><p>Viendront ensuite les bases de maths, de physique-chimie et le reste de la SVT, puis les matières de santé.</p></div></section>');
  }
  function schemaHTML(c) { var s = SCHEMAS[c.schema]; return '<figure class="papier" style="margin:28px 0 0"><div class="tete"><h2 style="font-size:22px">' + h(s.t) + '</h2></div><div class="t-large">' + s.s + '</div><p class="petit glisse noprint">Fais glisser le schéma pour voir la suite.</p><button class="lien noprint" data-a="cache" aria-pressed="false">Masquer les légendes pour réciter</button></figure>'; }
  function chapitre(id) {
    var c = chap(id); if (!c) return va('chapitres'); var x = E.chap[id], fait = x && x.proch > auj();
    affiche('<p class="etiq"><a href="#chapitres">Chapitres</a></p><h1>' + h(c.titre) + '</h1><p>' + cranHTML(id) + '</p><p><b>Prochain cran.</b> ' + h(M.suite(E, id, auj())) + '</p><div class="actions" style="margin-bottom:32px">' +
      (x ? '<button class="btn" data-a="revise1" data-v="' + id + '">Réviser maintenant, ' + M.nbQuestions(E, id, auj()) + ' questions</button>' : '<button class="btn" data-a="cours1" data-v="' + id + '">Commencer le cours, 12 minutes</button>') + '</div>' + (fait ? '<p class="petit">Réviser en avance ne décale pas ta prochaine date, sauf si le score montre un oubli. Refaire un chapitre le même jour ne fait pas monter la toile.</p>' : '') +
      (x ? '<div class="deux"><section class="papier"><div class="tete"><h2>À retenir</h2></div><ul class="retenir">' + c.retenir.map(function (r) { return '<li>' + h(r) + '</li>'; }).join('') + '</ul></section><section class="papier"><div class="tete"><h2>Tes passages</h2></div><ul class="sujet">' + x.h.slice(-6).reverse().map(function (p) { return '<li style="grid-template-columns:1fr auto"><div>' + M.dit(p.d) + (p.t === 'cours' ? ', fin du cours' : '') + '</div><em>' + p.s + ' %</em></li>'; }).join('') + '</ul></section></div>' + schemaHTML(c) +
        '<section class="bloc"><h2>Relire le cours</h2>' + c.etapes.map(function (e) { return '<details><summary><h3>' + h(e.t) + '</h3></summary><div class="cours">' + e.h + '</div></details>'; }).join('') + '</section>' : '') +
      '<section class="bloc"><h2>Et à la fac ?</h2><p>' + h(c.fac) + '</p><p class="petit">' + h(c.source) + '. <a href="' + c.lien + '" target="_blank" rel="noopener">Lire le programme officiel</a></p></section>');
  }

  /* ---------- la séance ---------- */
  function lance(blocs, seance) {
    /* Ce qui était en pause n'est pas perdu : on y revient après. */
    if (E.encours) range(auj());
    var P = E.encours, B = P && P.blocs[P.b], N = blocs[0], garder = P && (P.seance || B.t === 'test' || B.t === 'cours' || B.t === 'revision');
    if (P && B.t === N.t && B.id === N.id && (N.id || N.t === 'test')) return va('travail');
    E.encours = { attente: garder ? P : null, seance: !!seance, jour: auj(), blocs: blocs, b: 0, quiz: null, res: [] }; ouvreBloc(); garde(); va('travail'); }
  function ouvreBloc() {
    var S = E.encours, b = S.blocs[S.b], j = auj(); S.quiz = null; S.c = null; S.k = null; if (!b) return;
    if (b.t === 'cours') S.c = { id: b.id, e: 0, rep: null };
    else if (b.t === 'cartes') S.k = { ids: b.ids, i: 0, vu: false, su: 0 };
    else quiz(b.t, b.t === 'revision' ? M.questionsRevision(E, chap(b.id), null, j) : b.t === 'faibles' ? M.pointsFaibles(E, C, b.n || 8) : b.t === 'epreuve' ? M.questionsEpreuve(E, C, M.R.epreuveN) : b.ids, b.id);
    if (S.quiz && !S.quiz.ids.length) { S.b++; ouvreBloc(); }
  }
  function quiz(but, ids, id) { var S = E.encours; S.quiz = { but: but, id: id, ids: ids, k: 0, rep: {}, ordre: {}, etat: 'pose', pts: [], ptsM: [] }; if (but === 'epreuve') S.quiz.fin = Date.now() + M.R.epreuveMin * 6e4; }
  function travail() {
    var S = E.encours; if (!S) return va('jour'); var b = S.blocs[S.b];
    if (!b) return finSeance(); if (S.bilanBloc) return ecranBloc(); if (S.c) return ecranCours(); if (S.k) return ecranCarte(); return ecranQuestion();
  }
  function barre(t, k, n) { return '<div class="barre"><span>' + h(t) + '</span><span class="temps" id="droite">' + (k + 1) + ' sur ' + n + '</span></div><div class="jauge"><i style="width:' + Math.round(100 * k / n) + '%"></i></div>'; }
  var ROND = '<svg viewBox="0 0 42 42" aria-hidden="true"><path d="M31 7C21 1 6 6 5 20c-1 13 12 19 22 15 10-4 14-15 8-24C31 5 22 3 15 6"/></svg>';
  function ordre(q, x) { return q.ordre[x.q.id] = q.ordre[x.q.id] || M.melange(x.type === 'q' ? [0, 1, 2, 3] : [0, 1, 2, 3, 4]); }
  function ecranQuestion() {
    var S = E.encours, Q = S.quiz, id = Q.ids[Q.k], x = I[id], o = ordre(Q, x), rep = Q.rep[id], corr = Q.etat === 'corrige', ep = Q.but === 'epreuve', test = Q.but === 'test', multi = x.type === 'm', f = corr ? M.fautes(x, rep) : [];
    var nomB = { revision: Q.id && 'Révision : ' + chap(Q.id).titre, cours: 'Fin du cours, 4 questions', erreurs: 'Tes erreurs', faibles: 'Tes points faibles', test: 'Test de départ', epreuve: 'Épreuve courte' }[Q.but];
    var L = o.map(function (i, n) {
      var coche = multi ? !!(rep && rep[i]) : rep === i, txt = multi ? x.q.p[i][0] : x.q.o[i], bon = multi ? !!x.q.p[i][1] : i === 0, m = '', cl = '', faute = f.indexOf(i) >= 0;
      if (corr) { if (multi) { m = '<span class="marque ' + (faute ? 'r' : 'v') + '">' + (bon ? 'Vraie' : 'Fausse') + (faute ? ', à revoir' : '') + '</span>'; } else if (bon) { cl = 'bon'; m = '<span class="marque v">Bonne réponse</span>'; } else if (coche) { cl = 'faux'; m = '<span class="marque r">Ta réponse</span>'; } }
      return '<li><button data-a="choix" data-v="' + i + '"' + (corr ? ' disabled' : '') + ' aria-pressed="' + coche + '"><span class="lettre">' + 'ABCDE'[n] + (coche ? ROND : '') + '</span><span class="' + cl + '">' + txt + '</span>' + m + '</button>' + (corr && multi ? '<span class="pourquoi">' + x.q.p[i][2] + '</span>' : '') + '</li>';
    }).join('');
    var bas = '', pret = multi ? !!rep && rep.some(Boolean) : rep != null;
    if (corr) bas = verdict(x, rep, f, Q);
    else if (ep) bas = '<div class="actions"><button class="btn" data-a="epSuite">' + (Q.k < Q.ids.length - 1 ? 'Question suivante' : 'Rendre ma copie') + '</button>' + (Q.k ? '<button class="lien" data-a="epAvant">Question précédente</button>' : '') + '</div>';
    else if (test) bas = '<div class="actions"><button class="btn" data-a="testSuite" data-v="ok"' + (rep != null ? '' : ' disabled') + '>Valider</button><button class="btn trait" data-a="testSuite" data-v="nsp">Je ne sais pas</button><button class="btn trait" data-a="testSuite" data-v="pasvu">Pas encore vu en classe</button></div>';
    else bas = '<div class="sur"><p id="sq">' + (pret ? 'Tu valides avec quel degré de certitude ?' : multi ? 'Coche au moins une proposition.' : 'Choisis une réponse.') + '</p><div class="trois" role="group" aria-labelledby="sq"><button class="btn" data-a="valide" data-v="sure"' + (pret ? '' : ' disabled') + '>Sûre</button><button class="btn trait" data-a="valide" data-v="hesite"' + (pret ? '' : ' disabled') + '>J’hésite</button><button class="btn trait" data-a="valide" data-v="hasard"' + (pret ? '' : ' disabled') + '>Au hasard</button></div></div>';
    affiche('<div class="etroit">' + barre(nomB, Q.k, Q.ids.length) + '<section class="copie"><h1 class="enonce" id="enonce">' + x.q.q + '</h1>' + (multi && !corr ? '<p class="petit">Coche toutes les propositions vraies. Il y en a au moins une.</p>' : '') + '<ul class="choix">' + L + '</ul>' + bas + '</section><p style="margin-top:20px"><button class="lien" data-a="pause">' + (ep ? 'Abandonner l’épreuve' : 'Faire une pause') + '</button></p></div>', corr || Q.memeQ === id);
    Q.memeQ = id;
    if (corr) { var v = document.getElementById('verdict'); if (v) { v.focus({ preventScroll: true }); if (v.getBoundingClientRect().bottom > innerHeight) v.scrollIntoView({ block: 'nearest' }); } }
    if (ep) compte();
  }
  function compte() { clearInterval(minuteur); function t() { var Q = E.encours && E.encours.quiz, d = document.getElementById('droite'); if (!Q || !Q.fin || !d) return clearInterval(minuteur); var r = Math.ceil((Q.fin - Date.now()) / 1000); if (r <= 0) { clearInterval(minuteur); return rendCopie(); } d.textContent = (Q.k + 1) + ' sur ' + Q.ids.length + ', reste ' + Math.floor(r / 60) + ' min ' + ('0' + r % 60).slice(-2); } t(); minuteur = setInterval(t, 1000); }
  function verdict(x, rep, f, Q) {
    var ok = !f.length, nom, sure = Q.sur === 'sure';
    if (ok) nom = Q.sur === 'hasard' ? 'Juste, mais au hasard.' : 'Juste.';
    else if (x.type === 'q') nom = Q.sur === 'hasard' ? 'À apprendre.' : x.q.err[rep - 1] + '.';
    else nom = (5 - f.length) + ' justes sur 5.';
    return '<div class="verdict" id="verdict" tabindex="-1"><p class="nom' + (ok ? ' ok' : '') + '">' + h(nom) + '</p>' + (x.q.ex ? '<p>' + x.q.ex + '</p>' : '') + (ok && Q.sur === 'hasard' ? '<p class="petit">Une réponse au hasard n’éteint pas une erreur. Elle reviendra.</p>' : '') + (!ok && sure ? '<p><b>Tu étais sûre.</b> Une erreur comme celle-là ne se repère pas toute seule : elle passe en tête de ta liste.</p>' : '') +
      (ok ? '' : '<p style="font-weight:600;margin:16px 0 0">Pourquoi cette erreur ?</p><div class="causes">' + [['su', 'Pas su'], ['confondu', 'Confondu'], ['lu', 'Mal lu'], ['calcul', 'Mal calculé']].map(function (c) { return '<button data-a="cause" data-v="' + c[0] + '" aria-pressed="' + (Q.cause === c[0]) + '">' + c[1] + '</button>'; }).join('') + '</div>') +
      '<div class="actions"><button class="btn" data-a="suite">' + (Q.k < Q.ids.length - 1 ? 'Question suivante' : 'Voir le résultat') + '</button></div></div>';
  }
  function finQuiz() {
    var S = E.encours, Q = S.quiz, j = auj(), moy = function (L) { return L.length ? Math.round(100 * L.reduce(function (a, b) { return a + b; }, 0) / L.length) : null; }, s = moy(Q.pts), r = { t: Q.but, id: Q.id, s: s, n: Q.ids.length, avant: Q.id ? M.cran(E, Q.id) : null };
    if (Q.but === 'cours') M.apprend(E, Q.id, s, j);
    if (Q.but === 'revision') r.dec = M.revise(E, Q.id, s, moy(Q.ptsM), j);
    if (Q.but === 'faibles') E.faibles = j;
    if (Q.but === 'erreurs') { var hj = M.hist(E, j); hj.e = (hj.e || 0) + Q.ids.length; }
    if (Q.id) r.apres = M.cran(E, Q.id);
    S.res.push(r); note(titreBloc(S.blocs[S.b])[0]); S.bilanBloc = r; S.quiz = null; garde(); travail();
  }
  function note(t) { var j = auj(); E.finies = E.finies || {}; Object.keys(E.finies).forEach(function (d) { if (d !== j) delete E.finies[d]; }); (E.finies[j] = E.finies[j] || []).push(t); }
  function ecranBloc() {
    var S = E.encours, r = S.bilanBloc, t, p = '';
    if (r.t === 'test') return ecranTest(); if (r.t === 'epreuve') return ecranEpreuve(r);
    if (r.t === 'cartes') { t = r.su + ' carte' + (r.su > 1 ? 's' : '') + ' sue' + (r.su > 1 ? 's' : '') + ' sur ' + r.n + '.'; p = r.su < r.n ? 'Celles que tu n’avais pas reviennent en premier la prochaine fois.' : 'Elles reviendront plus tard, à intervalles de plus en plus longs.'; }
    else {
      t = r.s + ' %.';
      if (r.t === 'cours') p = 'Le chapitre est lancé. Première révision : ' + M.ditLong(E.chap[r.id].proch) + '. Ne le relis pas d’ici là : c’est l’effort de t’en souvenir qui compte.';
      else if (r.t === 'revision') p = { haut: 'C’est acquis pour cette fois. On espace : prochaine révision ', milieu: 'C’est encore fragile. Même intervalle, prochaine révision ', bas: 'Le cours s’est effacé, c’est normal. Relis « À retenir », on repart de près : ', avance: 'Réussi. Tu étais en avance, donc ta date ne bouge pas : ' }[r.dec.cas] + M.ditLong(r.dec.proch) + '.';
      else { var n = M.actives(E).length; p = n ? 'Il te reste ' + nb(n, 'erreur active', 'erreurs actives') + '. Une erreur s’éteint après deux réussites, deux jours différents, sans compter le jour où tu l’as faite.' : 'Plus aucune erreur active.'; }
    }
    var dep = r.apres != null && r.avant != null && r.apres !== r.avant ? '<p><b>' + h(chap(r.id).axe) + '</b> passe de « ' + M.CRANS[r.avant] + ' » à « ' + M.CRANS[r.apres] + ' ».</p>' : '', reste = S.blocs.length - S.b - 1;
    affiche('<div class="etroit"><p class="etiq">' + h(titreBloc(S.blocs[S.b])[0]) + '</p><p class="gros">' + t + '</p><p>' + p + '</p>' + dep + (r.apres != null ? '<p class="petit">' + h(M.suite(E, r.id, auj())) + '</p>' : '') + '<div class="actions"><button class="btn" data-a="blocSuite">' + (reste ? 'Continuer : ' + h(titreBloc(S.blocs[S.b + 1])[0].toLowerCase().replace(/adn/g, 'ADN')) : 'Terminer') + '</button>' + (reste ? '<button class="lien" data-a="pause">M’arrêter là</button>' : '') + '</div></div>');
  }
  function finSeance() { ferme(); va('jour'); }

  /* ---------- le cours ---------- */
  function ecranCours() {
    var S = E.encours, k = S.c, c = chap(k.id), e = c.etapes[k.e], o = k.o || (k.o = M.melange([0, 1, 2])), fait = k.rep != null;
    affiche('<div class="etroit">' + barre(c.titre, k.e, c.etapes.length) + '<h1 style="font-size:clamp(30px,4.4vw,46px)">' + h(e.t) + '</h1><div class="cours">' + e.h + '</div>' + (k.e === c.etapes.length - 1 ? schemaHTML(c) : '') +
      '<section class="essai"><p class="q">' + e.q + '</p><ul class="choix">' + o.map(function (i, n) { var ch = k.rep === i; return '<li><button data-a="mini" data-v="' + i + '"' + (fait ? ' disabled' : '') + ' aria-pressed="' + ch + '"><span class="lettre">' + 'ABC'[n] + (ch ? ROND : '') + '</span><span class="' + (fait ? (i === 0 ? 'bon' : ch ? 'faux' : '') : '') + '">' + e.o[i] + '</span></button></li>'; }).join('') + '</ul>' +
      (fait ? '<div class="verdict" id="verdict" tabindex="-1"><p class="nom' + (k.rep === 0 ? ' ok' : '') + '">' + (k.rep === 0 ? 'Juste.' : 'Pas tout à fait.') + '</p><p>' + e.ex + '</p><div class="actions"><button class="btn" data-a="coursSuite">' + (k.e < c.etapes.length - 1 ? 'Étape suivante' : 'Fermer le cours et répondre à 4 questions') + '</button></div></div>' : '') + '</section><p style="margin-top:20px"><button class="lien" data-a="pause">Faire une pause</button></p></div>', fait);
    if (fait) { var v = document.getElementById('verdict'); v.focus({ preventScroll: true }); v.scrollIntoView({ block: 'nearest' }); }
  }

  /* ---------- flashcards ---------- */
  function carte(id) { var p = E.perso.filter(function (k) { return k.id === id; })[0]; if (p) return { r: h(p.r), v: h(p.v), c: 'Ta carte' }; var m = id.split('k'), c = chap(m[0]), k = c && c.cartes[+m[1]]; return k ? { r: k[0], v: k[1], c: c.titre } : null; }
  function ecranCarte() {
    var K = E.encours.k, x = carte(K.ids[K.i]); if (!x) return A.carteJuge('non');
    affiche('<div class="etroit">' + barre('Flashcards', K.i, K.ids.length) + '<section class="copie"><p class="petit">' + h(x.c) + '</p><h1 class="recto">' + x.r + '</h1>' + (K.vu ? (K.txt ? '<p class="petit" style="margin:0">Ta réponse</p><p class="eleve" style="font-size:27px;line-height:32px">' + h(K.txt) + '</p>' : '') + '<div class="verso" id="verdict" tabindex="-1"><p class="petit" style="margin:0">La réponse</p><p>' + x.v + '</p></div><p style="font-weight:600;margin-top:20px">Tu l’avais ?</p><div class="actions" style="margin-top:8px"><button class="btn" data-a="carteJuge" data-v="oui">Oui, l’essentiel</button><button class="btn trait" data-a="carteJuge" data-v="non">Pas encore</button></div>' :
      '<label class="champ" style="margin-top:0">Écris ta réponse, ou dis-la à voix haute<textarea class="main" id="txt" maxlength="400"></textarea></label><div class="actions"><button class="btn" data-a="carteVoir">Comparer</button></div>') + '</section><p style="margin-top:20px"><button class="lien" data-a="pause">Faire une pause</button></p></div>');
  }
  function nouvelleCarte() { affiche('<div class="etroit"><p class="etiq"><a href="#chapitres">Chapitres</a></p><h1>Crée ta flashcard.</h1><p>Une seule idée par carte. Mets en question ce que tu confonds. Tes cartes passent avant les autres à partir de demain.</p><form id="f"><label class="champ">La question<input type="text" id="r" maxlength="160" required></label><label class="champ">La réponse<textarea id="v" maxlength="400" required style="max-width:none"></textarea></label><div class="actions"><button class="btn" type="submit">Ajouter la carte</button></div></form>' + (E.perso.length ? '<section class="bloc"><h2>Tes cartes</h2><ul class="liste">' + E.perso.map(function (k) { return '<li style="padding:12px 0"><b>' + h(k.r) + '</b><small>' + h(k.v) + '</small><button class="lien" data-a="carteOte" data-v="' + h(k.id) + '">Retirer cette carte</button></li>'; }).join('') + '</ul></section>' : '') + '</div>'); document.getElementById('f').addEventListener('submit', function (e) { e.preventDefault(); var r = document.getElementById('r').value.trim(), v = document.getElementById('v').value.trim(); if (!r || !v) return; E.perso.push({ id: 'p' + Date.now(), r: r, v: v, cree: auj() }); garde(); nouvelleCarte(); dis('Carte ajoutée.'); }); }

  /* ---------- test de départ ---------- */
  function finTest() {
    var Q = E.encours.quiz, P = {}, j = auj(); C.forEach(function (c) { P[c.id] = { ok: 0, n: 0, pasvu: 0 }; });
    Q.ids.forEach(function (id) { var x = I[id], r = Q.rep[id], p = P[x.c.id]; if (r === 'pasvu') { p.pasvu++; return; } p.n++; if (r === 'nsp') return; if (r === 0) p.ok++; M.repond(E, x, r, null, j); });
    C.forEach(function (c) { P[c.id].vu = P[c.id].n >= 2; }); E.test = { d: j, parChap: P }; E.test.crans = {}; C.forEach(function (c) { var p = P[c.id]; E.test.crans[c.id] = !p.vu ? 0 : p.ok >= 2 ? 2 : 1; });
    M.travaille(E, j);
    M.noteToile(E, j); E.encours.quiz = null; E.encours.bilanBloc = { t: 'test' }; note('Test de départ'); garde(); travail();
  }
  function ecranTest() {
    var tient = C.filter(function (c) { return E.test.parChap[c.id].ok === 3; }), U = M.urgence(E), n = M.prochainCours(E, C);
    affiche('<p class="etiq">Test de départ, ' + M.dit(E.test.d) + '</p><h1>Voilà d’où tu pars.</h1><div class="deux"><section class="papier"><div class="tete"><h2>La toile</h2></div>' + toile(axes()) + '<p class="petit" style="margin-top:12px">Trois questions par chapitre, c’est un premier repère. Le test s’arrête à « fragile » : « solide » demande de tenir une semaine.</p></section><section class="papier"><div class="tete"><h2>La carte des erreurs</h2></div><h3>Réussi sans erreur</h3><p style="color:var(--vert);font-weight:600">' + (tient.length ? tient.map(function (c) { return h(c.titre); }).join(', ') : 'On va le construire ensemble, chapitre par chapitre') + '.</p><h3>Les erreurs repérées</h3>' + (U.length ? '<ol class="sujet">' + U.slice(0, 5).map(function (e, i) { return '<li style="grid-template-columns:28px 1fr"><i>' + (i + 1) + '</i><div>' + nomErreur(e) + '</div></li>'; }).join('') + '</ol>' + (U.length > 5 ? '<p class="petit">Et ' + (U.length - 5) + ' de plus, dans la page Erreurs.</p>' : '') : '<p>Aucune erreur nommée sur ce test.</p>') + (n ? '<h3 style="margin-top:14px">Par quoi commencer</h3><p>' + h(n.titre) + '.</p>' : '') + '</section></div><div class="actions"><button class="btn" data-a="blocSuite">Voir ma première séance</button></div>');
  }

  /* ---------- épreuve courte ---------- */
  function rendCopie() {
    var Q = E.encours.quiz, j = auj(), pts = 0, det = [], prec = E.epreuves.slice(-1)[0], mieux = E.epreuves.reduce(function (m, x) { return Math.max(m, x.note); }, 0);
    Q.ids.forEach(function (id) { var x = I[id], r = Q.rep[id], vide = !r || !r.some(Boolean); if (vide) r = [false, false, false, false, false]; var p = vide ? 0 : M.points(x, r, E.bareme); pts += p; det.push({ id: id, r: r, p: p, vide: vide }); if (!vide) M.repond(E, x, r, null, j); });
    M.travaille(E, j);
    var n = 20 * pts / Q.ids.length; E.epreuves.push({ d: j, note: n, n: Q.ids.length }); E.encours.bilanBloc = { t: 'epreuve', note: n, det: det, prec: prec ? prec.note : null, mieux: mieux }; E.encours.quiz = null; note('Épreuve courte'); garde(); travail();
  }
  function ecranEpreuve(r) {
    var d = r.prec == null ? 'C’est ta première : elle servira de repère.' : r.note > r.mieux ? 'Ta meilleure épreuve. La précédente : ' + virg(r.prec) + '.' : r.note > r.prec ? 'En hausse : ' + virg(r.prec) + ' la dernière fois.' : r.note === r.prec ? 'Comme la dernière fois.' : 'La dernière fois : ' + virg(r.prec) + '. Regarde surtout ce qui a changé dans tes erreurs.';
    affiche('<div class="etroit"><p class="etiq">Épreuve courte</p><p class="gros">' + virg(r.note) + '<small> / 20</small></p><p>' + d + '</p><p class="petit">' + (E.bareme === 'tout' ? 'Barème tout ou rien : une seule erreur, zéro point.' : 'Barème par discordance : 1 point sans erreur, 0,5 avec une erreur, 0,2 avec deux, 0 ensuite.') + ' Ta fac aura peut-être le sien. Une question sans réponse vaut zéro, mais ne compte pas comme une erreur. Avec dix questions, la note bouge facilement d’une fois à l’autre.</p><h2 style="margin-top:32px">Ta copie corrigée</h2>' + r.det.map(function (q, n) { var x = I[q.id], f = q.vide ? [] : M.fautes(x, q.r); return '<details' + (q.p < 1 && n < 1 ? ' open' : '') + '><summary><b>' + (n + 1) + '. ' + x.q.q + '</b><br><span class="' + (q.p === 1 ? 'marque v' : 'marque r') + '">' + virg(q.p) + ' point' + (q.vide ? ', sans réponse' : '') + '</span></summary><div><ul class="choix">' + x.q.p.map(function (p, i) { var e = f.indexOf(i) >= 0; return '<li style="padding:8px 0"><span class="marque ' + (e ? 'r' : q.vide ? '' : 'v') + '">' + (p[1] ? 'Vraie' : 'Fausse') + (e ? ', tu as ' + (q.r[i] ? 'coché' : 'laissé') : '') + '</span><br>' + p[0] + '<span class="pourquoi" style="padding:0">' + p[2] + '</span></li>'; }).join('') + '</ul></div></details>'; }).join('') + '<div class="actions"><button class="btn" data-a="blocSuite">Terminer</button></div></div>');
  }

  /* ---------- erreurs ---------- */
  function contexte(k) { var x = I[E.err[k].id]; return x ? x.q.q.replace(/\s*:$/, '.') : ''; }
  function nomErreur(k) { var a = E.err[k], x = I[a.id]; if (!x) return ''; if (x.type === 'q' && a.i < 0) return 'À apprendre : ' + h(x.c.titre); if (x.type === 'm' && a.hasard) return 'À apprendre : « ' + x.q.p[a.i][0].replace(/\.$/, '') + ' »'; return x.type === 'q' ? h(M.texteErreur(x, a.i)) : (x.q.p[a.i][1] ? 'Croire faux : « ' : 'Croire vrai : « ') + x.q.p[a.i][0].replace(/\.$/, '') + ' »'; }
  function erreurs() {
    var U = M.urgence(E), X = M.eteintes(E).sort(function (a, b) { return E.err[b].fin < E.err[a].fin ? -1 : 1; }), k = M.crans(E, C), tient = C.filter(function (c) { return k[c.id] >= 3; }), ca = {}, tot = 0; Object.keys(E.err).forEach(function (e) { var c = E.err[e].cause; if (c) { ca[c] = (ca[c] || 0) + 1; tot++; } });
    var top = Object.keys(ca).sort(function (a, b) { return ca[b] - ca[a]; })[0], CO = { su: ['Tu perds surtout des points parce que tu ne savais pas.', 'Garde le rythme des révisions, c’est exactement leur rôle.'], confondu: ['Tu confonds surtout des notions proches.', 'Crée une flashcard qui les oppose : « Quelle différence entre… »'], lu: ['Tu lis surtout trop vite.', 'Avant de répondre, repère le mot qui change tout : « toujours », « seulement », « ne… pas ».'], calcul: ['Tu te trompes surtout dans les calculs.', 'Pose chaque calcul par écrit, même les plus simples.'] };
    affiche('<h1>La carte des erreurs</h1><p>Une erreur nommée est un point à reprendre. Elle s’éteint après deux réussites, deux jours différents, sans compter le jour où tu l’as faite. Une réponse au hasard ne compte pas.</p><div class="actions" style="margin:0 0 32px"><button class="btn" data-a="faibles"' + (aTravailler() ? '' : ' disabled') + '>Travailler mes points faibles</button></div>' +
      (tot >= 5 ? '<div class="alerte"><p style="margin:0"><b>' + CO[top][0] + '</b> ' + CO[top][1] + '</p></div>' : '') +
      '<div class="deux"><section class="papier"><div class="tete"><h2>À éteindre</h2><span>' + nb(U.length, 'erreur') + '</span></div>' + (U.length ? U.map(function (e) { var a = E.err[e], x = I[a.id]; return x ? '<details class="err"><summary>' + (a.sure ? '<small>Tu étais sûre</small>' : '') + '<b>' + nomErreur(e) + '</b><small class="g">' + (x.type === 'm' ? contexte(e) + ' ' : '') + h(x.c.titre) + (a.dates.length ? '. Réussie une fois, encore une' : '') + (a.n > 1 ? '. Faite ' + a.n + ' fois' : '') + '</small></summary><div><p>' + x.q.q + '</p><p>' + (x.type === 'q' ? '<b>' + x.q.o[0].charAt(0).toUpperCase() + x.q.o[0].slice(1) + '.</b> ' + x.q.ex : '<b>' + (x.q.p[a.i][1] ? 'C’est vrai.' : 'C’est faux.') + '</b> ' + x.q.p[a.i][2]) + '</p><p class="petit">Elle revient à partir du ' + M.dit(a.proch) + '.</p></div></details>' : ''; }).join('') : '<p>Aucune erreur active.' + (E.test || M.vus(E) ? '' : ' Elles apparaîtront dès tes premières réponses.') + '</p>') + '</section>' +
      '<div><section class="papier"><div class="tete"><h2>Ce qui tient</h2></div><p style="color:var(--vert);font-weight:600">' + (tient.length ? tient.map(function (c) { return h(c.titre); }).join(', ') + '.' : 'Rien de solide pour l’instant. Un chapitre le devient avec 80 % au moins une semaine après le cours.') + '</p></section><section class="papier"><div class="tete"><h2>Éteintes</h2><span>' + X.length + '</span></div>' + (X.length ? X.slice(0, 12).map(function (e) { return '<div class="eteinte">' + nomErreur(e) + '</div>'; }).join('') : '<p>Tes erreurs corrigées viendront se barrer ici.</p>') + '</section></div></div>');
  }

  /* ---------- progression ---------- */
  function progres() {
    var j = auj(), ax = axes(), flou = ax.some(function (x) { return x.flou; }), av = ax.some(function (x) { return x.avant; }), J = M.jalons(E, C), s = E.sur, p = s.total ? Math.round(100 * s.oui / s.total) : null, w = M.semaine(E, auj());
    affiche('<h1>Où tu en es</h1><div class="deux"><section class="papier"><div class="tete"><h2>La toile</h2>' + (E.prenom ? '<span class="eleve" style="font-size:26px;color:var(--stylo)">' + h(E.prenom) + '</span>' : '') + '</div>' + toile(ax) + '<p class="cles">' + (av ? '<span class="t1">' + (E.test ? 'Au test' : 'Au début') + '</span>' : '') + '<span>Aujourd’hui</span>' + (av ? '<span class="t2">A progressé</span>' : '') + '</p><p class="petit"><b>Solide</b> : ton cours tient une semaine. <b>Niveau d’excellence</b> : il tient un mois, au format concours. Ce sont des repères fixés par Lioris, pas un classement entre étudiants.' + (flou ? ' <b>Rond blanc</b> : la révision a plus d’une semaine de retard, le niveau est à confirmer.' : '') + '</p><p class="petit">Chaque chapitre a ' + (C[0].q.length + C[0].m.length) + ' questions. Dix restent en réserve jusqu’à la révision du premier mois : tu ne les auras jamais vues, c’est ce qui donne sa valeur au niveau d’excellence. Ensuite, tu finiras par les reconnaître aussi. La toile dit que tu tiens ce cours, pas que tu réussirais n’importe quel sujet.</p></section>' +
      '<section><h2>Le prochain cran</h2><ul class="liste">' + C.map(function (c) { return '<li style="padding:12px 0"><a href="#chapitre/' + c.id + '" style="font:700 18px/26px var(--titre);letter-spacing:-.015em">' + h(c.titre) + '</a> ' + '<div>' + cranHTML(c.id) + '</div><small>' + h(M.suite(E, c.id, j)) + '</small></li>'; }).join('') + '</ul></section></div>' +
      '<div class="deux bloc"><section class="papier"><div class="tete"><h2>Toi contre toi</h2><span>sur 20</span></div>' + (E.epreuves.length ? courbe(E.epreuves.slice(-10)) : '<p>Ta courbe commence à la première épreuve courte. Elle s’ouvre après trois chapitres appris.</p>') + (M.vus(E) >= 3 ? '<div class="actions"><button class="btn trait court" data-a="epreuve">Faire une épreuve, 12 minutes</button></div>' : '') + '</section>' +
      '<section class="papier"><div class="tete"><h2>Ce que valent tes certitudes</h2></div>' + (s.total >= 10 ? '<p class="gros" style="font-size:64px">' + p + ' %</p><p>Quand tu dis « sûre », tu as juste ' + s.oui + ' fois sur ' + s.total + '. ' + (p >= 90 ? 'Tu peux te faire confiance.' : 'Au concours, relis une fois ce dont tu es sûre.') + '</p>' : '<p>Après dix réponses « sûre », tu verras si tu peux te faire confiance. ' + (s.total ? 'Il en reste ' + (10 - s.total) + '.' : '') + '</p>') + '<h3 style="margin:18px 0 10px">Cette semaine</h3>' + bande(w, auj()) + '</section></div>' +
      '<section class="bloc"><h2>Les jalons</h2><p>Ils marquent ce qui tient et la régularité. Aucun ne compte les heures. Un jalon atteint le reste.</p><ul class="jal">' + J.map(function (x) { return '<li class="' + (x.ok ? 'ok' : '') + '"><b>' + h(x.nom) + '</b><em>' + (x.ok ? 'Atteint' : virg(x.a) + ' sur ' + x.sur) + '</em><small>' + h(x.quoi) + '</small></li>'; }).join('') + '</ul></section><p class="bloc"><a href="#bilan">Faire le bilan de la semaine</a></p>');
  }

  /* ---------- séance à plusieurs ---------- */
  function groupe() {
    var L = C.filter(function (c) { return E.chap[c.id]; }).sort(function (a, b) { return M.cran(E, a.id) - M.cran(E, b.id); }), G = E.groupe && E.groupe.l === M.lundi(auj()) ? E.groupe : null;
    if (!L.length) return affiche('<div class="etroit"><h1>Séance à plusieurs</h1><p>Apprends d’abord un chapitre. L’app préparera ensuite une feuille pour travailler avec une ou deux camarades.</p><div class="actions"><a class="btn" href="#jour">Voir ma séance</a></div></div>');
    if (!G) { var q = [], n = 15; for (var t = 0; q.length < n && t < 12; t++) L.forEach(function (c) { var r = M.melange(M.sorties(E, c.q.concat(c.m))).filter(function (x) { return q.indexOf(x.id) < 0; })[0]; if (r && q.length < n) q.push(r.id); }); G = E.groupe = { l: M.lundi(auj()), q: q, o: {} }; q.forEach(function (id) { G.o[id] = M.melange(I[id].type === 'q' ? [0, 1, 2, 3] : [0, 1, 2, 3, 4]); }); garde(); }
    var N = L.slice(0, 3).map(function (c) { return c.etapes[M.cran(E, c.id) < 3 ? 1 : 2]; }); while (N.length < 3) N.push(L[0].etapes[[3, 0, 2][N.length] || 0]);
    var lig = function (id, n, r) { var x = I[id], o = G.o[id]; return '<div class="bloc-q" style="margin-bottom:20px"><b>' + (n + 1) + '. ' + x.q.q + '</b>' + (x.type === 'm' && !r ? ' <span class="petit">(plusieurs réponses possibles)</span>' : '') + (r ? '<br>' + o.map(function (i, k) { return [i, k]; }).filter(function (a) { return x.type === 'q' ? a[0] === 0 : x.q.p[a[0]][1]; }).map(function (a) { return 'ABCDE'[a[1]]; }).join(', ') + '. ' + (x.q.ex || '') : '<br>' + o.map(function (i, k) { return 'ABCDE'[k] + '. ' + (x.type === 'q' ? x.q.o[i] : x.q.p[i][0]); }).join('<br>')) + '</div>'; };
    affiche('<h1>Séance à plusieurs</h1><p>Une heure, avec une ou deux camarades, en vrai ou en visio. Pas de camarade cette semaine ? Un proche peut poser les questions : les réponses sont à la fin.</p><div class="actions noprint" style="margin-bottom:32px"><button class="btn" data-a="imprime">Imprimer la feuille</button></div><section class="papier"><div class="tete"><h2>1. Expliquer à voix haute</h2><span>15 minutes</span></div><p>Chacune explique une notion sans notes, trois minutes. Les autres posent une question.</p><ol>' + N.map(function (e) { return '<li><b>' + h(e.t) + '</b></li>'; }).join('') + '</ol></section><section class="papier"><div class="tete"><h2>2. ' + G.q.length + ' questions</h2><span>35 minutes</span></div><p>Chacune répond seule, puis vous comparez. Quand vos réponses diffèrent, celle qui pense avoir raison explique pourquoi.</p>' + G.q.map(function (id, n) { return lig(id, n); }).join('') + '</section><section class="papier saut"><div class="tete"><h2>3. Les réponses</h2><span>10 minutes</span></div><details class="noprint"><summary><b>Afficher les réponses</b></summary><div>' + G.q.map(function (id, n) { return lig(id, n, 1); }).join('') + '</div></details><div class="imprime">' + G.q.map(function (id, n) { return lig(id, n, 1); }).join('') + '</div></section>');
  }

  /* ---------- bilan ---------- */
  function bilan() {
    var j = auj(), l = M.lundi(j), w = M.semaine(E, j), av = M.toileAvant(E, l), k = M.crans(E, C), m = av ? C.filter(function (c) { return k[c.id] > (av[c.id] || 0); }) : [], b = av ? C.filter(function (c) { return k[c.id] < (av[c.id] || 0); }) : [], et = M.eteintes(E).filter(function (e) { return E.err[e].fin >= l; }).length, nv = Object.keys(E.err).filter(function (e) { return E.err[e].nee >= l; }).length, q = 0; w.forEach(function (x) { var y = E.jours[x.d]; if (y) q += y.q || 0; });
    var P = [], T = C.filter(function (c) { return E.chap[c.id] && E.chap[c.id].proch <= j; }); if (T.length) P.push(['Dès maintenant', T.map(function (c) { return c.titre; }).join(', ')]); for (var i = 1; i <= 7; i++) { var d = M.plus(j, i), n = C.filter(function (c) { return E.chap[c.id] && E.chap[c.id].proch === d; }); if (n.length) P.push([M.ditLong(d), n.map(function (c) { return c.titre; }).join(', ')]); }
    var pre = E.bilans[M.lundi(M.plus(l, -1))];
    affiche('<div class="etroit"><p class="etiq">Semaine du ' + M.dit(l) + '</p><h1>Le bilan</h1>' + (pre && pre.change ? '<p class="petit">La semaine dernière, tu voulais changer : « ' + h(pre.change) + ' »</p>' : '') + '<section class="papier"><ul class="sujet">' + [['Jours travaillés', w.filter(function (x) { return x.fait; }).length + ' sur ' + M.objectif(E)], ['Questions répondues', q], ['Erreurs éteintes', et], ['Erreurs nouvelles', nv], ['Chapitres en hausse', m.map(function (c) { return c.axe; }).join(', ') || 'aucun'], ['Chapitres en baisse', b.map(function (c) { return c.axe; }).join(', ') || 'aucun']].map(function (x) { return '<li style="grid-template-columns:1fr auto"><div>' + x[0] + '</div><em style="color:var(--ink);white-space:normal;text-align:right">' + h(x[1]) + '</em></li>'; }).join('') + '</ul></section><section class="papier"><div class="tete"><h2>La semaine qui vient</h2></div>' + (P.length ? '<ul class="sujet">' + P.map(function (x) { return '<li style="grid-template-columns:150px 1fr"><b>' + x[0] + '</b><div>' + h(x[1]) + '</div></li>'; }).join('') + '</ul>' : '<p>Aucune révision prévue.</p>') + '</section><form id="f"><label class="champ">Une seule chose à changer la semaine prochaine<textarea class="main" id="ch" maxlength="240" style="max-width:none">' + h((E.bilans[l] || {}).change || '') + '</textarea></label><div class="actions"><button class="btn" type="submit">Garder ce bilan</button></div><p id="okb" class="petit" role="status"></p></form><p class="petit" style="margin-top:20px">Montre ce bilan à un proche chaque dimanche. Dix minutes suffisent.</p></div>');
    document.getElementById('f').addEventListener('submit', function (e) { e.preventDefault(); E.bilans[l] = { d: j, change: document.getElementById('ch').value.trim() }; garde(); document.getElementById('okb').textContent = 'Bilan gardé.'; });
  }

  /* ---------- réglages ---------- */
  function reglages() {
    affiche('<div class="etroit"><h1>Réglages</h1><form id="f"><label class="champ">Prénom<input type="text" id="prenom" maxlength="30" value="' + h(E.prenom) + '"></label><label class="champ">Date de la rentrée<small>À préciser quand ta fac l’annonce.</small><input type="date" id="cible" value="' + h(E.cible) + '"></label><label class="champ">Heure de fin<small>Après cette heure, l’app ne propose plus de travail. Vise huit heures de sommeil.</small><input type="time" id="fin" value="' + h(E.fin) + '"></label><fieldset><legend>Jours sans révision</legend>' + casesJours(E.libres) + '</fieldset><label class="champ">Jours de travail visés par semaine<select id="obj">' + [2, 3, 4, 5, 6].map(function (n) { return '<option' + (n === M.objectif(E) ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label><label class="champ">Barème des épreuves courtes<small>Il ne change pas tes révisions. Il varie d’une fac à l’autre. Regarde le règlement des examens de la tienne.</small><select id="bar"><option value="discordance">Par discordance : 1, puis 0,5, puis 0,2</option><option value="tout"' + (E.bareme === 'tout' ? ' selected' : '') + '>Tout ou rien</option></select></label><div class="actions"><button class="btn" type="submit">Enregistrer</button></div><p id="okr" class="petit" role="status"></p></form>' +
      '<section class="bloc"><h2>Tes données</h2><p>Tout est gardé dans ce navigateur, sur cet appareil. Fais une copie de temps en temps : si tu effaces les données du navigateur, tout disparaît.</p><div class="actions"><button class="btn trait" data-a="exporte">Enregistrer une copie</button><label class="btn trait" style="position:relative">Reprendre une copie<input type="file" id="imp" accept="application/json,.json" style="position:absolute;inset:0;opacity:0;cursor:pointer;width:100%"></label></div><p id="okd" class="petit" role="status"></p></section><section class="bloc"><h2>Comment l’app décide</h2><p><a href="#regles">Lire les règles de l’app</a></p>' + (E.test ? '' : '<p><button class="lien" data-a="test">Passer le test de départ</button></p>') + '<p><button class="lien" data-a="efface" style="color:var(--rouge)">Tout effacer et recommencer</button></p></section></div>');
    document.getElementById('f').addEventListener('submit', function (e) { e.preventDefault(); var g = function (i) { return document.getElementById(i).value; }; E.prenom = g('prenom').trim(); E.cible = g('cible') || E.cible; E.fin = g('fin') || E.fin; E.libres = lisJours(); var vise = +g('obj'); E.objectif = vise; E.bareme = g('bar'); garde(); document.getElementById('obj').value = M.objectif(E); document.getElementById('okr').textContent = 'Réglages enregistrés.' + (M.objectif(E) < vise ? ' Avec tes jours libres, l’objectif passe à ' + M.objectif(E) + ' jours.' : ''); }); limite(); importe();
  }
  function importe() {
    document.getElementById('imp').addEventListener('change', function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { var d; try { d = JSON.parse(r.result); } catch (x) { } if (!M.valide(d)) { document.getElementById('okd').textContent = 'Ce fichier n’est pas une copie lisible de l’app. Rien n’a été changé.'; return; } if (E.debut && !confirm('Remplacer tes données actuelles par cette copie ?')) { e.target.value = ''; return; } E = Object.assign(M.neuf(), d); E.debut = E.debut || auj(); garde(); va('jour'); }; r.readAsText(f); });
  }
  function regles() { affiche('<div class="etroit"><p class="etiq"><a href="#reglages">Réglages</a></p><h1>Comment l’app décide</h1><p>Les nombres ci-dessous sont des réglages de départ. On les changera si tes résultats montrent qu’il le faut.</p>' + [['Quand un chapitre revient', 'Le lendemain, puis 3, 7, 15 et 30 jours après le cours. À 80 % ou plus, on espace. De 50 à 79 %, on garde le même intervalle. En dessous de 50 %, il revient le lendemain.'], ['Ce que veut dire la toile', 'À reprendre : moins de 50 % au dernier passage. Fragile : de 50 à 79 %, ou un cours appris depuis moins d’une semaine. Solide : 80 % au moins une semaine après le cours, après deux jours sans revoir le chapitre. Niveau d’excellence : 90 % au moins un mois après, sur dix questions, après une semaine sans le revoir, avec au moins 80 % sur les questions au format concours. Un chapitre peut redescendre. Le test de départ s’arrête à « fragile ».'], ['Comment une erreur s’éteint', 'Deux réussites, deux jours différents, sans compter le jour de l’erreur, jamais au hasard. L’app la repose dès le lendemain, puis trois jours plus tard. Si tu la refais, elle se rallume.'], ['Ce que tu ne feras pas', 'Plus d’une séance par jour, ni plus de dix révisions. Le reste passe au lendemain, sans pénalité.'], ['Ce que l’app ne sait pas', 'Si tu réussirais n’importe quel sujet : chaque chapitre a ' + (C[0].q.length + C[0].m.length) + ' questions, dont dix gardées en réserve pour la révision du premier mois. Et ta place parmi les autres candidats. Pour ça, il y a les épreuves blanches du tutorat de ta fac.']].map(function (x) { return '<section class="bloc" style="margin-top:28px"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></section>'; }).join('') + '</div>'); }

  /* ---------- actions ---------- */
  var A = {
    sansTest: function () { debut(); va('jour'); }, test: lanceTest,
    seance: function () { var s = M.seance(E, C, auj()); if (s.blocs.length) lance(s.blocs, true); }, reprend: function () { va(E.encours ? 'travail' : 'jour'); },
    faibles: function () { if (aTravailler()) lance([{ t: 'faibles', n: 8, min: 8 }]); }, epreuve: function () { if (M.vus(E) >= 3) lance([{ t: 'epreuve', min: 12 }]); }, revise1: function (v) { var n = M.nbQuestions(E, v, auj()); lance([{ t: 'revision', id: v, n: n, min: n }]); }, cours1: function (v) { lance([{ t: 'cours', id: v, min: 12 }]); },
    choix: function (v) { var Q = E.encours.quiz, id = Q.ids[Q.k], x = I[id]; if (x.type === 'm') { var r = Q.rep[id] || [false, false, false, false, false]; r[+v] = !r[+v]; Q.rep[id] = r; } else Q.rep[id] = +v; garde(); ecranQuestion(); var b = page.querySelector('[data-a=choix][data-v="' + v + '"]'); if (b) b.focus({ preventScroll: true }); },
    valide: function (v) { var Q = E.encours.quiz, id = Q.ids[Q.k], x = I[id], r = Q.rep[id]; if (r == null || Q.etat === 'corrige' || (x.type === 'm' && !r.some(Boolean))) return; Q.sur = v; Q.cause = null; var p = M.points(x, r); Q.pts.push(p); if (x.type === 'm') Q.ptsM.push(p); Q.notees = M.repond(E, x, r, v, auj()); Q.etat = 'corrige'; garde(); ecranQuestion(); },
    cause: function (v, b) { var Q = E.encours.quiz; Q.cause = v; Q.notees.forEach(function (k) { if (E.err[k]) E.err[k].cause = v; }); garde(); [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); },
    suite: function () { var Q = E.encours.quiz; if (Q.k >= Q.ids.length - 1) return finQuiz(); Q.k++; Q.etat = 'pose'; garde(); ecranQuestion(); },
    testSuite: function (v) { var Q = E.encours.quiz; if (v !== 'ok') Q.rep[Q.ids[Q.k]] = v; if (Q.k >= Q.ids.length - 1) return finTest(); Q.k++; garde(); ecranQuestion(); },
    epSuite: function () { var Q = E.encours.quiz; if (Q.k >= Q.ids.length - 1) return rendCopie(); Q.k++; garde(); ecranQuestion(); }, epAvant: function () { E.encours.quiz.k--; garde(); ecranQuestion(); },
    mini: function (v) { E.encours.c.rep = +v; garde(); ecranCours(); },
    coursSuite: function () { var S = E.encours, k = S.c; if (k.e < chap(k.id).etapes.length - 1) { k.e++; k.rep = null; k.o = null; } else { S.c = null; quiz('cours', M.questionsCours(E, chap(k.id)), k.id); } garde(); travail(); },
    carteVoir: function () { var K = E.encours.k; K.txt = document.getElementById('txt').value.trim(); K.vu = true; garde(); ecranCarte(); },
    carteJuge: function (v) { var S = E.encours, K = S.k; if (carte(K.ids[K.i])) M.carteJugee(E, K.ids[K.i], v === 'oui', auj()); if (v === 'oui') K.su++; K.i++; K.vu = false; K.txt = ''; if (K.i >= K.ids.length) { S.bilanBloc = { t: 'cartes', su: K.su, n: K.ids.length }; note('Flashcards à compléter'); S.k = null; } garde(); travail(); },
    carteOte: function (v) { E.perso = E.perso.filter(function (k) { return k.id !== v; }); delete E.cartes[v]; garde(); nouvelleCarte(); },
    blocSuite: function () { var S = E.encours; if (!S) return va('jour'); S.bilanBloc = null; S.b++; if (S.b < S.blocs.length) ouvreBloc(); garde(); travail(); },
    pause: function () { var S = E.encours; if (S && S.quiz && S.quiz.but === 'epreuve') { if (!confirm('Abandonner cette épreuve ? Elle ne comptera pas.')) return; E.encours = E.encours && E.encours.attente || null; } else if (S && S.bilanBloc) { E.encours = E.encours && E.encours.attente || null; } garde(); va('jour'); },
    cache: function (v, b) { var s = b.parentNode.querySelector('.schema'), o = s.classList.toggle('cache'); b.setAttribute('aria-pressed', o); b.textContent = o ? 'Afficher les légendes' : 'Masquer les légendes pour réciter'; },
    imprime: function () { window.print(); },
    exporte: function () { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(E)], { type: 'application/json' })); a.download = 'lioris-copie-' + auj() + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); document.getElementById('okd').textContent = 'Copie enregistrée dans tes téléchargements.'; },
    efface: function () { if (!confirm('Tout effacer ? Ta progression, tes erreurs et tes cartes seront perdues.')) return; localStorage.removeItem(CLE); E = M.neuf(); va('jour'); }
  };
  rend();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { });
})();
