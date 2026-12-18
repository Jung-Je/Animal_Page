# Animal Page

전국 동물보호센터를 소개하고 지역별로 찾아볼 수 있는 웹 페이지입니다. 웹 페이지 만들기 과제로 제작했으며, 한국 동물보육원 연합회 홈페이지(kanimal.org)의 상세 페이지 구성을 참고했습니다.

## 구성

- **홈**: 상황별 안내, 센터가 하는 일, 이용 순서, 센터 현황, 자주 묻는 질문, 지역 선택
- **지역 페이지** (`/region/서울` 등 17개): 센터 목록, 이름·주소 검색, 구분·보호 동물·24시간 필터, 전화 연결과 번호 복사

## 기술 스택

React 19, Vite, React Router (HashRouter). 글꼴은 `@fontsource`로 직접 포함했습니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 폴더에 정적 파일 생성
npm run preview  # 빌드 결과 확인
```

## 폴더

```
src/
  data/shelters.json   센터 265곳 (17개 시·도)
  lib/data.js          지역 목록, 구분 추정, 통계 계산
  components/          Masthead, Footer, TearStrip(지역 선택)
  pages/               Home, Region, NotFound
  styles/global.css
```

## 데이터 출처

[펫아지트 전국 동물보호센터 목록](https://petazit.com/missing/shelters)(농림축산식품부 동물보호센터 정보 기준)에서 2026-12-18에 수집했습니다. 공식 원본과 대조하지는 않았습니다.

- 전화번호가 가려져 있는 35곳은 번호를 비워 두었습니다.
- 운영 주체 구분(보호센터, 동물병원, 지자체)은 센터 이름으로 추정한 값입니다.
- 운영시간과 휴무일은 바뀔 수 있습니다. 최신 정보는 [국가동물보호정보시스템](https://www.animal.go.kr)에서 확인하세요.

## 브랜치 전략

- `main`: 배포 가능한 안정 버전
- `develop`: 개발 통합 브랜치
