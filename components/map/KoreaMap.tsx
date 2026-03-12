"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAllRegions } from "@/lib/utils";
import RegionPath from "./RegionPath";

interface KoreaMapProps {
  regionIdsWithData: string[];
}

export default function KoreaMap({ regionIdsWithData }: KoreaMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const router = useRouter();

  const allRegions = getAllRegions();
  const regionsWithData = new Set(regionIdsWithData);

  const hoveredRegionData = allRegions.find((r) => r.id === hoveredRegion);

  const handleClick = (regionId: string) => {
    router.push(`/region/${regionId}`);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-xs sm:max-w-md mx-auto">
        {/* 툴팁 */}
        {hoveredRegionData && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 rounded-lg bg-foreground px-3 py-1.5 text-xs sm:text-sm font-medium text-background shadow-lg whitespace-nowrap">
            {hoveredRegionData.name}
            {regionsWithData.has(hoveredRegionData.id) && (
              <span className="ml-1 text-xs opacity-80">
                (후보 정보 있음)
              </span>
            )}
          </div>
        )}

        <svg
          viewBox="80 60 290 450"
          className="w-full h-auto"
          role="img"
          aria-label="대한민국 지도 — 지역을 클릭하면 해당 지역 후보자 목록으로 이동합니다"
        >
          {allRegions.map((region) => (
            <RegionPath
              key={region.id}
              region={region}
              isActive={hoveredRegion === region.id}
              hasData={regionsWithData.has(region.id)}
              onHover={setHoveredRegion}
              onClick={handleClick}
            />
          ))}
        </svg>
      </div>

      {/* 범례 */}
      <div className="mt-4 flex items-center gap-4 text-xs text-muted">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-gray-400 bg-[#e2e8f0]" />
          후보 정보 있음
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-gray-300 bg-[#f1f1f1]" />
          준비 중
        </div>
      </div>
    </div>
  );
}
