import raw from "../data/shelters.json";

export const REGIONS = [
  { key: "서울", full: "서울특별시" },
  { key: "부산", full: "부산광역시" },
  { key: "대구", full: "대구광역시" },
  { key: "인천", full: "인천광역시" },
  { key: "전남광주", full: "전남광주통합특별시" },
  { key: "대전", full: "대전광역시" },
  { key: "울산", full: "울산광역시" },
  { key: "세종", full: "세종특별자치시" },
  { key: "경기", full: "경기도" },
  { key: "강원", full: "강원특별자치도" },
  { key: "충북", full: "충청북도" },
  { key: "충남", full: "충청남도" },
  { key: "전북", full: "전북특별자치도" },
  { key: "경북", full: "경상북도" },
  { key: "경남", full: "경상남도" },
  { key: "제주", full: "제주특별자치도" },
];

// 주소 맨 앞 시·도 이름(옛 이름 포함)이 어느 지역인지
const ADDRESS_SIDO = {
  서울특별시: "서울",
  부산광역시: "부산",
  대구광역시: "대구",
  인천광역시: "인천",
  광주광역시: "전남광주",
  전남광주통합특별시: "전남광주",
  전라남도: "전남광주",
  대전광역시: "대전",
  울산광역시: "울산",
  세종특별자치시: "세종",
  경기도: "경기",
  강원특별자치도: "강원",
  강원도: "강원",
  충청북도: "충북",
  충청남도: "충남",
  충남: "충남",
  전북특별자치도: "전북",
  전라북도: "전북",
  경상북도: "경북",
  경상남도: "경남",
  제주특별자치도: "제주",
};

export const KIND_HOSPITAL = "동물병원";
export const KIND_GOV = "지자체";
export const KIND_SHELTER = "보호소·단체";

// 공식 자료의 센터 유형이 동물병원이면 동물병원, 이름에 구청·시청 등이 들어가면 지자체로 본다.
function kindOf(s) {
  if (s.type === "동물병원") return KIND_HOSPITAL;
  if (/(구청|시청|군청|도청|사업소|보건소)/.test(s.name)) return KIND_GOV;
  return KIND_SHELTER;
}

export const SHELTERS = raw.map((s) => ({
  ...s,
  key: `${s.region}-${s.id}`,
  kind: kindOf(s),
  speciesList: s.species,
  open24: s.hours === "24시간",
}));

// 센터 소재지가 관할 지역과 다른 시·도에 있으면 그 시·도 이름을 돌려준다.
export function locatedElsewhere(s) {
  const first = s.address.split(/\s+/)[0];
  const at = ADDRESS_SIDO[first];
  return at && at !== s.region ? first : null;
}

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
  cats: SHELTERS.filter((s) => s.speciesList.includes("고양이")).length,
  topHours,
  topHoursCount,
};

export const COLLECTED_AT = "2026-12-18";
export const SOURCE_URL = "https://www.animal.go.kr/front/awtis/institution/institutionList.do?menuNo=1000000059";
export const OFFICIAL_URL = "https://www.animal.go.kr";
