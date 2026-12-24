/* La toile des compétences, reprise de Lioris : un axe par chapitre, quatre crans nommés, sans chiffre.
   Pointillé : le point de départ. Trait plein : aujourd'hui. Point rouge : l'axe a progressé. */
(function (G) {
  'use strict';
  function h(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* crans : quatre noms pour les anneaux, si l'axe ne se lit pas en crans. Alors x.dit donne la lecture de l'axe et x.sous le petit texte d'un axe vide. */
  G.toile = function (axes, petit, crans) {
    /* axes : [{nom, avant: 0-4 ou null, k: 0-4, flou: bool}] */
    var cx = 200, cy = 226, Ra = 160, N = axes.length;
    function pt(i, v) { var a = -Math.PI / 2 + 2 * Math.PI * i / N; return [cx + Ra * v / 4 * Math.cos(a), cy + Ra * v / 4 * Math.sin(a)]; }
    function P(L) { return L.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
    function anneau(v) { var o = []; for (var i = 0; i < N; i++) o.push(pt(i, v)); return P(o); }
    var dit = axes.map(function (x) { return x.nom + ' : ' + (x.dit || M.CRANS[x.k]) + (x.flou ? ', à confirmer' : ''); }).join('. ');
    var s = '<svg class="t-svg t-toile" viewBox="0 0 400 446" role="img" aria-label="La toile. ' + h(dit) + '.">';
    [1, 2, 3].forEach(function (v) { s += '<polygon points="' + anneau(v) + '" fill="none" stroke="#D5DBEC" stroke-width="1.3"/>'; });
    s += '<polygon points="' + anneau(4) + '" fill="none" stroke="#B9C2DC" stroke-width="1.3" stroke-dasharray="2 5"/>';
    axes.forEach(function (x, i) {
      var e = pt(i, 4), serre = N > 10, gris = !x.k && !(serre && x.sous), seul = petit || serre, haut = e[1] < cy - 4, sommet = i === 0, bord = serre && Math.abs(e[0] - cx) > 4 && Math.abs(e[0] - cx) < 90;
      /* nom au-dessus des sommets du haut, en dessous de ceux du bas, sans sortir du cadre. Au-delà de dix axes (serre), pas de petit texte, et les noms voisins du haut et du bas s'écartent. */
      var lg = x.nom.length * 5.5, lx = Math.max(lg, Math.min(400 - lg, e[0])), ly = haut ? e[1] - (sommet ? (gris && !seul ? 46 : 34) : gris && !seul ? 28 : 13) : e[1] + 25;
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '" stroke="#D5DBEC" stroke-width="1.3"' + (gris ? ' stroke-dasharray="3 5"' : '') + '/>';
      s += '<text x="' + (bord ? e[0] + (e[0] < cx ? 7 : -7) : lx).toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (bord ? (e[0] < cx ? 'end' : 'start') : 'middle') + '" class="t-axe' + (gris ? ' gris' : '') + '">' + h(x.nom) + '</text>';
      if (gris && !seul) s += '<text x="' + Math.max(52, Math.min(348, lx)).toFixed(1) + '" y="' + (ly + 16).toFixed(1) + '" text-anchor="middle" class="t-sous">' + (crans ? x.sous || 'à venir' : 'pas encore vu') + '</text>';
    });
    function trace(L, plein) {
      if (!L.length) return '';
      var o = L.length > 1 ? '<polygon points="' + P(L) + '" fill="' + (plein ? 'rgba(35,67,214,.10)' : 'none') + '" stroke="' + (plein ? '#17203A' : '#7C86A4') + '" stroke-width="' + (plein ? 2.4 : 1.8) + '"' + (plein ? '' : ' stroke-dasharray="6 5"') + ' stroke-linejoin="round"/>' : '';
      return o;
    }
    var av = [], ap = [];
    axes.forEach(function (x, i) { if (x.avant) av.push(pt(i, x.avant)); if (x.k) ap.push(pt(i, x.k)); });
    s += trace(av, false) + trace(ap, true);
    axes.forEach(function (x, i) {
      if (!x.k) return; var c = pt(i, x.k), mieux = x.avant != null && x.k > x.avant;
      s += '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + (mieux ? 6.5 : 4.6) + '" fill="' + (x.flou ? '#FFFEF9' : mieux ? '#C8452F' : '#17203A') + '" stroke="' + (mieux ? '#C8452F' : '#17203A') + '" stroke-width="2"/>';
    });
    if (!petit) {
      /* les noms des crans, posés sur l'axe du haut, juste au-dessus de chaque ligne */
      (crans || ['', 'à reprendre', 'fragile', 'solide', 'niveau d’excellence']).forEach(function (nom, v) { if (!v) return; s += '<text x="' + cx + '" y="' + (pt(0, v)[1] - 10).toFixed(1) + '" text-anchor="middle" class="t-cran">' + nom + '</text>'; });
    }
    return s + '</svg>';
  };
  /* Courbe des épreuves : notes sur 20, dans l'ordre. */
  G.courbe = function (L, quoi) {
    var W = 400, H = 210, g = 32, b = 34, n = L.length, X = function (i) { return n < 2 ? W / 2 : g + 16 + (W - g - 50) * i / (n - 1); }, Y = function (v) { return 14 + (H - 14 - b) * (1 - v / 20); };
    var s = '<svg class="t-svg t-courbe" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Notes des ' + (quoi || 'épreuves courtes') + ' : ' + h(L.map(function (x) { return M.dit(x.d) + ', ' + x.note.toFixed(1).replace('.', ',') + ' sur 20'; }).join(' ; ')) + '">';
    [0, 10, 20].forEach(function (v) { s += '<line x1="' + g + '" x2="' + W + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#D5DBEC"/><text x="' + (g - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" class="t-sous">' + v + '</text>'; });
    if (n > 1) s += '<polyline fill="none" stroke="#17203A" stroke-width="2.2" stroke-linejoin="round" points="' + L.map(function (x, i) { return X(i).toFixed(1) + ',' + Y(x.note).toFixed(1); }).join(' ') + '"/>';
    L.forEach(function (x, i) { var d = i === n - 1; s += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(x.note).toFixed(1) + '" r="' + (d ? 6 : 4) + '" fill="' + (d ? '#C8452F' : '#17203A') + '"/>'; if (d || i === 0) s += '<text x="' + X(i).toFixed(1) + '" y="' + (Y(x.note) + (x.note > 16 ? 22 : -12)).toFixed(1) + '" text-anchor="middle" class="t-axe">' + x.note.toFixed(1).replace('.', ',') + '</text><text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" class="t-sous">' + M.dit(x.d) + '</text>'; });
    return s + '</svg>';
  };
})(window);
