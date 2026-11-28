export type NodeType = "start" | "text" | "concat";
export interface WorkflowNode { id: string; type: NodeType; data?: Record<string, unknown>; }
export interface WorkflowEdge { source: string; target: string; }
export interface Workflow { nodes: WorkflowNode[]; edges: WorkflowEdge[]; }
export interface ExecutionResult { outputs: Record<string, unknown>; order: string[]; }

export function validateWorkflow(workflow: Workflow): string[] {
  const errors: string[] = [];
  if (!Array.isArray(workflow.nodes) || !Array.isArray(workflow.edges)) return ["nodes and edges must be arrays"];
  const ids = new Set<string>();
  for (const node of workflow.nodes) {
    if (!node || typeof node.id !== "string" || !node.id.trim()) errors.push("Every node needs a non-empty id");
    else if (ids.has(node.id)) errors.push(`Duplicate node id: ${node.id}`);
    else ids.add(node.id);
    if (!["start", "text", "concat"].includes(node.type)) errors.push(`Unsupported node type: ${String(node.type)}`);
  }
  for (const edge of workflow.edges) {
    if (!ids.has(edge.source)) errors.push(`Unknown edge source: ${edge.source}`);
    if (!ids.has(edge.target)) errors.push(`Unknown edge target: ${edge.target}`);
    if (edge.source === edge.target) errors.push("Self-loops are not allowed");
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
  while (queue.length) {
    const id = queue.shift()!;
    order.push(id);
    for (const target of outgoing.get(id) ?? []) {
      incoming.set(target, incoming.get(target)! - 1);
      if (incoming.get(target) === 0) queue.push(target);
    }
  }
  if (order.length !== workflow.nodes.length) throw new Error("Workflow contains a cycle");
  const byId = new Map(workflow.nodes.map(n => [n.id, n]));
  const outputs: Record<string, unknown> = {};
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
