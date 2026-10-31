document.addEventListener('DOMContentLoaded', function () {

  var container = document.getElementById('snapContainer');
  var sections = document.querySelectorAll('.snap-section');
  var dots = document.querySelectorAll('.dot');

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var idx = parseInt(dot.dataset.idx, 10);
      sections[idx].scrollIntoView({ behavior: 'smooth' });
    });
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = Array.prototype.indexOf.call(sections, entry.target);
          dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); });
        }
      });
    }, { root: container, threshold: 0.6 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* 오버레이 메뉴 */
  var menuBtn = document.getElementById('menuBtn');
  var overlay = document.getElementById('overlayMenu');
  var closeBtn = document.getElementById('overlayClose');

  menuBtn.addEventListener('click', function () { overlay.classList.add('is-open'); });
  closeBtn.addEventListener('click', function () { overlay.classList.remove('is-open'); });
  overlay.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { overlay.classList.remove('is-open'); });
  });

  /* 히어로 배경 슬라이드 */
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      current = (current + 1) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    }, 5000);
  }

});
