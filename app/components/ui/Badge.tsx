import { ReactNode } from "react";

type BadgeVariant = "gold" | "teal" | "navy" | "muted" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Badge — pill-shaped label for research areas, tags, status indicators, etc.
 */
export default function Badge({
  children,
  variant = "muted",
  size = "md",
  className = "",
}: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    gold: "bg-gold-500/15 text-gold-600 dark:text-gold-400 border border-gold-500/25",
    teal: "bg-tech-500/10 text-tech-600 dark:text-tech-400 border border-tech-500/25",
    navy: "bg-navy-800 text-white border border-navy-700",
    muted: "bg-warm-100 dark:bg-navy-800 text-gray-600 dark:text-gray-400 border border-warm-200 dark:border-navy-700",
    outline: "bg-transparent text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600",
  };

  const sizes: Record<string, string> = {
    sm: "text-[10px] px-2 py-0.5 font-semibold tracking-wide uppercase",
    md: "text-xs px-2.5 py-1 font-medium",
  };

  return (
    <span
      className={`inline-block rounded-full ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}
