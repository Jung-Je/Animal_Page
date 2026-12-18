import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Masthead from "./components/Masthead.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Region from "./pages/Region.jsx";
import Center from "./pages/Center.jsx";
import NotFound from "./pages/NotFound.jsx";

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
