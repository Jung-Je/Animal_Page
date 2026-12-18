import { COLLECTED_AT, OFFICIAL_URL, SOURCE_URL } from "../lib/data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          센터 정보는 {COLLECTED_AT}에 <a href={SOURCE_URL}>펫아지트의 전국 동물보호센터 목록</a>(농림축산식품부
          동물보호센터 정보 기준)에서 모았습니다. 운영시간과 휴무일은 바뀔 수 있으니 방문 전 꼭 전화로 확인하세요.
          최신 정보는 <a href={OFFICIAL_URL}>국가동물보호정보시스템</a>에서 볼 수 있습니다.
        </p>
        <p>
          웹 페이지 만들기 과제로 제작한 페이지이며, 특정 단체를 대표하지 않습니다. 구성은 한국 동물보육원 연합회
          홈페이지(kanimal.org)를 참고했습니다.
        </p>
      </div>
    </footer>
  );
}
