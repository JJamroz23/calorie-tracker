"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth/AuthContext";
import { useEffect } from "react";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function SubscribeSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  // Update subscription in background - don't block UI
  useEffect(() => {
    if (!user) return;
    
    const sessionId = searchParams.get("session_id");
    
    setDoc(doc(db, "users", user.uid), {
      subscriptionStatus: "active",
      stripeSessionId: sessionId || "manual",
      subscribedAt: new Date().toISOString(),
    }, { merge: true })
      .then(() => console.log("Subscription activated for:", user.uid))
      .catch((err) => console.error("Error activating:", err));
  }, [user, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <GlassCard className="glass-strong p-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-10 h-10 text-green-400" />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to Pro!</h1>
          <p className="text-muted mb-8">
            Your subscription is now active. Start tracking your nutrition!
          </p>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/")}
          >
            Go to Dashboard
          </Button>
        </GlassCard>
      </motion.div>
    </div>
  );
}
