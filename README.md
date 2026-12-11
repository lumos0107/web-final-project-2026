# 기획서

## 1. 주제 · 브랜드명 · 타깃

- 주제: 브랜드 소개 (로컬 브랜드)
- 브랜드명: 금자삼춘네 귤밭 (가상 브랜드)
- 타깃: 제주로 여행 온 가족 (아이와 같이 할 체험을 찾는 사람)

금자삼춘네 귤밭은 제주 서귀포에서 3대째 귤 농사를 짓는 작은 농장으로 정했습니다.
제주에서는 남녀 상관없이 동네 어른을 '삼춘'이라고 부르는데, 농장 주인인 금자삼춘이 직접 귤밭을 안내해 주는 느낌을 내고 싶어서 이 이름을 붙였습니다.

가족들이 메인에서 농장과 체험을 둘러보고, 궁금한 점은 문의 페이지에 남길 수 있게 하려고 합니다.
귤을 파는 쇼핑몰이 아니라 농장과 체험을 소개하는 사이트라서 장바구니나 결제 기능은 넣지 않습니다.

## 2. 페이지 구성 (섹션 4개 이상)

### 공통

- 헤더에는 로고, 메뉴, 다크모드 버튼을 둡니다. 로고는 index.html로, 메뉴의 '문의하기'는 contact.html로 연결합니다. '체험 프로그램', '현장 사진', '금자삼춘 이야기'를 누르면 메인의 해당 섹션으로 이동합니다.
- 푸터: 오시는 길, 운영 시간, 전화번호

### 메인 페이지 (index.html)

| 순서 | 섹션 | 내용 | 모양 |
|---|---|---|---|
| 1 | 히어로 | "금자삼춘네 귤 따기 체험" 문구, 체험 문의하기 버튼 | 귤밭 사진을 화면 가득 배경으로, 글과 버튼은 가운데 |
| 2 | 체험 프로그램 | 귤 따기, 귤청 만들기, 귤밭 피크닉 | 카드 3개 (체험 사진, 걸리는 시간, 대상 나이, 체험 뒤 집에 가져가는 것), 마우스를 올리면 살짝 기울어짐 |
| 3 | 체험 현장 사진 | 체험 때 찍은 귤밭과 귤 사진 | 사진 슬라이더, 누르면 크게 보기 |
| 4 | 금자삼춘 이야기 | 농장과 금자삼춘 소개 | 사진과 글을 좌우 2단으로 |
| 5 | 문의 안내 | "체험은 미리 예약해 주세요" 문구, "체험 날짜 물어보기" 버튼 | 화면 폭 가득 초록색 띠, 글과 버튼은 가운데, 버튼을 누르면 문의하기 페이지로 이동 |

가족들이 먼저 궁금해하는 것은 아이와 무엇을 할 수 있는지라서, 체험 프로그램과 현장 사진을 앞에 두고 금자삼춘 이야기를 그 뒤에 둡니다.
마지막 문의 안내는 끝까지 본 사람이 위로 다시 올라가지 않고 바로 문의하기로 갈 수 있게 하려고 넣습니다.

### 문의하기 페이지 (contact.html)

- 체험 문의 폼
  - 이름 (필수)
  - 이메일 (필수)
  - 체험 종류 (귤 따기 / 귤청 만들기 / 귤밭 피크닉 중 선택)
  - 인원
  - 희망 시간 (오전 / 오후)
  - 문의 내용 (필수, 희망 날짜도 여기에 적기)
- 보내기 버튼을 누르면 입력한 내용을 확인하고, 문제가 없으면 성공 모달을 띄웁니다. 실제로 전송하지는 않습니다.

### 배치 초안

왼쪽부터 메인 페이지 PC, 메인 페이지 모바일, 문의하기 페이지입니다. 파란 표시는 라이브러리와 동작 설명입니다.
만들기 전에 그린 초안이라 문구와 사진은 실제 화면과 다릅니다.

![금자삼춘네 귤밭 배치 초안](images/plan/layout.png)

## 3. 사용할 라이브러리와 이유

- AOS
  - 쓰는 곳: 히어로 아래의 세 섹션 (체험 프로그램, 체험 현장 사진, 금자삼춘 이야기)
  - 이유: 스크롤을 내릴 때 섹션이 아래에서 올라오게 해서, 농장 이야기를 차례대로 따라 내려가는 느낌을 주려고 합니다.
- Swiper
  - 쓰는 곳: 체험 현장 사진 섹션
  - 이유: 체험 사진이 여러 장인데 다 늘어놓으면 페이지가 너무 길어져서, 한 자리에서 넘겨 볼 수 있게 하려고 합니다.
- vanilla-tilt
  - 쓰는 곳: 체험 프로그램 카드 3개
  - 이유: 마우스를 올리면 카드가 살짝 기울어져서, 지금 보고 있는 체험이 눈에 잘 띄게 하려고 합니다.
