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

/* Mesure d'audience Google Analytics 4, uniquement après consentement.
   Événement guide : clic_amazon sur les boutons sortants Amazon. */
(function () {
  var GA_ID = 'G-S1N0SWLC1R';
  var KEY = 'lcc-consentement-mesure';
  var choice = null;
  try { choice = window.localStorage.getItem(KEY); } catch (e) {}

  function loadAnalytics() {
    if (window.__lccGaLoaded) return;
    window.__lccGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href]');
    if (!link) return;
    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    if (/(^|\.)amazon\./.test(url.hostname) && window.gtag) {
      window.gtag('event', 'clic_amazon', {
        link_url: url.href,
        page_path: window.location.pathname
      });
    }
  });

  if (choice === 'accepte') { loadAnalytics(); return; }
  if (choice === 'refuse') return;

  function showBanner() {
    var banner = document.createElement('div');
    banner.className = 'consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Consentement à la mesure d’audience');
    banner.innerHTML =
      '<p>Nous utilisons Google Analytics pour compter les visites et les clics vers Amazon, ' +
      'uniquement si vous acceptez. <a href="/confidentialite/">En savoir plus</a></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="btn ghost" data-choice="refuse">Refuser</button>' +
      '<button type="button" class="btn" data-choice="accepte">Accepter</button>' +
      '</div>';
    banner.addEventListener('click', function (event) {
      var btn = event.target.closest('button[data-choice]');
      if (!btn) return;
      try { window.localStorage.setItem(KEY, btn.dataset.choice); } catch (e) {}
      banner.remove();
      if (btn.dataset.choice === 'accepte') loadAnalytics();
    });
    document.body.appendChild(banner);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
