import { ReactNode } from "react";

export type BadgeVariant = "completed" | "ongoing" | "award" | "neutral";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  completed:
    "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]",
  ongoing:
    "bg-[var(--accent-bg)] text-[var(--accent-primary)] border-[#C7D2FE]",
  award:
    "bg-[#FEF3C7]/70 text-[#92400E] border-[#FDE68A]",
  neutral:
    "bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-default)]",
};

export default function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-mono font-medium leading-tight ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
