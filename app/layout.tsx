import type { Metadata } from "next";
import "./globals.css";
import { SoundProvider } from "@/context/SoundContext";
import { HabitProvider } from "@/context/HabitContext";

export const metadata: Metadata = {
  title: "Habit Streak - Build Better Habits",
  description: "Track your habits, build streaks, earn points, and level up!",
  keywords: ["habit tracker", "streak", "productivity", "goals"],
  authors: [{ name: "Habit Streak" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#6C63FF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background min-h-screen">
        <SoundProvider>
          <HabitProvider>
            <main className="app-container min-h-screen">
              {children}
            </main>
          </HabitProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
