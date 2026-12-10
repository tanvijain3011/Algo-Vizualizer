import React from "react";
import { AnimationControls } from "../types";

interface ControlsProps {
  controls: AnimationControls;
  disabled?: boolean;
  message?: string;
}

export const Controls: React.FC<ControlsProps> = ({ controls, disabled, message }) => {
  const {
    currentIndex,
    totalSteps,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    jumpTo,
    setSpeed,
  } = controls;

  const atEnd = totalSteps === 0 || currentIndex >= totalSteps - 1;
  const atStart = currentIndex <= 0;

  return (
    <div className="controls">
      <div className="controls-buttons">
        <button onClick={reset} disabled={disabled} title="Reset" className="btn btn-secondary">
          ⟲ Reset
        </button>
        <button
          onClick={stepBackward}
          disabled={disabled || atStart}
          title="Step backward"
          className="btn btn-secondary"
        >
          ⏮ Step
        </button>
        {isPlaying ? (
          <button onClick={pause} disabled={disabled} title="Pause" className="btn btn-primary">
            ⏸ Pause
          </button>
        ) : (
          <button
            onClick={play}
            disabled={disabled || totalSteps === 0}
            title="Play"
            className="btn btn-primary"
          >
            ▶ Play
          </button>
        )}
        <button
          onClick={stepForward}
          disabled={disabled || atEnd}
          title="Step forward"
          className="btn btn-secondary"
        >
          Step ⏭
        </button>
      </div>

      <div className="controls-speed">
        <label htmlFor="speed">Speed</label>
        <input
          id="speed"
          type="range"
          min={1}
          max={100}
          value={speed}
          disabled={disabled}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </div>

      <div className="controls-progress">
        <input
          type="range"
          min={0}
          max={Math.max(totalSteps - 1, 0)}
          value={currentIndex}
          disabled={disabled || totalSteps === 0}
          onChange={(e) => jumpTo(Number(e.target.value))}
        />
        <span className="controls-progress-label">
          Step {totalSteps === 0 ? 0 : currentIndex + 1} / {totalSteps}
        </span>
      </div>

      {message && <div className="controls-message">{message}</div>}
    </div>
  );
};
