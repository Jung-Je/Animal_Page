import { Link, useLocation } from "react-router-dom";
import { Icon } from "./Art.jsx";
import { ORG } from "../data/org.js";

const SECTIONS = [
  ["about", "소개"],
  ["activities", "주요 활동"],
  ["services", "이용 안내"],
  ["adopt", "입양"],
  ["find", "지역별 센터"],
];

export default function Masthead() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <Icon name="paw" size={20} />
          </span>
          동물보육원 소개
        </Link>
        <nav aria-label="페이지 안내" className={onHome ? "masthead-nav" : "masthead-nav is-sub"}>
          {onHome ? (
            SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={go(id)}>
                {label}
              </a>
            ))
          ) : (
            <Link to="/">처음으로</Link>
          )}
        </nav>
        {onHome ? (
          <a className="btn btn-small masthead-cta" href={`tel:${ORG.phoneTel}`} aria-label="상담 전화 걸기">
            <Icon name="phone" size={16} />
            <span>상담 전화</span>
          </a>
        ) : null}
      </div>
    </header>
  );
}
