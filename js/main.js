// 2차 메뉴 호버
$(".gnb>li") .hover(function(){
    $(this) .find(".depth2") .stop() .fadeToggle();
});

/* 서치 인풋 */
$(".btn_search") .click(function(){
  $(".search") .fadeIn ();
});
$(".search_close") .click(function(){
  $(".search") .fadeOut ();
});

// 모바일 gnb
$(".btn_ham") .click(function(){
  $(".dim") .fadeIn ();
  $(".mgnb_wrap") .animate ({"right":"0"},800);

});
$(".mgnb_close") .click(function(){
  $(".dim") .fadeOut ();
  $(".mgnb_wrap") .animate ({"right":"-100%"});
});


// 비주얼 슬라이드

const visual_list = new Swiper (".visual_list",{
    effect: "fade",
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        type: "fraction",
      },
})

//브랜드 슬라이드

const brand_txt_list = new Swiper (".brand_txt_list",{
  effect: "fade",
  fadeEffect: {
  crossFade: true
  },
  autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
})

const brand_img_list = new Swiper (".brand_img_list",{
  effect: "fade",
  centeredSlides:true,
  pagination: {
        el: ".swiper-pagination",
        type: "bullets",
      },

})

brand_img_list.controller.control = brand_txt_list
brand_txt_list.controller.control = brand_img_list

//인포 슬라이드
const info_list = new Swiper (".info_list",{
  centeredSlides:true,
  slidesPerView:1,
  breakpoints: {
    750: {
      slidesPerView: 2,
    },
    1200: {
      slidesPerView: 3,
    },  
  },
  loop:true,
  autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
  navigation: {
    prevEl: ".info-prev",
    nextEl: ".info-next",
    },
})


//갤러리 아코디언 배치

$(".gallery ul li") .click (function(){
  $(this) .addClass("active") .siblings() .removeClass("active");

});

$(".gotop") .click (function(){
  $('html, body') .animate({
    scrollTop:0
  },800);
});