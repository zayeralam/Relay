import { createServer } from "node:http";
import { executeWorkflow, type Workflow } from "./engine.js";
const port = Number(process.env.PORT ?? 3001);
const MAX_BODY = 1_000_000;
const server = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  // Development-only permissive CORS. Production deployment must configure a trusted origin.
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN ?? "http://localhost:5173");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }
  if (req.method === "GET" && req.url === "/health") { res.writeHead(200); res.end(JSON.stringify({ ok: true, service: "relay-api" })); return; }
  if (req.method === "POST" && req.url === "/execute") {
    let body = ""; let rejected = false;
    req.on("data", chunk => { body += chunk.toString(); if (body.length > MAX_BODY) { rejected = true; res.writeHead(413); res.end(JSON.stringify({error:"Payload too large"})); req.destroy(); } });
    req.on("end", () => {
      if (rejected) return;
      try {
        const parsed = JSON.parse(body);
        if (!parsed || !Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) { res.writeHead(400); res.end(JSON.stringify({error:"Expected nodes and edges arrays"})); return; }
        const result = executeWorkflow(parsed as Workflow); res.writeHead(200); res.end(JSON.stringify(result));
      } catch (error) { if (!res.writableEnded) { res.writeHead(400); res.end(JSON.stringify({ error: error instanceof Error ? error.message : "Invalid request" })); } }
    });
    return;
  }
  res.writeHead(404); res.end(JSON.stringify({ error: "Not found" }));
});
server.listen(port, () => console.log(`Relay API listening on ${port}`));
