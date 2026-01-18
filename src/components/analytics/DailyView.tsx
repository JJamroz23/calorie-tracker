"use client";

import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Coffee, Sun, Moon, Cookie } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DailyData, userGoals } from "@/lib/mockData";

interface DailyViewProps {
  data: DailyData;
}

const mealIcons = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snacks: Cookie,
};

const mealColors = {
  breakfast: "#3b82f6",
  lunch: "#f97316",
  dinner: "#8b5cf6",
  snacks: "#ec4899",
};

export function DailyView({ data }: DailyViewProps) {
  const pieData = [
    { name: "Breakfast", value: data.meals.breakfast, color: mealColors.breakfast },
    { name: "Lunch", value: data.meals.lunch, color: mealColors.lunch },
    { name: "Dinner", value: data.meals.dinner, color: mealColors.dinner },
    { name: "Snacks", value: data.meals.snacks, color: mealColors.snacks },
  ];

  const macros = [
    { label: "Protein", value: data.protein, goal: userGoals.protein, color: "green" as const },
    { label: "Carbs", value: data.carbs, goal: userGoals.carbs, color: "orange" as const },
    { label: "Fat", value: data.fat, goal: userGoals.fat, color: "purple" as const },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calorie Distribution Pie Chart */}
        <GlassCard hover={false}>
          <h3 className="text-lg font-semibold text-white mb-4">
            Calorie Distribution
          </h3>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(10, 10, 10, 0.9)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    padding: "12px",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-3xl font-bold text-white">{data.calories}</p>
                <p className="text-sm text-muted">kcal</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Meals Breakdown */}
        <GlassCard hover={false}>
          <h3 className="text-lg font-semibold text-white mb-4">
            Meals Breakdown
          </h3>
          <div className="space-y-4">
            {Object.entries(data.meals).map(([meal, calories], index) => {
              const Icon = mealIcons[meal as keyof typeof mealIcons];
              const color = mealColors[meal as keyof typeof mealColors];
              return (
                <motion.div
                  key={meal}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-white capitalize">
                        {meal}
                      </span>
                      <span className="text-sm text-muted">{calories} kcal</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(calories / data.calories) * 100}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: color }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Macros Progress */}
      <GlassCard hover={false}>
        <h3 className="text-lg font-semibold text-white mb-4">Macros Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {macros.map((macro, index) => (
            <motion.div
              key={macro.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProgressBar
                value={macro.value}
                max={macro.goal}
                color={macro.color}
                size="lg"
                showLabel
                label={macro.label}
              />
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
