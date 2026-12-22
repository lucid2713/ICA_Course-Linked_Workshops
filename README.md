# 찾아가는 워크숍 소개 웹사이트

정적 HTML, CSS, JavaScript만으로 만든 한 페이지 웹사이트입니다. 별도 설치나 빌드 과정 없이 VS Code에서 열어 수정할 수 있습니다.

## 파일 구성

```text
찾아가는-workshop-site/
├── index.html                 # 문안과 전체 섹션 구성
├── styles.css                 # 색상, 레이아웃, 반응형 디자인
├── script.js                  # 모바일 메뉴, 스크롤 효과
└── assets/
    ├── images/                # 사진, 포스터 이미지
    └── video/                 # 동영상 파일
```

## VS Code에서 열기

1. VS Code에서 `찾아가는-workshop-site` 폴더를 엽니다.
2. `index.html`을 엽니다.
3. `Live Server` 확장 기능이 있다면 파일을 우클릭해 **Open with Live Server**를 선택합니다.
4. 확장 기능이 없다면 터미널에서 아래 명령을 실행한 뒤, 브라우저에서 `http://localhost:8000`을 엽니다.

```bash
python3 -m http.server 8000
```

## 사진 넣기

1. 사용할 사진을 `assets/images`에 넣습니다. 예: `hero-workshop.jpg`
2. `index.html`에서 아래와 같은 부분을 찾습니다.

```html
<img src="assets/images/placeholder-media.svg" alt="..." />
```

3. `src` 값을 실제 파일명으로 바꾸고, `alt`에는 사진의 내용을 간단히 씁니다.

```html
<img src="assets/images/hero-workshop.jpg" alt="학생들이 카드와 칩을 두고 조별 토론을 하는 모습" />
```

## 영상 넣기

현재 첫 화면에는 `assets/video/2026ICAworkshop_trailer.mp4`가 연결되어 있습니다. 이후 다른 영상으로 교체하려면 `index.html`의 `source src` 경로만 새 파일명으로 바꾸면 됩니다. 영상은 무음·반복 재생이 적합합니다.

```html
<video autoplay muted loop playsinline preload="metadata">
  <source src="assets/video/2026ICAworkshop_trailer.mp4" type="video/mp4" />
  브라우저가 영상을 지원하지 않습니다.
</video>
```

## 게시 전 확인할 항목

- 문의 이메일은 `culture.snu@snu.ac.kr`로 설정되어 있습니다.
- 교수자 인용문은 게시 전 최종 확인을 받습니다.
- 학생 인용문은 익명 인용 동의 응답만 사용합니다.
- 인물 사진과 영상은 별도 활용 동의 여부를 확인합니다.
- 진 메이킹 결과물은 참여자 동의 없이 전체 또는 일부를 공개하지 않습니다.
