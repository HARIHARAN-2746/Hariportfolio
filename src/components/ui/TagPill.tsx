import { cn } from "@/lib/utils";

interface TagPillProps {
  children: React.ReactNode;
  className?: string;
}

export function TagPill({ children, className }: TagPillProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-bold tracking-widest text-primary uppercase mb-6",
        className
      )}
    >
      {children}
    </div>
  );
}
