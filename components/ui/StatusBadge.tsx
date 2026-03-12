import type { CandidateStatus, ElectionType } from "@/lib/types";
import { CANDIDATE_STATUS_LABELS, ELECTION_TYPE_LABELS } from "@/lib/constants";

interface StatusBadgeProps {
  candidateStatus: CandidateStatus;
  electionType: ElectionType;
  size?: "sm" | "md";
}

export default function StatusBadge({
  candidateStatus,
  electionType,
  size = "md",
}: StatusBadgeProps) {
  const isPreCandidate = candidateStatus === "예비후보자";
  const statusLabel = CANDIDATE_STATUS_LABELS[candidateStatus];
  const typeLabel = ELECTION_TYPE_LABELS[electionType];

  return (
    <div className={`inline-flex items-center gap-1.5 ${size === "sm" ? "text-xs" : "text-sm"}`}>
      <span
        className={`inline-flex items-center rounded-full font-medium ${
          size === "sm" ? "px-2 py-0.5" : "px-2.5 py-0.5"
        } ${
          isPreCandidate
            ? "bg-gray-100 text-gray-600"
            : "bg-blue-50 text-blue-700"
        }`}
      >
        {statusLabel}
      </span>
      <span className="text-muted">{typeLabel}</span>
    </div>
  );
}
