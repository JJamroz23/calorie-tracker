"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthContext";
import { User, Target, LogOut, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface UserGoals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [goals, setGoals] = useState<UserGoals>({
    calories: 2500,
    protein: 150,
    carbs: 250,
    fat: 70,
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    
    const fetchGoals = async () => {
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists() && userDoc.data().goals) {
        setGoals(userDoc.data().goals);
      }
    };
    
    fetchGoals();
  }, [user]);

  const handleSaveGoals = async () => {
    if (!user) return;
    
    setSaving(true);
    try {
      await setDoc(doc(db, "users", user.uid), { goals }, { merge: true });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error("Error saving goals:", error);
    } finally {
      setSaving(false);
    }
  };

  const goalFields = [
    { key: "calories", label: "Daily Calories", unit: "kcal", color: "text-orange-400" },
    { key: "protein", label: "Protein", unit: "g", color: "text-red-400" },
    { key: "carbs", label: "Carbs", unit: "g", color: "text-yellow-400" },
    { key: "fat", label: "Fat", unit: "g", color: "text-teal-400" },
  ];

  return (
    <div className="py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-gradient-primary">Profile</h1>
          <p className="text-muted mt-1">Manage your account and goals</p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Account Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center">
                <User className="w-5 h-5 text-accent-blue" />
              </div>
              <h2 className="text-xl font-semibold text-white">Account</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted">Email</label>
                <p className="text-white font-medium">{user?.email || "—"}</p>
              </div>
              <div>
                <label className="text-sm text-muted">Member since</label>
                <p className="text-white font-medium">
                  {user?.metadata.creationTime 
                    ? new Date(user.metadata.creationTime).toLocaleDateString() 
                    : "—"}
                </p>
              </div>
            </div>

            <Button
              variant="secondary"
              className="mt-6 w-full"
              onClick={logout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </GlassCard>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <h2 className="text-xl font-semibold text-white">Daily Goals</h2>
            </div>
            
            <div className="space-y-4">
              {goalFields.map(({ key, label, unit, color }) => (
                <div key={key}>
                  <label className="text-sm text-muted flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${color.replace('text-', 'bg-')}`}></span>
                    {label}
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="number"
                      value={goals[key as keyof UserGoals]}
                      onChange={(e) => setGoals(prev => ({
                        ...prev,
                        [key]: parseInt(e.target.value) || 0
                      }))}
                      className="flex-1 px-4 py-2 rounded-lg glass border border-white/10 bg-white/5 text-white focus:outline-none focus:border-accent-blue/50 transition-colors"
                    />
                    <span className="text-muted w-12">{unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="primary"
              className="mt-6 w-full"
              onClick={handleSaveGoals}
              disabled={saving}
            >
              {saving ? "Saving..." : saved ? "Saved!" : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Goals
                </>
              )}
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
