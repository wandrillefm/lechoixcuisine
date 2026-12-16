// LeChoixCuisine — menu mobile uniquement. Aucun tracker, aucune requête externe.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav-principale');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
