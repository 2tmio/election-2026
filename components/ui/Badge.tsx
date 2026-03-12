import { PARTY_BG_COLORS, PARTY_COLORS } from "@/lib/constants";
import type { PartyName } from "@/lib/types";

interface BadgeProps {
  party: PartyName;
  size?: "sm" | "md";
}

export default function Badge({ party, size = "md" }: BadgeProps) {
  const color = PARTY_COLORS[party];
  const bgColor = PARTY_BG_COLORS[party];

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"
      }`}
      style={{ color, backgroundColor: bgColor }}
    >
      {party}
    </span>
  );
}
