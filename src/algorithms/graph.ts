import { GraphData, GraphStep } from "../types";

/** Builds a random-ish connected graph laid out on a circle, for visualization. */
export function generateGraph(nodeCount = 8): GraphData {
  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const angle = (2 * Math.PI * i) / nodeCount - Math.PI / 2;
    const radius = 160;
    return {
      id: String.fromCharCode(65 + i), // A, B, C...
      x: 220 + radius * Math.cos(angle),
      y: 220 + radius * Math.sin(angle),
    };
  });

  const adjacency: Record<string, string[]> = {};
  nodes.forEach((n) => (adjacency[n.id] = []));

  const edgeSet = new Set<string>();
  const edges: { source: string; target: string }[] = [];

  const addEdge = (a: string, b: string) => {
    if (a === b) return;
    const key = [a, b].sort().join("-");
    if (edgeSet.has(key)) return;
    edgeSet.add(key);
    edges.push({ source: a, target: b });
    adjacency[a].push(b);
    adjacency[b].push(a);
  };

  // Guarantee connectivity with a ring, then sprinkle in random chords.
  for (let i = 0; i < nodeCount; i++) {
    addEdge(nodes[i].id, nodes[(i + 1) % nodeCount].id);
  }
  const extraEdges = Math.floor(nodeCount * 0.6);
  for (let i = 0; i < extraEdges; i++) {
    const a = nodes[Math.floor(Math.random() * nodeCount)].id;
    const b = nodes[Math.floor(Math.random() * nodeCount)].id;
    addEdge(a, b);
  }

  Object.values(adjacency).forEach((list) => list.sort());

  return { nodes, edges, adjacency };
}

export function* bfs(graph: GraphData, start: string): Generator<GraphStep> {
  const visited: string[] = [start];
  const queue: string[] = [start];

  yield {
    visited: [...visited],
    current: null,
    frontier: [...queue],
    activeEdge: null,
    message: `Start BFS at ${start}. Add ${start} to the queue.`,
  };

  while (queue.length > 0) {
    const node = queue.shift()!;
    yield {
      visited: [...visited],
      current: node,
      frontier: [...queue],
      activeEdge: null,
      message: `Dequeue ${node} and visit its neighbors`,
    };

    for (const neighbor of graph.adjacency[node]) {
      yield {
        visited: [...visited],
        current: node,
        frontier: [...queue],
        activeEdge: [node, neighbor],
        message: `Checking edge ${node} \u2192 ${neighbor}`,
      };
      if (!visited.includes(neighbor)) {
        visited.push(neighbor);
        queue.push(neighbor);
        yield {
          visited: [...visited],
          current: node,
          frontier: [...queue],
          activeEdge: [node, neighbor],
          message: `${neighbor} is new \u2014 mark visited and enqueue`,
        };
      }
    }
  }

  yield {
    visited: [...visited],
    current: null,
    frontier: [],
    activeEdge: null,
    message: "BFS complete",
  };
}

export function* dfs(graph: GraphData, start: string): Generator<GraphStep> {
  const visited: string[] = [];
  const stack: string[] = [start];

  yield {
    visited: [...visited],
    current: null,
    frontier: [...stack],
    activeEdge: null,
    message: `Start DFS at ${start}. Push ${start} onto the stack.`,
  };

  while (stack.length > 0) {
    const node = stack.pop()!;
    if (visited.includes(node)) {
      yield {
        visited: [...visited],
        current: node,
        frontier: [...stack],
        activeEdge: null,
        message: `${node} already visited, skip`,
      };
      continue;
    }
    visited.push(node);
    yield {
      visited: [...visited],
      current: node,
      frontier: [...stack],
      activeEdge: null,
      message: `Visit ${node}`,
    };

    const neighbors = [...graph.adjacency[node]].reverse();
    for (const neighbor of neighbors) {
      yield {
        visited: [...visited],
        current: node,
        frontier: [...stack],
        activeEdge: [node, neighbor],
        message: `Checking edge ${node} \u2192 ${neighbor}`,
      };
      if (!visited.includes(neighbor)) {
        stack.push(neighbor);
        yield {
          visited: [...visited],
          current: node,
          frontier: [...stack],
          activeEdge: [node, neighbor],
          message: `Push ${neighbor} onto the stack`,
        };
      }
    }
  }

  yield {
    visited: [...visited],
    current: null,
    frontier: [],
    activeEdge: null,
    message: "DFS complete",
  };
}

export const graphAlgorithms = {
  bfs: { name: "Breadth-First Search", run: bfs, structure: "Queue" },
  dfs: { name: "Depth-First Search", run: dfs, structure: "Stack" },
} as const;
