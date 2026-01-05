"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Question, getRandomQuestion } from "@/src/data/questions";

export type GamePhase = "IDLE" | "COUNTDOWN" | "PLAYING" | "RESULT";

interface GameState {
  phase: GamePhase;
  timeLeft: number;
  currentQuestion: Question | null;
  usedQuestionIds: string[];
  countdown: number;
  isSuccess: boolean | null; // null: 결과 없음, true: 성공, false: 실패
}

const INITIAL_TIME = 5.0;
const COUNTDOWN_SECONDS = 3;

export function useGameLogic() {
  const [gameState, setGameState] = useState<GameState>({
    phase: "IDLE",
    timeLeft: INITIAL_TIME,
    currentQuestion: null,
    usedQuestionIds: [],
    countdown: COUNTDOWN_SECONDS,
    isSuccess: null,
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // 카운트다운 시작
  const startCountdown = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      phase: "COUNTDOWN",
      countdown: COUNTDOWN_SECONDS,
    }));

    let count = COUNTDOWN_SECONDS;
    countdownIntervalRef.current = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setGameState((prev) => ({
          ...prev,
          countdown: count,
        }));
      } else {
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
        }
        // 카운트다운 종료 후 게임 시작
        setGameState((prev) => {
          const question = getRandomQuestion(prev.usedQuestionIds);
          return {
            ...prev,
            phase: "PLAYING",
            timeLeft: INITIAL_TIME,
            currentQuestion: question,
            countdown: 0,
          };
        });
      }
    }, 1000);
  }, []);

  // 게임 시작 (타이머 시작)
  useEffect(() => {
    if (gameState.phase === "PLAYING" && gameState.currentQuestion) {
      intervalRef.current = setInterval(() => {
        setGameState((prev) => {
          const newTime = prev.timeLeft - 0.01;
          
          if (newTime <= 0) {
            // 시간 종료
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            // 햅틱 피드백 (타이머 종료)
            if (typeof window !== "undefined" && "vibrate" in navigator) {
              navigator.vibrate(200);
            }
            return {
              ...prev,
              phase: "RESULT",
              timeLeft: 0,
              isSuccess: false, // 시간 종료 = 실패
            };
          }
          
          return {
            ...prev,
            timeLeft: Math.max(0, newTime),
          };
        });
      }, 10); // 10ms마다 업데이트 (0.01초 단위)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [gameState.phase, gameState.currentQuestion]);

  // 성공 처리
  const handleSuccess = useCallback(() => {
    if (gameState.phase !== "PLAYING") return;
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    // 햅틱 피드백
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(50);
    }
    
    setGameState((prev) => ({
      ...prev,
      phase: "RESULT",
      isSuccess: true, // 성공
    }));
  }, [gameState.phase]);

  // 실패 처리
  const handleFail = useCallback(() => {
    if (gameState.phase !== "PLAYING") return;
    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    // 햅틱 피드백
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(200);
    }
    
    setGameState((prev) => ({
      ...prev,
      phase: "RESULT",
      isSuccess: false, // 실패
    }));
  }, [gameState.phase]);

  // 다음 라운드 준비
  const prepareNextRound = useCallback(() => {
    if (gameState.currentQuestion) {
      setGameState((prev) => ({
        ...prev,
        usedQuestionIds: [...prev.usedQuestionIds, prev.currentQuestion!.id],
        phase: "IDLE",
        currentQuestion: null,
        timeLeft: INITIAL_TIME,
        isSuccess: null,
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        phase: "IDLE",
        timeLeft: INITIAL_TIME,
        isSuccess: null,
      }));
    }
  }, [gameState.currentQuestion]);

  // 게임 리셋
  const resetGame = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
    
    setGameState({
      phase: "IDLE",
      timeLeft: INITIAL_TIME,
      currentQuestion: null,
      usedQuestionIds: [],
      countdown: COUNTDOWN_SECONDS,
      isSuccess: null,
    });
  }, []);

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  return {
    phase: gameState.phase,
    timeLeft: gameState.timeLeft,
    currentQuestion: gameState.currentQuestion,
    countdown: gameState.countdown,
    isSuccess: gameState.isSuccess,
    startCountdown,
    handleSuccess,
    handleFail,
    prepareNextRound,
    resetGame,
  };
}

