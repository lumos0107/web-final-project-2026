// 희망 날짜 달력, Flatpickr 라이브러리랑 연결
// #date 칸을 누르면 달력이 열리고, 고른 날짜가 칸에 들어감
// locale: 'ko'는 달력이 한국어로 나오는 것 (contact.html에 ko.js도 연결해야 됨)
// minDate: 'today'는 오늘보다 지난 날짜를 못 고르게 하는 것
flatpickr('#date', { locale: 'ko', minDate: 'today' });

// 문의 폼에서 쓰는 것들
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

// 체험 종류, 전부 selected를 빼고 누른 버튼에만 붙임
const programBtns = document.querySelectorAll('.program-btn');

programBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        programBtns.forEach(function (item) {
            item.classList.remove('selected');
        });
        btn.classList.add('selected');
        modalProgram.textContent = btn.value;
    });
});

// 희망 시간, 체험 종류랑 같은 방법으로 함
const timeBtns = document.querySelectorAll('.time-btn');

timeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        timeBtns.forEach(function (item) {
            item.classList.remove('selected');
        });
        btn.classList.add('selected');
    });
});

// 보내기 누르면 빈 칸 검사함
submitBtn.addEventListener('click', function () {
    // 하나라도 틀리면 false로 바뀜
    let isOk = true;

    // 이름
    if (nameInput.value === '') {
        nameField.classList.add('error');
        isOk = false;
    } else {
        nameField.classList.remove('error');
    }

    // 연락처
    if (phoneInput.value === '') {
        phoneField.classList.add('error');
        isOk = false;
    } else {
        phoneField.classList.remove('error');
    }

    // 이메일
    // type="email"이 형식을 이미 검사해 줘서, 따로 안 만들고 그 결과를 가져다 쓴 것
    // 비어 있으면 required 때문에, 형식이 틀리면 type="email" 때문에 브라우저가 :invalid 상태로 봄
    // 그래서 #email:invalid가 찾아지면 에러, 맞게 적으면 못 찾아서 null이 됨
    if (document.querySelector('#email:invalid') !== null) {
        emailField.classList.add('error');
        isOk = false;
    } else {
        emailField.classList.remove('error');
    }

    // 희망 날짜
    if (dateInput.value === '') {
        dateField.classList.add('error');
        isOk = false;
    } else {
        dateField.classList.remove('error');
    }

    // 문의 내용
    if (messageInput.value === '') {
        messageField.classList.add('error');
        isOk = false;
    } else {
        messageField.classList.remove('error');
    }

    // 다 맞으면 모달이 열림
    if (isOk) {
        modalName.textContent = nameInput.value;
        modalDate.textContent = dateInput.value;
        modal.classList.add('open');
    }
});

// 닫기 누르면 모달 닫힘
closeBtn.addEventListener('click', function () {
    modal.classList.remove('open');
});
