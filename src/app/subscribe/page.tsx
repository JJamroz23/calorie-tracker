"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthContext";
import { Sparkles, Check } from "lucide-react";
import { useState } from "react";

export default function SubscribePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.uid,
          email: user.email,
        }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    "Unlimited food scans",
    "AI-powered calorie tracking",
    "Detailed macro breakdowns",
    "Weekly & monthly analytics",
    "Set personalized goals",
    "Cloud sync across devices",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <GlassCard className="glass-strong p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-pink/20 flex items-center justify-center mx-auto mb-6 glow-border">
            <Sparkles className="w-8 h-8 text-accent-blue" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2">CalorieTrack Pro</h1>
          <p className="text-muted mb-6">Unlock your nutrition journey</p>

          <div className="text-5xl font-bold text-white mb-2">
            $10<span className="text-xl text-muted font-normal">/month</span>
          </div>
          <p className="text-sm text-muted/70 mb-8">Cancel anytime</p>

          <ul className="text-left space-y-3 mb-8">
            {features.map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-white/90">
                <Check className="w-5 h-5 text-green-400 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <Button
            variant="primary"
            size="lg"
            className="w-full text-lg py-6"
            onClick={handleSubscribe}
            disabled={loading}
          >
            {loading ? "Redirecting..." : "Subscribe Now"}
          </Button>
        </GlassCard>
      </motion.div>
    </div>
  );
}
