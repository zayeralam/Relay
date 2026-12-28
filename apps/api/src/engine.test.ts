import { test } from "node:test";
import assert from "node:assert/strict";
import { executeWorkflow, validateWorkflow } from "./engine.js";

test("executes simple dependency order", () => {
 const wf={nodes:[{id:"a",type:"text" as const,data:{text:"Hello"}},{id:"b",type:"text" as const,data:{text:"Relay"}},{id:"c",type:"concat" as const,data:{separator:" "}}],edges:[{source:"a",target:"c"},{source:"b",target:"c"}]};
 assert.equal(executeWorkflow(wf).outputs.c,"Hello Relay");
});
test("rejects cycles", () => {const wf={nodes:[{id:"a",type:"start" as const},{id:"b",type:"text" as const}],edges:[{source:"a",target:"b"},{source:"b",target:"a"}]};assert.throws(()=>executeWorkflow(wf),/cycle/);});
test("detects unknown references", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"start"}],edges:[{source:"x",target:"a"}]}).length));
test("rejects non-object workflows", () => assert.ok(validateWorkflow(null).length));
test("rejects duplicate ids and edge references", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"text"},{id:"a",type:"start"}],edges:[]}).length));
test("rejects duplicate edges", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"text"},{id:"b",type:"concat"}],edges:[{source:"a",target:"b"},{source:"a",target:"b"}]}).length));
test("rejects excessive node count", () => assert.ok(validateWorkflow({nodes:Array.from({length:201},(_,i)=>({id:String(i),type:"start"})),edges:[]}).length));
test("rejects reserved object property ids", () => assert.ok(validateWorkflow({nodes:[{id:"__proto__",type:"text"}],edges:[]}).length));

test("accepts empty workflow graph", () => assert.deepEqual(validateWorkflow({nodes:[],edges:[]}), []));
test("rejects array workflow root and missing arrays", () => {
 assert.ok(validateWorkflow([]).length);
 assert.ok(validateWorkflow({nodes:[]}).length);
});
test("rejects malformed nodes and edges", () => {
 assert.ok(validateWorkflow({nodes:[null],edges:[null]}).length);
});
test("rejects self loops and missing target references", () => {
 assert.ok(validateWorkflow({nodes:[{id:"a",type:"start"}],edges:[{source:"a",target:"a"},{source:"a",target:"missing"}]}).length);
});
test("rejects unsupported node type and non-object data", () => {
 assert.ok(validateWorkflow({nodes:[{id:"a",type:"shell",data:[]}],edges:[]}).length);
});
test("rejects excessive edge count", () => {
 const nodes=[{id:"a",type:"start"},{id:"b",type:"concat"}];
 const edges=Array.from({length:401},(_,i)=>({source:String(i),target:"b"}));
 assert.ok(validateWorkflow({nodes,edges}).some(e=>e.includes("Too many edges")));
});
test("execution uses safe output map for reserved ids", () => {
 const wf={nodes:[{id:"safe",type:"text" as const,data:{text:"ok"}}],edges:[]};
 const result=executeWorkflow(wf);
 assert.equal(result.outputs.safe,"ok");
 assert.deepEqual(result.order,["safe"]);
});

test("rejects non-string text node data", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"text",data:{text:5}}],edges:[]}).length));
test("rejects oversized text payloads", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"text",data:{text:"x".repeat(100001)}}],edges:[]}).length));
test("rejects non-string separators", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"concat",data:{separator:42}}],edges:[]}).length));
test("rejects complex start values", () => assert.ok(validateWorkflow({nodes:[{id:"a",type:"start",data:{value:{nested:true}}}],edges:[]}).length));


test("accepts explicitly versioned workflow documents", () => {
 const workflow={schemaVersion:1,nodes:[{id:"a",type:"text" as const,data:{text:"v1"}}],edges:[]};
 assert.deepEqual(validateWorkflow(workflow), []);
 assert.equal(executeWorkflow(workflow).outputs.a,"v1");
});
test("rejects unsupported workflow schema versions", () => {
 assert.ok(validateWorkflow({schemaVersion:2,nodes:[],edges:[]}).some(error=>error.includes("Unsupported workflow schema version")));
 assert.throws(()=>executeWorkflow({schemaVersion:2,nodes:[],edges:[]} as never),/Unsupported workflow schema version/);
});
test("continues accepting legacy unversioned workflow payloads", () => {
 assert.deepEqual(validateWorkflow({nodes:[],edges:[]}), []);
});
