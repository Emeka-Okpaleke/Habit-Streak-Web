"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useHabit } from "@/context/HabitContext";
import { useSound } from "@/context/SoundContext";
import habits, { Habit, getQuote } from "@/lib/habits";
import { Button } from "@/components/ui";
import { hasCompletedOnboarding } from "@/lib/storage";

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function SelectHabits() {
  const router = useRouter();
  const { playClick, playSuccess } = useSound();
  const { selectHabits, selectedHabits: existingHabits, resetData } = useHabit();

  const [selected, setSelected] = useState<Habit[]>(existingHabits);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [animationData, setAnimationData] = useState<Record<string, object>>({});

  useEffect(() => {
    setMounted(true);
    if (!hasCompletedOnboarding()) {
      router.push("/onboarding");
    }
  }, [router]);

  useEffect(() => {
    setSelected(existingHabits);
  }, [existingHabits]);

  // Preload animations for habits that have them
  useEffect(() => {
    habits.forEach((habit) => {
      if (habit.animation) {
        fetch(habit.animation)
          .then((res) => res.json())
          .then((data) => {
            setAnimationData((prev) => ({ ...prev, [habit.id]: data }));
          })
          .catch(() => {
            console.warn(`Animation not found: ${habit.animation}`);
          });
      }
    });
  }, []);

  const toggleHabit = (habit: Habit) => {
    playClick();
    setSelected((prev) => {
      if (prev.some((h) => h.id === habit.id)) {
        return prev.filter((h) => h.id !== habit.id);
      }
      return [...prev, habit];
    });
  };

  const isSelected = (habitId: string) => selected.some((h) => h.id === habitId);

  const handleContinue = () => {
    if (selected.length > 0) {
      playSuccess();
      selectHabits(selected);
      router.push("/");
    }
  };

  const handleReset = () => {
    if (confirm("Reset all data? This will clear your streaks, points, and restart onboarding.")) {
      playClick();
      resetData();
      setSelected([]);
      router.push("/onboarding");
    }
  };

  const nextCard = () => {
    if (currentIndex < habits.length - 1) {
      playClick();
      setCurrentIndex((i) => i + 1);
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      playClick();
      setCurrentIndex((i) => i - 1);
    }
  };

  if (!mounted) return null;

  const currentHabit = habits[currentIndex];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="text-center pt-6 pb-4 relative">
        <button
          onClick={handleReset}
          className="absolute right-5 top-6 w-10 h-10 rounded-full bg-card shadow-sm flex items-center justify-center hover:shadow-md"
          title="Reset Data"
        >
          <span>🔄</span>
        </button>

        <div className="w-16 h-16 rounded-full bg-streak mx-auto flex items-center justify-center shadow-lg mb-3">
          <span className="text-3xl">🔥</span>
        </div>
        <h1 className="text-2xl font-extrabold text-text-primary">Choose Your Habits</h1>
        <p className="text-text-secondary text-sm mt-1">Select habits to track daily</p>

        {selected.length > 0 && (
          <div className="inline-block bg-success text-white text-xs font-semibold px-3 py-1 rounded-lg mt-2">
            {selected.length} habit{selected.length > 1 ? "s" : ""} selected
          </div>
        )}
      </header>

      {/* Carousel */}
      <div className="flex-1 flex items-center justify-center px-4 relative">
        <button
          onClick={prevCard}
          disabled={currentIndex === 0}
          className={`absolute left-2 z-10 w-9 h-9 rounded-full bg-card shadow-sm flex items-center justify-center ${
            currentIndex === 0 ? "opacity-30" : "hover:shadow-md"
          }`}
        >
          <span className="text-primary text-2xl">‹</span>
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentHabit.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.2 }}
            onClick={() => toggleHabit(currentHabit)}
            className={`w-64 h-72 bg-card rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer border-2 transition-all ${
              isSelected(currentHabit.id)
                ? "border-primary shadow-xl"
                : "border-transparent hover:border-gray-200"
            }`}
          >
            {isSelected(currentHabit.id) && (
              <div className="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded-lg">
                Selected ✓
              </div>
            )}

            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-colors overflow-hidden ${
                isSelected(currentHabit.id) ? "bg-primary" : "bg-primary/10"
              }`}
            >
              {animationData[currentHabit.id] ? (
                <Lottie
                  animationData={animationData[currentHabit.id]}
                  loop={true}
                  autoPlay={true}
                  style={{ width: 80, height: 80 }}
                />
              ) : (
                <span className="text-4xl">{currentHabit.icon}</span>
              )}
            </div>

            <h2
              className={`text-xl font-bold mb-2 ${
                isSelected(currentHabit.id) ? "text-primary" : "text-text-primary"
              }`}
            >
              {currentHabit.name}
            </h2>

            <p className="text-sm text-text-muted text-center">
              {currentHabit.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={nextCard}
          disabled={currentIndex === habits.length - 1}
          className={`absolute right-2 z-10 w-9 h-9 rounded-full bg-card shadow-sm flex items-center justify-center ${
            currentIndex === habits.length - 1 ? "opacity-30" : "hover:shadow-md"
          }`}
        >
          <span className="text-primary text-2xl">›</span>
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2 py-4">
        {habits.map((habit, index) => (
          <button
            key={habit.id}
            onClick={() => { playClick(); setCurrentIndex(index); }}
            className={`rounded-full flex items-center justify-center transition-all ${
              index === currentIndex
                ? "w-4 h-4 bg-primary"
                : isSelected(habit.id)
                ? "w-3 h-3 bg-success"
                : "w-3 h-3 bg-gray-300"
            }`}
          >
            {isSelected(habit.id) && index !== currentIndex && (
              <span className="text-white text-[8px]">✓</span>
            )}
          </button>
        ))}
      </div>

      {/* Quote */}
      <div className="px-8 py-3 text-center">
        <p className="text-sm text-text-secondary italic">
          💡 {getQuote(currentHabit.id)}
        </p>
      </div>

      {/* Continue Button */}
      <div className="px-5 pb-8">
        <Button
          onClick={handleContinue}
          disabled={selected.length === 0}
          fullWidth
          size="lg"
        >
          Start Your Journey →
        </Button>
      </div>
    </div>
  );
}
