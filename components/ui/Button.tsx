"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useSound } from "@/context/SoundContext";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  icon?: string;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  loading = false,
  className,
  onClick,
  disabled,
  ...props
}) => {
  const { playClick } = useSound();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !loading) {
      playClick();
      onClick?.(e);
    }
  };

  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 btn-press focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-dark focus:ring-primary shadow-md hover:shadow-lg",
    secondary:
      "bg-background-dark text-text-primary hover:bg-gray-200 focus:ring-gray-400",
    success:
      "bg-success text-white hover:bg-green-600 focus:ring-success shadow-md",
    outline:
      "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white focus:ring-primary",
    ghost:
      "text-text-secondary hover:bg-background-dark hover:text-text-primary focus:ring-gray-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-6 py-4 text-lg",
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        (disabled || loading) && "opacity-50 cursor-not-allowed",
        className
      )}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="animate-spin mr-2">⏳</span>
      ) : icon ? (
        <span className="mr-2">{icon}</span>
      ) : null}
      {children}
    </button>
  );
};

export default Button;
