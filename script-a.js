document.addEventListener('DOMContentLoaded', function () {

  /* 사이드바 모바일 드로어 */
  var sidebar = document.getElementById('sidebar');
  var toggle = document.getElementById('sidebarToggle');
  var dim = document.getElementById('sidebarDim');

  function closeSidebar() {
    sidebar.classList.remove('is-open');
    dim.classList.remove('is-open');
    toggle.classList.remove('is-open');
  }
  toggle.addEventListener('click', function () {
    var open = sidebar.classList.toggle('is-open');
    dim.classList.toggle('is-open', open);
    toggle.classList.toggle('is-open', open);
  });
  dim.addEventListener('click', closeSidebar);
  sidebar.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeSidebar);
  });

  /* 전체메뉴 아코디언 */
  document.querySelectorAll('.sidebar-group-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.parentElement;
      var list = group.querySelector('.sidebar-group-list');
      var isOpen = group.classList.contains('is-open');

      document.querySelectorAll('.sidebar-group').forEach(function (g) {
        g.classList.remove('is-open');
        g.querySelector('.sidebar-group-list').style.maxHeight = null;
      });

      if (!isOpen) {
        group.classList.add('is-open');
        list.style.maxHeight = list.scrollHeight + 'px';
      }
    });
  });

  /* 스크롤스파이: 현재 보이는 패널에 맞춰 사이드 링크 하이라이트 */
  var spyLinks = document.querySelectorAll('.spy-link');
  var panels = document.querySelectorAll('.panel[id]');

  if ('IntersectionObserver' in window) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.dataset.spy === entry.target.id);
          });
        }
      });
    }, { threshold: 0.5 });

    panels.forEach(function (panel) { spyObserver.observe(panel); });
  }

  /* 히어로(개요) 배경 슬라이드 */
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      current = (current + 1) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    }, 5000);
  }

});
