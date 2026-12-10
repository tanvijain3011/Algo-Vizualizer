import React, { useMemo, useState } from "react";
import { sortAlgorithms } from "../algorithms/sorting";
import { useAnimationController } from "../hooks/useAnimationController";
import { SortAlgorithmKey, SortStep } from "../types";
import { ArrayBars } from "./ArrayBars";
import { Controls } from "./Controls";

const randomArray = (size: number, max = 90) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * max) + 5);

export const SortingPanel: React.FC = () => {
  const [size, setSize] = useState(20);
  const [baseArray, setBaseArray] = useState<number[]>(() => randomArray(20));
  const [algorithm, setAlgorithm] = useState<SortAlgorithmKey>("bubble");

  const steps = useMemo<SortStep[]>(() => {
    const gen = sortAlgorithms[algorithm].run(baseArray);
    return Array.from(gen);
  }, [algorithm, baseArray]);

  const controls = useAnimationController<SortStep>(steps);
  const step = controls.currentStep;
  const isBusy = controls.isPlaying;

  const handleShuffle = () => setBaseArray(randomArray(size));
  const handleSizeChange = (n: number) => {
    setSize(n);
    setBaseArray(randomArray(n));
  };

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <label>
          Algorithm
          <select
            value={algorithm}
            disabled={isBusy}
            onChange={(e) => setAlgorithm(e.target.value as SortAlgorithmKey)}
          >
            {Object.entries(sortAlgorithms).map(([key, a]) => (
              <option key={key} value={key}>
                {a.name} ({a.complexity})
              </option>
            ))}
          </select>
        </label>

        <label>
          Array size ({size})
          <input
            type="range"
            min={5}
            max={50}
            value={size}
            disabled={isBusy}
            onChange={(e) => handleSizeChange(Number(e.target.value))}
          />
        </label>

        <button className="btn btn-accent" onClick={handleShuffle} disabled={isBusy}>
          🔀 New Array
        </button>
      </div>

      <div className="visual-area">
        <ArrayBars
          array={step ? step.array : baseArray}
          comparingIndices={step?.comparingIndices}
          swappingIndices={step?.swappingIndices}
          sortedIndices={step?.sortedIndices}
          pivotIndex={step?.pivotIndex ?? null}
        />
      </div>

      <Controls controls={controls} message={step?.message} />

      <div className="legend">
        <span className="legend-item"><i className="swatch swatch-default" /> Default</span>
        <span className="legend-item"><i className="swatch swatch-comparing" /> Comparing</span>
        <span className="legend-item"><i className="swatch swatch-swapping" /> Swapping</span>
        <span className="legend-item"><i className="swatch swatch-pivot" /> Pivot</span>
        <span className="legend-item"><i className="swatch swatch-sorted" /> Sorted</span>
      </div>
    </div>
  );
};
