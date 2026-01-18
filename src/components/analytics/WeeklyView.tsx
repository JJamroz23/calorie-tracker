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
  ReferenceLine,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { DailyData, userGoals } from "@/lib/mockData";

interface WeeklyViewProps {
  data: DailyData[];
}

export function WeeklyView({ data }: WeeklyViewProps) {
  const chartData = data.map((day) => ({
    name: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
    calories: day.calories,
    protein: day.protein,
    carbs: day.carbs,
    fat: day.fat,
  }));

  const avgCalories = Math.round(
    data.reduce((sum, day) => sum + day.calories, 0) / data.length
  );
  const totalCalories = data.reduce((sum, day) => sum + day.calories, 0);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl p-4 border border-border">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
              {entry.name === "calories" ? " kcal" : "g"}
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
            <p className="text-sm text-muted mb-1">Weekly Total</p>
            <p className="text-3xl font-bold text-gradient">{totalCalories.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">calories</p>
          </GlassCard>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <p className="text-sm text-muted mb-1">Daily Average</p>
            <p className="text-3xl font-bold text-accent-blue">{avgCalories}</p>
            <p className="text-xs text-muted-foreground">calories/day</p>
          </GlassCard>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <p className="text-sm text-muted mb-1">vs Goal</p>
            <p className={`text-3xl font-bold ${avgCalories <= userGoals.calories ? "text-accent-green" : "text-accent-pink"}`}>
              {avgCalories <= userGoals.calories ? "-" : "+"}
              {Math.abs(avgCalories - userGoals.calories)}
            </p>
            <p className="text-xs text-muted-foreground">calories/day</p>
          </GlassCard>
        </motion.div>
      </div>

      {/* Calories Chart */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">Daily Calories</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="name"
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine
                y={userGoals.calories}
                stroke="#10b981"
                strokeDasharray="5 5"
                label={{
                  value: "Goal",
                  fill: "#10b981",
                  fontSize: 12,
                }}
              />
              <Bar
                dataKey="calories"
                fill="url(#calorieGradient)"
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="calorieGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Macros Chart */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">Macros Overview</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="name"
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <YAxis
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="protein" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="carbs" fill="#f97316" radius={[4, 4, 0, 0]} />
              <Bar dataKey="fat" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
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
