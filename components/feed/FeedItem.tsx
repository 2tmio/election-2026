import Link from "next/link";
import type { Candidate, NewsArticle } from "@/lib/types";
import { PARTY_COLORS, ELECTION_TYPE_LABELS, CANDIDATE_STATUS_LABELS } from "@/lib/constants";
import { getRegion } from "@/lib/utils";

interface FeedItemProps {
  article: NewsArticle;
  candidates: Candidate[];
}

function formatRelativeTime(dateStr: string): string {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;

  const minutes = Math.floor(diff / (1000 * 60));
  if (minutes < 1) return "방금 전";
  if (minutes < 60) return `${minutes}분 전`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}일 전`;

  const months = Math.floor(days / 30);
  return `${months}개월 전`;
}

function SourceAvatar({ source }: { source: string }) {
  const isNec = source.includes("선거관리위원회") || source.includes("선관위");
  const initial = isNec ? "선" : source.charAt(0);
  const bg = isNec ? "#1a5276" : "#6b7280";

  return (
    <div
      className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-white text-sm font-bold"
      style={{ backgroundColor: bg }}
    >
      {initial}
    </div>
  );
}

function CandidateAvatar({ candidate }: { candidate: Candidate }) {
  const color = PARTY_COLORS[candidate.party];

  return (
    <div
      className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-white text-sm font-bold"
      style={{ backgroundColor: color }}
    >
      {candidate.name.charAt(0)}
    </div>
  );
}

export default function FeedItem({ article, candidates }: FeedItemProps) {
  const relatedCandidates = candidates.filter((c) =>
    article.candidateIds.includes(c.id)
  );

  const isNec = article.source.includes("선거관리위원회") || article.source.includes("선관위");
  const hasCandidates = relatedCandidates.length > 0;
  const primaryCandidate = hasCandidates ? relatedCandidates[0] : null;

  // 지역 이름 결정
  const regionNames = article.regionIds
    .map((rid) => getRegion(rid)?.shortName)
    .filter(Boolean);

  return (
    <div className="border-b border-border px-4 py-4 hover:bg-gray-50/50 transition-colors">
      <div className="flex gap-3">
        {/* 아바타 */}
        {primaryCandidate ? (
          <Link href={`/candidate/${primaryCandidate.id}`} className="shrink-0">
            <CandidateAvatar candidate={primaryCandidate} />
          </Link>
        ) : (
          <SourceAvatar source={article.source} />
        )}

        {/* 콘텐츠 */}
        <div className="min-w-0 flex-1">
          {/* 헤더 라인 */}
          <div className="flex items-center gap-1 flex-wrap text-sm">
            {primaryCandidate ? (
              <>
                <Link
                  href={`/candidate/${primaryCandidate.id}`}
                  className="font-bold text-foreground hover:underline"
                >
                  {primaryCandidate.name}
                </Link>
                <span
                  className="text-xs font-medium px-1.5 py-0.5 rounded"
                  style={{
                    color: PARTY_COLORS[primaryCandidate.party],
                    backgroundColor: `${PARTY_COLORS[primaryCandidate.party]}15`,
                  }}
                >
                  {primaryCandidate.party}
                </span>
                <span className="text-muted">·</span>
                <span className="text-xs text-muted">
                  {getRegion(primaryCandidate.regionId)?.shortName}{" "}
                  {ELECTION_TYPE_LABELS[primaryCandidate.electionType]}{" "}
                  {CANDIDATE_STATUS_LABELS[primaryCandidate.candidateStatus]}
                </span>
              </>
            ) : isNec ? (
              <>
                <span className="font-bold text-foreground">중앙선거관리위원회</span>
                <span className="text-xs font-medium text-white bg-[#1a5276] px-1.5 py-0.5 rounded">
                  선관위
                </span>
              </>
            ) : (
              <>
                <span className="font-bold text-foreground">{article.source}</span>
                <span className="text-xs font-medium text-muted bg-gray-100 px-1.5 py-0.5 rounded">
                  언론
                </span>
              </>
            )}
            <span className="text-muted">·</span>
            <span className="text-xs text-muted">
              {formatRelativeTime(article.publishedAt)}
            </span>
          </div>

          {/* 추가 후보 표시 */}
          {relatedCandidates.length > 1 && (
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              {relatedCandidates.slice(1).map((c) => (
                <Link
                  key={c.id}
                  href={`/candidate/${c.id}`}
                  className="text-xs text-muted hover:underline"
                >
                  +{c.name}({c.party})
                </Link>
              ))}
            </div>
          )}

          {/* 본문 */}
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-2"
          >
            <p className="text-sm text-foreground font-medium leading-snug">
              {article.title}
            </p>
            <p className="text-sm text-muted mt-1 leading-relaxed">
              {article.summary}
            </p>
          </a>

          {/* 지역 태그 + 중요도 */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            {regionNames.length > 0 &&
              regionNames.map((name) => (
                <span
                  key={name}
                  className="text-xs text-accent bg-accent-light px-2 py-0.5 rounded-full"
                >
                  {name}
                </span>
              ))}
            {article.importance === "high" && (
              <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-medium">
                주요
              </span>
            )}
          </div>

          {/* 하단 액션 바 */}
          <div className="flex items-center gap-6 mt-3 text-xs text-muted">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              원문 보기 ↗
            </a>
            <span>{article.source}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
