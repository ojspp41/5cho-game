"use client";

// Web Audio API를 사용한 효과음 생성 유틸리티

interface SoundOptions {
  frequency?: number;
  duration?: number;
  volume?: number;
  type?: OscillatorType;
}

class SoundEffectManager {
  private audioContext: AudioContext | null = null;

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.audioContext;
  }

  private playTone(options: SoundOptions = {}) {
    const {
      frequency = 440,
      duration = 200,
      volume = 0.3,
      type = "sine",
    } = options;

    try {
      const ctx = this.getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = type;

      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration / 1000);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration / 1000);
    } catch (error) {
      console.warn("Audio playback failed:", error);
    }
  }

  // 카운트다운 소리 (낮은 톤)
  playCountdown() {
    this.playTone({
      frequency: 300,
      duration: 150,
      volume: 0.2,
      type: "sine",
    });
  }

  // 카운트다운 음성 (3, 2, 1)
  speakCountdown(number: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    try {
      // 이전 음성 취소
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(number.toString());
      
      // 한국어 음성 설정
      utterance.lang = "ko-KR";
      utterance.rate = 0.8; // 약간 느리게
      utterance.pitch = 1.0;
      utterance.volume = 0.8;

      // 한국어 음성 찾기
      const voices = window.speechSynthesis.getVoices();
      const koreanVoice = voices.find(
        (voice) => voice.lang.startsWith("ko") || voice.lang.startsWith("ko-KR")
      );
      
      if (koreanVoice) {
        utterance.voice = koreanVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch (error) {
      console.warn("Speech synthesis failed:", error);
      // 실패 시 기본 효과음 재생
      this.playCountdown();
    }
  }

  // 성공 소리 (상승하는 톤)
  playSuccess() {
    try {
      const ctx = this.getAudioContext();
      const frequencies = [523.25, 659.25, 783.99]; // C, E, G (도, 미, 솔)
      const duration = 100;

      frequencies.forEach((freq, index) => {
        setTimeout(() => {
          this.playTone({
            frequency: freq,
            duration: duration,
            volume: 0.25,
            type: "sine",
          });
        }, index * duration);
      });
    } catch (error) {
      console.warn("Success sound failed:", error);
    }
  }

  // 실패 소리 (드라마틱한 하강하는 톤)
  playFail() {
    try {
      const ctx = this.getAudioContext();
      // 하강하는 톤 시퀀스 (더 드라마틱하게)
      const frequencies = [400, 300, 200, 150];
      const duration = 150;

      frequencies.forEach((freq, index) => {
        setTimeout(() => {
          this.playTone({
            frequency: freq,
            duration: duration,
            volume: 0.35 - index * 0.05,
            type: "sawtooth",
          });
        }, index * duration);
      });
    } catch (error) {
      console.warn("Fail sound failed:", error);
    }
  }

  // 타이머 틱 소리 (1초마다)
  playTick() {
    this.playTone({
      frequency: 500,
      duration: 100,
      volume: 0.15,
      type: "sine",
    });
  }

  // 타이머 경고 틱 (2초 이하일 때)
  playWarningTick() {
    this.playTone({
      frequency: 600,
      duration: 120,
      volume: 0.25,
      type: "square",
    });
  }

  // 시간 종료 소리 (경고음)
  playTimeUp() {
    try {
      const ctx = this.getAudioContext();
      // 빠른 경고음 2번
      [0, 150].forEach((delay) => {
        setTimeout(() => {
          this.playTone({
            frequency: 400,
            duration: 100,
            volume: 0.35,
            type: "square",
          });
        }, delay);
      });
    } catch (error) {
      console.warn("Time up sound failed:", error);
    }
  }

  // 버튼 클릭 소리 (짧은 클릭)
  playClick() {
    this.playTone({
      frequency: 600,
      duration: 50,
      volume: 0.15,
      type: "sine",
    });
  }

  // 게임 시작 소리 (상승하는 톤)
  playStart() {
    try {
      const frequencies = [440, 554.37, 659.25]; // A, C#, E
      const duration = 120;

      frequencies.forEach((freq, index) => {
        setTimeout(() => {
          this.playTone({
            frequency: freq,
            duration: duration,
            volume: 0.2,
            type: "sine",
          });
        }, index * duration);
      });
    } catch (error) {
      console.warn("Start sound failed:", error);
    }
  }
}

// 싱글톤 인스턴스
export const soundEffects = new SoundEffectManager();

