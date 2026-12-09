import { useState } from "react";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  tip: string;
};

const nodes: Node[] = [
  { id: "polyflow-eval", label: "polyflow-eval", x: 180, y: 70, tip: "Evaluation for speech and language AI in under-resourced languages." },
  { id: "benchmark", label: "ASR Benchmark", x: 290, y: 110, tip: "7 open ASR models on 680 held-out Haitian Creole clips: MMS 15.5% WER vs. Whisper 51.8%." },
  { id: "equity", label: "Equity Map", x: 90, y: 150, tip: "Grounded LLM Q&A over educational-need data — 120/120 on a golden set." },
  { id: "founder-os", label: "Founder OS", x: 300, y: 220, tip: "Multi-agent funding scout and ranking-eval harness for running Polyflow solo." },
  { id: "semantic", label: "Semantic Audio", x: 140, y: 270, tip: "Voice memos turned into structured, editable mind maps." },
  { id: "bot", label: "SandwichBot", x: 260, y: 310, tip: "LLM-planned robotics under real manipulation constraints." },
];

const edges: [string, string][] = [
  ["polyflow-eval", "benchmark"],
  ["polyflow-eval", "equity"],
  ["polyflow-eval", "founder-os"],
  ["equity", "semantic"],
  ["founder-os", "bot"],
];

export function HeroGraph() {
  const [activeId, setActiveId] = useState("polyflow-eval");
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div className="work-graph" aria-label="Interactive map of selected projects">
      <svg viewBox="0 0 420 360" role="img">
        <title>Projects connected as a working system</title>
        {edges.map(([from, to]) => {
          const a = byId[from];
          const b = byId[to];
          return (
            <line
              key={`${from}-${to}`}
              className="work-graph-edge"
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
            />
          );
        })}
        {nodes.map((node) => (
          <g
            key={node.id}
            className="work-graph-node"
            data-active={node.id === activeId}
            tabIndex={0}
            role="button"
            aria-label={`${node.label}: ${node.tip}`}
            onMouseEnter={() => setActiveId(node.id)}
            onFocus={() => setActiveId(node.id)}
            onClick={() => setActiveId(node.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveId(node.id);
              }
            }}
          >
            <circle cx={node.x} cy={node.y} r={node.id === activeId ? 9 : 7} />
            <text x={node.x + 14} y={node.y + 4}>
              {node.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="work-graph-tip">
        <strong>{active.label}</strong>
        {active.tip}
      </div>
    </div>
  );
}
