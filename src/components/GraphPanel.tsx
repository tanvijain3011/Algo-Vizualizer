import React, { useMemo, useState } from "react";
import { generateGraph, graphAlgorithms } from "../algorithms/graph";
import { useAnimationController } from "../hooks/useAnimationController";
import { GraphAlgorithmKey, GraphStep } from "../types";
import { Controls } from "./Controls";
import { GraphCanvas } from "./GraphCanvas";

export const GraphPanel: React.FC = () => {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateGraph(8));
  const [algorithm, setAlgorithm] = useState<GraphAlgorithmKey>("bfs");
  const [startNode, setStartNode] = useState(graph.nodes[0].id);

  const steps = useMemo<GraphStep[]>(() => {
    const gen = graphAlgorithms[algorithm].run(graph, startNode);
    return Array.from(gen);
  }, [algorithm, graph, startNode]);

  const controls = useAnimationController<GraphStep>(steps);
  const step = controls.currentStep;
  const isBusy = controls.isPlaying;

  const handleNewGraph = () => {
    const g = generateGraph(nodeCount);
    setGraph(g);
    setStartNode(g.nodes[0].id);
  };

  const handleNodeCountChange = (n: number) => {
    setNodeCount(n);
    const g = generateGraph(n);
    setGraph(g);
    setStartNode(g.nodes[0].id);
  };

  return (
    <div className="panel">
      <div className="panel-toolbar">
        <label>
          Algorithm
          <select
            value={algorithm}
            disabled={isBusy}
            onChange={(e) => setAlgorithm(e.target.value as GraphAlgorithmKey)}
          >
            {Object.entries(graphAlgorithms).map(([key, a]) => (
              <option key={key} value={key}>
                {a.name} ({a.structure})
              </option>
            ))}
          </select>
        </label>

        <label>
          Start node
          <select value={startNode} disabled={isBusy} onChange={(e) => setStartNode(e.target.value)}>
            {graph.nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.id}
              </option>
            ))}
          </select>
        </label>

        <label>
          Nodes ({nodeCount})
          <input
            type="range"
            min={5}
            max={12}
            value={nodeCount}
            disabled={isBusy}
            onChange={(e) => handleNodeCountChange(Number(e.target.value))}
          />
        </label>

        <button className="btn btn-accent" onClick={handleNewGraph} disabled={isBusy}>
          🔀 New Graph
        </button>
      </div>

      <div className="visual-area graph-area">
        <GraphCanvas graph={graph} step={step} />
        <div className="graph-side-info">
          <div>
            <strong>{graphAlgorithms[algorithm].structure}:</strong>{" "}
            {step && step.frontier.length > 0 ? step.frontier.join(", ") : "empty"}
          </div>
          <div>
            <strong>Visited order:</strong>{" "}
            {step && step.visited.length > 0 ? step.visited.join(" → ") : "—"}
          </div>
        </div>
      </div>

      <Controls controls={controls} message={step?.message} />

      <div className="legend">
        <span className="legend-item"><i className="swatch swatch-default" /> Unvisited</span>
        <span className="legend-item"><i className="swatch swatch-current" /> Current</span>
        <span className="legend-item"><i className="swatch swatch-checked" /> In queue/stack</span>
        <span className="legend-item"><i className="swatch swatch-sorted" /> Visited</span>
      </div>
    </div>
  );
};
