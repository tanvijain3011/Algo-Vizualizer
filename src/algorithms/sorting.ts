import { SortStep } from "../types";

// Each algorithm is a generator function. Every `yield` represents one
// visual "frame" the UI can step through, play, or scrub backwards through.

export function* bubbleSort(input: number[]): Generator<SortStep> {
  const array = [...input];
  const n = array.length;
  const sortedIndices: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let swappedThisPass = false;
    for (let j = 0; j < n - i - 1; j++) {
      yield {
        array: [...array],
        comparingIndices: [j, j + 1],
        swappingIndices: [],
        sortedIndices: [...sortedIndices],
        pivotIndex: null,
        message: `Comparing index ${j} (${array[j]}) and ${j + 1} (${array[j + 1]})`,
      };
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swappedThisPass = true;
        yield {
          array: [...array],
          comparingIndices: [],
          swappingIndices: [j, j + 1],
          sortedIndices: [...sortedIndices],
          pivotIndex: null,
          message: `Swapped index ${j} and ${j + 1}`,
        };
      }
    }
    sortedIndices.push(n - i - 1);
    if (!swappedThisPass) break;
  }

  const allIndices = Array.from({ length: n }, (_, i) => i);
  yield {
    array: [...array],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: allIndices,
    pivotIndex: null,
    message: "Array is sorted",
  };
}

export function* selectionSort(input: number[]): Generator<SortStep> {
  const array = [...input];
  const n = array.length;
  const sortedIndices: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      yield {
        array: [...array],
        comparingIndices: [minIdx, j],
        swappingIndices: [],
        sortedIndices: [...sortedIndices],
        pivotIndex: null,
        message: `Looking for minimum: comparing ${array[minIdx]} and ${array[j]}`,
      };
      if (array[j] < array[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      yield {
        array: [...array],
        comparingIndices: [],
        swappingIndices: [i, minIdx],
        sortedIndices: [...sortedIndices],
        pivotIndex: null,
        message: `Swapped index ${i} and ${minIdx}`,
      };
    }
    sortedIndices.push(i);
  }
  sortedIndices.push(n - 1);

  yield {
    array: [...array],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, i) => i),
    pivotIndex: null,
    message: "Array is sorted",
  };
}

export function* insertionSort(input: number[]): Generator<SortStep> {
  const array = [...input];
  const n = array.length;

  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;
    yield {
      array: [...array],
      comparingIndices: [i],
      swappingIndices: [],
      sortedIndices: Array.from({ length: i }, (_, k) => k),
      pivotIndex: null,
      message: `Inserting ${key} into the sorted portion`,
    };
    while (j >= 0 && array[j] > key) {
      yield {
        array: [...array],
        comparingIndices: [j, j + 1],
        swappingIndices: [],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        pivotIndex: null,
        message: `${array[j]} > ${key}, shifting right`,
      };
      array[j + 1] = array[j];
      j--;
      yield {
        array: [...array],
        comparingIndices: [],
        swappingIndices: [j + 1],
        sortedIndices: Array.from({ length: i }, (_, k) => k),
        pivotIndex: null,
        message: "Shifted",
      };
    }
    array[j + 1] = key;
  }

  yield {
    array: [...array],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: n }, (_, i) => i),
    pivotIndex: null,
    message: "Array is sorted",
  };
}

export function* mergeSort(input: number[]): Generator<SortStep> {
  const array = [...input];

  function* mergeSortHelper(left: number, right: number): Generator<SortStep> {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    yield* mergeSortHelper(left, mid);
    yield* mergeSortHelper(mid + 1, right);
    yield* merge(left, mid, right);
  }

  function* merge(left: number, mid: number, right: number): Generator<SortStep> {
    const leftArr = array.slice(left, mid + 1);
    const rightArr = array.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      yield {
        array: [...array],
        comparingIndices: [left + i, mid + 1 + j],
        swappingIndices: [],
        sortedIndices: [],
        pivotIndex: null,
        message: `Merging: comparing ${leftArr[i]} and ${rightArr[j]}`,
      };
      if (leftArr[i] <= rightArr[j]) {
        array[k] = leftArr[i];
        i++;
      } else {
        array[k] = rightArr[j];
        j++;
      }
      yield {
        array: [...array],
        comparingIndices: [],
        swappingIndices: [k],
        sortedIndices: [],
        pivotIndex: null,
        message: `Placed ${array[k]} at index ${k}`,
      };
      k++;
    }
    while (i < leftArr.length) {
      array[k] = leftArr[i];
      yield {
        array: [...array],
        comparingIndices: [],
        swappingIndices: [k],
        sortedIndices: [],
        pivotIndex: null,
        message: `Placed remaining ${array[k]} at index ${k}`,
      };
      i++;
      k++;
    }
    while (j < rightArr.length) {
      array[k] = rightArr[j];
      yield {
        array: [...array],
        comparingIndices: [],
        swappingIndices: [k],
        sortedIndices: [],
        pivotIndex: null,
        message: `Placed remaining ${array[k]} at index ${k}`,
      };
      j++;
      k++;
    }
  }

  yield* mergeSortHelper(0, array.length - 1);

  yield {
    array: [...array],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: array.length }, (_, i) => i),
    pivotIndex: null,
    message: "Array is sorted",
  };
}

export function* quickSort(input: number[]): Generator<SortStep> {
  const array = [...input];
  const sortedIndices = new Set<number>();

  function* partition(low: number, high: number): Generator<SortStep, number> {
    const pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      yield {
        array: [...array],
        comparingIndices: [j, high],
        swappingIndices: [],
        sortedIndices: Array.from(sortedIndices),
        pivotIndex: high,
        message: `Comparing ${array[j]} with pivot ${pivot}`,
      };
      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        yield {
          array: [...array],
          comparingIndices: [],
          swappingIndices: [i, j],
          sortedIndices: Array.from(sortedIndices),
          pivotIndex: high,
          message: `Swapped index ${i} and ${j}`,
        };
      }
    }
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    yield {
      array: [...array],
      comparingIndices: [],
      swappingIndices: [i + 1, high],
      sortedIndices: Array.from(sortedIndices),
      pivotIndex: i + 1,
      message: `Pivot ${pivot} placed at its sorted position (${i + 1})`,
    };
    sortedIndices.add(i + 1);
    return i + 1;
  }

  function* quickSortHelper(low: number, high: number): Generator<SortStep> {
    if (low < high) {
      const pivotIndex = yield* partition(low, high);
      yield* quickSortHelper(low, pivotIndex - 1);
      yield* quickSortHelper(pivotIndex + 1, high);
    } else if (low === high) {
      sortedIndices.add(low);
    }
  }

  yield* quickSortHelper(0, array.length - 1);

  yield {
    array: [...array],
    comparingIndices: [],
    swappingIndices: [],
    sortedIndices: Array.from({ length: array.length }, (_, i) => i),
    pivotIndex: null,
    message: "Array is sorted",
  };
}

export const sortAlgorithms = {
  bubble: { name: "Bubble Sort", run: bubbleSort, complexity: "O(n\u00b2)" },
  selection: { name: "Selection Sort", run: selectionSort, complexity: "O(n\u00b2)" },
  insertion: { name: "Insertion Sort", run: insertionSort, complexity: "O(n\u00b2)" },
  merge: { name: "Merge Sort", run: mergeSort, complexity: "O(n log n)" },
  quick: { name: "Quick Sort", run: quickSort, complexity: "O(n log n) avg" },
} as const;
