"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: "primary" | "success" | "danger" | "secondary";
  disabled?: boolean;
  className?: string;
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
}: ButtonProps) {
  const variantStyles = {
    primary: "bg-orange-500 hover:bg-orange-600 text-white",
    success: "bg-green-500 hover:bg-green-600 text-white",
    danger: "bg-red-600 hover:bg-red-700 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
  };

  const handleClick = () => {
    if (!disabled) {
      // 햅틱 피드백
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(50);
      }
      onClick();
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled}
      className={`
        ${variantStyles[variant]}
        border-4 border-black
        rounded-3xl
        font-black
        text-lg
        min-h-[60px]
        px-6
        shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
        active:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
        active:translate-y-1
        disabled:opacity-50
        disabled:cursor-not-allowed
        touch-action-manipulation
        ${className}
      `}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );
}

