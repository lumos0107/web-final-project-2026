// 섹션 등장 효과
AOS.init();

// 체험 현장 사진 슬라이더
const swiper = new Swiper('.swiper', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});