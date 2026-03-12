import type { Source, SourceStatus } from "@/lib/types";
import ExternalLink from "@/components/ui/ExternalLink";

interface SourceBadgeProps {
  source: Source | null;
}

const STATUS_CONFIG: Record<
  SourceStatus,
  { icon: string; label: string; className: string }
> = {
  verified: {
    icon: "✅",
    label: "검증됨",
    className: "text-green-700 bg-green-50",
  },
  needs_verification: {
    icon: "⚠️",
    label: "확인 필요",
    className: "text-yellow-700 bg-yellow-50",
  },
  unavailable: {
    icon: "❌",
    label: "출처 없음",
    className: "text-red-700 bg-red-50",
  },
};

export default function SourceBadge({ source }: SourceBadgeProps) {
  if (!source) {
    return (
      <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs text-red-700 bg-red-50">
        ❌ 출처 없음
      </span>
    );
  }

  const config = STATUS_CONFIG[source.status];

  return (
    <ExternalLink href={source.url} className="no-underline">
      <span
        className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs ${config.className}`}
        title={`${source.label} (${source.type}, ${source.accessedAt} 접근)`}
      >
        {config.icon} {source.type}
      </span>
    </ExternalLink>
  );
}
