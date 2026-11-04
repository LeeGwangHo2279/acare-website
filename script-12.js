document.addEventListener('DOMContentLoaded', function () {

  var toggle = document.getElementById('h12Toggle');
  var mobileNav = document.getElementById('h12MobileNav');
  toggle.addEventListener('click', function () {
    mobileNav.classList.toggle('is-open');
  });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mobileNav.classList.remove('is-open'); });
  });

  var sideLinks = document.querySelectorAll('.h12-side-link');
  var targets = Array.prototype.map.call(sideLinks, function (link) {
    return document.getElementById(link.dataset.target);
  });

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var idx = targets.indexOf(entry.target);
          sideLinks.forEach(function (l, i) { l.classList.toggle('is-active', i === idx); });
        }
      });
    }, { threshold: 0.5 });
    targets.forEach(function (t) { if (t) { observer.observe(t); } });
  }

});
