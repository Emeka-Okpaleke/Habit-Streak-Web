"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useHabit } from "@/context/HabitContext";
import { useSound } from "@/context/SoundContext";
import { Card, ProgressBar } from "@/components/ui";
import { getRank, getProgress } from "@/lib/ranks";

const achievements = [
  { id: "first", name: "First Check-in", emoji: "🔥", requirement: 1, type: "checkins" },
  { id: "week", name: "Week Warrior", emoji: "⭐", requirement: 7, type: "streak" },
  { id: "month", name: "Month Master", emoji: "🏆", requirement: 30, type: "streak" },
  { id: "century", name: "Century Club", emoji: "💯", requirement: 100, type: "checkins" },
  { id: "dedicated", name: "Dedicated", emoji: "💪", requirement: 5, type: "habits" },
  { id: "legend", name: "Legend", emoji: "👑", requirement: 1000, type: "points" },
];

export default function Profile() {
  const router = useRouter();
  const { playClick } = useSound();
  const { selectedHabits, habitProgress, totalPoints, getHighestStreak } = useHabit();

  const rank = getRank(totalPoints);
  const progress = getProgress(totalPoints);
  const highestStreak = getHighestStreak();
  const totalCheckIns = Object.values(habitProgress).reduce(
    (sum, p) => sum + p.history.length,
    0
  );

  const isAchievementUnlocked = (achievement: typeof achievements[0]) => {
    switch (achievement.type) {
      case "checkins":
        return totalCheckIns >= achievement.requirement;
      case "streak":
        return highestStreak >= achievement.requirement;
      case "habits":
        return selectedHabits.length >= achievement.requirement;
      case "points":
        return totalPoints >= achievement.requirement;
      default:
        return false;
    }
  };

  const unlockedCount = achievements.filter(isAchievementUnlocked).length;

  // Weekly activity (last 7 days check-ins count)
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weeklyData = days.map(() => Math.random()); // Placeholder - you'd calculate real data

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
        <h1 className="text-xl font-bold text-text-primary">Profile</h1>
        <div className="w-10" />
      </header>

      <div className="px-5 space-y-4">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="text-center">
            {/* Avatar Ring */}
            <div
              className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center border-4"
              style={{ borderColor: rank.color }}
            >
              <div className="w-20 h-20 rounded-full bg-background-dark flex items-center justify-center">
                <span className="text-4xl">{rank.emoji}</span>
              </div>
            </div>

            {/* Rank Info */}
            <h2 className="text-2xl font-bold mb-1" style={{ color: rank.color }}>
              {rank.name}
            </h2>
            <p className="text-sm text-text-muted mb-4">
              Rank {6 - (rank.next ? Math.floor(rank.next / 200) : 0)} • {rank.next ? "Keep going!" : "Top tier!"}
            </p>

            {/* XP Progress */}
            <div className="px-4">
              <ProgressBar progress={progress} color={`bg-[${rank.color}]`} />
              <p className="text-xs text-text-muted mt-2">
                {totalPoints} XP {rank.next && `• ${rank.next - totalPoints} to next rank`}
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="flex-1 text-center">
            <p className="text-2xl font-bold text-text-primary">{totalPoints}</p>
            <p className="text-xs text-text-muted">Points</p>
          </Card>
          <Card className="flex-1 text-center">
            <p className="text-2xl font-bold text-text-primary">{highestStreak}</p>
            <p className="text-xs text-text-muted">Best Streak</p>
          </Card>
          <Card className="flex-1 text-center">
            <p className="text-2xl font-bold text-text-primary">{selectedHabits.length}</p>
            <p className="text-xs text-text-muted">Habits</p>
          </Card>
        </motion.div>

        {/* Current Habit */}
        {selectedHabits[0] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card>
              <h3 className="text-sm font-semibold text-text-primary mb-3">Current Habit</h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center">
                  <span className="text-2xl">{selectedHabits[0].icon}</span>
                </div>
                <div>
                  <p className="font-semibold text-text-primary">{selectedHabits[0].name}</p>
                  <p className="text-xs text-text-muted">
                    {habitProgress[selectedHabits[0].id]?.streak || 0} day streak
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h3 className="text-sm font-semibold text-text-primary mb-4">Weekly Activity</h3>
            <div className="flex items-end justify-between h-24">
              {days.map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-1">
                  <div
                    className="w-6 rounded-t bg-primary/80 transition-all"
                    style={{ height: `${weeklyData[i] * 60 + 10}px` }}
                  />
                  <span className="text-xs text-text-muted">{day[0]}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-primary">Achievements</h3>
              <span className="text-sm text-primary font-semibold">
                {unlockedCount}/{achievements.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {achievements.map((achievement) => {
                const unlocked = isAchievementUnlocked(achievement);
                return (
                  <div
                    key={achievement.id}
                    className={`text-center ${!unlocked && "opacity-40"}`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                        unlocked ? "bg-warning-light" : "bg-gray-100"
                      }`}
                    >
                      <span className="text-2xl">{achievement.emoji}</span>
                    </div>
                    <p
                      className={`text-xs font-semibold ${
                        unlocked ? "text-text-primary" : "text-text-muted"
                      }`}
                    >
                      {achievement.name}
                    </p>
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
