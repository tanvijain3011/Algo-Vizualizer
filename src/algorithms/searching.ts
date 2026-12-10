import { SearchStep } from "../types";

export function* linearSearch(input: number[], target: number): Generator<SearchStep> {
  const array = [...input];
  const checked: number[] = [];

  for (let i = 0; i < array.length; i++) {
    yield {
      array,
      currentIndex: i,
      low: null,
      high: null,
      foundIndex: null,
      checkedIndices: [...checked],
      message: `Checking index ${i} (value ${array[i]})`,
    };
    if (array[i] === target) {
      yield {
        array,
        currentIndex: i,
        low: null,
        high: null,
        foundIndex: i,
        checkedIndices: [...checked],
        message: `Found ${target} at index ${i}!`,
      };
      return;
    }
    checked.push(i);
  }

  yield {
    array,
    currentIndex: null,
    low: null,
    high: null,
    foundIndex: null,
    checkedIndices: [...checked],
    message: `${target} was not found in the array`,
  };
}

export function* binarySearch(input: number[], target: number): Generator<SearchStep> {
  // Binary search requires a sorted array.
  const array = [...input].sort((a, b) => a - b);
  const checked: number[] = [];
  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    yield {
      array,
      currentIndex: mid,
      low,
      high,
      foundIndex: null,
      checkedIndices: [...checked],
      message: `Checking middle of [${low}, ${high}]: index ${mid} (value ${array[mid]})`,
    };
    if (array[mid] === target) {
      yield {
        array,
        currentIndex: mid,
        low,
        high,
        foundIndex: mid,
        checkedIndices: [...checked],
        message: `Found ${target} at index ${mid}!`,
      };
      return;
    }
    checked.push(mid);
    if (array[mid] < target) {
      low = mid + 1;
      yield {
        array,
        currentIndex: null,
        low,
        high,
        foundIndex: null,
        checkedIndices: [...checked],
        message: `${array[mid]} < ${target}, searching right half`,
      };
    } else {
      high = mid - 1;
      yield {
        array,
        currentIndex: null,
        low,
        high,
        foundIndex: null,
        checkedIndices: [...checked],
        message: `${array[mid]} > ${target}, searching left half`,
      };
    }
  }

  yield {
    array,
    currentIndex: null,
    low: null,
    high: null,
    foundIndex: null,
    checkedIndices: [...checked],
    message: `${target} was not found in the array`,
  };
}

export const searchAlgorithms = {
  linear: { name: "Linear Search", run: linearSearch, requiresSorted: false, complexity: "O(n)" },
  binary: { name: "Binary Search", run: binarySearch, requiresSorted: true, complexity: "O(log n)" },
} as const;
