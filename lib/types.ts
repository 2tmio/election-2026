// 출처가 있는 필드를 감싸는 핵심 패턴
export interface SourcedField<T> {
  value: T | null;
  sourceId: string | null;
}

// 출처 타입
export type SourceType = "선관위" | "공식사이트" | "언론보도" | "공식SNS";
export type SourceStatus = "verified" | "needs_verification" | "unavailable";

export interface Source {
  id: string;
  url: string;
  type: SourceType;
  label: string;
  status: SourceStatus;
  accessedAt: string; // ISO date
}

// 후보자 상태
export type CandidateStatus = "예비후보자" | "후보자";

// 선거 유형
export type ElectionType = "시도지사" | "구시군장" | "시도의원" | "구시군의원" | "교육감";

// 정당
export type PartyName =
  | "더불어민주당"
  | "국민의힘"
  | "조국혁신당"
  | "개혁신당"
  | "진보당"
  | "무소속";

// 후보자
export interface Candidate {
  id: string;
  name: string;
  party: PartyName;
  candidateNumber: number | null; // null = 예비후보자 (기호 없음)
  regionId: string;
  candidateStatus: CandidateStatus;
  electionType: ElectionType;
  career: SourcedField<string[]>;
  education: SourcedField<string[]>;
  partyStance: SourcedField<string>;
}

// 공약 카테고리
export type PledgeCategory =
  | "경제"
  | "복지"
  | "교통"
  | "환경"
  | "교육"
  | "안전";

// 공약
export interface Pledge {
  id: string;
  candidateId: string;
  category: PledgeCategory;
  title: string;
  summary: string;
  sourceId: string;
}

// 지역 (시/도)
export interface Region {
  id: string;
  name: string;
  shortName: string;
  svgPathData: string;
  center: { x: number; y: number };
}

// 뉴스 기사
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: string;
  publishedAt: string;
  importance: "high" | "medium" | "low";
  candidateIds: string[];
  regionIds: string[];
  crawledAt: string;
}

// 파이프라인 메타데이터
export interface PipelineMeta {
  version: number;
  lastUpdatedAt: string;
  pipelineStatus: "success" | "partial" | "failed";
  candidateCount: number;
  pledgeCount: number;
  sourceCount: number;
}
