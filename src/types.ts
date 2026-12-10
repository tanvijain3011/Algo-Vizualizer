// ---------- Sorting ----------
export interface SortStep {
  array: number[];
  comparingIndices: number[];
  swappingIndices: number[];
  sortedIndices: number[];
  pivotIndex: number | null;
  message: string;
}

export type SortAlgorithmKey =
  | "bubble"
  | "selection"
  | "insertion"
  | "merge"
  | "quick";

// ---------- Searching ----------
export interface SearchStep {
  array: number[];
  currentIndex: number | null;
  low: number | null;
  high: number | null;
  foundIndex: number | null;
  checkedIndices: number[];
  message: string;
}

export type SearchAlgorithmKey = "linear" | "binary";

// ---------- Graph ----------
export interface GraphNode {
  id: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  adjacency: Record<string, string[]>;
}

export interface GraphStep {
  visited: string[];
  current: string | null;
  frontier: string[]; // queue (BFS) or stack (DFS) contents, in order
  activeEdge: [string, string] | null;
  message: string;
}

export type GraphAlgorithmKey = "bfs" | "dfs";

// ---------- Playback ----------
export interface AnimationControls {
  currentIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number; // 1 (slow) - 100 (fast)
  play: () => void;
  pause: () => void;
  reset: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  jumpTo: (index: number) => void;
  setSpeed: (speed: number) => void;
}
