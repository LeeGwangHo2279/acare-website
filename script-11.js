document.addEventListener('DOMContentLoaded', function () {

  /* 모바일 메뉴 */
  var toggle = document.getElementById('h11Toggle');
  var mobileNav = document.getElementById('h11MobileNav');
  toggle.addEventListener('click', function () {
    var open = mobileNav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileNav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* 히어로 캐러셀 */
  var slides = document.querySelectorAll('.h11-slide');
  var dots = document.querySelectorAll('.h11-dot');
  var prevBtn = document.getElementById('h11Prev');
  var nextBtn = document.getElementById('h11Next');
  var current = 0;
  var timer = null;

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, 5000);
  }

  if (slides.length > 1) {
    startAuto();
    prevBtn.addEventListener('click', function () { goTo(current - 1); startAuto(); });
    nextBtn.addEventListener('click', function () { goTo(current + 1); startAuto(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); startAuto(); });
    });
  }

});
