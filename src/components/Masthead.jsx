import { Link, useLocation } from "react-router-dom";

const SECTIONS = [
  ["about", "소개"],
  ["activities", "주요 활동"],
  ["services", "이용 안내"],
  ["adopt", "입양"],
  ["find", "지역별 센터"],
  ["contact", "상담"],
];

export default function Masthead() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  const go = (id) => (e) => {
    if (!onHome) return; // 다른 페이지에서는 홈으로 이동한 뒤 직접 찾는다
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link to="/" className="brand">
          동물보육원 소개
        </Link>
        <nav aria-label="페이지 안내" className="masthead-nav">
          {SECTIONS.map(([id, label]) =>
            onHome ? (
              <a key={id} href={`#${id}`} onClick={go(id)}>
                {label}
              </a>
            ) : null
          )}
          {!onHome && <Link to="/">처음으로</Link>}
        </nav>
      </div>
    </header>
  );
}
