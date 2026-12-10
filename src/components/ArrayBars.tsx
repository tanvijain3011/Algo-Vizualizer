import React from "react";

interface ArrayBarsProps {
  array: number[];
  comparingIndices?: number[];
  swappingIndices?: number[];
  sortedIndices?: number[];
  pivotIndex?: number | null;
  currentIndex?: number | null;
  foundIndex?: number | null;
  checkedIndices?: number[];
  lowIndex?: number | null;
  highIndex?: number | null;
}

export const ArrayBars: React.FC<ArrayBarsProps> = ({
  array,
  comparingIndices = [],
  swappingIndices = [],
  sortedIndices = [],
  pivotIndex = null,
  currentIndex = null,
  foundIndex = null,
  checkedIndices = [],
  lowIndex = null,
  highIndex = null,
}) => {
  const max = Math.max(...array, 1);

  const classFor = (i: number) => {
    if (foundIndex === i) return "bar bar-found";
    if (pivotIndex === i) return "bar bar-pivot";
    if (swappingIndices.includes(i)) return "bar bar-swapping";
    if (comparingIndices.includes(i)) return "bar bar-comparing";
    if (currentIndex === i) return "bar bar-current";
    if (checkedIndices.includes(i)) return "bar bar-checked";
    if (sortedIndices.includes(i)) return "bar bar-sorted";
    if (lowIndex !== null && highIndex !== null && (i < lowIndex || i > highIndex))
      return "bar bar-out-of-range";
    return "bar";
  };

  return (
    <div className="array-bars" role="img" aria-label="Array visualization">
      {array.map((value, i) => (
        <div className="bar-column" key={i}>
          <div
            className={classFor(i)}
            style={{ height: `${Math.max((value / max) * 100, 4)}%` }}
          >
            <span className="bar-value">{value}</span>
          </div>
          <span className="bar-index">{i}</span>
        </div>
      ))}
    </div>
  );
};
