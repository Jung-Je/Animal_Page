import { Link } from "react-router-dom";
import { REGIONS, countOf } from "../lib/data.js";

// 시·도 선택. 지금 보고 있는 지역은 강조해서 보여 준다.
export default function RegionPicker({ current = null, label }) {
  return (
    <nav className="picker" aria-label="지역별 동물보호센터">
      {label ? <p className="picker-label">{label}</p> : null}
      <ul className="picker-grid">
        {REGIONS.map((r) => {
          const isCurrent = r.key === current;
          const n = countOf(r.key);
          return (
            <li key={r.key}>
              {isCurrent ? (
                <span className="pick is-current" aria-current="page">
                  <span className="pick-name">{r.key}</span>
                  <span className="pick-count">{n}곳</span>
                </span>
              ) : (
                <Link className="pick" to={`/region/${r.key}`} aria-label={`${r.full} 동물보호센터 ${n}곳 보기`}>
                  <span className="pick-name">{r.key}</span>
                  <span className="pick-count">{n}곳</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
