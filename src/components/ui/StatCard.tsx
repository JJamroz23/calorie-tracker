"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: "blue" | "purple" | "pink" | "green" | "orange" | "cyan";
  className?: string;
}

const colorVariants = {
  blue: "text-accent-blue",
  purple: "text-accent-purple",
  pink: "text-accent-pink",
  green: "text-accent-green",
  orange: "text-accent-orange",
  cyan: "text-accent-cyan",
};

const bgColorVariants = {
  blue: "bg-accent-blue/20",
  purple: "bg-accent-purple/20",
  pink: "bg-accent-pink/20",
  green: "bg-accent-green/20",
  orange: "bg-accent-orange/20",
  cyan: "bg-accent-cyan/20",
};

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = "blue",
  className,
}: StatCardProps) {
  return (
    <GlassCard className={cn("relative overflow-hidden", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted">{title}</p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("text-3xl font-bold", colorVariants[color])}
          >
            {value}
          </motion.p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
          {trend && (
            <div
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium",
                trend.isPositive ? "text-accent-green" : "text-accent-pink"
              )}
            >
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
              <span className="text-muted-foreground">vs last week</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn("p-3 rounded-xl", bgColorVariants[color])}>
            <div className={colorVariants[color]}>{icon}</div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
