import { notFound } from "next/navigation";
import Link from "next/link";
import { getRegion } from "@/lib/utils";
import {
  getCandidate,
  getPledgesByCandidate,
  getAllCandidates,
  getAllSources,
  getNewsByCandidate,
} from "@/lib/data-service";
import { CANDIDATE_STATUS_LABELS, ELECTION_TYPE_LABELS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SourceBadge from "@/components/candidate/SourceBadge";
import PledgeViewer from "@/components/candidate/PledgeViewer";
import NewsList from "@/components/news/NewsList";
import Navigation from "@/components/layout/Navigation";
import type { Source } from "@/lib/types";

export async function generateStaticParams() {
  const candidates = await getAllCandidates();
  // 시도지사 + 구시군장 + 시도의원 정적 생성 (구시군의원 제외 — Pages 20k 파일 제한)
  const staticTypes = new Set(["시도지사", "구시군장", "시도의원"]);
  return candidates
    .filter((c) => staticTypes.has(c.electionType))
    .map((c) => ({ candidateId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ candidateId: string }>;
}) {
  const { candidateId } = await params;
  const candidate = await getCandidate(candidateId);
  if (!candidate) return { title: "후보자를 찾을 수 없습니다" };
  const region = getRegion(candidate.regionId);
  return {
    title: `${candidate.name} (${candidate.party}) | ${region?.name} | 2026 지방선거`,
    description: `${candidate.name} ${CANDIDATE_STATUS_LABELS[candidate.candidateStatus]}의 공약 및 경력 정보`,
  };
}

export default async function CandidatePage({
  params,
}: {
  params: Promise<{ candidateId: string }>;
}) {
  const { candidateId } = await params;
  const candidate = await getCandidate(candidateId);
  if (!candidate) notFound();

  const region = getRegion(candidate.regionId);
  const [pledges, allSources, candidateNews] = await Promise.all([
    getPledgesByCandidate(candidateId),
    getAllSources(),
    getNewsByCandidate(candidateId),
  ]);

  const sourceMap = new Map<string, Source>();
  for (const s of allSources) sourceMap.set(s.id, s);

  const resolveSource = (sourceId: string | null): Source | null =>
    sourceId ? sourceMap.get(sourceId) ?? null : null;

  // Build pledge sources map for PledgeViewer
  const pledgeSourceMap: Record<string, Source | null> = {};
  for (const p of pledges) {
    pledgeSourceMap[p.sourceId] = resolveSource(p.sourceId);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Navigation
        items={[
          { label: region?.name ?? "지역", href: `/region/${candidate.regionId}` },
          { label: candidate.name },
        ]}
      />

      {/* 기본 정보 */}
      <Card className="p-6 mb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              {candidate.candidateNumber !== null ? (
                <span className="text-base font-bold text-muted">
                  기호 {candidate.candidateNumber}번
                </span>
              ) : (
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  예비후보
                </span>
              )}
              <Badge party={candidate.party} />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {candidate.name}
            </h1>
            <p className="text-sm text-muted">
              {region?.name} {ELECTION_TYPE_LABELS[candidate.electionType]} {CANDIDATE_STATUS_LABELS[candidate.candidateStatus]}
            </p>
          </div>
          <Link
            href={`/compare?candidates=${candidate.id}`}
            className="inline-flex items-center gap-1 rounded-lg border border-accent px-4 py-2 text-sm font-medium text-accent hover:bg-accent-light transition-colors w-full sm:w-auto justify-center"
          >
            다른 후보와 비교하기
          </Link>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 학력 */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">학력</h2>
            <SourceBadge source={resolveSource(candidate.education.sourceId)} />
          </div>
          {candidate.education.value ? (
            <ul className="space-y-1">
              {candidate.education.value.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted italic">정보 없음</p>
          )}
        </Card>

        {/* 경력 */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">주요 경력</h2>
            <SourceBadge source={resolveSource(candidate.career.sourceId)} />
          </div>
          {candidate.career.value ? (
            <ul className="space-y-1">
              {candidate.career.value.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted italic">정보 없음</p>
          )}
        </Card>
      </div>

      {/* 정당 입장 */}
      <Card className="mt-6 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-foreground">정당 기조</h2>
          <SourceBadge source={resolveSource(candidate.partyStance.sourceId)} />
        </div>
        {candidate.partyStance.value ? (
          <p className="text-sm leading-relaxed">{candidate.partyStance.value}</p>
        ) : (
          <p className="text-sm text-muted italic">정보 없음</p>
        )}
      </Card>

      {/* 공약 */}
      <div className="mt-6">
        <h2 className="text-lg font-bold text-foreground mb-4">공약</h2>
        <PledgeViewer pledges={pledges} sourceMap={pledgeSourceMap} />
      </div>

      {/* 관련 뉴스 */}
      {candidateNews.length > 0 && (
        <div className="mt-8">
          <NewsList
            articles={candidateNews}
            initialCount={5}
            title={`${candidate.name} 관련 뉴스`}
          />
        </div>
      )}
    </div>
  );
}
