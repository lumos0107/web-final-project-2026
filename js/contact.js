// 희망 날짜 달력 (Flatpickr): #date 칸을 누르면 달력이 열림
// locale: 'ko'는 한국어, minDate: 'today'는 오늘보다 지난 날짜를 못 고르게
flatpickr('#date', { locale: 'ko', minDate: 'today' });

// 문의 폼에서 쓰는 요소들
const nameInput = document.querySelector('#name');
const phoneInput = document.querySelector('#phone');
const dateInput = document.querySelector('#date');
const messageInput = document.querySelector('#message');
const nameField = document.querySelector('#name-field');
const phoneField = document.querySelector('#phone-field');
const emailField = document.querySelector('#email-field');
const dateField = document.querySelector('#date-field');
const messageField = document.querySelector('#message-field');
const submitBtn = document.querySelector('.submit-btn');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close');
const modalName = document.querySelector('.modal-name');
const modalDate = document.querySelector('.modal-date');
const modalProgram = document.querySelector('.modal-program');

// 체험 종류: 하나만 골라지게, 모든 버튼에서 selected를 뺀 다음 누른 버튼에만 붙임
const programBtns = document.querySelectorAll('.program-btn');

programBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        programBtns.forEach(function (item) {
            item.classList.remove('selected');
        });
        btn.classList.add('selected');
        // 고른 체험 이름은 모달에 보여 줄 글자로 넣어 둠
        modalProgram.textContent = btn.value;
    });
});

// 희망 시간: 체험 종류와 같은 방법으로 하나만 고르기
const timeBtns = document.querySelectorAll('.time-btn');

timeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        timeBtns.forEach(function (item) {
            item.classList.remove('selected');
        });
        btn.classList.add('selected');
    });
});

// 보내기: 필수 칸 검사
submitBtn.addEventListener('click', function () {
    // 하나라도 틀리면 false가 됨
    let isOk = true;

    // 이름: 비어 있으면 에러
    if (nameInput.value === '') {
        nameField.classList.add('error');
        isOk = false;
    } else {
        nameField.classList.remove('error');
    }

    // 연락처: 비어 있으면 에러
    if (phoneInput.value === '') {
        phoneField.classList.add('error');
        isOk = false;
    } else {
        phoneField.classList.remove('error');
    }

    // 이메일: type="email"이라 비었거나 형식이 틀리면 :invalid 상태가 됨
    if (document.querySelector('#email:invalid') !== null) {
        emailField.classList.add('error');
        isOk = false;
    } else {
        emailField.classList.remove('error');
    }

    // 희망 날짜: 비어 있으면 에러
    if (dateInput.value === '') {
        dateField.classList.add('error');
        isOk = false;
    } else {
        dateField.classList.remove('error');
    }

    // 문의 내용: 비어 있으면 에러
    if (messageInput.value === '') {
        messageField.classList.add('error');
        isOk = false;
    } else {
        messageField.classList.remove('error');
    }

    // 모두 통과하면 이름과 날짜를 모달에 넣고 열기
    if (isOk) {
        modalName.textContent = nameInput.value;
        modalDate.textContent = dateInput.value;
        modal.classList.add('open');
    }
});

// 닫기 버튼을 누르면 모달 닫기
closeBtn.addEventListener('click', function () {
    modal.classList.remove('open');
});
