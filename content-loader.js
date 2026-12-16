// Applica i contenuti editabili da content.json (modificabile dal pannello /admin).
// Se content.json non si carica, il sito resta con i testi incorporati in index.html.
(function () {
  fetch('content.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (c) {
      if (!c) return;
      // Hero
      var role = document.querySelector('.hero-role');
      if (role && c.hero) {
        role.innerHTML = '';
        role.appendChild(document.createTextNode((c.hero.sottotitolo || '') + ' '));
        var sp = document.createElement('span');
        sp.className = 'serif-i';
        sp.textContent = c.hero.parolaInEvidenza || '';
        role.appendChild(sp);
      }
      var cta = document.querySelector('.hero-cta .btn');
      if (cta && c.hero && c.hero.pulsante) cta.textContent = c.hero.pulsante;
      // Contatti: aggiorna href e testo visibile
      if (c.contatti) {
        document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
          a.href = 'mailto:' + c.contatti.email;
          var val = a.querySelector('.val');
          if (val && val.textContent.indexOf('@') > -1) {
            val.childNodes.forEach(function (n) {
              if (n.nodeType === 3 && n.textContent.indexOf('@') > -1) n.textContent = c.contatti.email + ' ';
            });
          }
        });
        document.querySelectorAll('a[href^="tel:"], a[href*="wa.me/"]').forEach(function (a) {
          a.href = 'https://wa.me/' + c.contatti.telefono.replace(/\D/g, '');
          var val = a.querySelector('.val');
          if (val && /\d/.test(val.textContent)) {
            val.childNodes.forEach(function (n) {
              if (n.nodeType === 3 && /\d/.test(n.textContent)) n.textContent = c.contatti.telefono + ' ';
            });
          }
        });
        document.querySelectorAll('a[href*="linkedin.com"]').forEach(function (a) { a.href = c.contatti.linkedin; });
        document.querySelectorAll('a[href*="instagram.com/_filooo99_"]').forEach(function (a) { a.href = c.contatti.instagram; });
      }
      // Link reel: sostituisce per posizione tra i reel noti (stesso ordine di content.json)
      // Solo se l'URL e' cambiato rispetto a quello incorporato: mappa vecchio->nuovo non
      // disponibile, quindi si aggiorna per titolo visibile quando presente.
      if (Array.isArray(c.linkReel)) {
        var byTitle = {};
        c.linkReel.forEach(function (r) { byTitle[r.titolo] = r.url; });
        document.querySelectorAll('a[href*="instagram.com/reel/"]').forEach(function (a) {
          var t = a.querySelector('b');
          if (t && byTitle[t.textContent.trim()]) a.href = byTitle[t.textContent.trim()];
        });
        document.querySelectorAll('.rcard[data-url]').forEach(function (card) {
          var t = card.querySelector('.ttl');
          if (t && byTitle[t.textContent.trim()]) card.dataset.url = byTitle[t.textContent.trim()];
        });
      }
      // Descrizioni case study: applica solo se il testo differisce da quello incorporato
      if (Array.isArray(c.descrizioniCaseStudy)) {
        var byClient = {};
        c.descrizioniCaseStudy.forEach(function (d) { byClient[d.cliente] = d.testo; });
        document.querySelectorAll('.case').forEach(function (art) {
          var h = art.querySelector('h3');
          var p = art.querySelector('p.body');
          if (!h || !p) return;
          var nuovo = byClient[h.textContent.trim()];
          if (nuovo && nuovo.trim() !== p.textContent.trim()) p.textContent = nuovo;
        });
      }
    })
    .catch(function () { /* testi incorporati */ });
})();
