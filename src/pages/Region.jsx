import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import RegionPicker from "../components/RegionPicker.jsx";
import NotFound from "./NotFound.jsx";
import { byRegion, regionInfo, OFFICIAL_URL, KIND_HOSPITAL, KIND_GOV, KIND_SHELTER } from "../lib/data.js";

const KINDS = [KIND_SHELTER, KIND_HOSPITAL, KIND_GOV];
const SPECIES = ["개", "고양이"];

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function CopyButton({ value, name }) {
  const [state, setState] = useState("idle");
  const onClick = async () => {
    const ok = await copyText(value);
    setState(ok ? "done" : "fail");
    window.setTimeout(() => setState("idle"), 1800);
  };
  return (
    <button type="button" className="btn btn-quiet" onClick={onClick} aria-label={`${name} 전화번호 복사`}>
      {state === "done" ? "복사했어요" : state === "fail" ? "복사하지 못했어요" : "번호 복사"}
    </button>
  );
}

function Center({ s }) {
  return (
    <li className="center">
      <div className="center-main">
        <h3 className="center-name">{s.name}</h3>
        <p className="center-kind">{s.kind}</p>
        <p className="center-addr">{s.address}</p>
      </div>
      <dl className="center-meta">
        <div>
          <dt>운영</dt>
          <dd>{s.hours || "확인 필요"}</dd>
        </div>
        <div>
          <dt>휴무</dt>
          <dd>{s.closed ? s.closed.replace(/\s*휴무$/, "") : "공개된 휴무일 없음"}</dd>
        </div>
        <div>
          <dt>보호 동물</dt>
          <dd>{s.species || "확인 필요"}</dd>
        </div>
      </dl>
      <div className="center-act">
        {s.tel ? (
          <>
            <a className="btn" href={`tel:${s.tel}`}>
              {s.tel}
            </a>
            <CopyButton value={s.tel} name={s.name} />
          </>
        ) : (
          <p className="no-tel">
            전화번호가 공개되지 않았어요.{" "}
            <a href={OFFICIAL_URL}>국가동물보호정보시스템에서 찾기</a>
          </p>
        )}
      </div>
    </li>
  );
}

export default function Region() {
  const { key } = useParams();
  const info = regionInfo(key);

  const [q, setQ] = useState("");
  const [kinds, setKinds] = useState([]);
  const [species, setSpecies] = useState([]);
  const [only24, setOnly24] = useState(false);

  // 지역이 바뀌면 필터를 비운다
  useEffect(() => {
    setQ("");
    setKinds([]);
    setSpecies([]);
    setOnly24(false);
  }, [key]);

  useEffect(() => {
    if (info) document.title = `${info.full} 동물보호센터 | 가까운 동물보호센터 찾기`;
  }, [info]);

  const all = useMemo(() => (info ? byRegion(key) : []), [info, key]);

  const list = useMemo(() => {
    const needle = q.trim();
    return all.filter((s) => {
      if (needle && !(s.name.includes(needle) || s.address.includes(needle))) return false;
      if (kinds.length && !kinds.includes(s.kind)) return false;
      if (species.length && !species.every((sp) => s.speciesList.includes(sp))) return false;
      if (only24 && !s.open24) return false;
      return true;
    });
  }, [all, q, kinds, species, only24]);

  if (!info) return <NotFound />;

  const toggle = (arr, setArr, v) => setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const dirty = q || kinds.length || species.length || only24;
  const reset = () => {
    setQ("");
    setKinds([]);
    setSpecies([]);
    setOnly24(false);
  };

  return (
    <>
      <section className="region-head">
        <div className="wrap">
          <h1 className="region-title">{info.full}</h1>
          <p className="hero-sub">
            공공 동물보호센터 {all.length}곳. 가기 전에 전화로 운영시간과 보호 중인 동물을 확인하세요.
          </p>
          <p className="hero-note">동물보육원 지부가 아니라 농림축산식품부 동물보호센터 정보를 바탕으로 한 목록입니다.</p>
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
              onChange={(e) => setQ(e.target.value)}
              placeholder="예: 강동구, 동물병원"
              autoComplete="off"
            />
          </label>

          <fieldset>
            <legend>구분</legend>
            {KINDS.map((k) => (
              <label key={k} className="chip">
                <input type="checkbox" checked={kinds.includes(k)} onChange={() => toggle(kinds, setKinds, k)} />
                <span>{k}</span>
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>보호 동물</legend>
            {SPECIES.map((k) => (
              <label key={k} className="chip">
                <input type="checkbox" checked={species.includes(k)} onChange={() => toggle(species, setSpecies, k)} />
                <span>{k}</span>
              </label>
            ))}
            <label className="chip">
              <input type="checkbox" checked={only24} onChange={(e) => setOnly24(e.target.checked)} />
              <span>24시간 운영</span>
            </label>
          </fieldset>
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
              <Center key={s.key} s={s} />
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
