import type { Metadata } from "next";
import { getAllNews, getAllCandidates } from "@/lib/data-service";
import FeedItem from "@/components/feed/FeedItem";

export const metadata: Metadata = {
  title: "최신 소식 | 2026 지방선거",
  description: "2026 지방선거 최신 뉴스와 후보자 소식",
};

export default async function FeedPage() {
  const [allNews, candidates] = await Promise.all([
    getAllNews(),
    getAllCandidates(),
  ]);

  return (
    <div className="mx-auto max-w-xl">
      {/* 피드 헤더 */}
      <div className="sticky top-[53px] z-40 bg-white/95 backdrop-blur-sm border-b border-border px-4 py-3">
        <h1 className="text-base font-bold text-foreground">최신 소식</h1>
      </div>

      {allNews.length === 0 ? (
        <div className="px-4 py-16 text-center">
          <p className="text-muted">아직 수집된 뉴스가 없습니다.</p>
        </div>
      ) : (
        <div>
          {allNews.map((article) => (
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
