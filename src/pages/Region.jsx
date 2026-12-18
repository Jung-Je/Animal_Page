import { useEffect, useMemo } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import RegionPicker from "../components/RegionPicker.jsx";
import NotFound from "./NotFound.jsx";
import { byRegion, regionInfo, locatedElsewhere, OFFICIAL_URL, KIND_HOSPITAL, KIND_GOV, KIND_SHELTER } from "../lib/data.js";

const KINDS = [KIND_SHELTER, KIND_HOSPITAL, KIND_GOV];
const SPECIES = ["개", "고양이"];

// 광주와 전남이 합쳐지기 전 주소로 들어와도 길을 잃지 않게 한다.
const MOVED = { 광주: "전남광주", 전남: "전남광주" };

// "경상남도 김해시" → "김해시"
const guOf = (j) => j.split(" ").slice(1).join(" ");
const guList = (s) => [...new Set(s.jurisdictions.map(guOf).filter(Boolean))];

function CenterRow({ s }) {
  const detail = `/center/${encodeURIComponent(s.key)}`;
  return (
    <li className="center">
      <div className="center-main">
        <h3 className="center-name">{s.name}</h3>
        <p className="center-kind">{s.kind}</p>
        <p className="center-addr">{s.address}</p>
        {locatedElsewhere(s) ? <p className="center-note">소재지는 {locatedElsewhere(s)}입니다.</p> : null}
      </div>
      <dl className="center-meta">
        <div>
          <dt>운영</dt>
          <dd>{s.hours || "확인 필요"}</dd>
        </div>
        <div>
          <dt>담당 지역</dt>
          <dd>{guList(s).join(", ") || "확인 필요"}</dd>
        </div>
        <div>
          <dt>보호 동물</dt>
          <dd>{s.species.length ? s.species.join(", ") : "확인 필요"}</dd>
        </div>
      </dl>
      <div className="center-act">
        {s.tel ? (
          <a className="btn" href={`tel:${s.tel}`} aria-label={`${s.name}에 전화하기 ${s.tel}`}>
            {s.tel}
          </a>
        ) : (
          <p className="no-tel">
            전화번호가 공개되지 않았어요. <a href={OFFICIAL_URL}>국가동물보호정보시스템에서 찾기</a>
          </p>
        )}
        <Link className="text-link" to={detail} aria-label={`${s.name} 자세히 보기`}>
          자세히 보기
        </Link>
      </div>
    </li>
  );
}

export default function Region() {
  const { key } = useParams();
  const info = regionInfo(key);
  const moved = MOVED[key];

  // 필터를 주소에 담아 두면 상세 페이지에서 뒤로 와도 그대로 남는다.
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const kinds = (params.get("kind") || "").split(",").filter(Boolean);
  const species = (params.get("sp") || "").split(",").filter(Boolean);
  const only24 = params.get("h24") === "1";
  const gu = params.get("gu") || "";
  const update = (changes) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(changes)) {
      if (v === "" || v === false || (Array.isArray(v) && !v.length)) next.delete(k);
      else next.set(k, Array.isArray(v) ? v.join(",") : v === true ? "1" : v);
    }
    setParams(next, { replace: true });
  };

  useEffect(() => {
    if (info) document.title = `${info.full} 동물보호센터 | 가까운 동물보호센터 찾기`;
  }, [info]);

  const all = useMemo(() => (info ? byRegion(key) : []), [info, key]);

  const guOptions = useMemo(() => [...new Set(all.flatMap(guList))].sort((a, b) => a.localeCompare(b, "ko")), [all]);

  const list = useMemo(() => {
    const needle = q.trim();
    return all.filter((s) => {
      if (needle && !(s.name.includes(needle) || s.address.includes(needle))) return false;
      if (kinds.length && !kinds.includes(s.kind)) return false;
      if (species.length && !species.every((sp) => s.speciesList.includes(sp))) return false;
      if (only24 && !s.open24) return false;
      if (gu && !guList(s).includes(gu)) return false;
      return true;
    });
  }, [all, q, kinds, species, only24, gu]);

  if (moved) return <Navigate to={`/region/${moved}`} replace />;
  if (!info) return <NotFound />;

  const toggle = (arr, name, v) => update({ [name]: arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v] });
  const dirty = q || kinds.length || species.length || only24 || gu;
  const reset = () => setParams({}, { replace: true });

  return (
    <>
      <section className="region-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="현재 위치">
            <Link to="/">처음으로</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{info.full}</span>
          </nav>
          <h1 className="region-title">{info.full}</h1>
          <p className="hero-sub">
            공공 동물보호센터 {all.length}곳. 가기 전에 전화로 운영시간과 보호 중인 동물을 확인하세요.
          </p>
          <p className="hero-note">동물보육원 지부가 아니라 국가동물보호정보시스템에 등록된 동물보호센터 목록입니다.</p>
        </div>
      </section>

      <section className="wrap region-body" aria-labelledby="list-title">
        <h2 id="list-title" className="sr-only">
          센터 목록
        </h2>

        <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="field">
            <span>이름이나 주소로 찾기</span>
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="예: 강동구, 동물병원"
              autoComplete="off"
            />
          </label>

          {guOptions.length > 2 ? (
            <label className="field field-select">
              <span>담당 지역</span>
              <select value={gu} onChange={(e) => update({ gu: e.target.value })}>
                <option value="">전체</option>
                {guOptions.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <div className="filter-chips">
            <fieldset>
              <legend>구분</legend>
              {KINDS.map((k) => (
                <label key={k} className="chip">
                  <input type="checkbox" checked={kinds.includes(k)} onChange={() => toggle(kinds, "kind", k)} />
                  <span>{k}</span>
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>보호 동물</legend>
              {SPECIES.map((k) => (
                <label key={k} className="chip">
                  <input type="checkbox" checked={species.includes(k)} onChange={() => toggle(species, "sp", k)} />
                  <span>{k}</span>
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>운영</legend>
              <label className="chip">
                <input type="checkbox" checked={only24} onChange={(e) => update({ h24: e.target.checked })} />
                <span>24시간 운영</span>
              </label>
            </fieldset>
          </div>
        </form>

        <p className="result-count" role="status" aria-live="polite">
          {list.length === all.length ? `${all.length}곳` : `${all.length}곳 중 ${list.length}곳`}
          {dirty ? (
            <button type="button" className="link-btn" onClick={reset}>
              필터 모두 지우기
            </button>
          ) : null}
        </p>

        {list.length ? (
          <ul className="centers">
            {list.map((s) => (
              <CenterRow key={s.key} s={s} />
            ))}
          </ul>
        ) : (
          <div className="empty">
            <p>조건에 맞는 센터가 없어요. 검색어를 줄이거나 필터를 풀어 보세요.</p>
            <button type="button" className="btn" onClick={reset}>
              필터 모두 지우기
            </button>
          </div>
        )}
      </section>

      <section className="sec sec-tint">
        <div className="wrap">
          <header className="sec-head">
            <h2>다른 지역 센터 보기</h2>
          </header>
          <RegionPicker current={key} />
        </div>
      </section>
    </>
  );
}
