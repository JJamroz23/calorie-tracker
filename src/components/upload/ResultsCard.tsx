"use client";

import { motion } from "framer-motion";
import { Check, Flame, Beef, Wheat, Droplet, Leaf } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { FoodAnalysis, userGoals } from "@/lib/mockData";

interface ResultsCardProps {
  analysis: FoodAnalysis;
  onAddMeal: () => void;
  onNewScan: () => void;
}

export function ResultsCard({ analysis, onAddMeal, onNewScan }: ResultsCardProps) {
  const macros = [
    {
      label: "Protein",
      value: analysis.protein,
      goal: userGoals.protein,
      color: "green" as const,
      icon: Beef,
      unit: "g",
    },
    {
      label: "Carbs",
      value: analysis.carbs,
      goal: userGoals.carbs,
      color: "orange" as const,
      icon: Wheat,
      unit: "g",
    },
    {
      label: "Fat",
      value: analysis.fat,
      goal: userGoals.fat,
      color: "purple" as const,
      icon: Droplet,
      unit: "g",
    },
    {
      label: "Fiber",
      value: analysis.fiber,
      goal: 30,
      color: "cyan" as const,
      icon: Leaf,
      unit: "g",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-6"
    >
      {/* Main Result Card */}
      <GlassCard glow hover={false} className="overflow-hidden">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Image */}
          {analysis.imageUrl && (
            <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={analysis.imageUrl}
                alt={analysis.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Info */}
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-2 py-1 rounded-full bg-accent-green/20 text-accent-green">
                  {analysis.confidence}% confidence
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white">{analysis.name}</h2>
              <p className="text-sm text-muted">{analysis.servingSize}</p>
            </div>

            {/* Calories - Big Display */}
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-accent-orange/20">
                <Flame className="w-8 h-8 text-accent-orange" />
              </div>
              <div>
                <motion.p
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.4 }}
                  className="text-4xl font-bold text-gradient"
                >
                  {analysis.calories}
                </motion.p>
                <p className="text-sm text-muted">calories</p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Macros Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {macros.map((macro, index) => {
          const Icon = macro.icon;
          return (
            <motion.div
              key={macro.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="text-center" hover={false}>
                <Icon className={`w-6 h-6 mx-auto mb-2 text-accent-${macro.color}`} />
                <p className="text-2xl font-bold text-white">
                  {macro.value}
                  <span className="text-sm text-muted ml-1">{macro.unit}</span>
                </p>
                <p className="text-xs text-muted mb-2">{macro.label}</p>
                <ProgressBar
                  value={macro.value}
                  max={macro.goal}
                  color={macro.color}
                  size="sm"
                />
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button variant="primary" className="flex-1" onClick={onAddMeal}>
          <Check className="w-4 h-4" />
          Add to Today
        </Button>
        <Button variant="outline" className="flex-1" onClick={onNewScan}>
          Scan Another
        </Button>
      </div>
    </motion.div>
  );
}
