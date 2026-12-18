import { Link } from "react-router-dom";
import RegionPicker from "../components/RegionPicker.jsx";

export default function NotFound() {
  return (
    <section className="region-head">
      <div className="wrap">
        <h1 className="region-title">찾는 페이지가 없어요</h1>
        <p className="hero-sub">주소가 바뀌었거나 없는 지역일 수 있어요. 아래에서 지역을 고르거나 처음으로 돌아가세요.</p>
        <p>
          <Link className="btn" to="/">
            처음으로
          </Link>
        </p>
        <RegionPicker />
      </div>
    </section>
  );
}
