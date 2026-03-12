interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-border bg-card-bg shadow-[var(--card-shadow)] ${className}`}
    >
      {children}
    </div>
  );
}
