import { useEffect, useRef } from "react";
import RegionPicker from "../components/RegionPicker.jsx";
import { Icon } from "../components/Art.jsx";
import { PHOTOS } from "../data/photos.js";
import { STATS, OFFICIAL_URL } from "../lib/data.js";
import { useReveal, CountUp } from "../lib/motion.jsx";
import { ORG, ACTIVITIES, SERVICES, ADOPT_KINDS, PROCESS, HOTEL_REGIONS, JOIN, FAQ } from "../data/org.js";

const ACTIVITY_ICONS = ["shield", "heart", "home", "lifebuoy", "search", "leaf"];
const JOIN_ICONS = ["home", "book", "users"];

function Section({ id, tone = "white", title, lead, children }) {
  return (
    <section id={id} className={`sec sec-${tone}`}>
      <div className="wrap">
        <header className="sec-head">
          <h2>{title}</h2>
          {lead ? <p>{lead}</p> : null}
        </header>
        {children}
      </div>
    </section>
  );
}

function Contact({ onDark = false }) {
  return (
    <div className={`contact-actions${onDark ? " on-dark" : ""}`}>
      <a className="btn" href={`tel:${ORG.phoneTel}`}>
        <Icon name="phone" size={18} />
        <span className="num">전화 상담 {ORG.phone}</span>
      </a>
      <a className="btn btn-outline" href={ORG.kakao} target="_blank" rel="noreferrer">
        <Icon name="chat" size={18} />
        <span>카카오톡 상담 (24시간)</span>
      </a>
    </div>
  );
}

