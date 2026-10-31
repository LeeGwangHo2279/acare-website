document.addEventListener('DOMContentLoaded', function () {

  /* 드로어 */
  var drawer = document.getElementById('drawerD');
  var dim = document.getElementById('drawerDimD');
  var openBtn = document.getElementById('drawerToggleD');
  var closeBtn = document.getElementById('drawerCloseD');

  function openDrawer() { drawer.classList.add('is-open'); dim.classList.add('is-open'); }
  function closeDrawer() { drawer.classList.remove('is-open'); dim.classList.remove('is-open'); }
  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  dim.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

  /* 히어로 배경 슬라이드 */
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      current = (current + 1) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    }, 5000);
  }

  /* 가로 스크롤 스토리 트랙 */
  var track = document.getElementById('storyTrack');
  var progressBar = document.getElementById('storyProgressBar');
  var prevBtn = document.getElementById('storyPrev');
  var nextBtn = document.getElementById('storyNext');
  var slideWidth = function () { return track.clientWidth; };

  function isHorizontalMode() {
    return window.getComputedStyle(track).flexDirection === 'row';
  }

  function updateProgress() {
    var max = track.scrollWidth - track.clientWidth;
    var ratio = max > 0 ? (track.scrollLeft / max) * 100 : 0;
    progressBar.style.width = ratio + '%';
  }

  track.addEventListener('scroll', updateProgress);
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* 마우스 휠(세로 스크롤)을 가로 스크롤로 변환 - 데스크톱 전용 */
  track.addEventListener('wheel', function (e) {
    if (!isHorizontalMode()) { return; }
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      track.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  prevBtn.addEventListener('click', function () {
    track.scrollBy({ left: -slideWidth(), behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', function () {
    track.scrollBy({ left: slideWidth(), behavior: 'smooth' });
  });

});
