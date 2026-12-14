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

// 자주 묻는 질문: 질문을 누르면 open 클래스를 붙였다 뗐다 함 (CSS에서 바로 뒤의 답을 보여 줌)
const faqBtns = document.querySelectorAll('.faq-q');

faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        btn.classList.toggle('open');
    });
});