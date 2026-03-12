import type { Pledge } from "../types";

export const pledges: Pledge[] = [
  // 김영수 (seoul-1) - 더불어민주당
  {
    id: "p-seoul-1-1",
    candidateId: "seoul-1",
    category: "교통",
    title: "서울 지하철 2호선 급행 도입",
    summary:
      "2호선 주요 구간에 급행열차를 도입하여 출퇴근 시간을 평균 20분 단축하겠습니다.",
    sourceId: "src-kim-site",
  },
  {
    id: "p-seoul-1-2",
    candidateId: "seoul-1",
    category: "복지",
    title: "서울형 기본소득 시범사업",
    summary:
      "만 19~34세 청년 10만 명을 대상으로 월 30만원 기본소득 시범사업을 실시하겠습니다.",
    sourceId: "src-kim-site",
  },
  {
    id: "p-seoul-1-3",
    candidateId: "seoul-1",
    category: "환경",
    title: "한강 생태공원 확대",
    summary:
      "한강변 생태공원을 현재의 2배로 확대하고, 시민 참여형 생태 모니터링 체계를 구축하겠습니다.",
    sourceId: "src-nec-seoul",
  },

  // 이지혜 (seoul-2) - 국민의힘
  {
    id: "p-seoul-2-1",
    candidateId: "seoul-2",
    category: "경제",
    title: "서울 글로벌 금융허브 조성",
    summary:
      "여의도를 아시아 금융 중심지로 육성하기 위한 규제 샌드박스와 외국인 투자 유치 방안을 마련하겠습니다.",
    sourceId: "src-lee-site",
  },
  {
    id: "p-seoul-2-2",
    candidateId: "seoul-2",
    category: "안전",
    title: "AI 기반 도시 안전망 구축",
    summary:
      "CCTV 지능형 분석 시스템을 전 자치구에 확대하고, 긴급 신고 대응 시간을 50% 단축하겠습니다.",
    sourceId: "src-lee-site",
  },
  {
    id: "p-seoul-2-3",
    candidateId: "seoul-2",
    category: "교육",
    title: "글로벌 인재 양성 프로젝트",
    summary:
      "서울시 공립학교 원어민 교사 2배 확충 및 해외 자매도시 교환학생 프로그램을 확대하겠습니다.",
    sourceId: "src-nec-seoul",
  },

  // 박민호 (seoul-3) - 조국혁신당
  {
    id: "p-seoul-3-1",
    candidateId: "seoul-3",
    category: "환경",
    title: "서울 탄소중립 2035",
    summary:
      "2035년까지 서울시 탄소 배출량을 50% 감축하고, 재생에너지 비율을 30%로 높이겠습니다.",
    sourceId: "src-park-site",
  },
  {
    id: "p-seoul-3-2",
    candidateId: "seoul-3",
    category: "복지",
    title: "시민참여 예산제 확대",
    summary:
      "서울시 전체 예산의 5%를 시민이 직접 결정하는 참여예산제로 운영하겠습니다.",
    sourceId: "src-park-site",
  },

  // 최수진 (gyeonggi-1) - 더불어민주당
  {
    id: "p-gyeonggi-1-1",
    candidateId: "gyeonggi-1",
    category: "교통",
    title: "GTX-D 노선 신설 추진",
    summary:
      "경기 남부를 관통하는 GTX-D 노선을 신설하여 서울 접근성을 획기적으로 개선하겠습니다.",
    sourceId: "src-choi-sns",
  },
  {
    id: "p-gyeonggi-1-2",
    candidateId: "gyeonggi-1",
    category: "교육",
    title: "경기도 무상교육 확대",
    summary:
      "고등학교까지 완전 무상교육을 실현하고, 방과후 돌봄 서비스를 전 학교로 확대하겠습니다.",
    sourceId: "src-nec-gyeonggi",
  },

  // 정대한 (gyeonggi-2) - 국민의힘
  {
    id: "p-gyeonggi-2-1",
    candidateId: "gyeonggi-2",
    category: "경제",
    title: "경기도 첨단산업 클러스터",
    summary:
      "판교·광교 일대에 AI·반도체 중심의 첨단산업 클러스터를 조성하여 10만 일자리를 창출하겠습니다.",
    sourceId: "src-jung-news",
  },
  {
    id: "p-gyeonggi-2-2",
    candidateId: "gyeonggi-2",
    category: "안전",
    title: "경기도 재난안전 시스템 고도화",
    summary:
      "자연재해 조기경보 시스템을 전 시·군에 구축하고, 소방 인력을 30% 증원하겠습니다.",
    sourceId: "src-nec-gyeonggi",
  },

  // 한소연 (busan-1) - 국민의힘
  {
    id: "p-busan-1-1",
    candidateId: "busan-1",
    category: "경제",
    title: "부산 해양산업 특구 지정",
    summary:
      "북항 일대를 해양산업 특구로 지정하여 해양 바이오·물류 산업을 집중 육성하겠습니다.",
    sourceId: "src-han-site",
  },
  {
    id: "p-busan-1-2",
    candidateId: "busan-1",
    category: "교통",
    title: "부산 도시철도 확충",
    summary:
      "부산 도시철도 5호선 건설을 조기 착공하고, BRT 노선을 3개 추가 신설하겠습니다.",
    sourceId: "src-han-site",
  },

  // 윤재호 (busan-2) - 더불어민주당
  {
    id: "p-busan-2-1",
    candidateId: "busan-2",
    category: "복지",
    title: "부산 청년 정착 지원",
    summary:
      "부산 거주 청년에게 3년간 월세 50% 지원 및 취업 연계 프로그램을 제공하겠습니다.",
    sourceId: "src-yoon-news",
  },
  {
    id: "p-busan-2-2",
    candidateId: "busan-2",
    category: "환경",
    title: "부산 해안 생태계 복원",
    summary:
      "낙동강 하구 생태공원을 조성하고, 해양 쓰레기 수거 시스템을 전 해안에 도입하겠습니다.",
    sourceId: "src-nec-busan",
  },

  // 서은지 (busan-3) - 개혁신당
  {
    id: "p-busan-3-1",
    candidateId: "busan-3",
    category: "경제",
    title: "부산 디지털 혁신 허브",
    summary:
      "센텀시티를 동남아 스타트업의 한국 진출 거점으로 조성하고, 디지털 노마드 비자를 유치하겠습니다.",
    sourceId: "src-seo-site",
  },
  {
    id: "p-busan-3-2",
    candidateId: "busan-3",
    category: "교육",
    title: "부산 코딩 교육 의무화",
    summary:
      "부산시 초·중학교에 코딩 교육을 정규 과목으로 도입하고, AI 교육센터를 5개 권역에 설립하겠습니다.",
    sourceId: "src-seo-site",
  },
];
