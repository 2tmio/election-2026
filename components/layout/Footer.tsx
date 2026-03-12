import { LEGAL_DISCLAIMER, COPYRIGHT_NOTICE, ELECTION_DATE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-4 rounded-lg bg-amber-50 border border-amber-200 p-4">
          <p className="text-xs font-medium text-amber-800 mb-1">⚖️ 법적 고지</p>
          <p className="text-xs text-amber-700 whitespace-pre-line leading-relaxed">
            {LEGAL_DISCLAIMER}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{COPYRIGHT_NOTICE}</p>
          <p>선거일: {ELECTION_DATE}</p>
        </div>
      </div>
    </footer>
  );
}
