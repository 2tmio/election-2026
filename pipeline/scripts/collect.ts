import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import type {
  Candidate,
  Pledge,
  Source,
  PipelineMeta,
  NewsArticle,
} from "../../lib/types";

// ── Configuration ──────────────────────────────────────────────────

const PIPELINE_DIR = join(__dirname, "..");
const TMP_DIR = join(PIPELINE_DIR, "tmp");
const PROJECT_ROOT = join(PIPELINE_DIR, "..");

// Load pipeline env
const envPath = join(PIPELINE_DIR, ".env.local");
if (existsSync(envPath)) {
  const envContent = readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID!;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID!;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY!;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "election-2026-data";
const NEC_API_KEY = process.env.NEC_API_KEY;

const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  },
});

// ── Helpers ─────────────────────────────────────────────────────────

function ensureDir(dir: string) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

async function readR2Json<T>(key: string): Promise<T | null> {
  try {
    const res = await s3.send(
      new GetObjectCommand({ Bucket: R2_BUCKET_NAME, Key: key })
    );
    const body = await res.Body?.transformToString();
    return body ? (JSON.parse(body) as T) : null;
  } catch {
    return null;
  }
}

async function writeR2Json(key: string, data: unknown): Promise<void> {
  const body = JSON.stringify(data, null, 2);
  await s3.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET_NAME,
      Key: key,
      Body: body,
      ContentType: "application/json",
    })
  );
  console.log(`  ✓ Uploaded ${key} (${body.length} bytes)`);
}

function writeLocalJson(filename: string, data: unknown) {
  ensureDir(TMP_DIR);
  const path = join(TMP_DIR, filename);
  writeFileSync(path, JSON.stringify(data, null, 2));
  console.log(`  ✓ Saved ${path}`);
}

function readLocalJson<T>(filename: string): T | null {
  const path = join(TMP_DIR, filename);
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, "utf-8")) as T;
}

// ── Commands ────────────────────────────────────────────────────────

async function fetchCurrent() {
  console.log("\n📥 Fetching current data from R2...");

  const candidates = await readR2Json<Candidate[]>("candidates.json");
  const pledges = await readR2Json<Pledge[]>("pledges.json");
  const sources = await readR2Json<Source[]>("sources.json");
  const meta = await readR2Json<PipelineMeta>("meta.json");

  if (candidates) writeLocalJson("current-candidates.json", candidates);
  if (pledges) writeLocalJson("current-pledges.json", pledges);
  if (sources) writeLocalJson("current-sources.json", sources);
  if (meta) writeLocalJson("current-meta.json", meta);

  console.log(
    `  Found: ${candidates?.length ?? 0} candidates, ${pledges?.length ?? 0} pledges, ${sources?.length ?? 0} sources`
  );
}

