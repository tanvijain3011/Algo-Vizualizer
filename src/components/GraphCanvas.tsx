import React from "react";
import { GraphData, GraphStep } from "../types";

interface GraphCanvasProps {
  graph: GraphData;
  step: GraphStep | null;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({ graph, step }) => {
  const visited = step?.visited ?? [];
  const current = step?.current ?? null;
  const frontier = step?.frontier ?? [];
  const activeEdge = step?.activeEdge ?? null;

  const nodeById = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));

  const isActiveEdge = (a: string, b: string) =>
    activeEdge !== null &&
    ((activeEdge[0] === a && activeEdge[1] === b) || (activeEdge[0] === b && activeEdge[1] === a));

  return (
    <svg viewBox="0 0 440 440" className="graph-canvas" role="img" aria-label="Graph visualization">
      {graph.edges.map((edge, i) => {
        const a = nodeById[edge.source];
        const b = nodeById[edge.target];
        const active = isActiveEdge(edge.source, edge.target);
        return (
          <line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            className={active ? "graph-edge graph-edge-active" : "graph-edge"}
          />
        );
      })}

      {graph.nodes.map((node) => {
        let cls = "graph-node";
        if (current === node.id) cls += " graph-node-current";
        else if (visited.includes(node.id)) cls += " graph-node-visited";
        else if (frontier.includes(node.id)) cls += " graph-node-frontier";

        return (
          <g key={node.id} className={cls}>
            <circle cx={node.x} cy={node.y} r={20} />
            <text x={node.x} y={node.y + 5} textAnchor="middle">
              {node.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
