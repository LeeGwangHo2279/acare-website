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

  function lockFor(ms) {
    locked = true;
    setTimeout(function () { locked = false; }, ms);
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

  /* 내부 스크롤 영역(회사소개/자료실)이 끝까지 스크롤됐는지 판단 */
  function blockedByInnerScroll(target, deltaY) {
    var scrollable = target.closest ? target.closest('.h12-about-scroll') : null;
    if (!scrollable) { return false; }
    var atTop = scrollable.scrollTop <= 0;
    var atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1;
    if (deltaY > 0 && !atBottom) { return true; }
    if (deltaY < 0 && !atTop) { return true; }
    return false;
  }

  /* 휠 스크롤로 표지 전환 (PC/트랙패드) */
  mainEl.addEventListener('wheel', function (e) {
    if (blockedByInnerScroll(e.target, e.deltaY)) { return; }
    if (Math.abs(e.deltaY) < 10) { return; }
    e.preventDefault();
    if (locked) { return; }
    goTo(current + (e.deltaY > 0 ? 1 : -1));
    lockFor(700);
  }, { passive: false });

  /* 키보드로도 표지 전환 */
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(current - 1); }
  });

  /* 터치 스와이프로 표지 전환 (모바일) */
  var touchStartY = 0;
  mainEl.addEventListener('touchstart', function (e) {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  mainEl.addEventListener('touchend', function (e) {
    var deltaY = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(deltaY) < 40) { return; }
    if (blockedByInnerScroll(e.target, deltaY)) { return; }
    if (locked) { return; }
    goTo(current + (deltaY > 0 ? 1 : -1));
    lockFor(500);
  }, { passive: true });

});
