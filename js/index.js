// 스크롤하면 섹션이 올라오는 것, AOS랑 연결
AOS.init();

// 체험 현장 사진 슬라이더, Swiper랑 연결
// loop는 끝에서 처음으로 이어지는 것
// slidesPerView: 'auto'는 사진 너비를 CSS에서 정한 대로 쓰는 것 (style.css의 .swiper-slide랑 연결)
// centeredSlides는 지금 사진을 가운데에 놓는 것, 그래서 양옆 사진이 조금 보임
// spaceBetween은 사진 사이 간격 16px
// clickable은 아래 점을 눌러도 넘어가는 것
const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 16,
    pagination: { el: '.swiper-pagination', clickable: true },
});

// 사진 크게 보기, Lightbox2 라이브러리랑 연결
// index.html에서 data-lightbox 붙인 사진을 누르면 크게 보임
// wrapAround는 마지막 사진에서 처음으로 이어지는 것
// showImageNumberLabel은 "Image 1 of 5" 글자인데 false로 해서 안 보이게 함
lightbox.option({ wrapAround: true, showImageNumberLabel: false });

// 자주 묻는 질문, 누르면 열리고 다시 누르면 닫힘
const faqBtns = document.querySelectorAll('.faq-q');

faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        btn.classList.toggle('open');
    });
});
