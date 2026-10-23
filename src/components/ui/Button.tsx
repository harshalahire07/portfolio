"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  id?: string;
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-[#f0f4f8] text-[#0a0d12] hover:bg-white border border-transparent font-medium shadow-sm transition-colors duration-150",
  secondary:
    "bg-[#11151c] text-[#f0f4f8] border border-[#222936] hover:bg-[#171d26] hover:border-[#323d4f] font-medium transition-colors duration-150",
  ghost:
    "bg-transparent text-[#cbd5e1] hover:text-[#f0f4f8] hover:bg-[#171d26] font-medium transition-colors duration-150",
  accent:
    "bg-[#3b82f6] text-white hover:bg-[#2563eb] border border-blue-500/30 font-medium transition-colors duration-150",
};

const sizeStyles = {
  sm: "px-3.5 py-1.5 text-xs rounded-lg",
  md: "px-4.5 py-2 text-sm rounded-lg",
  lg: "px-6 py-2.5 text-sm sm:text-base rounded-lg",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  type = "button",
  disabled = false,
  id,
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0d12] ${
    variantStyles[variant] || variantStyles.primary
  } ${sizeStyles[size]} ${
    disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer"
  } ${className}`;

  const motionProps = shouldReduceMotion
    ? {}
    : {
        whileHover: disabled ? {} : { y: -1 },
        whileTap: disabled ? {} : { scale: 0.99 },
        transition: { duration: 0.12 },
      };

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          id={id}
          {...motionProps}
        >
          {children}
        </motion.a>
      );
    }
    return (
      <motion.div
        {...motionProps}
        className={className.includes("w-full") ? "w-full sm:w-auto inline-block" : "inline-block"}
      >
        <Link href={href} className={classes} id={id}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      id={id}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