async function fetchNec() {
  console.log("\n🏛️  Fetching NEC (선관위) data...");

  if (!NEC_API_KEY) {
    console.log("  ⚠️  NEC_API_KEY not set, skipping NEC fetch");
    writeLocalJson("nec-raw.json", { error: "no_api_key", data: [] });
    return;
  }

  // 두 오퍼레이션 모두 PofelcddInfoInqireService 아래에 있음
  const endpoints = [
    {
      label: "예비후보자",
      url: "https://apis.data.go.kr/9760000/PofelcddInfoInqireService/getPoelpcddRegistSttusInfoInqire",
    },
    {
      label: "후보자",
      url: "https://apis.data.go.kr/9760000/PofelcddInfoInqireService/getPofelcddRegistSttusInfoInqire",
    },
  ];

  // 시/도 목록
  const regions = [
    "서울특별시",
    "부산광역시",
    "대구광역시",
    "인천광역시",
    "광주광역시",
    "대전광역시",
    "울산광역시",
    "세종특별자치시",
    "경기도",
    "강원특별자치도",
    "충청북도",
    "충청남도",
    "전북특별자치도",
    "전라남도",
    "경상북도",
    "경상남도",
    "제주특별자치도",
  ];

  // sgTypecode: 3=시도지사, 4=구시군장, 5=시도의원, 6=구시군의원, 7=교육감
  const sgTypecodes = ["3", "4", "5", "6", "7"];

  const allResults: unknown[] = [];

  for (const endpoint of endpoints) {
    console.log(`\n  📋 ${endpoint.label} API 조회...`);
    let endpointWorking = false;

    for (const sgTypecode of sgTypecodes) {
      for (const sdName of regions) {
        try {
          const params = new URLSearchParams({
            serviceKey: NEC_API_KEY,
            pageNo: "1",
            numOfRows: "100",
            resultType: "json",
            sgId: "20260603",
            sgTypecode,
            sdName,
          });

          const url = `${endpoint.url}?${params}`;

          const res = await fetch(url);
          if (res.status === 401) {
            if (!endpointWorking) {
              console.log(`  ⚠️  ${endpoint.label} API: 미구독 (401), 스킵`);
            }
            break;
          }
          if (!res.ok) {
            console.log(`  ⚠️  ${sdName} (type ${sgTypecode}): HTTP ${res.status}`);
            continue;
          }

          endpointWorking = true;
          const json = await res.json();
          const resultCode = json?.response?.header?.resultCode;

          // INFO-03 = 데이터 없음 (정상)
          if (resultCode === "INFO-03") continue;

          const rawItems = json?.response?.body?.items?.item;
          // API가 단건이면 객체, 복수건이면 배열로 반환
          const items = Array.isArray(rawItems) ? rawItems : rawItems ? [rawItems] : [];

          if (items.length > 0) {
            console.log(`  ✓ ${sdName} (type ${sgTypecode}): ${items.length}건`);
            allResults.push(
              ...items.map((item: unknown) => ({
                ...(item as Record<string, unknown>),
                _sdName: sdName,
                _sgTypecode: sgTypecode,
                _source: endpoint.label,
              }))
            );
          }

          // Rate limiting
          await new Promise((r) => setTimeout(r, 300));
        } catch (err) {
          console.log(
            `  ⚠️  ${sdName}: ${err instanceof Error ? err.message : "unknown error"}`
          );
        }
      }

      // If 401 on first region, skip the rest of this endpoint
      if (!endpointWorking) break;
    }
  }

  writeLocalJson("nec-raw.json", allResults);
  console.log(`\n  Total NEC records: ${allResults.length}`);
}

async function searchNews() {
  console.log("\n📰 Searching news...");

  const newsResults = {
    timestamp: new Date().toISOString(),
    query: "2026 지방선거 후보",
    results: [] as unknown[],
    note: "News search results to be populated by Claude Code analysis",
  };

  writeLocalJson("news-raw.json", newsResults);
  console.log("  News search placeholder created (Claude Code will analyze)");
}

async function crawlNews() {
  console.log("\n📰 Preparing news crawl queries...");

  // R2에서 현재 후보 목록 읽기
  const candidates = await readR2Json<Candidate[]>("candidates.json");
  if (!candidates || candidates.length === 0) {
    console.log("  ⚠️  No candidates found in R2. Using local data.");
    const localCandidates = readLocalJson<Candidate[]>("current-candidates.json") ?? [];
    if (localCandidates.length === 0) {
      console.log("  ❌ No candidate data available.");
      return;
    }
  }

  const candidateList = candidates ?? [];

  // 후보별 검색 쿼리 생성
  const queries = candidateList.map((c) => ({
    candidateId: c.id,
    candidateName: c.name,
    regionId: c.regionId,
    query: `${c.name} 2026 지방선거`,
  }));

  // 일반 선거 뉴스 쿼리
  queries.push(
    { candidateId: "", candidateName: "", regionId: "", query: "2026 지방선거 최신 뉴스" },
    { candidateId: "", candidateName: "", regionId: "", query: "2026 전국동시지방선거" }
  );

  writeLocalJson("news-queries.json", queries);
  console.log(`  ✓ Generated ${queries.length} search queries`);
  console.log("  → Claude Code should now use web search with these queries");
  console.log("  → Save results to pipeline/tmp/news-articles.json");
}

