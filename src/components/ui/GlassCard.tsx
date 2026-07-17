import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-white/5 border border-crimson/20 backdrop-blur-xl rounded-xl p-6 shadow-xl transition-all duration-300 hover:bg-white/10 hover:border-crimson/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
