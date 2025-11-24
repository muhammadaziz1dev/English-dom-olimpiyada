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


const bar = document.querySelector('.bar');
const navList = document.querySelector('.nav-list');
const links = document.querySelectorAll('.nav-link');

bar.addEventListener('click', () => {
  bar.classList.toggle('active');
  navList.classList.toggle('active');
});

links.forEach(link => {
  link.addEventListener('click', () => {
    bar.classList.remove('active');
    navList.classList.remove('active');
  });
});