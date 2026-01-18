import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/layout/Shell";
import { AppProvider } from "@/lib/store";
import { AuthProvider } from "@/components/auth/AuthContext";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "CalorieTrack - Smart Nutrition Tracking",
  description: "Track your calories and macros with AI-powered food recognition",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased text-white bg-background selection:bg-accent-blue/30`}>
        <AuthProvider>
          <AppProvider>
            <Shell>{children}</Shell>
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
