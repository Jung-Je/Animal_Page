import { Link, useLocation } from "react-router-dom";

const SECTIONS = [
  ["situations", "이럴 때"],
  ["role", "센터가 하는 일"],
  ["process", "이용 순서"],
  ["status", "현황"],
  ["faq", "자주 묻는 질문"],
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
          가까운 동물보호센터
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
