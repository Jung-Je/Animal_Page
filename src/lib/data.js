import raw from "../data/shelters.json";

export const REGIONS = [
  { key: "서울", full: "서울특별시" },
  { key: "부산", full: "부산광역시" },
  { key: "대구", full: "대구광역시" },
  { key: "인천", full: "인천광역시" },
  { key: "광주", full: "광주광역시" },
  { key: "대전", full: "대전광역시" },
  { key: "울산", full: "울산광역시" },
  { key: "세종", full: "세종특별자치시" },
  { key: "경기", full: "경기도" },
  { key: "강원", full: "강원특별자치도" },
  { key: "충북", full: "충청북도" },
  { key: "충남", full: "충청남도" },
  { key: "전북", full: "전북특별자치도" },
  { key: "전남", full: "전라남도" },
  { key: "경북", full: "경상북도" },
  { key: "경남", full: "경상남도" },
  { key: "제주", full: "제주특별자치도" },
];

export const KIND_HOSPITAL = "동물병원";
export const KIND_GOV = "지자체";
export const KIND_SHELTER = "보호센터";

// 이름으로 운영 주체를 추정한다. 원본 자료에는 구분 항목이 없다.
function kindOf(name) {
  if (/병원|메디컬|클리닉|의료/.test(name)) return KIND_HOSPITAL;
  if (/(구청|시청|군청|도청|사업소|보건소)/.test(name)) return KIND_GOV;
  return KIND_SHELTER;
}

function speciesList(text) {
  return text
    ? text
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];
}

export const SHELTERS = raw.map((s) => ({
  ...s,
  key: `${s.region}-${s.id}`,
  kind: kindOf(s.name),
  speciesList: speciesList(s.species),
  open24: s.hours.includes("24시간"),
}));

export const byRegion = (key) => SHELTERS.filter((s) => s.region === key);
export const regionInfo = (key) => REGIONS.find((r) => r.key === key);
export const countOf = (key) => byRegion(key).length;

function mostCommon(values) {
  const m = new Map();
  for (const v of values) if (v) m.set(v, (m.get(v) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1])[0];
}

const [topHours, topHoursCount] = mostCommon(SHELTERS.map((s) => s.hours));

export const STATS = {
  total: SHELTERS.length,
  regions: REGIONS.length,
  hospital: SHELTERS.filter((s) => s.kind === KIND_HOSPITAL).length,
  gov: SHELTERS.filter((s) => s.kind === KIND_GOV).length,
  shelter: SHELTERS.filter((s) => s.kind === KIND_SHELTER).length,
  open24: SHELTERS.filter((s) => s.open24).length,
  noTel: SHELTERS.filter((s) => !s.tel).length,
  sundayClosed: SHELTERS.filter((s) => s.closed.includes("일요일")).length,
  cats: SHELTERS.filter((s) => s.speciesList.includes("고양이")).length,
  topHours,
  topHoursCount,
};

export const COLLECTED_AT = "2026-12-18";
export const SOURCE_URL = "https://petazit.com/missing/shelters";
export const OFFICIAL_URL = "https://www.animal.go.kr";
