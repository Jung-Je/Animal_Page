import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { REGIONS, countOf } from "../lib/data.js";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 전단지 아래쪽에 뜯어 가는 칸. 지역 이동 메뉴이고, 지금 보고 있는 지역은 이미 뜯겨 있다.
export default function TearStrip({ current = null, label = "지역을 눌러 센터 목록 보기" }) {
  const navigate = useNavigate();
  const [tearing, setTearing] = useState(null);

  const onClick = (key) => (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (reduceMotion()) {
      navigate(`/region/${key}`);
      return;
    }
    setTearing(key);
    window.setTimeout(() => navigate(`/region/${key}`), 260);
  };

  return (
    <nav className="tear" aria-label="지역별 동물보호센터">
      <p className="tear-label">{label}</p>
      <ul className="tear-row">
        {REGIONS.map((r) => {
          const isCurrent = r.key === current;
          const n = countOf(r.key);
          return (
            <li key={r.key} className={`tab${isCurrent ? " is-gone" : ""}${tearing === r.key ? " is-tearing" : ""}`}>
              {isCurrent ? (
                <span className="tab-body" aria-current="page">
                  <span className="tab-name">{r.key}</span>
                  <span className="tab-count">지금 보는 곳</span>
                </span>
              ) : (
                <Link
                  to={`/region/${r.key}`}
                  className="tab-body"
                  onClick={onClick(r.key)}
                  aria-label={`${r.full} 동물보호센터 ${n}곳 보기`}
                >
                  <span className="tab-name">{r.key}</span>
                  <span className="tab-count">{n}곳</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
