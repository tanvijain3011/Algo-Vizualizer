import { useCallback, useEffect, useRef, useState } from "react";
import { AnimationControls } from "../types";

/**
 * Drives step-by-step playback over a precomputed array of steps.
 * speed: 1 (slowest) - 100 (fastest). Internally mapped to an interval delay.
 */
export function useAnimationController<T>(
  steps: T[]
): AnimationControls & { currentStep: T | null } {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeedState] = useState(50);
  const timeoutRef = useRef<number | null>(null);

  // Reset playback whenever the underlying step sequence changes.
  useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [steps]);

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      clearTimer();
      return;
    }
    if (currentIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    // Map speed (1-100) to a delay between 900ms (slow) and 20ms (fast).
    const delay = Math.max(20, 900 - speed * 8.8);
    timeoutRef.current = window.setTimeout(() => {
      setCurrentIndex((idx) => Math.min(idx + 1, steps.length - 1));
    }, delay);
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, speed, currentIndex, steps.length]);

  const play = useCallback(() => {
    if (steps.length === 0) return;
    if (currentIndex >= steps.length - 1) setCurrentIndex(0);
    setIsPlaying(true);
  }, [currentIndex, steps.length]);

  const pause = useCallback(() => setIsPlaying(false), []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(0);
  }, []);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((idx) => Math.min(idx + 1, Math.max(steps.length - 1, 0)));
  }, [steps.length]);

  const stepBackward = useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex((idx) => Math.max(idx - 1, 0));
  }, []);

  const jumpTo = useCallback(
    (index: number) => {
      setIsPlaying(false);
      setCurrentIndex(Math.min(Math.max(index, 0), Math.max(steps.length - 1, 0)));
    },
    [steps.length]
  );

  const setSpeed = useCallback((s: number) => setSpeedState(s), []);

  return {
    currentIndex,
    totalSteps: steps.length,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    jumpTo,
    setSpeed,
    currentStep: steps.length > 0 ? steps[currentIndex] : null,
  };
}