async function uploadNews() {
  console.log("\n📤 Uploading news...");

  const newArticles = readLocalJson<NewsArticle[]>("news-articles.json");
  if (!newArticles || newArticles.length === 0) {
    console.log("  ⚠️  No new articles found in news-articles.json");
    return;
  }

  // 기존 R2 news.json과 병합
  const existingNews = await readR2Json<NewsArticle[]>("news.json") ?? [];
  console.log(`  Existing articles: ${existingNews.length}`);
  console.log(`  New articles: ${newArticles.length}`);

  // 중복 URL 제거하여 병합
  const urlSet = new Set(existingNews.map((a) => a.url));
  const merged = [...existingNews];
  let added = 0;
  for (const article of newArticles) {
    if (!urlSet.has(article.url)) {
      merged.push(article);
      urlSet.add(article.url);
      added++;
    }
  }

  // 180일 이상 오래된 뉴스 자동 삭제
  const thirtyDaysAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString();
  const filtered = merged.filter((a) => a.publishedAt >= thirtyDaysAgo);
  const removed = merged.length - filtered.length;

  console.log(`  Added: ${added}, Removed (old): ${removed}`);

  // R2에 업로드
  await writeR2Json("news.json", filtered);
  console.log(`  ✓ Uploaded news.json (${filtered.length} articles)`);
}

async function merge() {
  console.log("\n🔀 Merging data...");

  const currentCandidates =
    readLocalJson<Candidate[]>("current-candidates.json") ?? [];
  const currentPledges =
    readLocalJson<Pledge[]>("current-pledges.json") ?? [];
  const currentSources =
    readLocalJson<Source[]>("current-sources.json") ?? [];

  // Merge logic: Claude Code will produce merged-*.json files
  // If Claude hasn't produced them, use current data as-is
  const mergedCandidates =
    readLocalJson<Candidate[]>("merged-candidates.json") ?? currentCandidates;
  const mergedPledges =
    readLocalJson<Pledge[]>("merged-pledges.json") ?? currentPledges;
  const mergedSources =
    readLocalJson<Source[]>("merged-sources.json") ?? currentSources;

  writeLocalJson("final-candidates.json", mergedCandidates);
  writeLocalJson("final-pledges.json", mergedPledges);
  writeLocalJson("final-sources.json", mergedSources);

  console.log(
    `  Merged: ${mergedCandidates.length} candidates, ${mergedPledges.length} pledges, ${mergedSources.length} sources`
  );
}

async function validateAndUpload() {
  console.log("\n✅ Validating and uploading...");

  const candidates = readLocalJson<Candidate[]>("final-candidates.json");
  const pledges = readLocalJson<Pledge[]>("final-pledges.json");
  const sources = readLocalJson<Source[]>("final-sources.json");

  if (!candidates || !pledges || !sources) {
    console.error("  ❌ Missing final data files. Run 'merge' first.");
    process.exit(1);
  }

  // Basic validation
  const errors: string[] = [];

  for (const c of candidates) {
    if (!c.id || !c.name || !c.party || !c.regionId) {
      errors.push(`Candidate missing required fields: ${JSON.stringify(c)}`);
    }
  }

  for (const p of pledges) {
    if (!p.id || !p.candidateId || !p.category || !p.title) {
      errors.push(`Pledge missing required fields: ${JSON.stringify(p)}`);
    }
    if (!candidates.some((c) => c.id === p.candidateId)) {
      errors.push(`Pledge ${p.id} references unknown candidate ${p.candidateId}`);
    }
  }

  for (const s of sources) {
    if (!s.id || !s.url || !s.type) {
      errors.push(`Source missing required fields: ${JSON.stringify(s)}`);
    }
  }

  if (errors.length > 0) {
    console.error("  ❌ Validation failed:");
    for (const e of errors) console.error(`    - ${e}`);
    process.exit(1);
  }

  console.log("  ✓ Validation passed");

  // Snapshot current data before overwriting
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const currentCandidates = await readR2Json<Candidate[]>("candidates.json");
  if (currentCandidates) {
    await writeR2Json(`snapshots/${timestamp}/candidates.json`, currentCandidates);
    await writeR2Json(
      `snapshots/${timestamp}/pledges.json`,
      await readR2Json("pledges.json")
    );
    await writeR2Json(
      `snapshots/${timestamp}/sources.json`,
      await readR2Json("sources.json")
    );
  }

  // Upload new data
  await writeR2Json("candidates.json", candidates);
  await writeR2Json("pledges.json", pledges);
  await writeR2Json("sources.json", sources);

  const meta: PipelineMeta = {
    version: 1,
    lastUpdatedAt: new Date().toISOString(),
    pipelineStatus: "success",
    candidateCount: candidates.length,
    pledgeCount: pledges.length,
    sourceCount: sources.length,
  };
  await writeR2Json("meta.json", meta);

  console.log("\n🎉 Upload complete!");

  // Clean old snapshots (keep 7 days)
  await cleanOldSnapshots();
}

