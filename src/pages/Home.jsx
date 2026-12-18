import { useEffect } from "react";
import TearStrip from "../components/TearStrip.jsx";
import { STATS, OFFICIAL_URL } from "../lib/data.js";
import {
  ORG,
  ACTIVITIES,
  SERVICES,
  ADOPT_KINDS,
  PROCESS,
  HOTEL_REGIONS,
  JOIN,
  FAQ,
} from "../data/org.js";

function Contact({ className = "" }) {
  return (
    <div className={`contact-actions ${className}`}>
      <a className="btn" href={`tel:${ORG.phoneTel}`}>
        전화 상담 {ORG.phone}
      </a>
      <a className="btn btn-quiet" href={ORG.kakao} target="_blank" rel="noreferrer">
        카카오톡 상담 (24시간)
      </a>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = `${ORG.name} 소개`;
  }, []);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <h1 className="hero-title">
            <span className="hero-line">{ORG.name}</span>
            <span className="hero-line hl">머물 곳이 필요한 동물에게 새 가족이 생기기까지</span>
          </h1>
          <p className="hero-sub">
            동물을 구조해 보호하고, 입양을 연결하고, 잃어버린 동물을 찾습니다. 홈페이지 기준으로 전국 {ORG.branches}개
            지부가 있고, 전화와 카카오톡으로 상담을 받습니다.
          </p>
          <Contact />
          <p className="hero-note">
            전화 상담은 {ORG.phoneHours}, 카카오톡 상담은 24시간입니다.
          </p>
        </div>
      </section>

      <section id="about" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">단체 소개</h2>
          <div className="prose">
            <p>
              한국 동물보육원 연합회는 보호가 필요한 동물을 구조해 안전하게 돌보고, 새 가족을 만날 수 있도록 입양을
              연결하는 동물보호 단체입니다. {ORG.operator}가 운영합니다.
            </p>
            <p>
              구조와 보호, 위탁 관리, 실종동물 수색, 동물 사체 처리, 현장 소독까지 동물과 관련된 일을 폭넓게 맡으며
              동물과 보호자, 지역사회를 잇는 역할을 합니다. 반려동물을 주제로 한 강의도 하고, 여러 단체와 협약을 맺고
              활동합니다.
            </p>
            <p>
              홈페이지에서는 이곳을 "잠시 머무는 쉼터이자 새로운 출발"이라고 소개하며, 안락사 없는 동물 보호센터로
              운영한다고 밝힙니다.
            </p>
          </div>
        </div>
      </section>

      <section id="activities" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">주요 활동</h2>
          <dl className="rows">
            {ACTIVITIES.map(([t, d]) => (
              <div className="row" key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">이럴 때 이용하세요</h2>
          <dl className="rows">
            {SERVICES.map(([when, name, d]) => (
              <div className="row" key={name}>
                <dt>
                  {when}
                  <span className="svc-name">{name}</span>
                </dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="process" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">입소는 이렇게 진행돼요</h2>
          <div>
            <ol className="steps">
              {PROCESS.map(([t, d], i) => (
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
            <p className="aside">
              입소 절차와 필요한 서류는 지부와 동물의 상태에 따라 달라집니다. 반드시 상담으로 확인하세요.
            </p>
          </div>
        </div>
      </section>

      <section id="adopt" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">입양 안내</h2>
          <div className="prose">
            <p>
              보호 중인 동물은 아래 종류로 나누어 소개합니다. 동물을 고른 뒤 게시글에 적힌 담당자에게 연락하면 입양이나
              임시보호를 자세히 안내받을 수 있습니다. 일부 동물은 양육비를 지원합니다.
            </p>
            <ul className="pills" aria-label="입양 동물 종류">
              {ADOPT_KINDS.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <p>
              <a href={ORG.site}>동물보육원 홈페이지</a>의 입양 게시판에서 지금 가족을 기다리는 동물을 볼 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section id="hotel" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">호텔링 가능 지역</h2>
          <div>
            <dl className="rows">
              {HOTEL_REGIONS.map(([r, d]) => (
                <div className="row row-tight" key={r}>
                  <dt>{r}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <p className="aside">홈페이지 메뉴에 올라와 있는 지역입니다. 예약과 요금은 지부에 문의하세요.</p>
          </div>
        </div>
      </section>

      <section id="join" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">함께하기</h2>
          <dl className="rows">
            {JOIN.map(([t, d]) => (
              <div className="row" key={t}>
                <dt>{t}</dt>
                <dd>{d}</dd>
              </div>
            ))}
          </dl>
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

      <section id="find" className="block">
        <div className="wrap block-grid">
          <h2 className="block-title">지역별 보호센터</h2>
          <div>
            <p className="lead">
              가까운 공공 동물보호센터도 함께 찾아볼 수 있게 전국 {STATS.regions}개 시·도의 센터 {STATS.total}곳을
              모았습니다. 동물보육원 지부가 아니라 농림축산식품부 동물보호센터 정보를 바탕으로 한 목록입니다.
            </p>
            <p className="aside">
              가장 흔한 운영시간은 평일 {STATS.topHours}({STATS.topHoursCount}곳)이고, 24시간 여는 곳은 {STATS.open24}곳입니다.
              이름으로 구분하면 보호센터·보호소 {STATS.shelter}곳, 동물병원 지정 {STATS.hospital}곳, 지자체 접수 {STATS.gov}곳입니다.
            </p>
          </div>
        </div>
        <div className="wrap">
          <TearStrip />
        </div>
      </section>

      <section id="contact" className="block closing">
        <div className="wrap closing-inner">
          <h2 className="closing-title">상담이 필요하다면 먼저 연락하세요</h2>
          <p>
            동물의 종류, 나이, 건강 상태, 사는 지역을 알려 주시면 안내가 빠릅니다. 목록에 없는 공공 센터의 최신 정보는{" "}
            <a href={OFFICIAL_URL}>국가동물보호정보시스템</a>에서 볼 수 있습니다.
          </p>
          <Contact className="on-dark" />
        </div>
      </section>
    </>
  );
}
