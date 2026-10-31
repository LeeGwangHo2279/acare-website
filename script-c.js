document.addEventListener('DOMContentLoaded', function () {

  var drawer = document.getElementById('drawer');
  var dim = document.getElementById('drawerDim');
  var openBtn = document.getElementById('drawerToggle');
  var closeBtn = document.getElementById('drawerClose');

  function openDrawer() { drawer.classList.add('is-open'); dim.classList.add('is-open'); }
  function closeDrawer() { drawer.classList.remove('is-open'); dim.classList.remove('is-open'); }

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  dim.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    var current = 0;
    setInterval(function () {
      current = (current + 1) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    }, 5000);
  }

});