- Lightbox2
  - 쓰는 곳: 체험 현장 사진 섹션
  - 이유: 슬라이더 사진은 작게 보여서, 사진을 누르면 크게 볼 수 있게 하려고 합니다.

AOS와 Swiper는 수업에서 연결하는 방법을 배워서 골랐고, vanilla-tilt와 Lightbox2는 따로 찾아본 것인데 JS 코드 없이 data 속성만 붙이면 동작해서 골랐습니다.

## 4. 필수 요건 배치 계획

1. 반응형
   - 두 페이지 모두 PC는 1440px 이상, 태블릿은 768~1439px, 모바일은 767px 이하로 잡습니다.
   - 모바일에서는 메뉴가 햄버거 버튼으로 바뀝니다.
   - 금자삼춘 이야기는 좌우 2단에서 위아래로, 체험 카드는 3열에서 2열, 1열로 바뀝니다.
2. 다크모드
   - 두 페이지 헤더에 다크모드 버튼을 둡니다.
   - 버튼을 누를 때마다 페이지 전체의 배경색과 글자색이 바뀝니다. 문의 폼과 모달 색도 CSS 변수로 정해서 같이 바뀌게 합니다.
3. 모달
   - 문의하기 페이지에서 입력 확인을 통과하면 성공 모달이 열리고, 닫기 버튼으로 닫힙니다.
4. 폼 에러 확인
   - 이름, 이메일, 문의 내용 3개를 필수로 합니다.
   - 비어 있거나 이메일 형식이 틀리면 칸 아래에 빨간 에러 문구를 보여 줍니다.
5. 라이브러리
   - 메인 페이지에 AOS(섹션 등장), Swiper(체험 사진 슬라이더), vanilla-tilt(체험 카드 기울기), Lightbox2(사진 크게 보기)를 씁니다.

# 코드 설명

## 문항 1. JavaScript: 다크모드 토글 흐름

다크모드 버튼은 두 페이지(index.html, contact.html)의 헤더에 똑같이 있고, 두 페이지 모두 `js/script.js`를 불러옵니다.
버튼을 누른 뒤 화면 색이 바뀌기까지의 순서는 아래와 같습니다.

1. 이벤트: 사용자가 `.theme-btn` 버튼을 클릭하면 `click` 이벤트가 일어납니다.
2. 함수: `addEventListener`에 연결해 둔 함수가 `toggleTheme()`을 호출합니다.
3. 클래스 변화: `toggleTheme` 함수가 `body`에 `dark-mode` 클래스를 붙이거나 떼고, 버튼 글자도 바꿉니다.
4. 색 변화: CSS의 `body.dark-mode`가 색 변수 값을 바꾸고, 변수를 쓰는 곳의 색이 한꺼번에 바뀝니다.

### 1) 버튼 (index.html, contact.html)

```html
<button type="button" class="theme-btn">다크모드</button>
```

- 버튼에 `theme-btn` 클래스를 붙여서 JS에서 이 이름으로 찾습니다.
- 폼 안에 있는 버튼이 아니어서 `type="button"`으로 그냥 누르는 버튼이라고 적었습니다.
- `<script src="js/script.js"></script>`는 body 맨 끝, `</body>` 앞에 두었습니다. 버튼이 먼저 만들어진 뒤에 JS가 실행되어야 버튼을 찾을 수 있기 때문입니다.

### 2) 이벤트 연결 (js/script.js)

```js
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

themeBtn.addEventListener('click', function () {
    toggleTheme();
});
```

- `document.querySelector('.theme-btn')`으로 다크모드 버튼을 찾아 `themeBtn`에 저장합니다.
- `document.querySelector('body')`로 클래스를 붙일 body 요소를 찾아 `body`에 저장합니다.
- `themeBtn.addEventListener('click', ...)`에서 이벤트를 감지하는 요소는 `themeBtn`(다크모드 버튼)이고, 이벤트 종류는 `'click'`입니다.
- 버튼을 클릭하면 두 번째 값으로 넣은 함수가 실행되고, 그 안에서 `toggleTheme()`을 호출합니다.

### 3) toggleTheme 함수 (js/script.js)

```js
function toggleTheme() {
    body.classList.toggle('dark-mode');

    // 버튼에는 누르면 바뀔 모드를 보여 줌
    if (body.classList.contains('dark-mode')) {
        themeBtn.textContent = '라이트모드';
    } else {
        themeBtn.textContent = '다크모드';
    }
}
```

