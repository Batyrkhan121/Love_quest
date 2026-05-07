import { cn } from "@/lib/utils";

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: "primary" | "secondary" | "danger" | "none";
}

export function BentoCard({ children, className, glowColor = "none", ...props }: BentoCardProps) {
  return (
    <div
      className={cn(
        "relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl overflow-hidden group transition-all duration-300",
        glowColor === "primary" && "border-l-4 border-l-primary shadow-[0_0_40px_rgba(255,0,229,0.1)] hover:shadow-[0_0_60px_rgba(255,0,229,0.15)]",
        glowColor === "secondary" && "border-l-4 border-l-secondary shadow-[0_0_40px_rgba(112,0,255,0.1)] hover:shadow-[0_0_60px_rgba(112,0,255,0.15)]",
        glowColor === "danger" && "border-l-4 border-l-danger shadow-[0_0_40px_rgba(255,59,59,0.1)]",
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
