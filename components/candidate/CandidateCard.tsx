import Link from "next/link";
import type { Candidate, Source } from "@/lib/types";
import { ELECTION_TYPE_LABELS, CANDIDATE_STATUS_LABELS, PARTY_COLORS } from "@/lib/constants";
import { getRegion } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import SourceBadge from "./SourceBadge";

interface CandidateCardProps {
  candidate: Candidate;
  sourceMap: Record<string, Source | null>;
  isPrimaryContest?: boolean; // 같은 당 경선 여부
}

export default function CandidateCard({ candidate, sourceMap, isPrimaryContest }: CandidateCardProps) {
  const region = getRegion(candidate.regionId);

  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <Link
        href={`/candidate/${candidate.id}`}
        className="block"
      >
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              {candidate.candidateNumber !== null ? (
                <span className="text-sm font-bold text-muted">
                  기호 {candidate.candidateNumber}번
                </span>
              ) : (
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                  예비후보
                </span>
              )}
              <Badge party={candidate.party} size="sm" />
              {isPrimaryContest && (
                <span
                  className="text-xs font-medium px-1.5 py-0.5 rounded"
                  style={{
                    color: PARTY_COLORS[candidate.party],
                    backgroundColor: `${PARTY_COLORS[candidate.party]}15`,
                  }}
                >
                  {candidate.party} 경선
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-foreground">
              {candidate.name}
            </h3>
            <p className="text-xs text-muted mt-0.5">
              {region?.name} {ELECTION_TYPE_LABELS[candidate.electionType]} {CANDIDATE_STATUS_LABELS[candidate.candidateStatus]}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-muted">주요 경력</span>
              <SourceBadge source={candidate.career.sourceId ? (sourceMap[candidate.career.sourceId] ?? null) : null} />
            </div>
            {candidate.career.value ? (
              <ul className="ml-3 list-disc text-foreground/80">
                {candidate.career.value.slice(0, 2).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted italic">정보 없음</p>
            )}
          </div>
        </div>

        <div className="mt-3 text-xs text-accent font-medium">
          상세 정보 보기 →
        </div>
      </Link>
    </Card>
  );
}