- `body.classList.toggle('dark-mode')`: body에 `dark-mode` 클래스가 없으면 붙이고, 있으면 뗍니다. 그래서 버튼 하나로 켜고 끌 수 있습니다.
- `body.classList.contains('dark-mode')`: 지금 body에 `dark-mode`가 붙어 있는지 확인합니다.
- 붙어 있으면 다크모드인 상태라서 버튼 글자를 `textContent`로 '라이트모드'로 바꾸고, 떨어져 있으면 다시 '다크모드'로 바꿉니다. 버튼에는 누르면 바뀔 모드를 보여 주려고 이렇게 했습니다.
- JS에서는 색을 직접 바꾸지 않고 클래스만 붙이고 뗍니다. 색은 모두 CSS에서 정합니다.

### 4) 클래스로 색이 바뀌는 원리 (css/style.css)

```css
:root {
    --bg: #ffffff;
    --card: #f5f6f1;
    --text: #2b2b28;
    --border: #dedcd3;
    --primary: #ef7d16;
    --green: #3c6e3f;
    --error: #d32f2f;
}

body.dark-mode {
    --bg: #1a1c19;
    --card: #242822;
    --text: #ecebe6;
    --border: #3c4139;
    --primary: #f39c4b;
    --green: #34573a;
    --error: #f87171;
}

body {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    font-family: 'Noto Sans KR', sans-serif;
    line-height: 1.6;
    word-break: keep-all;
    background: var(--bg);
    color: var(--text);
}
```

- `:root`에 밝은 모드 색을 변수로 정해 두었습니다. `--bg`는 페이지 배경, `--card`는 헤더, 푸터, 체험 카드, 사진 칸, 문의 폼, 모달의 바탕, `--text`는 글자, `--border`는 테두리, `--primary`는 귤색(버튼, 메뉴에 마우스를 올렸을 때 생기는 밑줄, 사진 넘김 점), `--green`은 문의 띠 바탕, `--error`는 에러 문구 색입니다.
- `body.dark-mode`는 body에 `dark-mode` 클래스가 붙었을 때만 적용되는 선택자이고, 같은 이름의 변수에 어두운 색을 다시 넣습니다.
- body와 헤더, 카드, 폼 같은 곳은 색을 직접 쓰지 않고 `var(--bg)`, `var(--text)`, `var(--card)`처럼 변수로 씁니다. 예를 들어 body는 `background: var(--bg);`, `color: var(--text);`이고 헤더는 `background: var(--card);`입니다.
- 변수는 안쪽 요소로 물려 내려가기 때문에, body에 클래스가 붙으면 body 안의 모든 요소가 어두운 값으로 바뀐 변수를 쓰게 됩니다. 그래서 클래스 하나로 페이지 전체 색이 한 번에 바뀝니다.
- 버튼을 다시 누르면 `dark-mode`가 떨어져서 `:root`의 밝은 색으로 돌아갑니다.
- 상태를 저장하지 않아서 새로고침하면 처음 밝은 모드로 돌아갑니다.

## 문항 2. HTML + CSS: 반응형 영역 설명

고른 영역은 메인 페이지의 체험 프로그램 카드(`.card-list`)입니다.

### 1) HTML 구조 (index.html)

```html
<section id="program" class="program">
    <div class="inner" data-aos="fade-up">
        <h2>체험 프로그램</h2>
        <p class="desc">모든 체험은 예약하고 오셔야 하고, 비 오는 날은 쉽니다.</p>
        <div class="card-list">
            <article class="card" data-tilt data-tilt-max="8">
                <img src="images/pick.jpg" alt="나무에서 귤을 따는 손">
                <h3>귤 따기</h3>
                <p>바구니 하나씩 들고 귤나무 한 줄을 맡아서 땁니다. 가위 쓰는 법은 처음에 알려 드려요.</p>
                <ul>
                    <li>시간: 1시간</li>
                    <li>나이: 누구나</li>
                    <li>가져가는 것: 딴 귤 1kg</li>
                </ul>
            </article>
            <article class="card" data-tilt data-tilt-max="8">
                <img src="images/jam.jpg" alt="유리병에 담은 귤청">
                <h3>귤청 만들기</h3>
                <p>딴 귤을 썰어서 설탕이랑 같이 병에 담습니다. 칼질은 보호자가 같이 해 주세요.</p>
                <ul>
                    <li>시간: 1시간 30분</li>
                    <li>나이: 7살 이상</li>
                    <li>가져가는 것: 귤청 1병</li>
                </ul>
            </article>
            <article class="card" data-tilt data-tilt-max="8">
                <img src="images/picnic.jpg" alt="잔디 위에 깔린 체크무늬 돗자리">
                <h3>귤밭 피크닉</h3>
                <p>귤나무 옆 잔디에 돗자리를 깔아 드립니다. 도시락은 싸 오셔도 됩니다.</p>
                <ul>
                    <li>시간: 2시간</li>
                    <li>나이: 누구나</li>
                    <li>가져가는 것: 귤 한 봉지</li>
                </ul>
            </article>
        </div>
    </div>
</section>
```

