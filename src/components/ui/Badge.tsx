import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "premium" | "outline";
}

export default function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-text backdrop-blur-sm",
    premium: "bg-gradient-to-r from-primary to-accent text-white shadow-[var(--shadow-glow)]",
    outline: "border border-white/20 text-muted",
  };

  return (
    <div 
      className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors", variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}
