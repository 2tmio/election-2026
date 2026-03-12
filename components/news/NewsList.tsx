"use client";

import { useState } from "react";
import type { NewsArticle } from "@/lib/types";
import ExternalLink from "@/components/ui/ExternalLink";

interface NewsListProps {
  articles: NewsArticle[];
  initialCount?: number;
  title?: string;
}

const IMPORTANCE_DOTS: Record<NewsArticle["importance"], string> = {
  high: "bg-red-500",
  medium: "bg-yellow-500",
  low: "bg-gray-400",
};

function formatRelativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "방금 전";
  if (hours < 24) return `${hours}시간 전`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}일 전`;

  const months = Math.floor(days / 30);
  return `${months}개월 전`;
}

export default function NewsList({
  articles,
  initialCount = 5,
  title,
}: NewsListProps) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? articles : articles.slice(0, initialCount);

  if (articles.length === 0) {
    return (
      <div className="rounded-lg border border-border p-6 text-center">
        <p className="text-sm text-muted">관련 뉴스가 없습니다.</p>
      </div>
    );
  }

  return (
    <div>
      {title && (
        <h3 className="text-base font-bold text-foreground mb-3">{title}</h3>
      )}
      <div className="space-y-3">
        {displayed.map((article) => (
          <div
            key={article.id}
            className="rounded-lg border border-border bg-card-bg p-4 shadow-[var(--card-shadow)]"
          >
            <div className="flex items-start gap-2">
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${IMPORTANCE_DOTS[article.importance]}`}
                title={`중요도: ${article.importance}`}
              />
              <div className="min-w-0 flex-1">
                <ExternalLink
                  href={article.url}
                  className="text-sm font-medium text-foreground hover:text-accent"
                >
                  {article.title}
                </ExternalLink>
                <p className="mt-1 text-xs text-muted line-clamp-2">
                  {article.summary}
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <span>{article.source}</span>
                  <span>·</span>
                  <span>{formatRelativeTime(article.publishedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!showAll && articles.length > initialCount && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-3 w-full rounded-lg border border-border py-2 text-sm text-muted hover:bg-gray-50 transition-colors"
        >
          더보기 ({articles.length - initialCount}건)
        </button>
      )}
    </div>
  );
}
