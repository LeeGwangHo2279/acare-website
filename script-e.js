document.addEventListener('DOMContentLoaded', function () {

  /* 모바일 메뉴 토글 */
  var toggle = document.getElementById('navEToggle');
  var mobileNav = document.getElementById('mobileNavE');

  toggle.addEventListener('click', function () {
    var isOpen = mobileNav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      mobileNav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* 섹션 번호 인디케이터 + 스크롤 reveal */
  var sections = document.querySelectorAll('.s-e[data-num]');
  var indexCurrent = document.getElementById('indexCurrent');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal-e').forEach(function (el) { revealObserver.observe(el); });

    var indexObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          indexCurrent.textContent = entry.target.dataset.num;
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(function (s) { indexObserver.observe(s); });
  } else {
    document.querySelectorAll('.reveal-e').forEach(function (el) { el.classList.add('is-visible'); });
  }

});
