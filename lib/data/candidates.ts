import type { Candidate } from "../types";

export const candidates: Candidate[] = [
  // 서울특별시
  {
    id: "seoul-1",
    name: "김영수",
    party: "더불어민주당",
    candidateNumber: null,
    regionId: "seoul",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "제21대 국회의원 (서울 강남구)",
        "서울시 정무부시장",
        "서울대학교 행정대학원 겸임교수",
      ],
      sourceId: "src-nec-seoul",
    },
    education: {
      value: ["서울대학교 법학과 졸업", "서울대학교 행정대학원 석사"],
      sourceId: "src-nec-seoul",
    },
    partyStance: {
      value: "균형 발전과 시민 복지 중심의 서울 운영을 공약으로 내세우고 있습니다.",
      sourceId: "src-kim-site",
    },
  },
  {
    id: "seoul-2",
    name: "이지혜",
    party: "국민의힘",
    candidateNumber: null,
    regionId: "seoul",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "서울시의회 의원 3선",
        "서울시 경제정책위원회 위원장",
        "한국여성경제인협회 부회장",
      ],
      sourceId: "src-nec-seoul",
    },
    education: {
      value: ["고려대학교 경제학과 졸업", "미국 컬럼비아대학교 경영학 석사"],
      sourceId: "src-nec-seoul",
    },
    partyStance: {
      value: "경제 활성화와 규제 개혁을 통한 서울의 글로벌 경쟁력 강화를 주장하고 있습니다.",
      sourceId: "src-lee-site",
    },
  },
  {
    id: "seoul-3",
    name: "박민호",
    party: "조국혁신당",
    candidateNumber: null,
    regionId: "seoul",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "시민단체 '서울시민연대' 대표",
        "환경운동연합 서울지부장",
        "서울시 시민참여위원회 위원",
      ],
      sourceId: "src-nec-seoul",
    },
    education: {
      value: ["연세대학교 사회학과 졸업"],
      sourceId: "src-nec-seoul",
    },
    partyStance: {
      value: "검찰 개혁 기조를 이어가며, 시민 참여형 자치 행정을 강조하고 있습니다.",
      sourceId: "src-park-site",
    },
  },
  // 경기도
  {
    id: "gyeonggi-1",
    name: "최수진",
    party: "더불어민주당",
    candidateNumber: null,
    regionId: "gyeonggi",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "경기도의회 의원 2선",
        "경기도 교육협력위원회 위원",
        "수원시 부시장",
      ],
      sourceId: "src-nec-gyeonggi",
    },
    education: {
      value: ["이화여자대학교 행정학과 졸업", "경기대학교 대학원 도시계획학 석사"],
      sourceId: "src-nec-gyeonggi",
    },
    partyStance: {
      value: "수도권 균형발전과 GTX 확충을 통한 교통 혁신을 주요 공약으로 내세우고 있습니다.",
      sourceId: "src-choi-sns",
    },
  },
  {
    id: "gyeonggi-2",
    name: "정대한",
    party: "국민의힘",
    candidateNumber: null,
    regionId: "gyeonggi",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "경기도 경제부지사",
        "산업통상자원부 과장",
        "경기도 중소기업지원센터장",
      ],
      sourceId: "src-nec-gyeonggi",
    },
    education: {
      value: ["성균관대학교 경영학과 졸업", "KAIST 경영대학원 MBA"],
      sourceId: "src-nec-gyeonggi",
    },
    partyStance: {
      value: "기업 유치와 일자리 창출을 통한 경기도 경제 성장을 강조하고 있습니다.",
      sourceId: "src-jung-news",
    },
  },
  // 부산광역시
  {
    id: "busan-1",
    name: "한소연",
    party: "국민의힘",
    candidateNumber: null,
    regionId: "busan",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "부산시의회 의원 2선",
        "부산항만공사 비상임이사",
        "부산 여성정치네트워크 대표",
      ],
      sourceId: "src-nec-busan",
    },
    education: {
      value: ["부산대학교 정치외교학과 졸업", "부산대학교 대학원 행정학 석사"],
      sourceId: "src-nec-busan",
    },
    partyStance: {
      value: "부산 해양 산업 육성과 2030 부산엑스포 유치 후속 사업 추진을 공약하고 있습니다.",
      sourceId: "src-han-site",
    },
  },
  {
    id: "busan-2",
    name: "윤재호",
    party: "더불어민주당",
    candidateNumber: null,
    regionId: "busan",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "부산시 문화체육관광국장",
        "부산국제영화제 조직위원",
        "부산시 도시재생본부장",
      ],
      sourceId: "src-nec-busan",
    },
    education: {
      value: ["동아대학교 도시공학과 졸업"],
      sourceId: "src-nec-busan",
    },
    partyStance: {
      value: "부산 원도심 재생과 문화 도시 조성을 통한 인구 유입을 주장하고 있습니다.",
      sourceId: "src-yoon-news",
    },
  },
  {
    id: "busan-3",
    name: "서은지",
    party: "개혁신당",
    candidateNumber: null,
    regionId: "busan",
    candidateStatus: "예비후보자",
    electionType: "시도지사",
    career: {
      value: [
        "부산 스타트업 협회 회장",
        "IT 기업 대표이사",
        "부산디지털혁신센터 자문위원",
      ],
      sourceId: "src-nec-busan",
    },
    education: {
      value: [
        "KAIST 전산학과 졸업",
        "미국 스탠퍼드대학교 컴퓨터과학 석사",
      ],
      sourceId: "src-nec-busan",
    },
    partyStance: {
      value: "디지털 전환과 스타트업 생태계 조성을 통한 부산 경제 혁신을 공약하고 있습니다.",
      sourceId: "src-seo-site",
    },
  },
];
