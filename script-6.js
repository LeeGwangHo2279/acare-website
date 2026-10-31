document.addEventListener('DOMContentLoaded', function () {

  var mobileToggle = document.getElementById('mobileToggle6');
  var mobileNav = document.getElementById('mobileNav6');

  mobileToggle.addEventListener('click', function () {
    mobileToggle.classList.toggle('is-open');
    mobileNav.classList.toggle('is-open');
  });

  var depth1Buttons = document.querySelectorAll('.mobile-depth1-6');
  depth1Buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var submenu = btn.nextElementSibling;
      var isOpen = btn.classList.contains('is-open');

      depth1Buttons.forEach(function (other) {
        other.classList.remove('is-open');
        other.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        btn.classList.add('is-open');
        submenu.style.maxHeight = submenu.scrollHeight + 'px';
      }
    });
  });

  var revealEls = document.querySelectorAll('.reveal-6');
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

});