async function cleanOldSnapshots() {
  console.log("\n🧹 Cleaning old snapshots...");

  try {
    const res = await s3.send(
      new ListObjectsV2Command({
        Bucket: R2_BUCKET_NAME,
        Prefix: "snapshots/",
        Delimiter: "/",
      })
    );

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const prefixes = res.CommonPrefixes ?? [];

    for (const prefix of prefixes) {
      const dirName = prefix.Prefix?.replace("snapshots/", "").replace("/", "");
      if (!dirName) continue;

      // Parse timestamp from directory name
      const dateStr = dirName.replace(/-(\d{2})-(\d{2})-(\d{2})T/, "-$1:$2:$3T").replace(/-(\d{3})Z/, ".$1Z");
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) continue;

      if (date.getTime() < sevenDaysAgo) {
        // List and delete all objects in this snapshot
        const objects = await s3.send(
          new ListObjectsV2Command({
            Bucket: R2_BUCKET_NAME,
            Prefix: prefix.Prefix!,
          })
        );

        for (const obj of objects.Contents ?? []) {
          await s3.send(
            new DeleteObjectCommand({ Bucket: R2_BUCKET_NAME, Key: obj.Key! })
          );
        }
        console.log(`  Deleted snapshot: ${dirName}`);
      }
    }
  } catch (err) {
    console.log(`  ⚠️  Snapshot cleanup error: ${err instanceof Error ? err.message : "unknown"}`);
  }
}

async function initUpload() {
  console.log("\n📤 Initial upload from static data...");

  // Import static data
  const { candidates } = await import("../../lib/data/candidates");
  const { pledges } = await import("../../lib/data/pledges");
  const { sources } = await import("../../lib/data/sources");

  await writeR2Json("candidates.json", candidates);
  await writeR2Json("pledges.json", pledges);
  await writeR2Json("sources.json", sources);

  const meta: PipelineMeta = {
    version: 1,
    lastUpdatedAt: new Date().toISOString(),
    pipelineStatus: "success",
    candidateCount: candidates.length,
    pledgeCount: pledges.length,
    sourceCount: sources.length,
  };
  await writeR2Json("meta.json", meta);

  console.log("\n🎉 Initial upload complete!");
}

// ── CLI entry point ─────────────────────────────────────────────────

const command = process.argv[2];

const commands: Record<string, () => Promise<void>> = {
  "fetch-current": fetchCurrent,
  "fetch-nec": fetchNec,
  "search-news": searchNews,
  "crawl-news": crawlNews,
  "upload-news": uploadNews,
  merge,
  "validate-and-upload": validateAndUpload,
  "init-upload": initUpload,
};

if (!command || !commands[command]) {
  console.log("Usage: tsx pipeline/scripts/collect.ts <command>");
  console.log("Commands:", Object.keys(commands).join(", "));
  process.exit(1);
}

commands[command]().catch((err) => {
  console.error("Pipeline error:", err);
  process.exit(1);
});
