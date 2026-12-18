# Animal Page

동물보호센터를 소개하는 웹 페이지입니다. 한국 동물보육원 연합회([kanimal.org](https://kanimal.org/))를 기준으로, 단체 소개와 전국 공공 동물보호센터 296곳의 지역별 목록·상세 정보를 담았습니다.

> 웹 개발자 직무 과제로 만든 페이지이며, 단체의 공식 사이트가 아닙니다.

---

## 👀 바로 확인하는 방법 (개발 지식이 없어도 됩니다)

설치할 프로그램도, 인터넷 연결도 필요 없습니다. 아래 순서대로 하면 바로 화면이 열립니다.

### 1단계. 파일 내려받기

1. 이 페이지 위쪽의 초록색 **`<> Code`** 버튼을 누릅니다.
2. **`Download ZIP`** 을 누릅니다. `Animal_Page-main.zip` 파일이 내려받아집니다.

### 2단계. 압축 풀기 (꼭 먼저 풀어야 합니다)

압축을 풀지 않고 ZIP 안에서 바로 열면 화면이 비어 보일 수 있습니다.

| 환경 | 방법 |
|---|---|
| **Windows** | 내려받은 ZIP 파일을 마우스 오른쪽 버튼으로 누르고 **모두 압축 풀기** → **압축 풀기** |
| **Mac** | 내려받은 ZIP 파일을 **더블클릭** |

### 3단계. 화면 열기

1. 압축이 풀린 폴더(`Animal_Page-main`)를 엽니다.
2. **`dist`** 폴더를 엽니다.
3. **`index.html`** 을 **더블클릭**합니다.
4. 브라우저(Chrome, Edge, Safari, Firefox 최신 버전)에서 페이지가 열립니다.

### 둘러보는 순서

1. **홈**: 단체 소개, 주요 활동, 입소 절차, 입양 안내, 자주 묻는 질문을 위에서 아래로 봅니다.
2. **지역별 보호센터**: 홈 맨 아래(또는 위쪽 메뉴의 "지역별 센터")에서 지역을 누릅니다. 예: **서울** → 36곳 목록
3. **목록에서 찾기**: 이름·주소 검색, 구분·보호 동물·24시간 필터를 써 봅니다.
4. **센터 상세**: 목록에서 **자세히 보기**를 누르면 주소, 운영시간, 담당 지역, 전화, 지도 링크가 나옵니다.
5. **화면 크기**: 브라우저 창 너비를 줄이면 휴대폰·태블릿 화면 배치로 바뀝니다.

### 열리지 않을 때

| 증상 | 해결 |
|---|---|
| 화면이 하얗게 비어 있음 | ZIP 안에서 바로 연 경우입니다. 압축을 **먼저 푼 뒤** `dist/index.html`을 다시 엽니다. |
| 글자만 있고 모양이 이상함 | 오래된 브라우저일 수 있습니다. 최신 Chrome 또는 Edge로 열어 주세요. |
| Windows에서 보안 경고가 뜸 | 인터넷에서 받은 파일이라 나타나는 안내입니다. **열기** 또는 **실행**을 누르면 됩니다. |
| 그래도 안 됨 | 압축 푼 폴더를 `C:\Animal_Page`처럼 짧은 영문 경로로 옮긴 뒤 다시 열어 보세요. |

---

## 주요 기능

- **홈(소개 상세 페이지)**: 단체 소개, 주요 활동, 이럴 때 이용하세요(입소·입양·호텔링·실종동물 탐정·학대 신고·사체 수거·등록 조회), 입소 절차, 입양 안내, 호텔링 가능 지역, 함께하기, 자주 묻는 질문, 상담 연락처
- **지역별 보호센터** (`#/region/서울` 등 16개 시·도): 전국 공공 동물보호센터 296곳
  - 이름·주소 검색, 담당 지역·구분·보호 동물·24시간 필터
  - 필터 상태가 주소에 담겨, 뒤로 가기를 해도 유지됩니다
  - 전화 연결 버튼
- **센터 상세** (`#/center/…`): 주소, 운영시간, 담당 지역, 보호 동물, 전화, 지정일, 지도 링크, 주소·번호 복사, 같은 지역의 다른 센터
- **반응형**: 휴대폰·태블릿·데스크톱 화면에 맞춰 배치가 바뀌고, 터치 영역은 44px 이상입니다
- **접근성**: 키보드 이동과 초점 표시, 본문 바로가기, 글자 대비 4.5:1 이상, 운영체제의 "동작 줄이기" 설정 존중
- **움직임은 최소로**: 첫 화면 등장, 숫자 올라가기, 카드·버튼 반응 정도만 사용했습니다

## 기술 스택

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router_7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

버전과 용도, 라이선스는 아래 표에 정리했습니다.

| 이름 | 버전 | 용도 | 라이선스 |
|---|---|---|---|
| [React](https://react.dev) / react-dom | 19.3.1 | 화면 구성 | MIT |
| [React Router](https://reactrouter.com) (`react-router-dom`) | 7.18.8 | 페이지 이동 (HashRouter) | MIT |
| [Vite](https://vite.dev) | 7.3.8 | 개발 서버와 빌드 | MIT |
| `@vitejs/plugin-react` | 5.2.0 | Vite에서 React(JSX) 처리 | MIT |
| [Fontsource Noto Sans KR](https://fontsource.org/fonts/noto-sans-kr) | 5.3.2 | 본문 글꼴 (파일에 포함) | OFL-1.1 |
| [Fontsource Montserrat](https://fontsource.org/fonts/montserrat) | 5.3.1 | 숫자·전화번호 글꼴 (파일에 포함) | OFL-1.1 |

CSS는 라이브러리 없이 직접 작성했고(`src/styles/global.css`), 아이콘은 직접 그린 SVG입니다(`src/components/Art.jsx`). 서버나 데이터베이스는 쓰지 않으며, 화면에 보이는 모든 데이터는 `src/data/`에 들어 있습니다.

## 시작하기 (개발자용)

**준비물**: Node.js 18 이상

```bash
git clone https://github.com/Jung-Je/Animal_Page.git
cd Animal_Page
npm install
npm run dev
```

브라우저에서 <http://localhost:5173>을 엽니다. Windows는 PowerShell 또는 명령 프롬프트에서 같은 명령을 쓰면 됩니다.

### 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run dev -- --host` | 같은 네트워크의 휴대폰에서도 접속 (실기기 확인용) |
| `npm run build` | `dist/` 폴더에 정적 파일 생성 |
| `npm run preview` | 빌드 결과를 서버로 확인 |

### 빌드 결과(`dist/`)를 저장소에 포함한 이유

`dist/index.html`을 더블클릭만 해도 열리도록 `vite.config.js`를 설정했습니다. 브라우저는 파일로 연 페이지의 `<script type="module">`을 막기 때문에, 스크립트를 한 덩어리(iife)로 묶고 일반 `defer` 스크립트로 불러옵니다. 소스를 고친 뒤에는 `npm run build`를 다시 하고 `dist/`도 함께 커밋해야 합니다.

## 폴더 구조

```
dist/                  빌드 결과 (index.html을 열면 됩니다)
src/
  App.jsx              라우팅, 스크롤 복원
  main.jsx             시작점, 글꼴 불러오기
  data/org.js          단체 소개 내용 (활동, 서비스, 절차, FAQ 등)
  data/shelters.json   공공 보호센터 296곳 (16개 시·도, 공식 자료 340건을 센터별로 묶음)
  data/photos.js       사진 정보와 출처
  lib/data.js          지역 목록, 구분 계산, 통계
  lib/motion.jsx       숫자 올라가기 효과
  assets/photos/       사진 3장
  components/          Masthead, Footer, RegionPicker, CopyButton, Art(아이콘)
  pages/               Home, Region, Center, NotFound
  styles/global.css    전체 스타일
vite.config.js         빌드 설정
```

## 데이터 출처

### 단체 소개
[한국 동물보육원 연합회 홈페이지](https://kanimal.org/)에 소개된 내용을 2026-12-18에 확인해 문구를 다시 정리했습니다. 개인 휴대전화 번호는 옮기지 않았고 대표 상담 번호만 넣었습니다.

### 지역별 보호센터
[국가동물보호정보시스템 동물보호센터 안내](https://www.animal.go.kr/front/awtis/institution/institutionList.do?menuNo=1000000059)의 목록과 센터별 상세 정보(주소, 전화, 운영시간, 구조 대상 동물, 위도·경도)를 2026-12-18에 모두 수집했습니다.

- 같은 센터가 여러 관할구역에 등록된 경우는 한 곳으로 묶었고, 상세에 담당 지역을 표시합니다.
- 소재지가 담당 지역과 다른 시·도에 있으면 그렇게 안내합니다.
- 전화번호가 가려진 36곳은 번호를 비워 두었습니다.
- 공식 자료에 휴무일이 없어서 휴무일은 싣지 않았습니다.
- 구분 중 동물병원은 공식 유형을 따르고, 지자체는 센터 이름(구청·시청 등)으로 추정한 값입니다.
- 운영시간은 바뀔 수 있습니다. 방문 전 전화로 확인하세요.

### 사진
[Unsplash](https://unsplash.com) 무료 라이선스 사진 3장이며, 이 단체와 관계없는 예시 사진입니다.

| 위치 | 촬영자 | 원본 |
|---|---|---|
| 첫 화면 | Andrew S | https://unsplash.com/photos/ouo1hbizWwo |
| 단체 소개 | Sasha Sashina | https://unsplash.com/photos/Xcscr_sNSEY |
| 입양 안내 | Madeline Bowen | https://unsplash.com/photos/O3L9n7_QI70 |

## 알려진 한계

- Windows에서는 직접 확인하지 못했습니다. 브라우저 에뮬레이션과 macOS의 Chrome으로 검증했습니다.
- 센터 정보는 수집 시점(2026-12-18) 기준이며 자동으로 갱신되지 않습니다.


