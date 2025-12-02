"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Habit } from "@/lib/habits";
import {
  HabitData,
  HabitProgress,
  defaultHabitData,
  defaultHabitProgress,
  loadHabitData,
  saveHabitData,
  clearHabitData,
  clearOnboarding,
} from "@/lib/storage";
import { getDateString, isToday, shouldStreakContinue } from "@/lib/date";
import { POINTS_PER_CHECKIN } from "@/lib/ranks";

interface HabitContextType {
  // State
  selectedHabits: Habit[];
  habitProgress: Record<string, HabitProgress>;
  totalPoints: number;
  isLoading: boolean;
  showConfetti: boolean;
  brokenStreakHabits: string[];

  // Actions
  selectHabits: (habits: Habit[]) => void;
  checkInHabit: (habitId: string) => boolean;
  isHabitCompletedToday: (habitId: string) => boolean;
  getHabitProgress: (habitId: string) => HabitProgress;
  getTotalStreak: () => number;
  getHighestStreak: () => number;
  getCompletedTodayCount: () => number;
  resetData: () => void;
  acknowledgeStreakBroke: () => void;
  setShowConfetti: (show: boolean) => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habitData, setHabitData] = useState<HabitData>(defaultHabitData);
  const [isLoading, setIsLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [brokenStreakHabits, setBrokenStreakHabits] = useState<string[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const initializeData = () => {
      setIsLoading(true);
      let data = loadHabitData();

      // Ensure data has required fields
      if (!data.selectedHabits) data.selectedHabits = [];
      if (!data.habitProgress) data.habitProgress = {};
      if (!data.totalPoints) data.totalPoints = 0;

      // Check each habit's streak
      const brokenHabits: string[] = [];
      for (const habitId of Object.keys(data.habitProgress)) {
        const progress = data.habitProgress[habitId];
        if (progress.lastCheckInDate && !shouldStreakContinue(progress.lastCheckInDate)) {
          if (progress.streak > 0) {
            brokenHabits.push(habitId);
          }
          data.habitProgress[habitId] = { ...progress, streak: 0 };
        }
      }

      if (brokenHabits.length > 0) {
        setBrokenStreakHabits(brokenHabits);
        saveHabitData(data);
      }

      setHabitData(data);
      setIsLoading(false);
    };

    initializeData();
  }, []);

  // Save data whenever it changes (except during initial load)
  useEffect(() => {
    if (!isLoading) {
      saveHabitData(habitData);
    }
  }, [habitData, isLoading]);

  const selectHabits = useCallback((habits: Habit[]) => {
    setHabitData((prev) => {
      const newProgress = { ...prev.habitProgress };
      habits.forEach((habit) => {
        if (!newProgress[habit.id]) {
          newProgress[habit.id] = { ...defaultHabitProgress };
        }
      });
      return {
        ...prev,
        selectedHabits: habits,
        habitProgress: newProgress,
      };
    });
  }, []);

  const isHabitCompletedToday = useCallback(
    (habitId: string): boolean => {
      const progress = habitData.habitProgress[habitId];
      return progress ? isToday(progress.lastCheckInDate) : false;
    },
    [habitData.habitProgress]
  );

  const getHabitProgress = useCallback(
    (habitId: string): HabitProgress => {
      return habitData.habitProgress[habitId] || { ...defaultHabitProgress };
    },
    [habitData.habitProgress]
  );

  const checkInHabit = useCallback(
    (habitId: string): boolean => {
      const progress = habitData.habitProgress[habitId];
      if (progress && isToday(progress.lastCheckInDate)) {
        return false; // Already checked in today
      }

      const today = getDateString();

      setHabitData((prev) => {
        const currentProgress = prev.habitProgress[habitId] || { ...defaultHabitProgress };
        return {
          ...prev,
          totalPoints: prev.totalPoints + POINTS_PER_CHECKIN,
          habitProgress: {
            ...prev.habitProgress,
            [habitId]: {
              streak: currentProgress.streak + 1,
              lastCheckInDate: today,
              history: [...currentProgress.history, today],
            },
          },
        };
      });

      // Trigger confetti
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);

      // Clear from broken streak habits
      setBrokenStreakHabits((prev) => prev.filter((id) => id !== habitId));

      return true;
    },
    [habitData.habitProgress]
  );

  const getTotalStreak = useCallback((): number => {
    return Object.values(habitData.habitProgress).reduce((sum, p) => sum + p.streak, 0);
  }, [habitData.habitProgress]);

  const getHighestStreak = useCallback((): number => {
    const streaks = Object.values(habitData.habitProgress).map((p) => p.streak);
    return streaks.length > 0 ? Math.max(...streaks) : 0;
  }, [habitData.habitProgress]);

  const getCompletedTodayCount = useCallback((): number => {
    return Object.values(habitData.habitProgress).filter((p) =>
      isToday(p.lastCheckInDate)
    ).length;
  }, [habitData.habitProgress]);

  const resetData = useCallback(() => {
    clearHabitData();
    clearOnboarding(); // Also reset onboarding
    setHabitData(defaultHabitData);
    setBrokenStreakHabits([]);
  }, []);

  const acknowledgeStreakBroke = useCallback(() => {
    setBrokenStreakHabits([]);
  }, []);

  return (
    <HabitContext.Provider
      value={{
        selectedHabits: habitData.selectedHabits,
        habitProgress: habitData.habitProgress,
        totalPoints: habitData.totalPoints,
        isLoading,
        showConfetti,
        brokenStreakHabits,
        selectHabits,
        checkInHabit,
        isHabitCompletedToday,
        getHabitProgress,
        getTotalStreak,
        getHighestStreak,
        getCompletedTodayCount,
        resetData,
        acknowledgeStreakBroke,
        setShowConfetti,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

export const useHabit = (): HabitContextType => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error("useHabit must be used within a HabitProvider");
  }
  return context;
};

export default HabitContext;
