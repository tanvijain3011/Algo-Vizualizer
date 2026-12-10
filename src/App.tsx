import React, { useState } from "react";
import "./App.css";
import { GraphPanel } from "./components/GraphPanel";
import { SearchingPanel } from "./components/SearchingPanel";
import { SortingPanel } from "./components/SortingPanel";

type Tab = "sorting" | "searching" | "graph";

const TABS: { key: Tab; label: string }[] = [
  { key: "sorting", label: "Sorting" },
  { key: "searching", label: "Searching" },
  { key: "graph", label: "Graph Traversal" },
];

const App: React.FC = () => {
  const [tab, setTab] = useState<Tab>("sorting");

  return (
    <div className="app">
      <header className="app-header">
        <h1>DSA Algorithm Visualizer</h1>
        <p>Watch sorting, searching, and graph traversal algorithms run step by step.</p>
      </header>

      <nav className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            className={tab === t.key ? "tab tab-active" : "tab"}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {tab === "sorting" && <SortingPanel />}
        {tab === "searching" && <SearchingPanel />}
        {tab === "graph" && <GraphPanel />}
      </main>

      <footer className="app-footer">
        Built with React &amp; TypeScript · Step-by-step generator-driven animations
      </footer>
    </div>
  );
};

export default App;
