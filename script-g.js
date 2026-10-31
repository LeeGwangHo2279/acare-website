document.addEventListener('DOMContentLoaded', function () {

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 스크롤 등장(reveal) */
  var revealEls = document.querySelectorAll('.reveal-g');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* 레이어 패럴랙스 — prefers-reduced-motion이면 아예 적용하지 않음 */
  if (reduceMotion) { return; }

  var layers = Array.prototype.slice.call(document.querySelectorAll('[data-speed]'));
  if (!layers.length) { return; }

  var ticking = false;

  function updateLayers() {
    var viewportCenter = window.innerHeight / 2;
    layers.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var center = rect.top + rect.height / 2;
      var delta = viewportCenter - center;
      var speed = parseFloat(el.dataset.speed) || 1;
      var translate = delta * (speed - 1) * 0.3;
      el.style.transform = 'translateY(' + translate.toFixed(1) + 'px)';
    });
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateLayers);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  updateLayers();

});
