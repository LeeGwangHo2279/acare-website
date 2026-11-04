document.addEventListener('DOMContentLoaded', function () {

  /* 모바일 메뉴 */
  var toggle = document.getElementById('h13Toggle');
  var mobileNav = document.getElementById('h13MobileNav');
  toggle.addEventListener('click', function () { mobileNav.classList.toggle('is-open'); });
  mobileNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { mobileNav.classList.remove('is-open'); });
  });

  /* 히어로 슬라이드 (자동 + 수동) */
  var heroSlides = document.querySelectorAll('.h13-hero-slide');
  var heroCur = document.getElementById('h13HeroCur');
  var heroIdx = 0;
  var heroTimer = null;

  function goHero(i) {
    heroIdx = (i + heroSlides.length) % heroSlides.length;
    heroSlides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === heroIdx); });
    heroCur.textContent = String(heroIdx + 1).padStart(2, '0');
  }
  function startHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(function () { goHero(heroIdx + 1); }, 5000);
  }
  document.getElementById('h13HeroPrev').addEventListener('click', function () { goHero(heroIdx - 1); startHeroAuto(); });
  document.getElementById('h13HeroNext').addEventListener('click', function () { goHero(heroIdx + 1); startHeroAuto(); });
  if (heroSlides.length > 1) { startHeroAuto(); }

  /* 제품 하나씩 보기 */
  var products = [
    { img: 'images/product-thumb-1.png?v=2', alt: '산업용 탈취기', name: '산업용 탈취기', detail: '컴팩트 일체형 설계 / 충진물 없는 내부구조', link: 'product-orderbreak.html' },
    { img: 'images/product-thumb-2.png', alt: '친환경 바이오케미칼', name: '친환경 바이오케미칼', detail: '100% 천연 식물성 추출물 / 산업용 · 생활용 악취 저감 솔루션', link: 'product-biochemical.html' },
    { img: 'images/product-thumb-3.png', alt: '안전한 에어프레셔', name: '안전한 에어프레셔', detail: '다중이용시설 맞춤 공기 공급 장치', link: 'product-airpressure.html' },
    { img: 'images/product-thumb-4.png', alt: '용존포기기', name: '용존포기기', detail: '외부공급 산기시설이 없는 자흡식 공기공급장치', link: 'product-diffuser.html' }
  ];
  var prodIdx = 0;
  var prodImg = document.getElementById('h13ProductImg');
  var prodCur = document.getElementById('h13ProductCur');
  var prodName = document.getElementById('h13ProductName');
  var prodDetail = document.getElementById('h13ProductDetail');
  var prodLink = document.getElementById('h13ProductLink');

  function renderProduct(i) {
    prodIdx = (i + products.length) % products.length;
    var p = products[prodIdx];
    prodImg.src = p.img;
    prodImg.alt = p.alt;
    prodCur.textContent = String(prodIdx + 1).padStart(2, '0');
    prodName.textContent = p.name;
    prodDetail.textContent = p.detail;
    prodLink.href = p.link;
  }
  document.getElementById('h13ProdPrev').addEventListener('click', function () { renderProduct(prodIdx - 1); });
  document.getElementById('h13ProdNext').addEventListener('click', function () { renderProduct(prodIdx + 1); });

  /* 우아한 스크롤 리빌 */
  var revealEls = document.querySelectorAll('.reveal-13');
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
