"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Flame,
  Target,
  TrendingUp,
  Upload,
  ArrowRight,
  Beef,
  Wheat,
  Droplet,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { StatCard } from "@/components/ui/StatCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/lib/store";

export default function DashboardPage() {
  const { todaySummary, recentMeals } = useApp();

  const caloriePercentage = Math.round(
    (todaySummary.calories / todaySummary.goals.calories) * 100
  );

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
      >
        <div>
          <p className="text-muted mb-1">Welcome back</p>
          <h1 className="text-4xl font-bold text-gradient-primary tracking-tight">Dashboard</h1>
        </div>
        <Link href="/upload">
          <Button variant="primary" size="lg">
            <Upload className="w-5 h-5" />
            Log Meal
          </Button>
        </Link>
      </motion.div>

      {/* Today's Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard glow className="glass-strong p-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-8">
            {/* Calorie Ring */}
            <div className="relative w-48 h-48 mx-auto lg:mx-0 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="url(#calorieRingGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={553}
                  initial={{ strokeDashoffset: 553 }}
                  animate={{
                    strokeDashoffset: 553 - (553 * Math.min(caloriePercentage, 100)) / 100,
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="calorieRingGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" /> {/* Electric Indigo */}
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#f43f5e" /> {/* Vibrant Coral */}
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Flame className="w-8 h-8 text-accent-orange mb-2" />
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="text-4xl font-bold text-white"
                >
                  {todaySummary.calories}
                </motion.p>
                <p className="text-sm text-muted">
                  / {todaySummary.goals.calories} kcal
                </p>
              </div>
            </div>

            {/* Macros */}
            <div className="flex-1 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold text-white">Today&apos;s Progress</h2>
                <span
                  className={`text-sm font-medium ${
                    todaySummary.remaining.calories > 0
                      ? "text-accent-green"
                      : "text-accent-pink"
                  }`}
                >
                  {todaySummary.remaining.calories > 0
                    ? `${todaySummary.remaining.calories} kcal remaining`
                    : `${Math.abs(todaySummary.remaining.calories)} kcal over`}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Beef className="w-4 h-4 text-accent-green" />
                    <span className="text-sm text-muted">Protein</span>
                  </div>
                  <ProgressBar
                    value={todaySummary.protein}
                    max={todaySummary.goals.protein}
                    color="green"
                    size="lg"
                    showLabel
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Wheat className="w-4 h-4 text-accent-orange" />
                    <span className="text-sm text-muted">Carbs</span>
                  </div>
                  <ProgressBar
                    value={todaySummary.carbs}
                    max={todaySummary.goals.carbs}
                    color="orange"
                    size="lg"
                    showLabel
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-accent-purple" />
                    <span className="text-sm text-muted">Fat</span>
                  </div>
                  <ProgressBar
                    value={todaySummary.fat}
                    max={todaySummary.goals.fat}
                    color="purple"
                    size="lg"
                    showLabel
                  />
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatCard
            title="Daily Goal"
            value={`${todaySummary.goals.calories}`}
            subtitle="calories"
            icon={<Target className="w-6 h-6" />}
            color="blue"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatCard
            title="Consumed"
            value={todaySummary.calories}
            subtitle="calories today"
            icon={<Flame className="w-6 h-6" />}
            color="orange"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatCard
            title="Remaining"
            value={Math.abs(todaySummary.remaining.calories)}
            subtitle={todaySummary.remaining.calories > 0 ? "to go" : "over limit"}
            icon={<TrendingUp className="w-6 h-6" />}
            color={todaySummary.remaining.calories > 0 ? "green" : "pink"}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <StatCard
            title="Meals Logged"
            value={recentMeals.length}
            subtitle="today"
            icon={<Upload className="w-6 h-6" />}
            color="purple"
          />
        </motion.div>
      </div>

      {/* Recent Meals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Recent Meals</h2>
          <Link href="/analytics">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {recentMeals.slice(0, 5).map((meal, index) => (
            <motion.div
              key={meal.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <GlassCard className="flex items-center gap-4 p-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center flex-shrink-0">
                  <Flame className="w-6 h-6 text-accent-orange" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{meal.name}</p>
                  <p className="text-sm text-muted">{meal.servingSize}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-gradient-primary">{meal.calories}</p>
                  <p className="text-xs text-muted">kcal</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
