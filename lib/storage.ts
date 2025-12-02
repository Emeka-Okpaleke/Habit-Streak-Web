import { Habit } from "./habits";

const STORAGE_KEYS = {
  HABIT_DATA: "habit_streak_data",
  ONBOARDING: "habit_streak_onboarded",
};

export interface HabitProgress {
  streak: number;
  lastCheckInDate: string | null;
  history: string[];
}

export interface HabitData {
  selectedHabits: Habit[];
  habitProgress: Record<string, HabitProgress>;
  totalPoints: number;
}

export const defaultHabitProgress: HabitProgress = {
  streak: 0,
  lastCheckInDate: null,
  history: [],
};

export const defaultHabitData: HabitData = {
  selectedHabits: [],
  habitProgress: {},
  totalPoints: 0,
};

/**
 * Save habit data to localStorage
 */
export const saveHabitData = (data: HabitData): boolean => {
  try {
    if (typeof window === "undefined") return false;
    localStorage.setItem(STORAGE_KEYS.HABIT_DATA, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Error saving habit data:", error);
    return false;
  }
};

/**
 * Load habit data from localStorage
 */
export const loadHabitData = (): HabitData => {
  try {
    if (typeof window === "undefined") return defaultHabitData;
    const data = localStorage.getItem(STORAGE_KEYS.HABIT_DATA);
    if (data) {
      return JSON.parse(data);
    }
    return defaultHabitData;
  } catch (error) {
    console.error("Error loading habit data:", error);
    return defaultHabitData;
  }
};

/**
 * Clear all habit data
 */
export const clearHabitData = (): boolean => {
  try {
    if (typeof window === "undefined") return false;
    localStorage.removeItem(STORAGE_KEYS.HABIT_DATA);
    return true;
  } catch (error) {
    console.error("Error clearing habit data:", error);
    return false;
  }
};

/**
 * Check if user has completed onboarding
 */
export const hasCompletedOnboarding = (): boolean => {
  try {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING) === "true";
  } catch {
    return false;
  }
};

/**
 * Set onboarding as complete
 */
export const setOnboardingComplete = (): void => {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEYS.ONBOARDING, "true");
  } catch (error) {
    console.error("Error setting onboarding complete:", error);
  }
};

/**
 * Clear onboarding status (for reset)
 */
export const clearOnboarding = (): void => {
  try {
    if (typeof window === "undefined") return;
    localStorage.removeItem(STORAGE_KEYS.ONBOARDING);
  } catch (error) {
    console.error("Error clearing onboarding:", error);
  }
};
