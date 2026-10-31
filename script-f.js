/*
  이 페이지의 제품/자료/회사소개 전환은 CSS 라디오 탭만으로 동작합니다.
  (JavaScript가 꺼져 있거나 오류가 나도 클릭·키보드 선택과 콘텐츠 표시는 정상 동작합니다.)
  아래 스크립트는 "선택한 탭이 모바일 가로 스크롤 영역 밖에 있을 때 자동으로 보여주는"
  편의 기능만 추가하는 보조 스크립트입니다.
*/
document.addEventListener('DOMContentLoaded', function () {

  var radios = document.querySelectorAll('.switch-f-radio');

  radios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      var label = document.querySelector('label[for="' + radio.id + '"]');
      if (label && typeof label.scrollIntoView === 'function') {
        label.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  });

});
