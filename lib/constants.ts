import type { PartyName, PledgeCategory, CandidateStatus, ElectionType } from "./types";

// 정당 색상
export const PARTY_COLORS: Record<PartyName, string> = {
  더불어민주당: "#004EA2",
  국민의힘: "#E61E2B",
  조국혁신당: "#003DA5",
  개혁신당: "#FF6600",
  진보당: "#D6001C",
  무소속: "#808080",
};

// 정당 배경색 (연한 버전)
export const PARTY_BG_COLORS: Record<PartyName, string> = {
  더불어민주당: "#E6F0FA",
  국민의힘: "#FDE8E9",
  조국혁신당: "#E6EBF5",
  개혁신당: "#FFF0E6",
  진보당: "#FAE6E8",
  무소속: "#F0F0F0",
};

// 이슈 카테고리
export const PLEDGE_CATEGORIES: PledgeCategory[] = [
  "경제",
  "복지",
  "교통",
  "환경",
  "교육",
  "안전",
];

export const CATEGORY_ICONS: Record<PledgeCategory, string> = {
  경제: "💰",
  복지: "🤝",
  교통: "🚌",
  환경: "🌿",
  교육: "📚",
  안전: "🛡️",
};

// 후보 상태 라벨
export const CANDIDATE_STATUS_LABELS: Record<CandidateStatus, string> = {
  "예비후보자": "예비후보",
  "후보자": "후보",
};

// 선거 유형 라벨
export const ELECTION_TYPE_LABELS: Record<ElectionType, string> = {
  "시도지사": "시도지사",
  "구시군장": "구시군장",
  "시도의원": "시도의원",
  "구시군의원": "구시군의원",
  "교육감": "교육감",
};

// sgTypecode 매핑
export const SG_TYPECODE_MAP: Record<string, ElectionType> = {
  "3": "시도지사",
  "4": "구시군장",
  "5": "시도의원",
  "6": "구시군의원",
  "7": "교육감",
};

// 법적 고지문
export const LEGAL_DISCLAIMER = `본 서비스는 제9회 전국동시지방선거(2026.6.3) 유권자 정보 제공을 목적으로 합니다.
모든 정보는 공식 출처에 기반하며, 특정 후보나 정당을 지지·추천하지 않습니다.
정보의 정확성을 위해 노력하나, 최종 확인은 중앙선거관리위원회(nec.go.kr)를 참고하시기 바랍니다.`;

export const COPYRIGHT_NOTICE =
  "이 서비스는 선거법을 준수하며, 후보자 추천·비방 목적이 아닌 순수 정보 제공 서비스입니다.";

// 서비스 종료일
export const SERVICE_END_DATE = "2026-05-15";

// 선거일
export const ELECTION_DATE = "2026-06-03";
