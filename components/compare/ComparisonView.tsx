"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { Candidate, Pledge, Source, Region } from "@/lib/types";
import CandidateSelector from "./CandidateSelector";
import ComparisonTable from "./ComparisonTable";
import Card from "@/components/ui/Card";

interface ComparisonViewProps {
  candidates: Candidate[];
  pledges: Pledge[];
  sourceMap: Record<string, Source | null>;
  regions: Region[];
}

export default function ComparisonView({
  candidates,
  pledges,
  sourceMap,
  regions,
}: ComparisonViewProps) {
  const searchParams = useSearchParams();

  const [regionA, setRegionA] = useState("");
  const [candidateAId, setCandidateAId] = useState("");
  const [regionB, setRegionB] = useState("");
  const [candidateBId, setCandidateBId] = useState("");

  // URL에서 초기 후보 로드
  useEffect(() => {
    const candidatesParam = searchParams.get("candidates");
    if (candidatesParam) {
      const candidate = candidates.find((c) => c.id === candidatesParam);
      if (candidate) {
        setRegionA(candidate.regionId);
        setCandidateAId(candidate.id);
        setRegionB(candidate.regionId);
      }
    }
  }, [searchParams, candidates]);

  const getCandidatesByRegion = (regionId: string) =>
    candidates
      .filter((c) => c.regionId === regionId)
      .sort((a, b) => (a.candidateNumber ?? 999) - (b.candidateNumber ?? 999));

  const candidateA = candidateAId
    ? candidates.find((c) => c.id === candidateAId) ?? null
    : null;
  const candidateB = candidateBId
    ? candidates.find((c) => c.id === candidateBId) ?? null
    : null;
  const pledgesA = candidateAId
    ? pledges.filter((p) => p.candidateId === candidateAId)
    : [];
  const pledgesB = candidateBId
    ? pledges.filter((p) => p.candidateId === candidateBId)
    : [];

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="text-base font-bold text-foreground mb-4">
          비교할 후보 선택
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <CandidateSelector
            label="후보 A"
            selectedRegionId={regionA}
            selectedCandidateId={candidateAId}
            excludeCandidateId={candidateBId}
            onRegionChange={setRegionA}
            onCandidateChange={setCandidateAId}
            regions={regions}
            getCandidatesByRegion={getCandidatesByRegion}
          />
          <CandidateSelector
            label="후보 B"
            selectedRegionId={regionB}
            selectedCandidateId={candidateBId}
            excludeCandidateId={candidateAId}
            onRegionChange={setRegionB}
            onCandidateChange={setCandidateBId}
            regions={regions}
            getCandidatesByRegion={getCandidatesByRegion}
          />
        </div>
      </Card>

      {candidateA && candidateB ? (
        <Card className="p-5">
          <ComparisonTable
            candidateA={candidateA}
            candidateB={candidateB}
            pledgesA={pledgesA}
            pledgesB={pledgesB}
            sourceMap={sourceMap}
          />
        </Card>
      ) : (
        <div className="rounded-lg border border-border p-8 text-center">
          <p className="text-muted">
            {candidateAId || candidateBId
              ? "두 번째 후보를 선택해주세요."
              : "비교할 두 후보를 선택해주세요."}
          </p>
        </div>
      )}
    </div>
  );
}
