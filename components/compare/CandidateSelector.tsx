"use client";

import type { Candidate, Region } from "@/lib/types";

interface CandidateSelectorProps {
  label: string;
  selectedRegionId: string;
  selectedCandidateId: string;
  excludeCandidateId?: string;
  onRegionChange: (regionId: string) => void;
  onCandidateChange: (candidateId: string) => void;
  regions: Region[];
  getCandidatesByRegion: (regionId: string) => Candidate[];
}

export default function CandidateSelector({
  label,
  selectedRegionId,
  selectedCandidateId,
  excludeCandidateId,
  onRegionChange,
  onCandidateChange,
  regions,
  getCandidatesByRegion,
}: CandidateSelectorProps) {
  const candidates = selectedRegionId
    ? getCandidatesByRegion(selectedRegionId).filter(
        (c) => c.id !== excludeCandidateId
      )
    : [];

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{label}</p>
      <select
        value={selectedRegionId}
        onChange={(e) => {
          onRegionChange(e.target.value);
          onCandidateChange("");
        }}
        className="w-full rounded-lg border border-border bg-card-bg px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        aria-label={`${label} - 지역 선택`}
      >
        <option value="">지역 선택</option>
        {regions.map((r: Region) => (
          <option key={r.id} value={r.id}>
            {r.name}
          </option>
        ))}
      </select>

      <select
        value={selectedCandidateId}
        onChange={(e) => onCandidateChange(e.target.value)}
        disabled={!selectedRegionId}
        className="w-full rounded-lg border border-border bg-card-bg px-3 py-2 text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent disabled:opacity-50"
        aria-label={`${label} - 후보 선택`}
      >
        <option value="">후보 선택</option>
        {candidates.map((c: Candidate) => (
          <option key={c.id} value={c.id}>
            {c.candidateNumber !== null ? `기호 ${c.candidateNumber}번 ` : "[예비후보] "}{c.name} ({c.party})
          </option>
        ))}
      </select>
    </div>
  );
}
