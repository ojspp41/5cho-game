"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Question } from "@/src/data/questions";

interface CardProps {
  question: Question | null;
  isVisible: boolean;
}

export default function Card({ question, isVisible }: CardProps) {
  return (
    <AnimatePresence mode="wait">
      {isVisible && question ? (
        <motion.div
          key={question.id}
          initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
          }}
          className="w-full max-w-md mx-auto"
        >
          <div className="bg-white border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-center">
              <p className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                {question.category}
              </p>
              <h2 className="text-3xl font-black text-black leading-tight">
                {question.text}
              </h2>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full max-w-md mx-auto"
        >
          <div className="bg-white border-4 border-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <div className="text-center">
              <p className="text-2xl font-black text-gray-400">
                준비하세요!
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

