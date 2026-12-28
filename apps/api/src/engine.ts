export type NodeType = "start" | "text" | "concat";
export interface WorkflowNode { id: string; type: NodeType; data?: Record<string, unknown>; }
export interface WorkflowEdge { source: string; target: string; }
export const WORKFLOW_SCHEMA_VERSION = 1 as const;
export interface Workflow { schemaVersion?: number; nodes: WorkflowNode[]; edges: WorkflowEdge[]; }
export interface ExecutionResult { outputs: Record<string, unknown>; order: string[]; }

const MAX_NODES = 200;
const MAX_EDGES = 400;
const MAX_ID_LENGTH = 128;
const MAX_TEXT_LENGTH = 100_000;
const MAX_SEPARATOR_LENGTH = 256;
const NODE_TYPES: readonly string[] = ["start", "text", "concat"];

export function validateWorkflow(input: unknown): string[] {
  const errors: string[] = [];
  if (!input || typeof input !== "object" || Array.isArray(input)) return ["workflow must be an object"];
  const wf = input as Record<string, unknown>;
  if (wf.schemaVersion !== undefined && wf.schemaVersion !== WORKFLOW_SCHEMA_VERSION) {
    errors.push(`Unsupported workflow schema version: ${String(wf.schemaVersion)}`);
  }
  if (!Array.isArray(wf.nodes) || !Array.isArray(wf.edges)) return [...errors, "nodes and edges must be arrays"];
  if (wf.nodes.length > MAX_NODES) errors.push(`Too many nodes (maximum ${MAX_NODES})`);
  if (wf.edges.length > MAX_EDGES) errors.push(`Too many edges (maximum ${MAX_EDGES})`);
  const ids = new Set<string>();
  for (const [index, raw] of wf.nodes.entries()) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) { errors.push(`Node ${index} must be an object`); continue; }
    const node = raw as Record<string, unknown>;
    if (typeof node.id !== "string" || !node.id.trim() || node.id.length > MAX_ID_LENGTH || ["__proto__", "prototype", "constructor"].includes(node.id)) errors.push(`Node ${index} has an invalid id`);
    else if (ids.has(node.id)) errors.push(`Duplicate node id: ${node.id}`);
    else ids.add(node.id);
    if (typeof node.type !== "string" || !NODE_TYPES.includes(node.type)) errors.push(`Unsupported node type: ${String(node.type)}`);
    if (node.data !== undefined && (!node.data || typeof node.data !== "object" || Array.isArray(node.data))) errors.push(`Node ${index} data must be an object`);
    else if (node.data && typeof node.data === "object" && !Array.isArray(node.data)) {
      const data = node.data as Record<string, unknown>;
      if (node.type === "text" && data.text !== undefined && (typeof data.text !== "string" || data.text.length > MAX_TEXT_LENGTH)) errors.push(`Node ${index} text must be a string of at most ${MAX_TEXT_LENGTH} characters`);
      if (node.type === "concat" && data.separator !== undefined && (typeof data.separator !== "string" || data.separator.length > MAX_SEPARATOR_LENGTH)) errors.push(`Node ${index} separator must be a string of at most ${MAX_SEPARATOR_LENGTH} characters`);
      if (node.type === "start" && data.value !== undefined && !(data.value === null || ["string", "number", "boolean"].includes(typeof data.value))) errors.push(`Node ${index} start value must be a primitive`);
      if (node.type === "start" && typeof data.value === "string" && data.value.length > MAX_TEXT_LENGTH) errors.push(`Node ${index} start value is too long`);
    }
  }
  const seenEdges = new Set<string>();
  for (const [index, raw] of wf.edges.entries()) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) { errors.push(`Edge ${index} must be an object`); continue; }
    const edge = raw as Record<string, unknown>;
    if (typeof edge.source !== "string" || typeof edge.target !== "string") { errors.push(`Edge ${index} must contain string source and target`); continue; }
    if (!ids.has(edge.source)) errors.push(`Unknown edge source: ${edge.source}`);
    if (!ids.has(edge.target)) errors.push(`Unknown edge target: ${edge.target}`);
    if (edge.source === edge.target) errors.push("Self-loops are not allowed");
    const key = JSON.stringify([edge.source, edge.target]);
    if (seenEdges.has(key)) errors.push("Duplicate edges are not allowed");
    seenEdges.add(key);
  }
  return errors;
}

export function executeWorkflow(workflow: Workflow): ExecutionResult {
  const errors = validateWorkflow(workflow);
  if (errors.length) throw new Error(errors.join("; "));
  const incoming = new Map(workflow.nodes.map(n => [n.id, 0]));
  const outgoing = new Map(workflow.nodes.map(n => [n.id, [] as string[]]));
  for (const edge of workflow.edges) {
    incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
    outgoing.get(edge.source)?.push(edge.target);
  }
  const queue = workflow.nodes.filter(n => incoming.get(n.id) === 0).map(n => n.id);
  const order: string[] = [];
  let head = 0;
  while (head < queue.length) {
    const id = queue[head++];
    order.push(id);
    for (const target of outgoing.get(id) ?? []) {
      incoming.set(target, incoming.get(target)! - 1);
      if (incoming.get(target) === 0) queue.push(target);
    }
  }
  if (order.length !== workflow.nodes.length) throw new Error("Workflow contains a cycle");
  const byId = new Map(workflow.nodes.map(n => [n.id, n]));
  const outputs: Record<string, unknown> = Object.create(null);
  for (const id of order) {
    const node = byId.get(id)!;
    const upstream = workflow.edges.filter(e => e.target === id).map(e => outputs[e.source]);
    switch (node.type) {
      case "start": outputs[id] = node.data?.value ?? null; break;
      case "text": outputs[id] = String(node.data?.text ?? ""); break;
      case "concat": outputs[id] = upstream.map(v => String(v ?? "")).join(String(node.data?.separator ?? "")); break;
    }
  }
  return { outputs, order };
}
