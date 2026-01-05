"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useGameLogic } from "@/src/hooks/useGameLogic";
import Timer from "@/src/components/game/Timer";
import Card from "@/src/components/game/Card";
import Button from "@/src/components/ui/Button";
import { CheckCircle2, XCircle, Play } from "lucide-react";
import Logo from "@/src/components/ui/Logo";
import { soundEffects } from "@/src/utils/soundEffects";

export default function Home() {
  const {
    phase,
    timeLeft,
    currentQuestion,
    countdown,
    isSuccess,
    startCountdown,
    handleSuccess,
    handleFail,
    prepareNextRound,
    resetGame,
  } = useGameLogic();

  const [showConfetti, setShowConfetti] = useState(false);
  const prevCountdownRef = useRef<number>(countdown);
  const prevPhaseRef = useRef<string>(phase);
  const prevIsSuccessRef = useRef<boolean | null>(isSuccess);
  const prevIntegerSecondRef = useRef<number>(Math.ceil(timeLeft));
  const hasPlayedResultSoundRef = useRef<boolean>(false);

  // 카운트다운 효과음 및 음성
  useEffect(() => {
    if (phase === "COUNTDOWN" && countdown !== prevCountdownRef.current) {
      if (countdown > 0 && countdown <= 3) {
        // 음성으로 숫자 말하기
        soundEffects.speakCountdown(countdown);
        // 효과음도 함께 재생
        soundEffects.playCountdown();
      }
      prevCountdownRef.current = countdown;
    }
  }, [phase, countdown]);

  // 게임 시작 효과음
  useEffect(() => {
    if (phase === "COUNTDOWN" && prevPhaseRef.current === "IDLE") {
      soundEffects.playStart();
    }
  }, [phase]);

  // 타이머 틱 효과음 (1초마다)
  useEffect(() => {
    if (phase === "PLAYING" && timeLeft > 0) {
      const currentIntegerSecond = Math.ceil(timeLeft);
      
      // 정수 초가 바뀔 때마다 효과음 재생
      if (currentIntegerSecond !== prevIntegerSecondRef.current) {
        if (timeLeft <= 2.0) {
          // 2초 이하는 경고 틱 소리
          soundEffects.playWarningTick();
        } else {
          // 그 외는 일반 틱 소리
          soundEffects.playTick();
        }
        prevIntegerSecondRef.current = currentIntegerSecond;
      }
    } else if (phase !== "PLAYING") {
      // 게임이 끝나면 리셋
      prevIntegerSecondRef.current = Math.ceil(timeLeft);
    }
  }, [phase, timeLeft]);

  // 성공/실패 효과음
  useEffect(() => {
    // RESULT 단계로 전환될 때만 효과음 재생 (중복 방지)
    if (phase === "RESULT" && prevPhaseRef.current === "PLAYING" && !hasPlayedResultSoundRef.current) {
      if (isSuccess === true) {
        soundEffects.playSuccess();
      } else if (isSuccess === false) {
        // 시간 종료인지 실패 버튼인지 구분
        if (timeLeft <= 0) {
          // 시간 종료 효과음
          soundEffects.playTimeUp();
        } else {
          // 실패 버튼 클릭 효과음
          soundEffects.playFail();
        }
      }
      hasPlayedResultSoundRef.current = true;
    }
    
    // phase가 변경될 때 prevPhaseRef 업데이트 및 리셋
    if (phase !== prevPhaseRef.current) {
      prevPhaseRef.current = phase;
      // RESULT에서 벗어나면 효과음 플래그 리셋
      if (phase !== "RESULT") {
        hasPlayedResultSoundRef.current = false;
      }
    }
    prevIsSuccessRef.current = isSuccess;
  }, [phase, isSuccess, timeLeft]);

  // 성공 시 폭죽 효과
  const triggerConfetti = () => {
    setShowConfetti(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A"],
    });
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleSuccessClick = () => {
    handleSuccess();
    triggerConfetti();
  };

  const handleStartClick = () => {
    soundEffects.playClick();
    startCountdown();
  };

  const handleFailClick = () => {
    handleFail();
  };

  const isWarning = timeLeft <= 2.0 && phase === "PLAYING";

  return (
    <div
      className="h-[100dvh] w-full bg-yellow-400 flex flex-col items-center justify-center px-4 py-8 overflow-hidden"
      style={{ touchAction: "manipulation" }}
    >
      {/* Game Content */}
      <div className="flex-1 w-full max-w-md flex flex-col items-center justify-center gap-8">
        <AnimatePresence mode="wait">
          {phase === "IDLE" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center gap-8"
            >
              {/* Logo with Floating Animation */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-48 h-48"
              >
                <Logo className="w-full h-full" />
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-5xl font-black text-black text-center"
              >
                5초 준다!
              </motion.h1>

              {/* Start Button */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="w-full"
              >
                <Button
                  onClick={handleStartClick}
                  variant="primary"
                  className="w-full"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Play className="w-6 h-6" />
                    <span>게임 시작</span>
                  </div>
                </Button>
              </motion.div>
            </motion.div>
          )}

          {phase === "COUNTDOWN" && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="w-full flex flex-col items-center gap-6"
            >
              <motion.div
                key={countdown}
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="w-32 h-32 rounded-full bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center"
              >
                <span className="text-6xl font-black text-black">
                  {countdown}
                </span>
              </motion.div>
            </motion.div>
          )}

          {phase === "PLAYING" && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center gap-6"
            >
              <Timer timeLeft={timeLeft} isShaking={isWarning} />
              <Card question={currentQuestion} isVisible={true} />
              <div className="w-full flex gap-4">
                <Button
                  onClick={() => {
                    soundEffects.playClick();
                    handleSuccessClick();
                  }}
                  variant="success"
                  className="flex-1"
                >
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>성공!</span>
                  </div>
                </Button>
                <Button
                  onClick={handleFailClick}
                  variant="danger"
                  className="flex-1"
                >
                  <div className="flex items-center justify-center gap-2">
                    <XCircle className="w-5 h-5" />
                    <span>실패</span>
                  </div>
                </Button>
              </div>
            </motion.div>
          )}

          {phase === "RESULT" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full flex flex-col items-center gap-6"
            >
              <Card question={currentQuestion} isVisible={true} />
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center"
              >
                {isSuccess ? (
                  <>
                    <motion.p
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ duration: 0.5 }}
                      className="text-4xl font-black text-green-600 mb-2"
                    >
                      성공! 🎉
                    </motion.p>
                    <p className="text-lg font-bold text-gray-700">
                      남은 시간: {timeLeft.toFixed(2)}초
                    </p>
                  </>
                ) : (
                  <>
                    <motion.p
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: [0, 1.2, 1], rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                      className="text-4xl font-black text-red-600 mb-2"
                    >
                      실패! 😢
                    </motion.p>
                    <p className="text-lg font-bold text-gray-700">
                      {timeLeft > 0
                        ? "실패 버튼을 눌렀습니다"
                        : "시간이 종료되었습니다"}
                    </p>
                    {timeLeft > 0 && (
                      <p className="text-sm font-bold text-gray-500 mt-1">
                        남은 시간: {timeLeft.toFixed(2)}초
                      </p>
                    )}
                  </>
                )}
              </motion.div>
              <div className="w-full flex gap-4">
                <Button
                  onClick={() => {
                    soundEffects.playClick();
                    prepareNextRound();
                  }}
                  variant="primary"
                  className="flex-1"
                >
                  다음 문제
                </Button>
                <Button
                  onClick={() => {
                    soundEffects.playClick();
                    resetGame();
                  }}
                  variant="secondary"
                  className="flex-1"
                >
                  처음부터
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