- `section.program` 안의 `div.inner`가 내용을 가운데 1200px 안에 놓고, 그 안의 `div.card-list`가 카드 3개(`article.card`)를 감쌉니다.
- `h2` 아래 `p.desc`는 예약 안내 문구입니다.
- 카드 하나는 `img`(체험 사진), `h3`(체험 이름), `p`(설명), `ul`(시간, 나이, 가져가는 것)로 되어 있습니다.
- 화면 너비에 따라 바뀌는 것은 `.card-list`의 칸 수입니다.
- `data-aos`, `data-tilt` 속성은 라이브러리(섹션 등장, 카드 기울기)용이라 반응형과는 상관없습니다.

### 2) 기본 CSS (PC, 1440px 이상)

```css
.card-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}
```

- `display: grid`: `.card-list`를 격자로 만들어서 안의 `article.card`를 칸에 차례대로 넣습니다.
- `grid-template-columns: repeat(3, 1fr)`: 같은 너비(1fr)의 칸을 3개 만듭니다. 카드 3개가 한 줄에 나란히 놓입니다.
- `gap: 24px`: 카드 사이 간격입니다. 미디어쿼리에서 바꾸지 않아서 모든 화면에서 같습니다.
- 1440px 화면에서는 `.inner`가 1200px라서 카드 하나의 너비가 (1200 - 24 - 24) / 3 = 384px입니다.
- 카드 안 사진(800 x 500)은 리셋에 적은 `img { max-width: 100%; }` 때문에 카드 안쪽 너비에 맞춰 줄어듭니다. 그래서 아래 미디어쿼리로 칸 수가 바뀌어 카드 너비가 달라져도 사진이 카드 밖으로 넘치지 않습니다.

### 3) 미디어쿼리 (css/style.css)

수업에서 배운 대로 PC 화면을 기본으로 쓰고, 좁은 화면은 `max-width` 미디어쿼리로 덮어썼습니다. 미디어쿼리 안에는 바뀌는 속성만 적었습니다.

```css
@media (max-width: 1439px) {
    /* 체험 카드를 2칸으로 */
    .card-list {
        grid-template-columns: repeat(2, 1fr);
    }
}
```

- 조건 `max-width: 1439px`: 화면 너비가 1439px 이하(태블릿, 노트북)일 때 적용됩니다.
- `grid-template-columns`를 `repeat(3, 1fr)`에서 `repeat(2, 1fr)`로 바꿉니다. 한 줄에 칸이 2개라서 카드 2개가 윗줄에 놓이고, 세 번째 카드(귤밭 피크닉)는 다음 줄 왼쪽 칸으로 내려갑니다.
- 768px 화면에서는 `.program`의 양옆 padding 40px씩을 빼면 688px가 남아서, 카드 하나의 너비가 (688 - 24) / 2 = 332px입니다. (스크롤바가 없는 화면 기준)

767px 미디어쿼리 안에는 헤더, 푸터 같은 다른 규칙도 있어서, 체험 프로그램 영역에 걸리는 규칙만 옮겼습니다.

```css
@media (max-width: 767px) {
    .program,
    .photo,
    .story,
    .cta {
        padding: 56px 20px;
    }

    .program h2,
    .photo h2,
    .story h2,
    .cta h2 {
        font-size: 26px;
    }

    /* 체험 카드를 1칸으로 */
    .card-list {
        grid-template-columns: 1fr;
    }
}
```

- 조건 `max-width: 767px`: 화면 너비가 767px 이하(휴대폰)일 때 적용됩니다. 이때는 1439px 조건도 같이 맞지만, 767px 미디어쿼리가 CSS 파일에서 더 뒤에 있어서 이쪽 값이 적용됩니다.
- `.card-list`의 `grid-template-columns`를 `1fr` 한 칸으로 바꿉니다. 카드 3개가 위에서 아래로 하나씩 쌓이고, 카드 너비가 화면 너비에 맞춰집니다. 393px 화면에서는 양옆 padding 20px씩을 빼서 카드 하나의 너비가 393 - 40 = 353px입니다. (스크롤바가 없는 휴대폰 기준)
- `.program`의 `padding`을 80px 40px에서 56px 20px로 줄여서, 좁은 화면에서 양옆 빈 곳을 줄이고 카드를 더 넓게 보이게 했습니다.
- `.program h2`(체험 프로그램 제목)의 `font-size`를 32px에서 26px로 줄였습니다.

### 4) 화면 변화 정리

| 화면 너비 | 적용되는 grid-template-columns | 체험 카드 모양 |
|---|---|---|
| 1440px 이상 | `repeat(3, 1fr)` (기본) | 한 줄에 3개 |
| 768px ~ 1439px | `repeat(2, 1fr)` | 윗줄 2개, 아랫줄 1개 |
| 767px 이하 | `1fr` | 한 줄에 1개씩 세로로 |