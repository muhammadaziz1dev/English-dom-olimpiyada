var swiper = new Swiper(".mySwiper", {
  loop: true, // cheksiz aylansin

  autoplay: {
    delay: 3000,              // 3 sekundda almashsin
    disableOnInteraction: false, // qo'lda aylantirgandan keyin ham davom etadi
  },

  scrollbar: {
    el: ".swiper-scrollbar",
    hide: true,
  },
});
