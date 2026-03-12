"use client";

import type { Region } from "@/lib/types";

interface RegionPathProps {
  region: Region;
  isActive: boolean;
  hasData: boolean;
  onHover: (regionId: string | null) => void;
  onClick: (regionId: string) => void;
}

export default function RegionPath({
  region,
  isActive,
  hasData,
  onHover,
  onClick,
}: RegionPathProps) {
  const fillColor = isActive
    ? "#3182ce"
    : hasData
      ? "#e2e8f0"
      : "#f1f1f1";

  const strokeColor = isActive ? "#2c5282" : "#a0aec0";

  return (
    <g
      onMouseEnter={() => onHover(region.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(region.id)}
      className="cursor-pointer"
      role="link"
      aria-label={`${region.name} ${hasData ? "후보 정보 보기" : "후보 정보 없음"}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(region.id);
        }
      }}
    >
      <path
        d={region.svgPathData}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={1.5}
        className="transition-colors duration-150"
      />
      <text
        x={region.center.x}
        y={region.center.y}
        textAnchor="middle"
        dominantBaseline="central"
        className="pointer-events-none select-none"
        fill={isActive ? "#ffffff" : "#4a5568"}
        fontSize={10}
        fontWeight={600}
      >
        {region.shortName}
      </text>
    </g>
  );
}
