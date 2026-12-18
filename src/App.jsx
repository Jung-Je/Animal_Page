import { useEffect, useRef } from "react";
import { HashRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Masthead from "./components/Masthead.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Region from "./pages/Region.jsx";
import Center from "./pages/Center.jsx";
import NotFound from "./pages/NotFound.jsx";

// 새 페이지로 가면 맨 위로, 뒤로 가기면 떠나기 전 위치로 돌아온다.
const positions = new Map();

function ScrollReset() {
  const { key } = useLocation();
  const type = useNavigationType();
  const current = useRef(key);
  current.current = key;

  useEffect(() => {
    const save = () => positions.set(current.current, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, []);

  useEffect(() => {
    const y = type === "POP" ? positions.get(key) || 0 : 0;
    window.scrollTo(0, y);
  }, [key, type]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollReset />
      <a className="skip" href="#main">
        본문 바로가기
      </a>
      <Masthead />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/region/:key" element={<Region />} />
          <Route path="/center/:key" element={<Center />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}
