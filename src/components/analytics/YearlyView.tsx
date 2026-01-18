"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { generateYearlyData, userGoals } from "@/lib/mockData";

export function YearlyView() {
  const data = generateYearlyData();

  const avgCalories = Math.round(
    data.reduce((sum, month) => sum + month.avgCalories, 0) / data.length
  );

  const bestMonth = data.reduce((best, month) =>
    month.avgCalories < best.avgCalories ? month : best
  );
  const worstMonth = data.reduce((worst, month) =>
    month.avgCalories > worst.avgCalories ? month : worst
  );

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl p-4 border border-border">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
              {entry.name.includes("Calories") ? " kcal" : "g"}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard hover={false}>
            <p className="text-sm text-muted mb-1">Yearly Average</p>
            <p className="text-3xl font-bold text-gradient">{avgCalories}</p>
            <p className="text-xs text-muted-foreground">calories/day</p>
          </GlassCard>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <p className="text-sm text-muted mb-1">Best Month</p>
            <p className="text-3xl font-bold text-accent-green">{bestMonth.month}</p>
            <p className="text-xs text-muted-foreground">
              avg {bestMonth.avgCalories} kcal/day
            </p>
          </GlassCard>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <p className="text-sm text-muted mb-1">Needs Work</p>
            <p className="text-3xl font-bold text-accent-pink">{worstMonth.month}</p>
            <p className="text-xs text-muted-foreground">
              avg {worstMonth.avgCalories} kcal/day
            </p>
          </GlassCard>
        </motion.div>
      </div>

      {/* Monthly Averages Chart */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">
          Monthly Calorie Averages
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barCategoryGap="15%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="month"
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
                domain={[1500, 2500]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="avgCalories"
                name="Avg Calories"
                fill="url(#yearlyGradient)"
                radius={[6, 6, 0, 0]}
              />
              <defs>
                <linearGradient id="yearlyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Macros Trend */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">
          Macros Yearly Trend
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="month"
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="avgProtein"
                name="Protein"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="avgCarbs"
                name="Carbs"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="avgFat"
                name="Fat"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-green" />
            <span className="text-sm text-muted">Protein</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-orange" />
            <span className="text-sm text-muted">Carbs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-purple" />
            <span className="text-sm text-muted">Fat</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
