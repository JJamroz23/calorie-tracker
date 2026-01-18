export interface FoodAnalysis {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  servingSize: string;
  confidence: number;
  timestamp: Date;
  imageUrl?: string;
}

export interface DailyData {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  meals: {
    breakfast: number;
    lunch: number;
    dinner: number;
    snacks: number;
  };
}

export interface WeeklyData {
  week: string;
  days: DailyData[];
  avgCalories: number;
  totalCalories: number;
}

// Food database for simulation
const foodDatabase: Omit<FoodAnalysis, "id" | "timestamp" | "imageUrl">[] = [
  {
    name: "Grilled Chicken Salad",
    calories: 350,
    protein: 35,
    carbs: 12,
    fat: 18,
    fiber: 4,
    servingSize: "1 bowl (300g)",
    confidence: 94,
  },
  {
    name: "Avocado Toast",
    calories: 280,
    protein: 8,
    carbs: 28,
    fat: 16,
    fiber: 7,
    servingSize: "2 slices",
    confidence: 91,
  },
  {
    name: "Salmon with Rice",
    calories: 520,
    protein: 38,
    carbs: 45,
    fat: 18,
    fiber: 2,
    servingSize: "1 plate",
    confidence: 89,
  },
  {
    name: "Greek Yogurt Parfait",
    calories: 220,
    protein: 15,
    carbs: 30,
    fat: 5,
    fiber: 3,
    servingSize: "1 cup",
    confidence: 96,
  },
  {
    name: "Beef Stir Fry",
    calories: 480,
    protein: 32,
    carbs: 35,
    fat: 22,
    fiber: 5,
    servingSize: "1 bowl",
    confidence: 87,
  },
  {
    name: "Veggie Wrap",
    calories: 320,
    protein: 12,
    carbs: 42,
    fat: 12,
    fiber: 8,
    servingSize: "1 wrap",
    confidence: 92,
  },
  {
    name: "Protein Smoothie",
    calories: 280,
    protein: 25,
    carbs: 35,
    fat: 6,
    fiber: 4,
    servingSize: "16 oz",
    confidence: 95,
  },
  {
    name: "Pasta Primavera",
    calories: 450,
    protein: 14,
    carbs: 65,
    fat: 15,
    fiber: 6,
    servingSize: "1 plate",
    confidence: 88,
  },
];

export function getRandomFoodAnalysis(): FoodAnalysis {
  const food = foodDatabase[Math.floor(Math.random() * foodDatabase.length)];
  return {
    ...food,
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date(),
  };
}

export function generateDailyData(date: Date): DailyData {
  const breakfast = Math.floor(Math.random() * 300) + 200;
  const lunch = Math.floor(Math.random() * 400) + 400;
  const dinner = Math.floor(Math.random() * 500) + 500;
  const snacks = Math.floor(Math.random() * 200) + 100;

  const total = breakfast + lunch + dinner + snacks;
  const protein = Math.floor(total * 0.25 / 4);
  const carbs = Math.floor(total * 0.45 / 4);
  const fat = Math.floor(total * 0.30 / 9);

  return {
    date: date.toISOString().split("T")[0],
    calories: total,
    protein,
    carbs,
    fat,
    meals: { breakfast, lunch, dinner, snacks },
  };
}

export function generateWeeklyData(): DailyData[] {
  const data: DailyData[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push(generateDailyData(date));
  }

  return data;
}

export function generateMonthlyData(): DailyData[] {
  const data: DailyData[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push(generateDailyData(date));
  }

  return data;
}

export function generateYearlyData(): { month: string; avgCalories: number; avgProtein: number; avgCarbs: number; avgFat: number }[] {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  return months.map((month) => ({
    month,
    avgCalories: Math.floor(Math.random() * 500) + 1800,
    avgProtein: Math.floor(Math.random() * 30) + 100,
    avgCarbs: Math.floor(Math.random() * 50) + 200,
    avgFat: Math.floor(Math.random() * 20) + 60,
  }));
}

// User goals (mock)
export const userGoals = {
  calories: 2200,
  protein: 150,
  carbs: 250,
  fat: 70,
};

// Today's summary (mock)
export function getTodaySummary() {
  const today = generateDailyData(new Date());
  return {
    ...today,
    goals: userGoals,
    remaining: {
      calories: userGoals.calories - today.calories,
      protein: userGoals.protein - today.protein,
      carbs: userGoals.carbs - today.carbs,
      fat: userGoals.fat - today.fat,
    },
  };
}

// Recent meals (mock)
export function getRecentMeals(): FoodAnalysis[] {
  return Array.from({ length: 5 }, () => ({
    ...getRandomFoodAnalysis(),
    timestamp: new Date(Date.now() - Math.random() * 86400000),
  })).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}
