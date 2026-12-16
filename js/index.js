// 섹션 등장 효과
AOS.init();

// 체험 현장 사진 슬라이더 (Swiper): 지금 보는 사진은 가운데, 양옆에 앞뒤 사진이 조금 보이게
// loop: 끝에서 처음으로 이어짐
// slidesPerView: 'auto'는 사진 너비를 CSS에서 정한 대로 씀
// centeredSlides: 지금 사진을 가운데에 놓음
// spaceBetween: 사진 사이 간격(px)
// pagination: 아래 점 표시, clickable은 점을 눌러도 넘어가게
const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 'auto',
    centeredSlides: true,
    spaceBetween: 16,
    pagination: { el: '.swiper-pagination', clickable: true },
});

// 사진 크게 보기 (Lightbox2): HTML에 data-lightbox를 붙인 사진을 누르면 크게 열림
// wrapAround: 마지막 사진에서 처음으로 이어짐
// showImageNumberLabel: "Image 1 of 5" 글자는 슬라이더 순서와 달라서 숨김
lightbox.option({ wrapAround: true, showImageNumberLabel: false });

// 자주 묻는 질문: 질문을 누르면 open 클래스를 붙였다 뗐다 함 (CSS에서 바로 뒤의 답을 보여 줌)
const faqBtns = document.querySelectorAll('.faq-q');

faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        btn.classList.toggle('open');
    });
});
