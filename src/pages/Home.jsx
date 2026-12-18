import { useEffect } from "react";
import TearStrip from "../components/TearStrip.jsx";
import { STATS, OFFICIAL_URL, KIND_HOSPITAL, KIND_GOV, KIND_SHELTER } from "../lib/data.js";

const SITUATIONS = [
  [
    "길에서 주인 없는 동물을 만났을 때",
    "다쳤거나 주인을 찾지 못한 동물은 발견한 곳을 맡은 시·군·구청이나 지정 보호센터에 연락해 구조 여부를 확인합니다.",
  ],
  [
    "반려동물을 잃어버렸을 때",
    "잃어버린 곳에서 가까운 센터부터 보호 중인 동물이 있는지 묻습니다. 멀리 이동했을 수 있으니 이웃 시·군 센터까지 함께 확인하세요.",
  ],
  [
    "입양할 동물을 찾을 때",
    "센터에서 공고 중인 동물을 직접 만나 보고 입양 상담을 받을 수 있습니다. 입양 조건은 센터마다 다릅니다.",
  ],
  [
    "더는 키울 수 없을 때",
    "개인 파양을 받는지, 받는다면 어떤 조건인지는 센터마다 다릅니다. 데려가기 전에 먼저 전화로 문의하세요.",
  ],
];

const ROLES = [
  ["구조와 보호", "구조한 동물을 치료하고 센터 안에서 돌봅니다."],
  ["공고와 반환", "보호 중인 동물을 공고하고, 주인이 나타나면 돌려보냅니다."],
  ["입양 연결", "주인을 찾지 못한 동물은 새 가족을 만날 수 있도록 입양 절차로 이어 갑니다."],
];

const STEPS = [
  ["전화로 문의", "보호 중인 동물이 있는지, 방문할 수 있는 시간이 언제인지 먼저 묻습니다."],
  ["방문 예약", "휴무일과 운영시간이 센터마다 다릅니다. 가는 날짜와 시간을 정해 두세요."],
  ["동물 확인", "센터에서 동물을 직접 만나 잃어버린 반려동물이 맞는지, 함께 지낼 수 있는지 살펴봅니다."],
  ["상담과 서류", "신분 확인과 상담을 거치고, 입양이라면 센터가 정한 서류를 작성합니다."],
  ["인계", "절차를 마치면 동물을 데려갑니다. 이후 안부를 묻는 센터도 있습니다."],
];

const FAQ = [
  [
    "동물병원이 센터 목록에 있는 이유는 무엇인가요?",
    `지자체가 동물병원을 보호센터로 지정하는 경우가 있습니다. 이 목록에서는 ${STATS.hospital}곳이 동물병원입니다. 이름에 병원이 들어가 있어도 보호 중인 동물 문의를 받습니다.`,
  ],
  [
    "방문하기 전에 꼭 전화해야 하나요?",
    "네. 운영시간과 휴무일은 바뀔 수 있고, 예약을 받아야 들어갈 수 있는 곳도 있습니다. 전화로 확인한 뒤 가는 것이 안전합니다.",
  ],
  [
    "전화번호가 없는 센터는 어떻게 하나요?",
    `원본 자료에 번호가 가려져 있는 곳이 ${STATS.noTel}곳 있습니다. 해당 센터는 번호 대신 안내를 표시했고, 국가동물보호정보시스템에서 연락처를 찾을 수 있습니다.`,
  ],
  [
    "입양 비용은 얼마인가요?",
    "이 페이지에는 비용 정보가 없습니다. 입양 비용과 지원 여부는 센터와 지자체마다 다르니 문의할 때 함께 물어보세요.",
  ],
  [
    "다른 지역 센터에도 문의할 수 있나요?",
    "문의는 할 수 있지만, 구조와 공고는 보통 발견한 지역을 맡은 센터가 담당합니다. 잃어버린 동물을 찾는다면 이웃 지역 센터도 함께 확인해 보세요.",
  ],
];

export default function Home() {
  useEffect(() => {
    document.title = "가까운 동물보호센터 찾기";
  }, []);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <h1 className="hero-title">
            <span className="hero-line">동물을 만났거나 잃어버렸다면</span>
            <span className="hero-line hl">가까운 센터에 먼저 전화하세요</span>
          </h1>
          <p className="hero-sub">
            전국 {STATS.regions}개 시·도, 동물보호센터 {STATS.total}곳의 주소와 운영시간, 전화번호를 지역별로 모았습니다.
          </p>
        </div>
        <div className="wrap">
          <TearStrip />
        </div>
      </section>

      <section id="situations" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">이럴 때 찾아가세요</h2>
          <dl className="rows">
            {SITUATIONS.map(([t, d]) => (
              <div className="row" key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="role" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">센터가 하는 일</h2>
          <div>
            <dl className="rows">
              {ROLES.map(([t, d]) => (
                <div className="row" key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <p className="aside">
              운영 방식은 지역마다 다릅니다. 지자체가 직접 운영하는 곳도 있고, 협회나 동물병원에 맡기는 곳도 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section id="process" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">이용 순서</h2>
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="step-no" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="status" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">모은 센터의 현황</h2>
          <div>
            <p className="lead">
              가장 흔한 운영시간은 평일 {STATS.topHours}이며 {STATS.topHoursCount}곳이 이렇게 엽니다. 24시간 문을 여는 곳은{" "}
              {STATS.open24}곳이고, 일요일에 쉬는 곳은 {STATS.sundayClosed}곳입니다.
            </p>
            <table className="table">
              <caption>운영 주체별 센터 수 (이름으로 구분한 값이라 실제와 다를 수 있습니다)</caption>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col" className="num">
                    센터 수
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{KIND_SHELTER}·보호소</th>
                  <td className="num">{STATS.shelter}</td>
                </tr>
                <tr>
                  <th scope="row">{KIND_HOSPITAL} 지정</th>
                  <td className="num">{STATS.hospital}</td>
                </tr>
                <tr>
                  <th scope="row">{KIND_GOV} 직접 운영·접수</th>
                  <td className="num">{STATS.gov}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="faq" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">자주 묻는 질문</h2>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="block closing">
        <div className="wrap closing-inner">
          <h2 className="closing-title">지역을 골라 전화해 보세요</h2>
          <p>
            목록에 없는 센터나 최신 정보는 <a href={OFFICIAL_URL}>국가동물보호정보시스템</a>에서 확인할 수 있습니다.
          </p>
          <TearStrip label="지역을 눌러 센터 목록 보기" />
        </div>
      </section>
    </>
  );
}
