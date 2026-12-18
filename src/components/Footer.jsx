import { COLLECTED_AT, OFFICIAL_URL, SOURCE_URL } from "../lib/data.js";
import { ORG } from "../data/org.js";
import { PHOTOS } from "../data/photos.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          단체 소개는 {ORG.name} 홈페이지(<a href={ORG.site}>kanimal.org</a>)에 올라온 내용을 {COLLECTED_AT}에 확인해 다시 정리했습니다.
          공식 사이트가 아니며, 최신 내용과 정확한 조건은 홈페이지와 상담으로 확인하세요.
        </p>
        <p>
          지역별 보호센터 정보는 {COLLECTED_AT}에 <a href={SOURCE_URL}>국가동물보호정보시스템의 동물보호센터 안내</a>에서
          모았고, 같은 센터가 여러 관할구역에 등록된 경우는 한 곳으로 묶었습니다. 운영시간은 바뀔 수 있으니 방문 전
          꼭 전화로 확인하세요. 최신 정보는 <a href={OFFICIAL_URL}>국가동물보호정보시스템</a>에서 볼 수 있습니다.
        </p>
        <p>
          사진:{" "}
          {Object.values(PHOTOS).map((ph, i) => (
            <span key={ph.credit.id}>
              {i ? ", " : ""}
              <a href={`https://unsplash.com/photos/${ph.credit.id}`}>{ph.credit.name}</a>
            </span>
          ))}{" "}
          (Unsplash). 사진 속 동물은 이 단체와 관계없는 예시 사진입니다.
        </p>
        <p>웹 페이지 만들기 과제로 제작한 페이지이며, 특정 단체를 대표하지 않습니다.</p>
      </div>
    </footer>
  );
}
