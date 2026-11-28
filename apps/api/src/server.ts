import { createServer } from "node:http";
import { executeWorkflow, type Workflow } from "./engine.js";

const portValue = Number(process.env.PORT ?? 3001);
const port = Number.isInteger(portValue) && portValue > 0 && portValue <= 65535 ? portValue : 3001;
const allowedOrigin = process.env.ALLOWED_ORIGIN ?? "http://localhost:5173";
const MAX_BODY = 1_000_000;

const server = createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  const origin = req.headers.origin;
  if (origin === allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  const send = (status: number, body: unknown) => {
    if (!res.writableEnded) {
      res.writeHead(status);
      res.end(JSON.stringify(body));
    }
  };

  if (req.method === "OPTIONS" && req.url === "/execute") {
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method === "GET" && req.url === "/health") {
    send(200, { ok: true, service: "relay-api" });
    return;
  }
  if (req.method !== "POST" || req.url !== "/execute") {
    send(404, { error: "Not found" });
    return;
  }
  if (req.headers["content-type"]?.split(";")[0].trim().toLowerCase() !== "application/json") {
    send(415, { error: "Content-Type must be application/json" });
    return;
  }

  const declared = Number(req.headers["content-length"]);
  if (Number.isFinite(declared) && declared > MAX_BODY) {
    send(413, { error: "Payload too large" });
    req.destroy();
    return;
  }

  let body = "";
  let receivedBytes = 0;
  let finished = false;
  req.setTimeout(10_000, () => {
    finished = true;
    send(408, { error: "Request timed out" });
    req.destroy();
  });
  req.on("data", (chunk: Buffer) => {
    if (finished) return;
    receivedBytes += chunk.length;
    if (receivedBytes > MAX_BODY) {
      finished = true;
      send(413, { error: "Payload too large" });
      req.destroy();
      return;
    }
    body += chunk.toString("utf8");
  });
  req.on("end", () => {
    if (finished) return;
    try {
      const parsed: unknown = JSON.parse(body);
      const result = executeWorkflow(parsed as Workflow);
      send(200, result);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid request";
      send(400, { error: message.slice(0, 500) });
    }
  });
});

server.requestTimeout = 10_000;
server.headersTimeout = 12_000;
server.listen(port, "127.0.0.1", () => {
  console.log(`Relay API listening on 127.0.0.1:${port}`);
});
