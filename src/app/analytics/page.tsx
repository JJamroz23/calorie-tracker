"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { TabSwitcher } from "@/components/ui/TabSwitcher";
import { DailyView } from "@/components/analytics/DailyView";
import { WeeklyView } from "@/components/analytics/WeeklyView";
import { MonthlyView } from "@/components/analytics/MonthlyView";
import { YearlyView } from "@/components/analytics/YearlyView";
import { useAuth } from "@/components/auth/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs, Timestamp } from "firebase/firestore";
import { DailyData, generateDailyData } from "@/lib/mockData";

const tabs = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("daily");
  const { user } = useAuth();
  const [weeklyData, setWeeklyData] = useState<DailyData[]>([]);
  const [monthlyData, setMonthlyData] = useState<DailyData[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch real meal data from Firestore
  useEffect(() => {
    if (!user) return;

    const fetchMealData = async () => {
      setLoading(true);
      try {
        const mealsRef = collection(db, "users", user.uid, "meals");
        const q = query(mealsRef, orderBy("timestamp", "desc"));
        const snapshot = await getDocs(q);

        // Group meals by date
        const mealsByDate: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {};

        snapshot.forEach((doc) => {
          const data = doc.data();
          const timestamp = data.timestamp as Timestamp;
          const date = timestamp.toDate().toISOString().split("T")[0];
          
          if (!mealsByDate[date]) {
            mealsByDate[date] = { calories: 0, protein: 0, carbs: 0, fat: 0 };
          }
          
          mealsByDate[date].calories += data.calories || 0;
          mealsByDate[date].protein += data.protein || 0;
          mealsByDate[date].carbs += data.carbs || 0;
          mealsByDate[date].fat += data.fat || 0;
        });

        // Convert to DailyData format and fill missing days
        const today = new Date();
        const weekly: DailyData[] = [];
        const monthly: DailyData[] = [];

        // Generate last 30 days
        for (let i = 29; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split("T")[0];
          
          const dayData: DailyData = mealsByDate[dateStr] 
            ? {
                date: dateStr,
                ...mealsByDate[dateStr],
                meals: { breakfast: 0, lunch: 0, dinner: 0, snacks: mealsByDate[dateStr].calories }
              }
            : {
                date: dateStr,
                calories: 0,
                protein: 0,
                carbs: 0,
                fat: 0,
                meals: { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 }
              };

          if (i < 7) weekly.push(dayData);
          monthly.push(dayData);
        }

        setWeeklyData(weekly);
        setMonthlyData(monthly);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMealData();
  }, [user]);

  const dailyData = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    const todayFromMonthly = monthlyData.find(d => d.date === today);
    return todayFromMonthly || generateDailyData(new Date());
  }, [monthlyData]);

  return (
    <div className="py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <BarChart3 className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-muted">Detailed Analytics</span>
          </div>
          <h1 className="text-4xl font-bold text-gradient-primary mb-2">Analytics</h1>
          <p className="text-muted">
            Track your nutrition trends and progress over time
          </p>
        </div>
        <TabSwitcher
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </motion.div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent-blue"></div>
        </div>
      ) : (
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "daily" && <DailyView data={dailyData} />}
          {activeTab === "weekly" && <WeeklyView data={weeklyData} />}
          {activeTab === "monthly" && <MonthlyView data={monthlyData} />}
          {activeTab === "yearly" && <YearlyView />}
        </motion.div>
      )}
    </div>
  );
}
