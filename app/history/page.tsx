"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useHabit } from "@/context/HabitContext";
import { useSound } from "@/context/SoundContext";
import { Card, StatCard } from "@/components/ui";
import { getLastNDays, formatDateForDisplay, getDayOfWeek } from "@/lib/date";

export default function History() {
  const router = useRouter();
  const { playClick } = useSound();
  const { selectedHabits, habitProgress, totalPoints, getHighestStreak, getTotalStreak } =
    useHabit();

  // Get all check-in dates
  const allHistory = Object.values(habitProgress).flatMap((p) => p.history);
  const uniqueDates = Array.from(new Set(allHistory));
  const totalCheckIns = allHistory.length;
  const highestStreak = getHighestStreak();
  const currentStreak = getTotalStreak();

  // Last 12 weeks (84 days) for calendar
  const last84Days = getLastNDays(84);
  const weeks: string[][] = [];
  for (let i = 0; i < 84; i += 7) {
    weeks.push(last84Days.slice(i, i + 7));
  }

  const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4">
        <button
          onClick={() => { playClick(); router.push("/"); }}
          className="w-10 h-10 rounded-xl bg-card shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
        >
          <span className="text-text-primary text-xl">←</span>
        </button>
        <h1 className="text-xl font-bold text-text-primary">History</h1>
        <div className="w-10" />
      </header>

      <div className="px-5 space-y-4">
        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <StatCard
            icon="✅"
            value={totalCheckIns}
            label="Check-ins"
            iconBgColor="bg-success/10"
          />
          <StatCard
            icon="🏆"
            value={highestStreak}
            label="Best Streak"
            iconBgColor="bg-points/10"
          />
          <StatCard
            icon="🔥"
            value={currentStreak}
            label="Current"
            iconBgColor="bg-streak/10"
          />
        </motion.div>

        {/* Calendar Heat Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <h2 className="text-sm font-semibold text-text-primary mb-4">
              Weekly Activity
            </h2>

            {/* Day Labels */}
            <div className="flex justify-between mb-2 px-1">
              {dayLabels.map((day, i) => (
                <span key={i} className="text-xs text-text-muted w-8 text-center">
                  {day}
                </span>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="space-y-1">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex justify-between">
                  {week.map((date) => {
                    const hasCheckIn = uniqueDates.includes(date);
                    return (
                      <div
                        key={date}
                        className={`w-8 h-8 rounded-md flex items-center justify-center ${
                          hasCheckIn ? "bg-success" : "bg-gray-100"
                        }`}
                        title={formatDateForDisplay(date)}
                      >
                        {hasCheckIn && (
                          <span className="text-white text-xs">●</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-4 mt-4">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-gray-100" />
                <span className="text-xs text-text-muted">No activity</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-success" />
                <span className="text-xs text-text-muted">Checked in</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h2 className="text-sm font-semibold text-text-primary mb-4">
              Active Habits
            </h2>

            <div className="space-y-3">
              {selectedHabits.map((habit) => {
                const progress = habitProgress[habit.id];
                return (
                  <div
                    key={habit.id}
                    className="flex items-center gap-3 p-3 bg-background rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center shadow-sm">
                      <span className="text-xl">{habit.icon}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-text-primary">{habit.name}</p>
                      <p className="text-xs text-text-muted">
                        {progress?.streak || 0} day streak • {progress?.history?.length || 0} check-ins
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg">🔥</span>
                      <span className="text-sm font-bold text-streak ml-1">
                        {progress?.streak || 0}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
