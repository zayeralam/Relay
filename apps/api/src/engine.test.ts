import { test } from "node:test";
import assert from "node:assert/strict";
import { executeWorkflow, validateWorkflow } from "./engine.js";
test("executes simple dependency order", () => {
 const wf={nodes:[{id:"a",type:"text" as const,data:{text:"Hello"}},{id:"b",type:"text" as const,data:{text:"Relay"}},{id:"c",type:"concat" as const,data:{separator:" "}}],edges:[{source:"a",target:"c"},{source:"b",target:"c"}]};
 assert.equal(executeWorkflow(wf).outputs.c,"Hello Relay");
});
test("rejects cycles", () => {const wf={nodes:[{id:"a",type:"start" as const},{id:"b",type:"text" as const}],edges:[{source:"a",target:"b"},{source:"b",target:"a"}]};assert.throws(()=>executeWorkflow(wf),/cycle/);});
test("detects unknown references", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"start"}],edges:[{source:"x",target:"a"}]}).length));
