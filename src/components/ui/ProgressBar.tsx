"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max: number;
  color?: "blue" | "purple" | "pink" | "green" | "orange" | "cyan";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  label?: string;
  className?: string;
}

const colorVariants = {
  blue: "bg-accent-blue",
  purple: "bg-accent-purple",
  pink: "bg-accent-pink",
  green: "bg-accent-green",
  orange: "bg-accent-orange",
  cyan: "bg-accent-cyan",
};

const sizeVariants = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export function ProgressBar({
  value,
  max,
  color = "blue",
  size = "md",
  showLabel = false,
  label,
  className,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm text-muted">{label}</span>}
          {showLabel && (
            <span className="text-sm font-medium text-white">
              {value}
              <span className="text-muted">/{max}</span>
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-white/10 overflow-hidden",
          sizeVariants[size]
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn(
            "h-full rounded-full",
            colorVariants[color],
            size === "lg" && "shadow-glow"
          )}
        />
      </div>
    </div>
  );
}
