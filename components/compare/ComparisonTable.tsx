import type { Candidate, Pledge, Source } from "@/lib/types";
import Badge from "@/components/ui/Badge";
import StatusBadge from "@/components/ui/StatusBadge";
import SourceBadge from "@/components/candidate/SourceBadge";
import { PLEDGE_CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";

interface ComparisonTableProps {
  candidateA: Candidate;
  candidateB: Candidate;
  pledgesA: Pledge[];
  pledgesB: Pledge[];
  sourceMap: Record<string, Source | null>;
}

function CandidateNumberDisplay({ candidate }: { candidate: Candidate }) {
  if (candidate.candidateNumber !== null) {
    return <>{candidate.candidateNumber}번</>;
  }
  return <span className="text-muted italic">예비후보</span>;
}

export default function ComparisonTable({
  candidateA,
  candidateB,
  pledgesA,
  pledgesB,
  sourceMap,
}: ComparisonTableProps) {
  const resolveSource = (sourceId: string | null): Source | null =>
    sourceId ? sourceMap[sourceId] ?? null : null;

  const categoriesInUse = PLEDGE_CATEGORIES.filter(
    (cat) =>
      pledgesA.some((p) => p.category === cat) ||
      pledgesB.some((p) => p.category === cat)
  );

  return (
    <div className="space-y-6">
      {/* 기본 정보 비교 — 데스크톱: 테이블, 모바일: 스택 */}

      {/* 모바일 스택 레이아웃 */}
      <div className="sm:hidden space-y-4">
        {[candidateA, candidateB].map((candidate, idx) => {
          const label = idx === 0 ? "후보 A" : "후보 B";
          const pledges = idx === 0 ? pledgesA : pledgesB;
          return (
            <div key={candidate.id} className="rounded-lg border border-border p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-muted">{label}</span>
                <Badge party={candidate.party} size="sm" />
                <span className="font-bold text-foreground">{candidate.name}</span>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-muted">기호: </span>
                  <CandidateNumberDisplay candidate={candidate} />
                </div>
                <div>
                  <span className="font-medium text-muted">상태: </span>
                  <StatusBadge
                    candidateStatus={candidate.candidateStatus}
                    electionType={candidate.electionType}
                    size="sm"
                  />
                </div>
                <div>
                  <span className="font-medium text-muted">학력</span>
                  <div className="ml-1 mt-1">
                    <SourceBadge source={resolveSource(candidate.education.sourceId)} />
                    {candidate.education.value ? (
                      <ul className="list-disc ml-4 mt-1 space-y-0.5">
                        {candidate.education.value.map((e, i) => (
                          <li key={i}>{e}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted italic mt-1">정보 없음</p>
                    )}
                  </div>
                </div>
                <div>
                  <span className="font-medium text-muted">경력</span>
                  <div className="ml-1 mt-1">
                    <SourceBadge source={resolveSource(candidate.career.sourceId)} />
                    {candidate.career.value ? (
                      <ul className="list-disc ml-4 mt-1 space-y-0.5">
                        {candidate.career.value.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted italic mt-1">정보 없음</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 데스크톱 테이블 */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm" role="table">
          <thead>
            <tr className="border-b border-border">
              <th className="p-3 text-left font-medium text-muted w-28">항목</th>
              <th className="p-3 text-left font-medium text-foreground">
                <div className="flex items-center gap-2">
                  <Badge party={candidateA.party} size="sm" />
                  {candidateA.name}
                </div>
              </th>
              <th className="p-3 text-left font-medium text-foreground">
                <div className="flex items-center gap-2">
                  <Badge party={candidateB.party} size="sm" />
                  {candidateB.name}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border">
              <td className="p-3 font-medium text-muted">기호</td>
              <td className="p-3"><CandidateNumberDisplay candidate={candidateA} /></td>
              <td className="p-3"><CandidateNumberDisplay candidate={candidateB} /></td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3 font-medium text-muted">상태</td>
              <td className="p-3">
                <StatusBadge
                  candidateStatus={candidateA.candidateStatus}
                  electionType={candidateA.electionType}
                  size="sm"
                />
              </td>
              <td className="p-3">
                <StatusBadge
                  candidateStatus={candidateB.candidateStatus}
                  electionType={candidateB.electionType}
                  size="sm"
                />
              </td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3 font-medium text-muted align-top">학력</td>
              <td className="p-3">
                <div className="mb-1">
                  <SourceBadge source={resolveSource(candidateA.education.sourceId)} />
                </div>
                {candidateA.education.value ? (
                  <ul className="space-y-0.5 list-disc ml-3">
                    {candidateA.education.value.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted italic">정보 없음</span>
                )}
              </td>
              <td className="p-3">
                <div className="mb-1">
                  <SourceBadge source={resolveSource(candidateB.education.sourceId)} />
                </div>
                {candidateB.education.value ? (
                  <ul className="space-y-0.5 list-disc ml-3">
                    {candidateB.education.value.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted italic">정보 없음</span>
                )}
              </td>
            </tr>
            <tr className="border-b border-border">
              <td className="p-3 font-medium text-muted align-top">경력</td>
              <td className="p-3">
                <div className="mb-1">
                  <SourceBadge source={resolveSource(candidateA.career.sourceId)} />
                </div>
                {candidateA.career.value ? (
                  <ul className="space-y-0.5 list-disc ml-3">
                    {candidateA.career.value.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted italic">정보 없음</span>
                )}
              </td>
              <td className="p-3">
                <div className="mb-1">
                  <SourceBadge source={resolveSource(candidateB.career.sourceId)} />
                </div>
                {candidateB.career.value ? (
                  <ul className="space-y-0.5 list-disc ml-3">
                    {candidateB.career.value.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-muted italic">정보 없음</span>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 공약 비교 */}
      <div>
        <h3 className="text-base font-bold text-foreground mb-4">공약 비교</h3>
        {categoriesInUse.length === 0 ? (
          <p className="text-sm text-muted">등록된 공약이 없습니다.</p>
        ) : (
          <div className="space-y-4">
            {categoriesInUse.map((category) => {
              const pA = pledgesA.filter((p) => p.category === category);
              const pB = pledgesB.filter((p) => p.category === category);

              return (
                <div
                  key={category}
                  className="rounded-lg border border-border overflow-hidden"
                >
                  <div className="bg-background px-4 py-2 border-b border-border">
                    <span className="text-sm font-bold">
                      {CATEGORY_ICONS[category]} {category}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 sm:divide-x divide-border">
                    <div className="p-3 border-b sm:border-b-0 border-border">
                      <p className="text-xs font-medium text-muted mb-2 sm:hidden">
                        {candidateA.name}
                      </p>
                      {pA.length > 0 ? (
                        <div className="space-y-2">
                          {pA.map((p) => (
                            <div key={p.id}>
                              <p className="font-medium text-sm">{p.title}</p>
                              <p className="text-xs text-muted mt-0.5">
                                {p.summary}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">
                          해당 분야 공약 없음
                        </p>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-medium text-muted mb-2 sm:hidden">
                        {candidateB.name}
                      </p>
                      {pB.length > 0 ? (
                        <div className="space-y-2">
                          {pB.map((p) => (
                            <div key={p.id}>
                              <p className="font-medium text-sm">{p.title}</p>
                              <p className="text-xs text-muted mt-0.5">
                                {p.summary}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">
                          해당 분야 공약 없음
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
