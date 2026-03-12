import { notFound } from "next/navigation";
import { getRegion, getAllRegions } from "@/lib/utils";
import { getCandidatesByRegion, getAllSources, getNewsByRegion } from "@/lib/data-service";
import CandidateList from "@/components/candidate/CandidateList";
import NewsList from "@/components/news/NewsList";
import Navigation from "@/components/layout/Navigation";
import type { Source } from "@/lib/types";

export function generateStaticParams() {
  return getAllRegions().map((region) => ({
    regionId: region.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ regionId: string }>;
}) {
  const { regionId } = await params;
  const region = getRegion(regionId);
  if (!region) return { title: "지역을 찾을 수 없습니다" };
  return {
    title: `${region.name} 후보자 목록 | 2026 지방선거`,
    description: `${region.name} 제9회 전국동시지방선거 후보자 정보`,
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ regionId: string }>;
}) {
  const { regionId } = await params;
  const region = getRegion(regionId);
  if (!region) notFound();

  const [candidates, allSources, regionNews] = await Promise.all([
    getCandidatesByRegion(regionId),
    getAllSources(),
    getNewsByRegion(regionId),
  ]);

  const sourceMap: Record<string, Source | null> = {};
  for (const s of allSources) sourceMap[s.id] = s;

  // 선거유형이 여러 개인지 확인
  const electionTypes = new Set(candidates.map((c) => c.electionType));
  const hasMultipleTypes = electionTypes.size > 1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Navigation items={[{ label: region.name }]} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">
          {region.name}
        </h1>
        <p className="text-sm text-muted">
          {candidates.length}명의 후보자가 등록되어 있습니다.
        </p>
      </div>

      <CandidateList
        candidates={candidates}
        sourceMap={sourceMap}
        groupByElectionType={hasMultipleTypes}
      />

      {/* 지역 뉴스 */}
      {regionNews.length > 0 && (
        <div className="mt-10">
          <NewsList
            articles={regionNews}
            initialCount={5}
            title={`${region.shortName} 선거 뉴스`}
          />
        </div>
      )}
    </div>
  );
}
