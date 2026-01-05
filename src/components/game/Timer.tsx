"use client";

import { motion } from "framer-motion";

interface TimerProps {
  timeLeft: number;
  isShaking?: boolean;
}

export default function Timer({ timeLeft, isShaking = false }: TimerProps) {
  const progress = (timeLeft / 5.0) * 100;
  const isWarning = timeLeft <= 2.0;
  
  const displayTime = timeLeft.toFixed(2);

  return (
    <div className="w-full px-4">
      <div className="relative">
        {/* Progress Bar Background */}
        <div className="h-8 w-full rounded-3xl bg-white border-4 border-black overflow-hidden shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          {/* Progress Bar Fill */}
          <motion.div
            className={`h-full ${
              isWarning ? "bg-red-600" : "bg-green-500"
            }`}
            initial={{ width: "100%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
            style={{ originX: 0 }}
          />
        </div>
        
        {/* Timer Text Overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={isShaking && isWarning ? {
            x: [0, -10, 10, -10, 10, 0],
          } : {}}
          transition={{
            duration: 0.5,
            repeat: isShaking && isWarning ? Infinity : 0,
            repeatType: "reverse",
          }}
        >
          <span
            className={`text-2xl font-black ${
              isWarning ? "text-red-600" : "text-black"
            }`}
            style={{ textShadow: "2px 2px 0px rgba(255,255,255,0.8)" }}
          >
            {displayTime}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

