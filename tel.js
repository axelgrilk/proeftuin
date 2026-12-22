// Anonieme telling zonder cookies (GoatCounter). ?test=1 telt onder "test-" en telt dus niet mee.
(function () {
  var s = document.currentScript, slug = s.dataset.slug, teller = s.dataset.teller;
  var bronnen = s.dataset.bronnen.split(',');
  var q = new URLSearchParams(location.search);
  var voor = q.get('test') === '1' ? 'test-' : '';
  var bron = bronnen.indexOf(q.get('bron')) > -1 ? q.get('bron') : null;
  var rij = [];
  function stuur(pad) { window.goatcounter.count({ path: pad, title: slug, event: true }); }
  function tel(wat) {
    var paden = [voor + wat + '-' + slug];
    if (bron && (wat === 'bezoek' || wat === 'klik')) paden.push(voor + 'bron-' + slug + '-' + bron + '-' + wat);
    paden.forEach(function (p) { if (window.goatcounter && window.goatcounter.count) stuur(p); else rij.push(p); });
  }
  window.goatcounter = { no_onload: true, endpoint: teller + '/count' };
  var g = document.createElement('script');
  g.async = true; g.src = 'https://gc.zgo.at/count.js';
  g.onload = function () { rij.splice(0).forEach(stuur); };
  document.head.appendChild(g);
  tel('bezoek');
  document.addEventListener('click', function (e) {
    var koop = e.target.closest('[data-koop]');
    if (koop) {
      tel('klik');
      var blok = koop.closest('[data-prijsblok]');
      var na = blok.querySelector('[data-na]');
      koop.hidden = true; na.hidden = false; na.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('#examen, #oefen')) tel('gratis');
  });
  // Houd ?bron en ?test vast als iemand doorklikt naar de oefenvragen.
  document.addEventListener('DOMContentLoaded', function () {
    if (!location.search) return;
    document.querySelectorAll('a[data-mee]').forEach(function (a) { a.href += location.search; });
  });
})();
