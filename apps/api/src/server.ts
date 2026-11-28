import { createServer } from "node:http";
import { executeWorkflow, type Workflow } from "./engine.js";
const port = Number(process.env.PORT ?? 3001);
const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.method === "GET" && req.url === "/health") { res.writeHead(200); res.end(JSON.stringify({ ok: true, service: "relay-api" })); return; }
  if (req.method === "POST" && req.url === "/execute") {
    let body = "";
    req.on("data", chunk => { body += chunk; if (body.length > 1_000_000) req.destroy(); });
    req.on("end", () => {
      try { const result = executeWorkflow(JSON.parse(body) as Workflow); res.writeHead(200); res.end(JSON.stringify(result)); }
      catch (error) { res.writeHead(400); res.end(JSON.stringify({ error: error instanceof Error ? error.message : "Invalid request" })); }
    });
    return;
  }
  res.writeHead(404); res.end(JSON.stringify({ error: "Not found" }));
});
server.listen(port, () => console.log(`Relay API listening on ${port}`));
