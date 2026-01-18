"use client";

import { ReactNode, useEffect } from "react";
import { Navbar } from "./Navbar";
import { AnimatedBackground } from "./AnimatedBackground";
import { useAuth } from "@/components/auth/AuthContext";
import { usePathname, useRouter } from "next/navigation";

interface ShellProps {
  children: ReactNode;
}

// Routes that don't require authentication
const publicRoutes = ["/login"];

// Routes that don't require subscription (but require auth)
const noSubscriptionRoutes = ["/login", "/subscribe", "/subscribe/success"];

export function Shell({ children }: ShellProps) {
  const { user, loading, subscriptionStatus } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If still loading, do nothing
    if (loading) return;

    // If not logged in and not on a public route, redirect to login
    if (!user && !publicRoutes.includes(pathname)) {
      router.push("/login");
      return;
    }

    // If logged in but subscription not active, and not on allowed routes, redirect to subscribe
    if (user && subscriptionStatus === "inactive" && !noSubscriptionRoutes.includes(pathname)) {
      router.push("/subscribe");
      return;
    }
  }, [user, loading, subscriptionStatus, pathname, router]);

  // Show loading spinner while auth or subscription is loading
  if (loading || (user && subscriptionStatus === "loading")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-accent-blue"></div>
      </div>
    );
  }

  // If not logged in and not on a public route, render nothing (effect will redirect)
  if (!user && !publicRoutes.includes(pathname)) return null;

  // If subscription not active and not on allowed route, render nothing (effect will redirect)
  if (user && subscriptionStatus === "inactive" && !noSubscriptionRoutes.includes(pathname)) return null;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        {user && !publicRoutes.includes(pathname) && subscriptionStatus === "active" && <Navbar />}
        <main className={`container mx-auto px-8 py-10 max-w-[1000px] ${!user || noSubscriptionRoutes.includes(pathname) ? 'flex items-center justify-center min-h-screen' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
