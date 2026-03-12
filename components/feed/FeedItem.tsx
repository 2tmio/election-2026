import Link from "next/link";
import type { Candidate, NewsArticle } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import ExternalLink from "@/components/ui/ExternalLink";
import { getRegion } from "@/lib/utils";

interface FeedItemProps {
  article: NewsArticle;
  candidates: Candidate[];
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

export default function FeedItem({ article, candidates }: FeedItemProps) {
  const relatedCandidates = candidates.filter((c) =>
    article.candidateIds.includes(c.id)
  );

  return (
    <div className="rounded-lg border border-border bg-card-bg p-4 shadow-[var(--card-shadow)]">
      {/* 관련 후보 정보 */}
      {relatedCandidates.length > 0 && (
        <div className="mb-3 space-y-2">
          {relatedCandidates.map((candidate) => {
            const region = getRegion(candidate.regionId);
            return (
              <Link
                key={candidate.id}
                href={`/candidate/${candidate.id}`}
                className="flex items-center gap-2 flex-wrap hover:opacity-80 transition-opacity"
              >
                <Badge party={candidate.party} size="sm" />
                <span className="text-sm font-bold text-foreground">
                  {candidate.name}
                </span>
                <StatusBadge
                  candidateStatus={candidate.candidateStatus}
                  electionType={candidate.electionType}
                  size="sm"
                />
                {region && (
                  <span className="text-xs text-muted">{region.shortName}</span>
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* 뉴스 내용 */}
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
  );
}
