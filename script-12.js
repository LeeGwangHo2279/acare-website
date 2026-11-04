document.addEventListener('DOMContentLoaded', function () {

  /* 모바일 메뉴 */
  var toggle = document.getElementById('h12Toggle');
  var mobileNav = document.getElementById('h12MobileNav');
  toggle.addEventListener('click', function () {
    mobileNav.classList.toggle('is-open');
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mobileNav.classList.remove('is-open'); });
  });

  /* 표지 전환 */
  var mainEl = document.getElementById('h12Main');
  var screens = Array.prototype.slice.call(document.querySelectorAll('.h12-screen'));
  var sideLinks = Array.prototype.slice.call(document.querySelectorAll('.h12-side-link'));
  var current = 0;
  var locked = false;

  function isDesktopMode() {
    return window.matchMedia('(min-width: 861px)').matches;
  }

  function goTo(i) {
    var next = Math.max(0, Math.min(screens.length - 1, i));
    if (next === current) { return; }
    current = next;
    screens.forEach(function (s, idx) { s.classList.toggle('is-active', idx === current); });
    sideLinks.forEach(function (l, idx) { l.classList.toggle('is-active', idx === current); });
  }

  sideLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      goTo(parseInt(link.dataset.idx, 10));
    });
  });

  /* 휠 스크롤로 표지 전환 (데스크톱 전용, 내부 스크롤 영역은 우선 그대로 둠) */
  mainEl.addEventListener('wheel', function (e) {
    if (!isDesktopMode()) { return; }

    var scrollable = e.target.closest ? e.target.closest('.h12-about-scroll') : null;
    if (scrollable) {
      var atTop = scrollable.scrollTop <= 0;
      var atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1;
      if (e.deltaY > 0 && !atBottom) { return; }
      if (e.deltaY < 0 && !atTop) { return; }
    }

    if (Math.abs(e.deltaY) < 10) { return; }
    e.preventDefault();
    if (locked) { return; }
    locked = true;
    goTo(current + (e.deltaY > 0 ? 1 : -1));
    setTimeout(function () { locked = false; }, 700);
  }, { passive: false });

  /* 키보드로도 표지 전환 */
  window.addEventListener('keydown', function (e) {
    if (!isDesktopMode()) { return; }
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(current - 1); }
  });

});
