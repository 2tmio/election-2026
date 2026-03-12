import Link from "next/link";
import KoreaMap from "@/components/map/KoreaMap";
import NewsList from "@/components/news/NewsList";
import { getRegionsWithCandidateCounts, getAllNews } from "@/lib/data-service";
import { ELECTION_DATE } from "@/lib/constants";

export default async function Home() {
  const [regionsWithCounts, allNews] = await Promise.all([
    getRegionsWithCandidateCounts(),
    getAllNews(),
  ]);
  const regionIdsWithData = regionsWithCounts.map((r) => r.id);

  // 메인 뉴스: 일반 선거 뉴스 + importance=high 뉴스
  const mainNews = allNews
    .filter(
      (n) => n.candidateIds.length === 0 || n.importance === "high"
    )
    .slice(0, 10);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
          제9회 전국동시지방선거
        </h1>
        <p className="text-base sm:text-lg text-muted mb-1">선거일: {ELECTION_DATE}</p>
        <p className="text-sm text-muted">
          지도에서 지역을 클릭하여 후보자 정보를 확인하세요
        </p>
      </div>

      <KoreaMap regionIdsWithData={regionIdsWithData} />

      {/* 선거 뉴스 */}
      {mainNews.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-bold text-foreground mb-4">
            선거 뉴스
          </h2>
          <NewsList articles={mainNews} initialCount={5} />
        </div>
      )}

      {/* 후보 정보가 있는 지역 바로가기 */}
      <div className="mt-10">
        <h2 className="text-lg font-bold text-foreground mb-4">
          후보 정보 등록 지역
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {regionsWithCounts.map((region) => (
            <Link
              key={region.id}
              href={`/region/${region.id}`}
              className="flex items-center justify-between rounded-lg border border-border bg-card-bg p-4 shadow-[var(--card-shadow)] hover:shadow-md transition-shadow"
            >
              <div>
                <span className="font-medium text-foreground">
                  {region.name}
                </span>
                <span className="ml-2 text-sm text-muted">
                  {region.candidateCount}명
                </span>
              </div>
              <span className="text-sm text-accent">보기 →</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 비교 기능 안내 */}
      <div className="mt-10 rounded-lg border border-accent/20 bg-accent-light p-6 text-center">
        <h2 className="text-lg font-bold text-foreground mb-2">
          후보자 1:1 비교
        </h2>
        <p className="text-sm text-muted mb-4">
          같은 지역 후보자의 공약과 경력을 나란히 비교해 보세요
        </p>
        <Link
          href="/compare"
          className="inline-flex items-center gap-1 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
        >
          비교하기
        </Link>
      </div>
    </div>
  );
}
