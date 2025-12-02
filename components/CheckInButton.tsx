"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSound } from "@/context/SoundContext";

interface CheckInButtonProps {
  isCompleted: boolean;
  onCheckIn: () => void;
  disabled?: boolean;
}

const CheckInButton: React.FC<CheckInButtonProps> = ({
  isCompleted,
  onCheckIn,
  disabled = false,
}) => {
  const { playClick, playSuccess } = useSound();

  const handleClick = () => {
    if (!isCompleted && !disabled) {
      playClick();
      playSuccess();
      onCheckIn();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled || isCompleted}
      className={cn(
        "w-full py-5 rounded-2xl text-white font-bold text-xl transition-all",
        "flex flex-col items-center justify-center gap-1",
        "shadow-lg hover:shadow-xl",
        isCompleted
          ? "bg-success cursor-default"
          : "bg-primary hover:bg-primary-dark cursor-pointer",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      whileTap={!isCompleted && !disabled ? { scale: 0.98 } : {}}
      style={{
        boxShadow: isCompleted
          ? "0 8px 20px rgba(76, 175, 80, 0.35)"
          : "0 8px 20px rgba(108, 99, 255, 0.35)",
      }}
    >
      <span className="text-3xl mb-1">{isCompleted ? "✓" : "👆"}</span>
      <span>{isCompleted ? "Done for Today!" : "Check In!"}</span>
      {!isCompleted && (
        <span className="text-sm opacity-80 font-normal">
          +10 pts • +1 streak
        </span>
      )}
    </motion.button>
  );
};

export default CheckInButton;
