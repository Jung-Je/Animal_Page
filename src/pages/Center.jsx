import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CopyButton from "../components/CopyButton.jsx";
import NotFound from "./NotFound.jsx";
import { SHELTERS, byRegion, regionInfo, locatedElsewhere, OFFICIAL_URL, SOURCE_URL } from "../lib/data.js";

export const centerPath = (s) => `/center/${encodeURIComponent(s.key)}`;

const mapUrl = (s) => `https://map.naver.com/p/search/${encodeURIComponent(s.address)}`;

export default function Center() {
  const { key } = useParams();
  const s = SHELTERS.find((x) => x.key === key);

  useEffect(() => {
    if (s) document.title = `${s.name} | ${s.region} 동물보호센터`;
  }, [s]);

  if (!s) return <NotFound />;

  const region = regionInfo(s.region);
  const elsewhere = locatedElsewhere(s);
  // 같은 담당 지역의 센터를 먼저 보여 준다.
  const shares = (x) => x.jurisdictions.some((j) => s.jurisdictions.includes(j));
  const others = byRegion(s.region)
    .filter((x) => x.key !== s.key)
    .sort((a, b) => Number(shares(b)) - Number(shares(a)))
    .slice(0, 4);

  return (
    <>
      <section className="region-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="현재 위치">
            <Link to="/">처음으로</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/region/${s.region}`}>{region.full}</Link>
          </nav>
          <h1 className="region-title">{s.name}</h1>
          <p className="hero-sub">
            {region.full} · {s.kind}
          </p>
          <p className="hero-note">국가동물보호정보시스템에 등록된 정보입니다. 방문 전에 꼭 전화로 확인하세요.</p>
        </div>
      </section>

      <section className="wrap detail-body" aria-labelledby="info-title">
        <div className="detail-card">
          <h2 id="info-title">센터 정보</h2>
          <dl className="detail-list">
            <div>
              <dt>주소</dt>
              <dd>
                {s.address}
                {elsewhere ? <span className="detail-note">담당 지역은 {region.full}이지만 소재지는 {elsewhere}입니다.</span> : null}
              </dd>
            </div>
            <div>
              <dt>운영시간</dt>
              <dd>{s.hours || "확인 필요"}</dd>
            </div>
            <div>
              <dt>담당 지역</dt>
              <dd>{s.jurisdictions.join(", ")}</dd>
            </div>
            <div>
              <dt>보호 동물</dt>
              <dd>{s.species.length ? s.species.join(", ") : "확인 필요"}</dd>
            </div>
            <div>
              <dt>전화</dt>
              <dd>{s.tel || "공개되지 않았어요"}</dd>
            </div>
            {s.designated ? (
              <div>
                <dt>지정일</dt>
                <dd>{s.designated}</dd>
              </div>
            ) : null}
          </dl>
          <p className="detail-source">
            출처: <a href={SOURCE_URL}>국가동물보호정보시스템 동물보호센터 안내</a>
            {s.asOf ? `(자료 기준일 ${s.asOf})` : ""}
          </p>
        </div>

        <aside className="detail-card detail-side" aria-labelledby="act-title">
          <h2 id="act-title">연락하고 찾아가기</h2>
          <div className="detail-act">
            {s.tel ? (
              <>
                <a className="btn" href={`tel:${s.tel}`}>
                  전화하기 {s.tel}
                </a>
                <CopyButton value={s.tel} name={`${s.name} 전화번호`} />
              </>
            ) : (
              <p className="no-tel">
                전화번호가 공개되지 않았어요. <a href={OFFICIAL_URL}>국가동물보호정보시스템에서 찾기</a>
              </p>
            )}
            <a className="btn btn-quiet" href={mapUrl(s)} target="_blank" rel="noreferrer">
              네이버 지도에서 보기 (새 창)
            </a>
            <CopyButton value={s.address} name={`${s.name} 주소`} label="주소 복사" />
          </div>
          <ul className="detail-tips">
            <li>방문 전에 전화로 운영 여부와 보호 중인 동물을 확인하세요.</li>
            <li>입양이나 신고 절차는 센터마다 다를 수 있습니다.</li>
          </ul>
        </aside>
      </section>

      {others.length ? (
        <section className="sec sec-tint">
          <div className="wrap">
            <header className="sec-head">
              <h2>{region.full}의 다른 센터</h2>
            </header>
            <ul className="near">
              {others.map((o) => (
                <li key={o.key}>
                  <Link to={centerPath(o)}>
                    <strong>{o.name}</strong>
                    <span>{o.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="near-more">
              <Link className="btn btn-quiet" to={`/region/${s.region}`}>
                {region.full} 센터 {byRegion(s.region).length}곳 모두 보기
              </Link>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
