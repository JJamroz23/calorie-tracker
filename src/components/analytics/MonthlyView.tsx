"use client";

import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import { DailyData, userGoals } from "@/lib/mockData";
import { TrendingUp, TrendingDown, Target } from "lucide-react";

interface MonthlyViewProps {
  data: DailyData[];
}

export function MonthlyView({ data }: MonthlyViewProps) {
  const chartData = data.map((day, index) => ({
    day: index + 1,
    calories: day.calories,
    protein: day.protein,
    carbs: day.carbs,
    fat: day.fat,
  }));

  const avgCalories = Math.round(
    data.reduce((sum, day) => sum + day.calories, 0) / data.length
  );

  const firstWeekAvg = Math.round(
    data.slice(0, 7).reduce((sum, day) => sum + day.calories, 0) / 7
  );
  const lastWeekAvg = Math.round(
    data.slice(-7).reduce((sum, day) => sum + day.calories, 0) / 7
  );
  const trend = lastWeekAvg - firstWeekAvg;
  const trendPercentage = ((trend / firstWeekAvg) * 100).toFixed(1);

  const daysUnderGoal = data.filter((day) => day.calories <= userGoals.calories).length;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-xl p-4 border border-border">
          <p className="text-white font-medium mb-2">Day {label}</p>
          <p className="text-sm text-accent-blue">
            Calories: {payload[0].value} kcal
          </p>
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
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted mb-1">Monthly Average</p>
                <p className="text-3xl font-bold text-gradient">{avgCalories}</p>
                <p className="text-xs text-muted-foreground">calories/day</p>
              </div>
              <div className="p-2 rounded-xl bg-accent-blue/20">
                <Target className="w-5 h-5 text-accent-blue" />
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted mb-1">Trend</p>
                <p className={`text-3xl font-bold ${trend <= 0 ? "text-accent-green" : "text-accent-pink"}`}>
                  {trend <= 0 ? "" : "+"}{trend}
                </p>
                <p className="text-xs text-muted-foreground">
                  {trendPercentage}% vs first week
                </p>
              </div>
              <div className={`p-2 rounded-xl ${trend <= 0 ? "bg-accent-green/20" : "bg-accent-pink/20"}`}>
                {trend <= 0 ? (
                  <TrendingDown className="w-5 h-5 text-accent-green" />
                ) : (
                  <TrendingUp className="w-5 h-5 text-accent-pink" />
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard hover={false}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted mb-1">Goal Achievement</p>
                <p className="text-3xl font-bold text-accent-green">
                  {daysUnderGoal}/{data.length}
                </p>
                <p className="text-xs text-muted-foreground">days under goal</p>
              </div>
              <div className="p-2 rounded-xl bg-accent-green/20">
                <Target className="w-5 h-5 text-accent-green" />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Trend Chart */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">
          30-Day Calorie Trend
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="calorieAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="day"
                stroke="rgba(255,255,255,0.4)"
                tick={{ fill: "rgba(255,255,255,0.6)" }}
                tickFormatter={(value) => `${value}`}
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
              <Area
                type="monotone"
                dataKey="calories"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#calorieAreaGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
