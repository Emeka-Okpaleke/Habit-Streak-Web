"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useHabit } from "@/context/HabitContext";
import { useSound } from "@/context/SoundContext";
import { getRank, getProgress, MILESTONES } from "@/lib/ranks";
import { Card, StatCard, ProgressBar } from "@/components/ui";
import CheckInButton from "@/components/CheckInButton";
import ConfettiEffect from "@/components/ConfettiEffect";
import SuccessAnimation from "@/components/SuccessAnimation";
import { hasCompletedOnboarding } from "@/lib/storage";

export default function Home() {
  const router = useRouter();
  const { playClick } = useSound();
  const {
    selectedHabits,
    totalPoints,
    showConfetti,
    isLoading,
    checkInHabit,
    isHabitCompletedToday,
    getHabitProgress,
  } = useHabit();

  const [currentHabitIndex, setCurrentHabitIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoading) {
      // Check onboarding
      if (!hasCompletedOnboarding()) {
        router.push("/onboarding");
        return;
      }
      // Check if habits selected
      if (selectedHabits.length === 0) {
        router.push("/select");
      }
    }
  }, [mounted, isLoading, selectedHabits, router]);

  if (!mounted || isLoading || selectedHabits.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  const currentHabit = selectedHabits[currentHabitIndex];
  const habitProgress = getHabitProgress(currentHabit.id);
  const isCompleted = isHabitCompletedToday(currentHabit.id);
  const rank = getRank(totalPoints);
  const progress = getProgress(totalPoints);

  const getAvatarMood = () => {
    if (isCompleted) return { emoji: "🎉", text: "Amazing work today!" };
    if (habitProgress.streak >= 7) return { emoji: "😎", text: "You're on fire! 🔥" };
    if (habitProgress.streak >= 3) return { emoji: "😊", text: "Keep it up! 🔥" };
    if (habitProgress.streak === 0) return { emoji: "😢", text: "Let's start fresh!" };
    return { emoji: "🙂", text: "Let's do this!" };
  };

  const mood = getAvatarMood();

  const nextHabit = () => {
    if (currentHabitIndex < selectedHabits.length - 1) {
      playClick();
      setCurrentHabitIndex((i) => i + 1);
    }
  };

  const prevHabit = () => {
    if (currentHabitIndex > 0) {
      playClick();
      setCurrentHabitIndex((i) => i - 1);
    }
  };

  const handleCheckIn = () => {
    checkInHabit(currentHabit.id);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <ConfettiEffect trigger={showConfetti} />
      <SuccessAnimation show={showSuccess} onComplete={() => setShowSuccess(false)} />

      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4">
        <button
          onClick={() => { playClick(); router.push("/select"); }}
          className="w-10 h-10 rounded-xl bg-card shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
        >
          <span className="text-primary text-xl">←</span>
        </button>

        <div className="flex items-center bg-card px-3 py-2 rounded-full shadow-sm max-w-[50%]">
          <span className="text-lg mr-1">{currentHabit.icon}</span>
          <span className="text-sm font-semibold text-text-primary truncate">
            {currentHabit.name}
          </span>
          {selectedHabits.length > 1 && (
            <span className="text-xs text-text-muted ml-1">
              ({currentHabitIndex + 1}/{selectedHabits.length})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => { playClick(); router.push("/profile"); }}
            className="w-9 h-9 rounded-xl bg-card shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
          >
            <span>👤</span>
          </button>
          <button
            onClick={() => { playClick(); router.push("/history"); }}
            className="w-9 h-9 rounded-xl bg-card shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
          >
            <span>📊</span>
          </button>
        </div>
      </header>

      {/* Habit Switcher */}
      {selectedHabits.length > 1 && (
        <div className="flex items-center justify-center gap-4 py-3">
          <button
            onClick={prevHabit}
            disabled={currentHabitIndex === 0}
            className={`w-9 h-9 rounded-full bg-card shadow-sm flex items-center justify-center ${
              currentHabitIndex === 0 ? "opacity-30" : "hover:shadow-md"
            }`}
          >
            <span className="text-primary text-xl">‹</span>
          </button>

          <div className="flex items-center gap-2">
            {selectedHabits.map((habit, index) => (
              <button
                key={habit.id}
                onClick={() => { playClick(); setCurrentHabitIndex(index); }}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  index === currentHabitIndex
                    ? "border-primary bg-card"
                    : isHabitCompletedToday(habit.id)
                    ? "border-success bg-success-light"
                    : "border-gray-200 bg-card"
                }`}
              >
                <span className="text-lg">{habit.icon}</span>
              </button>
            ))}
          </div>

          <button
            onClick={nextHabit}
            disabled={currentHabitIndex === selectedHabits.length - 1}
            className={`w-9 h-9 rounded-full bg-card shadow-sm flex items-center justify-center ${
              currentHabitIndex === selectedHabits.length - 1 ? "opacity-30" : "hover:shadow-md"
            }`}
          >
            <span className="text-primary text-xl">›</span>
          </button>
        </div>
      )}

      <div className="px-5 space-y-4">
        {/* Avatar Section */}
        <motion.div
          className="flex flex-col items-center py-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className={`w-28 h-28 rounded-full border-4 flex items-center justify-center mb-4 ${
              isCompleted ? "border-success" : "border-gray-200"
            }`}
          >
            <div className="w-24 h-24 rounded-full bg-card shadow-md flex items-center justify-center">
              <span className="text-5xl">{mood.emoji}</span>
            </div>
          </div>
          <p className="text-lg font-semibold text-text-primary">{mood.text}</p>
        </motion.div>

        {/* Rank Card */}
        <Card className="animate-fade-in">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-3">{rank.emoji}</span>
            <div className="flex-1">
              <p className="text-xs text-text-muted">Current Rank</p>
              <p className="text-xl font-bold" style={{ color: rank.color }}>
                {rank.name}
              </p>
            </div>
            <div className="bg-background-dark px-4 py-2 rounded-xl text-center">
              <p className="text-xl font-bold text-primary">{totalPoints}</p>
              <p className="text-xs text-text-muted">pts</p>
            </div>
          </div>
          {rank.next && (
            <div>
              <ProgressBar progress={progress} />
              <p className="text-xs text-text-muted text-center mt-2">
                {rank.next - totalPoints} pts to {getRank(rank.next).name}
              </p>
            </div>
          )}
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon="🔥"
            value={habitProgress.streak}
            label="Day Streak"
            iconBgColor="bg-streak/10"
          />
          <StatCard
            icon="💎"
            value={totalPoints}
            label="Total Points"
            iconBgColor="bg-points/10"
          />
        </div>

        {/* Milestones */}
        <Card>
          <p className="text-sm font-semibold text-text-primary mb-4">Milestones</p>
          <div className="flex justify-between">
            {MILESTONES.map((milestone) => (
              <div key={milestone} className="text-center">
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center border-2 mb-1 ${
                    habitProgress.streak >= milestone
                      ? "bg-success border-success"
                      : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <span
                    className={`text-xs font-semibold ${
                      habitProgress.streak >= milestone ? "text-white" : "text-text-muted"
                    }`}
                  >
                    {milestone}
                  </span>
                </div>
                {habitProgress.streak >= milestone && (
                  <span className="text-xs text-success">✓</span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Check-in Button */}
        <CheckInButton isCompleted={isCompleted} onCheckIn={handleCheckIn} />
      </div>
    </div>
  );
}