export default function Home() {
  const scope = useRef(null);
  useEffect(() => {
    document.title = `${ORG.name} 소개`;
  }, []);
  useReveal(scope);

  return (
    <div ref={scope}>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">{ORG.name}</h1>
            <p className="hero-tagline">머물 곳이 필요한 동물에게 새 가족이 생기기까지, 곁에서 함께합니다.</p>
            <p className="hero-sub">
              동물을 구조해 보호하고, 입양을 연결하고, 잃어버린 동물을 찾습니다. 홈페이지 기준으로 전국 {ORG.branches}개
              지부가 있습니다.
            </p>
            <Contact />
            <p className="hero-note">전화 상담은 {ORG.phoneHours}, 카카오톡 상담은 24시간입니다.</p>
            <p className="hero-find">
              가까운 공공 동물보호센터를 찾고 계신가요?{" "}
              <a
                href="#find"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("find")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                지역별 보호센터 찾기
              </a>
            </p>
          </div>
          <div className="hero-visual">
            <img
              className="photo photo-hero"
              src={PHOTOS.hero.src}
              width={PHOTOS.hero.width}
              height={PHOTOS.hero.height}
              alt={PHOTOS.hero.alt}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section id="about" className="sec sec-white sec-about">
        <div className="wrap about-grid">
          <div>
            <h2 className="about-title">단체 소개</h2>
            <div className="prose">
              <p>
                한국 동물보육원 연합회는 보호가 필요한 동물을 구조해 안전하게 돌보고, 새 가족을 만날 수 있도록 입양을
                연결하는 동물보호 단체입니다. {ORG.operator}가 운영합니다.
              </p>
              <p>
                구조와 보호, 위탁 관리, 실종동물 수색, 동물 사체 처리, 현장 소독까지 동물과 관련된 일을 폭넓게 맡으며
                동물과 보호자, 지역사회를 잇는 역할을 합니다. 반려동물을 주제로 한 강의도 하고, 여러 단체와 협약을
                맺고 활동합니다.
              </p>
            </div>
            <img
              className="photo photo-about"
              src={PHOTOS.shelter.src}
              width={PHOTOS.shelter.width}
              height={PHOTOS.shelter.height}
              alt={PHOTOS.shelter.alt}
              loading="lazy"
            />
          </div>
          <ul className="facts">
            <li>
              <span className="fact-icon">
                <Icon name="home" />
              </span>
              <div>
                <strong>
                  전국 <span className="num"><CountUp to={ORG.branches} /></span>개 지부
                </strong>
                <p>홈페이지 소개 기준입니다.</p>
              </div>
            </li>
            <li>
              <span className="fact-icon">
                <Icon name="chat" />
              </span>
              <div>
                <strong>24시간 카카오톡 상담</strong>
                <p>전화 상담은 {ORG.phoneHours}에 받습니다.</p>
              </div>
            </li>
            <li>
              <span className="fact-icon">
                <Icon name="shield" />
              </span>
              <div>
                <strong>안락사 없는 동물 보호센터</strong>
                <p>홈페이지에서 이렇게 소개합니다.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <Section id="activities" tone="tint" title="주요 활동" lead="구조부터 입양, 실종동물 수색까지 동물 곁에서 하는 일입니다.">
        <ul className="cards">
          {ACTIVITIES.map(([t, d], i) => (
            <li className="card" key={t}>
              <h3>
                <Icon name={ACTIVITY_ICONS[i]} size={24} />
                {t}
              </h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="services" title="이럴 때 이용하세요" lead="상황에 맞는 서비스를 골라 상담을 시작하세요.">
        <ul className="svc-list">
          {SERVICES.map(([when, name, d]) => (
            <li key={name} className="svc">
              <div className="svc-head">
                <h3>{when}</h3>
                <span className="pill">{name}</span>
              </div>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="process" tone="tint" title="입소는 이렇게 진행돼요" lead="처음 문의하는 분도 순서대로 따라올 수 있습니다.">
        <ol className="timeline">
          {PROCESS.map(([t, d], i) => (
            <li key={t}>
              <span className="tl-no num" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <p className="note-center">입소 절차와 필요한 서류는 지부와 동물의 상태에 따라 달라집니다. 반드시 상담으로 확인하세요.</p>
      </Section>

      <Section id="adopt" title="입양 안내" lead="가족을 기다리는 동물을 종류별로 소개합니다.">
        <div className="adopt-panel">
          <div className="adopt-text">
            <p>
              마음에 드는 동물의 게시글에 적힌 담당자 연락처로 문의하면 입양이나 임시보호를 자세히 안내받을 수 있습니다.
              일부 동물은 양육비를 지원합니다.
            </p>
            <ul className="pills pills-light" aria-label="입양 동물 종류">
              {ADOPT_KINDS.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <a className="btn btn-white adopt-btn" href={ORG.site} target="_blank" rel="noreferrer">
              입양 게시판 보러 가기
            </a>
          </div>
          <img
            className="photo photo-adopt"
            src={PHOTOS.adopt.src}
            width={PHOTOS.adopt.width}
            height={PHOTOS.adopt.height}
            alt={PHOTOS.adopt.alt}
            loading="lazy"
          />
        </div>
      </Section>

      <Section id="hotel" tone="tint" title="호텔링 가능 지역" lead="홈페이지 메뉴에 올라와 있는 지역입니다. 예약과 요금은 지부에 문의하세요.">
        <ul className="hotel">
          {HOTEL_REGIONS.map(([r, d]) => (
            <li key={r}>
              <strong>{r}</strong>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="join" title="함께하기">
        <ul className="cards cards-3">
          {JOIN.map(([t, d], i) => (
            <li className="card" key={t}>
              <h3>
                <Icon name={JOIN_ICONS[i]} size={24} />
                {t}
              </h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="faq" tone="tint" title="자주 묻는 질문">
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>
                <span>{q}</span>
                <span className="faq-icon">
                  <Icon name="plus" size={20} />
                </span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section
        id="find"
        title="지역별 보호센터"
        lead="가까운 공공 동물보호센터도 찾아볼 수 있게 국가동물보호정보시스템에 등록된 동물보호센터 목록을 모았습니다. 동물보육원 지부가 아닙니다."
      >
        <dl className="stat-row">
          <div>
            <dt>시·도</dt>
            <dd className="num">
              <CountUp to={STATS.regions} />
            </dd>
          </div>
          <div>
            <dt>공공 보호센터</dt>
            <dd className="num">
              <CountUp to={STATS.total} />
            </dd>
          </div>
          <div>
            <dt>24시간 운영</dt>
            <dd className="num">
              <CountUp to={STATS.open24} />
            </dd>
          </div>
        </dl>
        <RegionPicker label="지역을 눌러 센터 목록 보기" />
        <p className="note-center">
          가장 흔한 운영시간은 평일 <span className="num">{STATS.topHours}</span>(<span className="num">{STATS.topHoursCount}</span>
          곳)이고, 24시간 여는 곳은 {STATS.open24}곳입니다. 공식 유형으로 보면 동물병원이 {STATS.hospital}곳이고, 구청·시청 등 지자체가 직접 받는 곳은 {STATS.gov}곳, 나머지 보호소·단체는 {STATS.shelter}곳입니다.
        </p>
      </Section>

      <section id="contact" className="sec sec-blue">
        <div className="wrap contact-band">
          <h2>상담이 필요하다면 먼저 연락하세요</h2>
          <p>
            동물의 종류, 나이, 건강 상태, 사는 지역을 알려 주시면 안내가 빠릅니다. 목록에 없는 공공 센터의 최신 정보는{" "}
            <a href={OFFICIAL_URL}>국가동물보호정보시스템</a>에서 볼 수 있습니다.
          </p>
          <Contact onDark />
        </div>
      </section>
    </div>
  );
}
