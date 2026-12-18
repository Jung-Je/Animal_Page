# Animal Page

동물보호센터를 소개하는 상세 페이지입니다. 웹 페이지 만들기 과제로 제작했으며, 한국 동물보육원 연합회 홈페이지(kanimal.org)를 기준으로 구성했습니다. 공식 사이트가 아닙니다.

## 제출 파일 바로 확인하기

설치나 서버 없이 **`dist/index.html`을 더블클릭**하면 브라우저에서 열립니다. (Chrome, Edge, Safari, Firefox 최신 버전)

- 글꼴과 사진을 모두 파일 안에 포함했습니다. 인터넷 연결 없이도 화면이 정상으로 나옵니다. (출처 링크, 지도 링크, 전화 연결만 외부로 연결됩니다.)
- 페이지 이동은 주소 뒤 `#`을 쓰는 방식이라 파일로 열어도 동작합니다.
- 화면에 보이는 모든 데이터는 `src/data/`에 있고, 서버나 데이터베이스는 쓰지 않습니다.

## 사용한 라이브러리와 프레임워크

| 이름 | 버전 | 용도 | 라이선스 |
|---|---|---|---|
| [React](https://react.dev) / react-dom | 19.3.1 | 화면 구성 | MIT |
| [React Router](https://reactrouter.com) (`react-router-dom`) | 7.18.8 | 페이지 이동(HashRouter) | MIT |
| [Vite](https://vite.dev) | 7.3.8 | 개발 서버와 빌드 | MIT |
| `@vitejs/plugin-react` | 5.2.0 | Vite에서 React(JSX) 처리 | MIT |
| [Fontsource Noto Sans KR](https://fontsource.org/fonts/noto-sans-kr) | 5.3.2 | 본문 글꼴(파일에 포함) | OFL-1.1 |
| [Fontsource Montserrat](https://fontsource.org/fonts/montserrat) | 5.3.1 | 숫자·전화번호 글꼴(파일에 포함) | OFL-1.1 |

CSS는 라이브러리 없이 직접 작성했고(`src/styles/global.css`), 아이콘은 직접 그린 SVG입니다(`src/components/Art.jsx`).

## 구성

- **홈(소개 상세 페이지)**: 단체 소개, 주요 활동, 이럴 때 이용하세요(입소·입양·호텔링·실종동물 탐정·학대 신고·사체 수거·등록 조회), 입소 절차, 입양 안내, 호텔링 가능 지역, 함께하기, 자주 묻는 질문, 상담 연락처
- **지역별 보호센터** (`#/region/서울` 등 16개): 전국 공공 동물보호센터 296곳 목록, 이름·주소 검색, 담당 지역·구분·보호 동물·24시간 필터(필터는 주소에 담겨 뒤로 가기에서도 유지), 전화 연결
- **센터 상세** (`#/center/…`): 주소, 운영시간, 담당 지역, 보호 동물, 전화, 지도 링크, 주소·번호 복사, 같은 지역의 다른 센터
- **반응형**: 휴대폰, 태블릿, 데스크톱 화면에 맞춰 레이아웃이 바뀌고, 터치 영역은 44px 이상입니다.

## 소스에서 실행하기

Node.js 18 이상이 필요합니다.

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # dist/ 폴더에 제출용 정적 파일 생성
npm run preview  # 빌드 결과 확인
```

`npm run build`로 만든 `dist/`는 `vite.config.js` 설정 덕분에 파일로 직접 열어도 동작합니다.

## 제출용 ZIP 만들기

`node_modules`, `.git`, `.impeccable`은 빼고 나머지를 하나의 폴더로 묶습니다. 아래 명령은 프로젝트 폴더의 상위 폴더에서 실행합니다.

```bash
cd Animal_Page && npm run build && cd ..
zip -r Animal_Page.zip Animal_Page -x "Animal_Page/node_modules/*" "Animal_Page/.git/*" "Animal_Page/.impeccable/*" "*/.DS_Store"
```

압축을 풀어 `Animal_Page/dist/index.html`을 열면 바로 확인할 수 있습니다.

## 폴더

```
dist/                  제출용 빌드 결과 (index.html을 열면 됩니다)
src/
  App.jsx              라우팅, 스크롤 복원
  main.jsx             시작점, 글꼴 불러오기
  data/org.js          단체 소개 내용(활동, 서비스, 절차, FAQ 등)
  data/shelters.json   공공 보호센터 296곳 (16개 시·도, 공식 자료 340건을 센터별로 묶음)
  data/photos.js       사진 정보와 출처
  lib/data.js          지역 목록, 구분 계산, 통계
  assets/photos/       사진 3장
  components/          Masthead, Footer, RegionPicker, CopyButton, Art(아이콘)
  pages/               Home, Region, Center, NotFound
  styles/global.css
vite.config.js         빌드 설정(파일로 열어도 동작하게 묶음)
```

## 데이터 출처

**단체 소개**: [한국 동물보육원 연합회 홈페이지](https://kanimal.org/)에 소개된 내용을 2026-12-18에 확인해 문구를 다시 정리했습니다. 개인 휴대전화 번호는 옮기지 않았고 대표 상담 번호만 넣었습니다.

**지역별 보호센터**: [국가동물보호정보시스템 동물보호센터 안내](https://www.animal.go.kr/front/awtis/institution/institutionList.do?menuNo=1000000059)의 목록과 센터별 상세 정보(주소, 전화, 운영시간, 구조 대상 동물, 위도·경도)를 2026-12-18에 모두 수집했습니다.

- 같은 센터가 여러 관할구역에 등록된 경우는 한 곳으로 묶었고, 상세에 담당 지역을 표시합니다.
- 소재지가 담당 지역과 다른 시·도에 있으면 그렇게 안내합니다.
- 전화번호가 가려진 36곳은 번호를 비워 두었습니다.
- 공식 자료에 휴무일이 없어서 휴무일은 싣지 않았습니다.
- 구분 중 동물병원은 공식 유형을 따르고, 지자체는 센터 이름(구청·시청 등)으로 추정한 값입니다.
- 운영시간은 바뀔 수 있습니다. 방문 전 전화로 확인하세요.

**사진**: [Unsplash](https://unsplash.com) 무료 라이선스 사진 3장이며, 이 단체와 관계없는 예시 사진입니다.

| 위치 | 촬영자 | 원본 |
|---|---|---|
| 첫 화면 | Andrew S | https://unsplash.com/photos/ouo1hbizWwo |
| 단체 소개 | Sasha Sashina | https://unsplash.com/photos/Xcscr_sNSEY |
| 입양 안내 | Madeline Bowen | https://unsplash.com/photos/O3L9n7_QI70 |

## 브랜치 전략

- `main`: 배포 가능한 안정 버전
- `develop`: 개발 통합 브랜치
