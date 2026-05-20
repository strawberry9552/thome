//헤더 높이 반응하는 스크립트
$(function () {
  var $header = $("header");
  var $window = $(window);
  var pageOffsetTop = 10;

  $window.on("scroll", function () {
    //스크롤시
    var scrolled = $window.scrollTop() >= pageOffsetTop; //스크롤된 상태; true or false
    $header.toggleClass("down", scrolled); //클래스 토글
  });
});
