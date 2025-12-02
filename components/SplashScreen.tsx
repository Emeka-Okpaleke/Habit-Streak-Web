"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// Dynamically import Lottie to avoid SSR issues
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface SplashScreenProps {
  onComplete: () => void;
  duration?: number;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  onComplete,
  duration = 2500,
}) => {
  const [animationData, setAnimationData] = useState<object | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Load animation data
    fetch("/animations/splash.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch(() => {
        // If animation fails to load, continue anyway
        console.warn("Splash animation not found");
      });

    // Auto-complete after duration
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300); // Wait for fade out
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {animationData ? (
            <Lottie
              animationData={animationData}
              loop={true}
              autoPlay={true}
              style={{ width: 200, height: 200 }}
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center animate-pulse">
              <span className="text-5xl">🔥</span>
            </div>
          )}
          <motion.h1
            className="text-2xl font-bold text-primary mt-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Habit Streak
          </motion.h1>
          <motion.p
            className="text-text-muted mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Build better habits
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
