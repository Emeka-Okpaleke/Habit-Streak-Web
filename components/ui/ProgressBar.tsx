"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string;
  bgColor?: string;
  height?: number;
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = "bg-primary",
  bgColor = "bg-gray-200",
  height = 8,
  showLabel = false,
  label,
  animated = true,
  className,
}) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn("w-full rounded-full overflow-hidden", bgColor)}
        style={{ height: `${height}px` }}
      >
        {animated ? (
          <motion.div
            className={cn("h-full rounded-full", color)}
            initial={{ width: 0 }}
            animate={{ width: `${clampedProgress * 100}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        ) : (
          <div
            className={cn("h-full rounded-full", color)}
            style={{ width: `${clampedProgress * 100}%` }}
          />
        )}
      </div>
      {showLabel && (
        <p className="text-xs text-text-muted text-center mt-1.5">
          {label || `${Math.round(clampedProgress * 100)}%`}
        </p>
      )}
    </div>
  );
};

export default ProgressBar;
