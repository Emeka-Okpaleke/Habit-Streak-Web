"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { useSound } from "@/context/SoundContext";
import { setOnboardingComplete } from "@/lib/storage";

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const slides = [
  {
    id: 1,
    title: "Build Better Habits",
    description:
      "Start your journey to a better you. Track habits, build streaks, and transform your life.",
    animation: "/animations/Yoga Se Hi hoga.json",
    fallbackEmoji: "🧘",
    color: "#6C63FF",
  },
  {
    id: 2,
    title: "Stay Healthy & Hydrated",
    description:
      "Track your water intake, exercise, sleep, and more. Small daily actions lead to big results.",
    animation: "/animations/Water.json",
    fallbackEmoji: "💧",
    color: "#4FC3F7",
  },
  {
    id: 3,
    title: "Learn & Grow",
    description:
      "Read daily, journal your thoughts, and practice gratitude. Every check-in earns you points!",
    animation: "/animations/Books.json",
    fallbackEmoji: "📚",
    color: "#FF6B35",
  },
  {
    id: 4,
    title: "Celebrate Your Wins",
    description:
      "Watch your streaks grow and celebrate milestones with fun animations. Let's get started!",
    animation: "/animations/success.json",
    fallbackEmoji: "🎉",
    color: "#4CAF50",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const { playClick, playSuccess } = useSound();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animationData, setAnimationData] = useState<Record<number, object>>({});

  // Preload all animations
  useEffect(() => {
    slides.forEach((slide) => {
      fetch(slide.animation)
        .then((res) => res.json())
        .then((data) => {
          setAnimationData((prev) => ({ ...prev, [slide.id]: data }));
        })
        .catch(() => {
          console.warn(`Animation not found: ${slide.animation}`);
        });
    });
  }, []);

  const handleNext = () => {
    playClick();
    if (currentIndex === slides.length - 1) {
      // Complete onboarding
      playSuccess();
      setOnboardingComplete();
      router.push("/select");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleSkip = () => {
    playClick();
    setOnboardingComplete();
    router.push("/select");
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Skip Button */}
      <header className="flex justify-end px-5 pt-4">
        {currentIndex < slides.length - 1 && (
          <button
            onClick={handleSkip}
            className="text-text-muted hover:text-text-secondary transition-colors px-3 py-1"
          >
            Skip
          </button>
        )}
      </header>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            {/* Illustration */}
            <div
              className="w-52 h-52 rounded-full flex items-center justify-center mb-10 overflow-hidden"
              style={{ backgroundColor: `${currentSlide.color}20` }}
            >
              {animationData[currentSlide.id] ? (
                <Lottie
                  animationData={animationData[currentSlide.id]}
                  loop={true}
                  autoPlay={true}
                  style={{ width: 180, height: 180 }}
                />
              ) : (
                <span className="text-8xl">{currentSlide.fallbackEmoji}</span>
              )}
            </div>

            {/* Text */}
            <h1 className="text-2xl font-extrabold text-text-primary text-center mb-4">
              {currentSlide.title}
            </h1>
            <p className="text-text-secondary text-center leading-relaxed max-w-xs">
              {currentSlide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-5 pb-10">
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: index === currentIndex ? 24 : 8,
                backgroundColor:
                  index === currentIndex ? currentSlide.color : "#E0E0E0",
              }}
            />
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleNext}
          className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-transform active:scale-[0.98]"
          style={{
            backgroundColor: currentSlide.color,
            boxShadow: `0 8px 20px ${currentSlide.color}50`,
          }}
        >
          {currentIndex === slides.length - 1 ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  );
}
