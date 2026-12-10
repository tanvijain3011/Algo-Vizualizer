# DSA Algorithm Visualizer

An interactive, animated visualizer for core data structures & algorithms, built with **React** and **TypeScript**.

## Features

- **Sorting**: Bubble, Selection, Insertion, Merge, Quick Sort
- **Searching**: Linear Search, Binary Search (auto-sorts input)
- **Graph Traversal**: BFS and DFS on a randomly generated connected graph
- **Playback controls**: Play / Pause, Reset, step forward/backward, a scrubbable progress bar, and an adjustable animation speed slider
- Responsive layout (usable down to mobile widths), keyboard-accessible controls, and `prefers-reduced-motion` support

## How it works

Every algorithm is implemented as a JavaScript/TypeScript **generator function** (`src/algorithms/*.ts`) that `yield`s a small snapshot object after every meaningful operation (a comparison, a swap, a node visit, etc). The `useAnimationController` hook (`src/hooks/useAnimationController.ts`) turns that array of snapshots into play/pause/step/speed/scrub controls using a single `setTimeout` loop, so the same hook powers all three visualizers.

This design makes it easy to add a new algorithm: write a generator that yields `SortStep` / `SearchStep` / `GraphStep` objects, register it in the relevant `algorithms/*.ts` map, and the UI, controls, and animation all work automatically.

## Project structure

```
src/
  algorithms/
    sorting.ts      # bubble, selection, insertion, merge, quick sort generators
    searching.ts     # linear & binary search generators
    graph.ts          # graph generator + BFS/DFS generators
  components/
    ArrayBars.tsx      # bar-chart renderer for sorting/searching
    GraphCanvas.tsx     # SVG renderer for the graph
    Controls.tsx          # play/pause/reset/step/speed UI
    SortingPanel.tsx
    SearchingPanel.tsx
    GraphPanel.tsx
  hooks/
    useAnimationController.ts   # generic playback engine
  App.tsx / App.css / index.css
  types.ts
```

## Getting started

```bash
npm install
npm run dev       # start local dev server (Vite)
npm run build      # type-check and build for production
npm run preview      # preview the production build
```

Requires Node.js 18+.

## Extending it

- **Add a sorting algorithm**: write `function* mySort(input: number[]): Generator<SortStep>` in `algorithms/sorting.ts`, then add it to the `sortAlgorithms` map.
- **Add a graph algorithm** (e.g. Dijkstra): follow the `bfs`/`dfs` pattern in `algorithms/graph.ts`, yielding `GraphStep` objects, and add it to `graphAlgorithms`.
- **Change visuals**: colors and layout live in `App.css` as CSS custom properties at the top of the file.
