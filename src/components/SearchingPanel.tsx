import React, { useMemo, useState } from "react";
import { searchAlgorithms } from "../algorithms/searching";
import { useAnimationController } from "../hooks/useAnimationController";
import { SearchAlgorithmKey, SearchStep } from "../types";
import { ArrayBars } from "./ArrayBars";
import { Controls } from "./Controls";

const randomArray = (size: number, max = 90) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * max) + 5);

export const SearchingPanel: React.FC = () => {
  const [size, setSize] = useState(16);
  const [baseArray, setBaseArray] = useState<number[]>(() => randomArray(16));
  const [algorithm, setAlgorithm] = useState<SearchAlgorithmKey>("linear");
  const [target, setTarget] = useState<number>(() => baseArray[0]);

  const algo = searchAlgorithms[algorithm];
  const displayArray = algo.requiresSorted ? [...baseArray].sort((a, b) => a - b) : baseArray;

  const steps = useMemo<SearchStep[]>(() => {
    const gen = algo.run(baseArray, target);
    return Array.from(gen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algorithm, baseArray, target]);

  const controls = useAnimationController<SearchStep>(steps);
  const step = controls.currentStep;
  const isBusy = controls.isPlaying;

  const handleShuffle = () => {
    const arr = randomArray(size);
    setBaseArray(arr);
    setTarget(arr[Math.floor(Math.random() * arr.length)]);
  };
  const handleSizeChange = (n: number) => {
    setSize(n);
    const arr = randomArray(n);
    setBaseArray(arr);
    setTarget(arr[0]);
  };

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <label>
          Algorithm
          <select
            value={algorithm}
            disabled={isBusy}
            onChange={(e) => setAlgorithm(e.target.value as SearchAlgorithmKey)}
          >
            {Object.entries(searchAlgorithms).map(([key, a]) => (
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
            max={40}
            value={size}
            disabled={isBusy}
            onChange={(e) => handleSizeChange(Number(e.target.value))}
          />
        </label>

        <label>
          Target
          <input
            type="number"
            value={target}
            disabled={isBusy}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="target-input"
          />
        </label>

        <button className="btn btn-accent" onClick={handleShuffle} disabled={isBusy}>
          🔀 New Array
        </button>
      </div>

      {algo.requiresSorted && (
        <p className="hint">Binary search requires a sorted array — the array below is auto-sorted.</p>
      )}

      <div className="visual-area">
        <ArrayBars
          array={step ? step.array : displayArray}
          currentIndex={step?.currentIndex ?? null}
          foundIndex={step?.foundIndex ?? null}
          checkedIndices={step?.checkedIndices}
          lowIndex={step?.low ?? null}
          highIndex={step?.high ?? null}
        />
      </div>

      <Controls controls={controls} message={step?.message} />

      <div className="legend">
        <span className="legend-item"><i className="swatch swatch-default" /> Unchecked</span>
        <span className="legend-item"><i className="swatch swatch-current" /> Current</span>
        <span className="legend-item"><i className="swatch swatch-checked" /> Checked</span>
        <span className="legend-item"><i className="swatch swatch-found" /> Found</span>
        {algo.requiresSorted && (
          <span className="legend-item"><i className="swatch swatch-out-of-range" /> Out of range</span>
        )}
      </div>
    </div>
  );
};
