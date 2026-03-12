import Link from "next/link";
import type { Candidate, Source } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import Card from "@/components/ui/Card";
import SourceBadge from "./SourceBadge";

interface CandidateCardProps {
  candidate: Candidate;
  sourceMap: Record<string, Source | null>;
}

export default function CandidateCard({ candidate, sourceMap }: CandidateCardProps) {
  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <Link
        href={`/candidate/${candidate.id}`}
        className="block"
      >
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {candidate.candidateNumber !== null ? (
                <span className="text-sm font-bold text-muted">
                  기호 {candidate.candidateNumber}
                </span>
              ) : (
                <StatusBadge
                  candidateStatus={candidate.candidateStatus}
                  electionType={candidate.electionType}
                  size="sm"
                />
              )}
              <Badge party={candidate.party} size="sm" />
            </div>
            <h3 className="text-lg font-bold text-foreground">
              {candidate.name}
            </h3>
            {candidate.candidateNumber !== null && (
              <div className="mt-1">
                <StatusBadge
                  candidateStatus={candidate.candidateStatus}
                  electionType={candidate.electionType}
                  size="sm"
                />
              </div>
            )}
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
