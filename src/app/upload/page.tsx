"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { UploadZone } from "@/components/upload/UploadZone";
import { ResultsCard } from "@/components/upload/ResultsCard";
import { useApp } from "@/lib/store";
import { FoodAnalysis } from "@/lib/mockData";

export default function UploadPage() {
  const { analyzeFood, addMeal, isAnalyzing } = useApp();
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleFileSelect = async (file: File) => {
    const result = await analyzeFood(file);
    setAnalysis(result);
    setShowResults(true);
  };

  const handleAddMeal = () => {
    if (analysis) {
      addMeal(analysis);
      setShowResults(false);
      setAnalysis(null);
    }
  };

  const handleNewScan = () => {
    setShowResults(false);
    setAnalysis(null);
  };

  return (
    <div className="py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
          <Camera className="w-4 h-4 text-accent-blue" />
          <span className="text-sm text-muted">AI-Powered Analysis</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">
          {showResults ? "Analysis Complete" : "Scan Your Food"}
        </h1>
        <p className="text-muted max-w-md mx-auto">
          {showResults
            ? "Review your nutritional breakdown below"
            : "Upload a photo of your meal and let AI analyze the calories and macros"}
        </p>
      </motion.div>

      {/* Content */}
      {showResults && analysis ? (
        <ResultsCard
          analysis={analysis}
          onAddMeal={handleAddMeal}
          onNewScan={handleNewScan}
        />
      ) : (
        <UploadZone onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
      )}
    </div>
  );
}
