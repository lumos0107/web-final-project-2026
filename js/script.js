// 다크모드
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

themeBtn.addEventListener('click', function () {
    body.classList.toggle('dark-mode');

    // 버튼에는 누르면 바뀔 모드를 보여 줌
    if (body.classList.contains('dark-mode')) {
        themeBtn.textContent = '라이트모드';
    } else {
        themeBtn.textContent = '다크모드';
    }
});

// 햄버거 메뉴
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');
const gnbLinks = document.querySelectorAll('.gnb a');

menuBtn.addEventListener('click', function () {
    gnb.classList.toggle('open');
});

// 메뉴를 고르면 메뉴 닫기
gnbLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        gnb.classList.remove('open');
    });
});