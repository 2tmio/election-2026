/**
 * NEC raw 데이터를 앱의 Candidate/Source 형식으로 변환하여 R2 업로드용 JSON 생성
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import type { Candidate, Source, PartyName, CandidateStatus, ElectionType } from "../../lib/types";
import { SG_TYPECODE_MAP } from "../../lib/constants";

const TMP_DIR = join(__dirname, "..", "tmp");

function ensureDir(dir: string) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

// 시도명 → region ID 매핑
const REGION_MAP: Record<string, string> = {
  서울특별시: "seoul",
  부산광역시: "busan",
  대구광역시: "daegu",
  인천광역시: "incheon",
  광주광역시: "gwangju",
  대전광역시: "daejeon",
  울산광역시: "ulsan",
  세종특별자치시: "sejong",
  경기도: "gyeonggi",
  강원특별자치도: "gangwon",
  충청북도: "chungbuk",
  충청남도: "chungnam",
  전북특별자치도: "jeonbuk",
  전라남도: "jeonnam",
  경상북도: "gyeongbuk",
  경상남도: "gyeongnam",
  제주특별자치도: "jeju",
};

// 선거유형 약자 (ID 생성용)
const ELECTION_TYPE_ABBR: Record<ElectionType, string> = {
  "시도지사": "gov",
  "구시군장": "mayor",
  "시도의원": "prov",
  "구시군의원": "cncl",
  "교육감": "edu",
};

// 정당명 매핑 (NEC → 앱 타입)
const PARTY_MAP: Record<string, PartyName> = {
  더불어민주당: "더불어민주당",
  국민의힘: "국민의힘",
  조국혁신당: "조국혁신당",
  개혁신당: "개혁신당",
  진보당: "진보당",
};

function mapParty(jdName: string): PartyName {
  return PARTY_MAP[jdName] ?? "무소속";
}

interface NecRecord {
  num: string;
  sgId: string;
  sgTypecode: string;
  huboid: string;
  sggName: string;
  sdName: string;
  wiwName: string;
  jdName: string;
  name: string;
  hanjaName: string;
  gender: string;
  birthday: string;
  age: string;
  addr: string;
  jobId: string;
  job: string;
  eduId: string;
  edu: string;
  career1: string;
  career2: string;
  regdate?: string;
  giho?: string;
  status: string;
  _sdName: string;
  _sgTypecode: string;
  _source: string;
}

function main() {
  console.log("\n🔄 Transforming NEC data to app format...\n");

  const rawPath = join(TMP_DIR, "nec-raw.json");
  if (!existsSync(rawPath)) {
    console.error("❌ nec-raw.json not found. Run fetch-nec first.");
    process.exit(1);
  }

  const raw: NecRecord[] = JSON.parse(readFileSync(rawPath, "utf-8"));
  console.log(`  Raw records: ${raw.length}`);

  // 모든 sgTypecode (3~7) 처리, 등록 상태만
  const validRecords = raw.filter((r) => r.status === "등록" && SG_TYPECODE_MAP[r._sgTypecode]);

  // 선거유형별 카운트 출력
  const typeCounts = new Map<string, number>();
  for (const r of validRecords) {
    const type = SG_TYPECODE_MAP[r._sgTypecode];
    typeCounts.set(type, (typeCounts.get(type) ?? 0) + 1);
  }
  for (const [type, count] of typeCounts) {
    console.log(`  ${type}: ${count}명`);
  }

  const today = new Date().toISOString().slice(0, 10);

  // Source 생성 — 시도별 NEC 출처
  const sourceMap = new Map<string, Source>();
  for (const r of validRecords) {
    const regionId = REGION_MAP[r.sdName];
    if (!regionId) continue;
    const srcId = `src-nec-${regionId}`;
    if (!sourceMap.has(srcId)) {
      sourceMap.set(srcId, {
        id: srcId,
        url: "https://info.nec.go.kr",
        type: "선관위",
        label: `중앙선거관리위원회 ${r._source} 정보`,
        status: "verified",
        accessedAt: today,
      });
    }
  }

  // Candidate 생성
  const candidates: Candidate[] = [];
  // 지역+선거유형별로 그룹핑하여 인덱스 부여
  const groupKey = (r: NecRecord) => {
    const regionId = REGION_MAP[r.sdName];
    const electionType = SG_TYPECODE_MAP[r._sgTypecode];
    return `${regionId}-${electionType}`;
  };

  const byGroup = new Map<string, NecRecord[]>();
  for (const r of validRecords) {
    const regionId = REGION_MAP[r.sdName];
    if (!regionId) {
      console.log(`  ⚠️  Unknown region: ${r.sdName}`);
      continue;
    }
    const key = groupKey(r);
    if (!byGroup.has(key)) byGroup.set(key, []);
    byGroup.get(key)!.push(r);
  }

  for (const [, records] of byGroup) {
    // 등록일 순 정렬
    records.sort((a, b) => (a.regdate ?? "").localeCompare(b.regdate ?? ""));

    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      const regionId = REGION_MAP[r.sdName]!;
      const electionType = SG_TYPECODE_MAP[r._sgTypecode];
      const abbr = ELECTION_TYPE_ABBR[electionType];
      const srcId = `src-nec-${regionId}`;

      // candidateStatus 매핑
      const candidateStatus: CandidateStatus =
        r._source === "후보자" ? "후보자" : "예비후보자";

      // candidateNumber: 예비후보자는 null, 후보자는 giho 필드 파싱
      let candidateNumber: number | null = null;
      if (candidateStatus === "후보자" && r.giho) {
        const parsed = parseInt(r.giho, 10);
        if (!isNaN(parsed)) candidateNumber = parsed;
      }

      const careers: string[] = [];
      if (r.career1 && r.career1 !== "-") careers.push(r.career1);
      if (r.career2 && r.career2 !== "-") careers.push(r.career2);
      if (r.job && r.job !== "-") careers.push(`직업: ${r.job}`);

      const education: string[] = [];
      if (r.edu && r.edu !== "-") education.push(r.edu);

      candidates.push({
        id: `${regionId}-${abbr}-${i + 1}`,
        name: r.name,
        party: mapParty(r.jdName),
        candidateNumber,
        regionId,
        candidateStatus,
        electionType,
        career: { value: careers.length > 0 ? careers : null, sourceId: srcId },
        education: { value: education.length > 0 ? education : null, sourceId: srcId },
        partyStance: { value: null, sourceId: null },
      });
    }
  }

  const sources = Array.from(sourceMap.values());

  console.log(`\n  ✅ Candidates: ${candidates.length}`);
  console.log(`  ✅ Sources: ${sources.length}`);
  console.log(`  ✅ Groups: ${byGroup.size}`);

  // 지역별 요약
  const regionSummary = new Map<string, number>();
  for (const c of candidates) {
    regionSummary.set(c.regionId, (regionSummary.get(c.regionId) ?? 0) + 1);
  }
  for (const [regionId, count] of regionSummary) {
    console.log(`     ${regionId}: ${count}명`);
  }

  ensureDir(TMP_DIR);
  writeFileSync(
    join(TMP_DIR, "merged-candidates.json"),
    JSON.stringify(candidates, null, 2)
  );
  writeFileSync(
    join(TMP_DIR, "merged-sources.json"),
    JSON.stringify(sources, null, 2)
  );
  // pledges는 NEC에 없으므로 빈 배열
  writeFileSync(join(TMP_DIR, "merged-pledges.json"), JSON.stringify([], null, 2));

  console.log("\n  📁 Written: merged-candidates.json, merged-sources.json, merged-pledges.json");
}

main();
