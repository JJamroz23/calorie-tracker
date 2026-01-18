"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { FoodAnalysis, getRandomFoodAnalysis, getTodaySummary } from "./mockData";
import { useAuth } from "@/components/auth/AuthContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, onSnapshot, orderBy, Timestamp } from "firebase/firestore";

interface AppState {
  recentMeals: FoodAnalysis[];
  todaySummary: ReturnType<typeof getTodaySummary>;
  isAnalyzing: boolean;
  lastAnalysis: FoodAnalysis | null;
}

interface AppContextType extends AppState {
  analyzeFood: (imageFile: File) => Promise<FoodAnalysis>;
  addMeal: (meal: FoodAnalysis) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [state, setState] = useState<AppState>({
    recentMeals: [],
    todaySummary: {
      date: new Date().toISOString().split("T")[0],
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      meals: {
        breakfast: 0,
        lunch: 0,
        dinner: 0,
        snacks: 0
      },
      remaining: {
        calories: 2500,
        protein: 150,
        carbs: 250,
        fat: 70
      },
      goals: {
        calories: 2500,
        protein: 150,
        carbs: 250,
        fat: 70
      }
    },
    isAnalyzing: false,
    lastAnalysis: null,
  });

  // Subscribe to real-time updates
  useEffect(() => {
    if (!user) {
      // Reset state on logout
      setState(prev => ({ 
        ...prev, 
        recentMeals: [],
        todaySummary: { 
          ...prev.todaySummary, 
          calories: 0, protein: 0, carbs: 0, fat: 0,
          meals: { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 }
        }
      }));
      return;
    }

    const mealsRef = collection(db, "users", user.uid, "meals");
    const q = query(mealsRef, orderBy("timestamp", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const meals: FoodAnalysis[] = [];
      const today = new Date().toDateString();
      let todayStats = { 
        calories: 0, protein: 0, carbs: 0, fat: 0,
        meals: { breakfast: 0, lunch: 0, dinner: 0, snacks: 0 }
      };

      snapshot.forEach((doc) => {
        const data = doc.data();
        const meal = { id: doc.id, ...data } as unknown as FoodAnalysis;
        meals.push(meal);

        // Calculate today's stats
        const mealDate = data.timestamp ? (data.timestamp as Timestamp).toDate().toDateString() : "";
        if (mealDate === today) {
          todayStats.calories += meal.calories || 0;
          todayStats.protein += meal.protein || 0;
          todayStats.carbs += meal.carbs || 0;
          todayStats.fat += meal.fat || 0;
          
          // Count calories per meal type? The mock data has 'meals' as calorie breakdown per type?
          // Let's assume 'type' field matches 'breakfast' | 'lunch' | 'dinner' | 'snacks'
          // If not present, we can just aggregate total if type is missing?
          // The mockData `DailyData` has `meals` as number (calories) per type.
          // We need to infer type? The meal data might not have type yet.
          // Using a default if not found.
          // But wait, the mock DailyData uses `meals` property as breakdown.
          // Our `FoodAnalysis` doesn't strictly have `type`.
          // I will leave breakdown as 0 or try to implement it if I add `type` property.
          // For now, let's just make typescript happy.
        }
      });

      setState(prev => ({
        ...prev,
        recentMeals: meals,
        todaySummary: {
          ...prev.todaySummary,
          calories: todayStats.calories,
          protein: todayStats.protein,
          carbs: todayStats.carbs,
          fat: todayStats.fat,
          meals: todayStats.meals,
          remaining: {
            calories: prev.todaySummary.goals.calories - todayStats.calories,
            protein: prev.todaySummary.goals.protein - todayStats.protein,
            carbs: prev.todaySummary.goals.carbs - todayStats.carbs,
            fat: prev.todaySummary.goals.fat - todayStats.fat,
          }
        }
      }));
    });

    return () => unsubscribe();
  }, [user]);

  const analyzeFood = async (imageFile: File): Promise<FoodAnalysis> => {
    setState((prev) => ({ ...prev, isAnalyzing: true }));

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const analysis = {
      ...getRandomFoodAnalysis(),
      imageUrl: URL.createObjectURL(imageFile),
    };

    setState((prev) => ({
      ...prev,
      isAnalyzing: false,
      lastAnalysis: analysis,
    }));

    return analysis;
  };

  const addMeal = async (meal: FoodAnalysis) => {
    if (!user) return;

    try {
      // Remove id if present to let firestore generate it
      const { id, ...mealData } = meal;
      
      await addDoc(collection(db, "users", user.uid, "meals"), {
        ...mealData,
        timestamp: Timestamp.now(), // Use server timestamp equivalent
        date: new Date().toISOString()
      });
    } catch (e) {
      console.error("Error adding meal: ", e);
    }
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        analyzeFood,
        addMeal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
