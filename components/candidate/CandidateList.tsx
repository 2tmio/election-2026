import type { Candidate, Source, ElectionType } from "@/lib/types";
import { ELECTION_TYPE_LABELS } from "@/lib/constants";
import CandidateCard from "./CandidateCard";

interface CandidateListProps {
  candidates: Candidate[];
  sourceMap: Record<string, Source | null>;
  groupByElectionType?: boolean;
}

export default function CandidateList({
  candidates,
  sourceMap,
  groupByElectionType = false,
}: CandidateListProps) {
  if (candidates.length === 0) {
    return (
      <div className="rounded-lg border border-border p-8 text-center">
        <p className="text-muted">등록된 후보자가 없습니다.</p>
      </div>
    );
  }

  if (!groupByElectionType) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {candidates.map((candidate) => (
          <CandidateCard key={candidate.id} candidate={candidate} sourceMap={sourceMap} />
        ))}
      </div>
    );
  }

  // 선거유형별 그룹핑
  const groups = new Map<ElectionType, Candidate[]>();
  const typeOrder: ElectionType[] = ["시도지사", "구시군장", "시도의원", "구시군의원", "교육감"];

  for (const candidate of candidates) {
    const type = candidate.electionType;
    if (!groups.has(type)) groups.set(type, []);
    groups.get(type)!.push(candidate);
  }

  return (
    <div className="space-y-8">
      {typeOrder
        .filter((type) => groups.has(type))
        .map((type) => (
          <div key={type}>
            <h3 className="text-base font-bold text-foreground mb-3">
              {ELECTION_TYPE_LABELS[type]}
              <span className="ml-2 text-sm font-normal text-muted">
                {groups.get(type)!.length}명
              </span>
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {groups.get(type)!.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  sourceMap={sourceMap}
                />
              ))}
            </div>
          </div>
        ))}
    </div>
  );
}
