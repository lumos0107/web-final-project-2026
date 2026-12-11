// 문의 폼 검사와 성공 모달
const nameInput = document.querySelector('#name');
const messageInput = document.querySelector('#message');
const nameField = document.querySelector('#name-field');
const emailField = document.querySelector('#email-field');
const messageField = document.querySelector('#message-field');
const submitBtn = document.querySelector('.submit-btn');
const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close');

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

    // 이메일: type="email"이라 비었거나 형식이 틀리면 :invalid 상태가 됨
    if (document.querySelector('#email:invalid') !== null) {
        emailField.classList.add('error');
        isOk = false;
    } else {
        emailField.classList.remove('error');
    }

    // 문의 내용: 비어 있으면 에러
    if (messageInput.value === '') {
        messageField.classList.add('error');
        isOk = false;
    } else {
        messageField.classList.remove('error');
    }

    // 모두 통과하면 성공 모달 열기
    if (isOk) {
        modal.classList.add('open');
    }
});

// 닫기 버튼을 누르면 모달 닫기
closeBtn.addEventListener('click', function () {
    modal.classList.remove('open');
});