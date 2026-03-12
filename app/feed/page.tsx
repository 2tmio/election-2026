import type { Metadata } from "next";
import { getAllNews, getAllCandidates } from "@/lib/data-service";
import FeedItem from "@/components/feed/FeedItem";
import Navigation from "@/components/layout/Navigation";

export const metadata: Metadata = {
  title: "최신 소식 | 2026 지방선거",
  description: "2026 지방선거 최신 뉴스와 후보자 소식",
};

export default async function FeedPage() {
  const [allNews, candidates] = await Promise.all([
    getAllNews(),
    getAllCandidates(),
  ]);

  // 후보 관련 뉴스 우선, 나머지도 포함 (최신순 정렬 유지)
  const feedArticles = allNews;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <Navigation items={[{ label: "최신 소식" }]} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">
          최신 소식
        </h1>
        <p className="text-sm text-muted">
          2026 지방선거 관련 최신 뉴스와 후보자 소식을 확인하세요.
        </p>
      </div>

      {feedArticles.length === 0 ? (
        <div className="rounded-lg border border-border p-8 text-center">
          <p className="text-muted">아직 수집된 뉴스가 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedArticles.map((article) => (
            <FeedItem
              key={article.id}
              article={article}
              candidates={candidates}
            />
          ))}
        </div>
      )}
    </div>
  );
}
