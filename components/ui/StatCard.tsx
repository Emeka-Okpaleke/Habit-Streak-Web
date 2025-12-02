import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: string;
  value: number | string;
  label: string;
  iconBgColor?: string;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  iconBgColor = "bg-primary/10",
  className,
}) => {
  return (
    <div
      className={cn(
        "bg-card rounded-xl p-5 flex flex-col items-center shadow-md",
        className
      )}
    >
      <div
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center mb-3",
          iconBgColor
        )}
      >
        <span className="text-2xl">{icon}</span>
      </div>
      <span className="text-2xl font-bold text-text-primary">{value}</span>
      <span className="text-xs text-text-muted mt-1">{label}</span>
    </div>
  );
};

export default StatCard;
