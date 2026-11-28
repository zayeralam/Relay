import { useCallback, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useEdgesState,
  useNodesState,
  type Connection,
} from "@xyflow/react";

const initialNodes = [
  {
    id: "start",
    position: { x: 80, y: 120 },
    data: { label: "Start", value: "Hello" },
    type: "input",
  },
  {
    id: "text",
    position: { x: 300, y: 120 },
    data: { label: "Text", text: "Relay" },
    type: "default",
  },
  {
    id: "concat",
    position: { x: 520, y: 120 },
    data: { label: "Join text", separator: " " },
    type: "output",
  },
];

const initialEdges = [
  { id: "e1", source: "start", target: "concat" },
  { id: "e2", source: "text", target: "concat" },
];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((current) => addEdge(connection, current)),
    [setEdges],
  );

  async function runWorkflow() {
    setBusy(true);
    setResult("");
    const payload = {
      nodes: nodes.map((node) => ({
        id: node.id,
        type:
          node.id === "start"
            ? "start"
            : node.id === "concat"
              ? "concat"
              : "text",
        data: node.data,
      })),
      edges: edges.map(({ source, target }) => ({ source, target })),
    };

    try {
      const response = await fetch("http://localhost:3001/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: unknown = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch {
      setResult("API unreachable. Start it with: pnpm --filter @relay/api dev");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <div>
          <h1>Relay</h1>
          <p>Visual workflow automation · Experimental MVP</p>
        </div>
        <button onClick={runWorkflow} disabled={busy}>
          {busy ? "Running…" : "Run workflow"}
        </button>
      </header>
      <section className="canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </section>
      {result && (
        <section className="result" aria-live="polite">
          <strong>Execution result</strong>
          <pre>{result}</pre>
        </section>
      )}
      <footer>Built-in node types only. Experimental prototype; not for public deployment.</footer>
    </main>
  );
}
