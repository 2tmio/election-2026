"use client";

import type { Pledge, Source } from "@/lib/types";
import { PLEDGE_CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";
import Tabs from "@/components/ui/Tabs";
import SourceBadge from "./SourceBadge";

interface PledgeViewerProps {
  pledges: Pledge[];
  sourceMap: Record<string, Source | null>;
}

export default function PledgeViewer({ pledges, sourceMap }: PledgeViewerProps) {
  const categoriesWithPledges = PLEDGE_CATEGORIES.filter((cat) =>
    pledges.some((p) => p.category === cat)
  );

  if (pledges.length === 0) {
    return (
      <div className="rounded-lg border border-border p-6 text-center">
        <p className="text-muted">등록된 공약이 없습니다.</p>
      </div>
    );
  }

  const tabs = [
    { id: "all", label: "전체" },
    ...categoriesWithPledges.map((cat) => ({
      id: cat,
      label: `${CATEGORY_ICONS[cat]} ${cat}`,
    })),
  ];

  return (
    <Tabs tabs={tabs} defaultTab="all">
      {(activeTab) => {
        const filtered =
          activeTab === "all"
            ? pledges
            : pledges.filter((p) => p.category === activeTab);

        return (
          <div className="space-y-3">
            {filtered.map((pledge) => (
              <div
                key={pledge.id}
                className="rounded-lg border border-border p-4"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">
                      {CATEGORY_ICONS[pledge.category]}
                    </span>
                    <span className="text-xs font-medium text-muted">
                      {pledge.category}
                    </span>
                  </div>
                  <SourceBadge source={sourceMap[pledge.sourceId] ?? null} />
                </div>
                <h4 className="font-bold text-foreground mb-1">
                  {pledge.title}
                </h4>
                <p className="text-sm text-foreground/80">{pledge.summary}</p>
              </div>
            ))}
          </div>
        );
      }}
    </Tabs>
  );
}
