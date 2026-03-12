import { Suspense } from "react";
import type { Metadata } from "next";
import {
  getAllCandidates,
  getAllSources,
  getRegionsWithCandidates,
} from "@/lib/data-service";
import { fetchPledges } from "@/lib/r2";
import ComparisonView from "@/components/compare/ComparisonView";
import Navigation from "@/components/layout/Navigation";
import type { Source } from "@/lib/types";

export const metadata: Metadata = {
  title: "후보 비교 | 2026 지방선거",
  description: "지방선거 후보자의 공약과 경력을 1:1로 비교합니다.",
};

export default async function ComparePage() {
  const [candidates, pledges, sources, regionsWithCandidates] =
    await Promise.all([
      getAllCandidates(),
      fetchPledges(),
      getAllSources(),
      getRegionsWithCandidates(),
    ]);

  const sourceMap: Record<string, Source | null> = {};
  for (const s of sources) sourceMap[s.id] = s;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Navigation items={[{ label: "후보 비교" }]} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">
          후보 1:1 비교
        </h1>
        <p className="text-sm text-muted">
          같은 지역 또는 다른 지역 후보자의 정보를 나란히 비교할 수 있습니다.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-lg border border-border p-8 text-center">
            <p className="text-muted">로딩 중...</p>
          </div>
        }
      >
        <ComparisonView
          candidates={candidates}
          pledges={pledges}
          sourceMap={sourceMap}
          regions={regionsWithCandidates}
        />
      </Suspense>
    </div>
  );
}
