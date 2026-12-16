// 다크모드
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

// body에 dark-mode 클래스를 붙였다 뗐다 함
function toggleTheme() {
    body.classList.toggle('dark-mode');

    // 버튼에는 누르면 바뀔 모드를 보여 줌
    if (body.classList.contains('dark-mode')) {
        themeBtn.textContent = '라이트모드';
    } else {
        themeBtn.textContent = '다크모드';
    }
}

themeBtn.addEventListener('click', function () {
    toggleTheme();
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
