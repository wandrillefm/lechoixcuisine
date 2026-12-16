// LeChoixCuisine — menu mobile, transitions sobres, aucun tracker.
(function () {
  document.documentElement.classList.add('js');

  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav-principale');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Apparition douce des cartes et blocs quand ils entrent dans l'écran.
  var items = document.querySelectorAll('.shop-card, .product, .featured-card, .card, .criteria-list article');
  if ('IntersectionObserver' in window && items.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    items.forEach(function (item) {
      item.classList.add('reveal');
      observer.observe(item);
    });
  }

  // Petit fondu de sortie avant un changement de page interne.
  // Les navigateurs compatibles utilisent aussi les View Transitions CSS.
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;

    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;

    event.preventDefault();
    document.body.classList.add('page-leaving');
    window.setTimeout(function () { window.location.href = url.href; }, 160);
  });
})();
