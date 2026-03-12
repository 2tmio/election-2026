import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-bold text-primary">
            🗳️ 2026 지방선거
          </span>
          <span className="hidden text-sm text-muted sm:inline">
            후보 정보 비교
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            지도
          </Link>
          <Link
            href="/feed"
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            최신 소식
          </Link>
          <Link
            href="/compare"
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            후보 비교
          </Link>
        </nav>
      </div>
    </header>
  );
}
