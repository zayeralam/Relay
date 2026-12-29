import { useCallback, useEffect, useState } from "react";
import {
  ReactFlow, Background, Controls, MiniMap, addEdge,
  useEdgesState, useNodesState, type Connection, type Node, type Edge,
} from "@xyflow/react";

type Kind = "start" | "text" | "concat";
const WORKFLOW_SCHEMA_VERSION = 1 as const;
const STORAGE_KEY = "relay.workflow.v1";
const MAX_IMPORT_BYTES = 900_000;
const MAX_POSITION = 100_000;
const initialNodes: Node[] = [
  { id:"start", position:{x:80,y:120}, data:{label:"Start",value:"Hello",kind:"start"}, type:"input" },
  { id:"text", position:{x:300,y:120}, data:{label:"Text",text:"Relay",kind:"text"}, type:"default" },
  { id:"concat", position:{x:520,y:120}, data:{label:"Join text",separator:" ",kind:"concat"}, type:"output" },
];
const initialEdges=[{id:"e1",source:"start",target:"concat"},{id:"e2",source:"text",target:"concat"}];

function withinImportSize(serialized: string): boolean {
  return new TextEncoder().encode(serialized).byteLength <= MAX_IMPORT_BYTES;
}

function validateImport(value: unknown): value is {schemaVersion?: 1;nodes:Node[];edges:Edge[]} {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const v=value as Record<string,unknown>;
  if (v.schemaVersion !== undefined && v.schemaVersion !== WORKFLOW_SCHEMA_VERSION) return false;
  if (!Array.isArray(v.nodes)||!Array.isArray(v.edges)||v.nodes.length>200||v.edges.length>400) return false;
  const ids=new Set<string>();
  for (const n of v.nodes) {
    if (!n||typeof n!=="object"||Array.isArray(n)) return false;
    const node=n as Record<string,unknown>;
    if (typeof node.id!=="string"||!node.id.trim()||node.id.length>128||["__proto__","prototype","constructor"].includes(node.id)||ids.has(node.id)) return false;
    ids.add(node.id);
    if (!node.position||typeof node.position!=="object"||Array.isArray(node.position)) return false;
    const p=node.position as Record<string,unknown>;
    if (!Number.isFinite(p.x)||!Number.isFinite(p.y)||Math.abs(p.x as number)>MAX_POSITION||Math.abs(p.y as number)>MAX_POSITION) return false;
    if (!node.data||typeof node.data!=="object"||Array.isArray(node.data)) return false;
    const d=node.data as Record<string,unknown>;
    if (!["start","text","concat"].includes(String(d.kind))) return false;
    const expectedType=d.kind==="start"?"input":d.kind==="concat"?"output":"default";
    if (node.type!==expectedType) return false;
    if (typeof d.label!=="string"||d.label.length>256) return false;
    if (d.kind==="start" && d.value!==undefined && !(d.value===null||["string","number","boolean"].includes(typeof d.value))) return false;
    if (d.kind==="start" && typeof d.value==="string" && d.value.length>100000) return false;
    if (d.kind==="text" && (typeof d.text!=="string"||d.text.length>100000)) return false;
    if (d.kind==="concat" && (typeof d.separator!=="string"||d.separator.length>256)) return false;
  }
  const pairs=new Set<string>();
  const edgeIds=new Set<string>();
  for (const e of v.edges) {
    if (!e||typeof e!=="object"||Array.isArray(e)) return false;
    const edge=e as Record<string,unknown>;
    if (typeof edge.id!=="string"||!edge.id.trim()||edge.id.length>128||edgeIds.has(edge.id)||typeof edge.source!=="string"||typeof edge.target!=="string"||!ids.has(edge.source)||!ids.has(edge.target)||edge.source===edge.target) return false;
    edgeIds.add(edge.id);
    const pair=JSON.stringify([edge.source,edge.target]);
    if (pairs.has(pair)) return false;
    pairs.add(pair);
  }
  try {
    return withinImportSize(JSON.stringify(v));
  } catch {
    return false;
  }
}

function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && withinImportSize(saved)) {
      const parsed: unknown = JSON.parse(saved);
      if (validateImport(parsed)) return {schemaVersion:WORKFLOW_SCHEMA_VERSION,nodes:parsed.nodes,edges:parsed.edges};
    }
  } catch {
    // Ignore invalid or unavailable storage.
  }
  return { schemaVersion:WORKFLOW_SCHEMA_VERSION, nodes: initialNodes, edges: initialEdges };
}

export default function App() {
 const [restored]=useState(readSaved);
 const [nodes,setNodes,onNodesChange]=useNodesState(restored.nodes);
 const [edges,setEdges,onEdgesChange]=useEdgesState(restored.edges);
 const [result,setResult]=useState("");
 const [busy,setBusy]=useState(false);
 const [selected,setSelected]=useState<string|null>(null);
 const [storageStatus,setStorageStatus]=useState<"saving"|"saved"|"error">("saving");
 const active=nodes.find(n=>n.id===selected);
 const kind=(active?.data.kind as Kind|undefined);
 const update=(key:string,value:unknown)=>setNodes(ns=>ns.map(n=>n.id===selected?{...n,data:{...n.data,[key]:value}}:n));
 const onConnect=useCallback((c:Connection)=>setEdges(es=>addEdge(c,es)),[setEdges]);

 useEffect(()=>{
  try {
   const serialized=JSON.stringify({schemaVersion:WORKFLOW_SCHEMA_VERSION,nodes,edges});
   if (!withinImportSize(serialized)) {
    setStorageStatus("error");
    return;
   }
   localStorage.setItem(STORAGE_KEY,serialized);
   setStorageStatus("saved");
  } catch {
   setStorageStatus("error");
  }
 },[nodes,edges]);

 function addNode(k:Kind){
  const id=k+"-"+crypto.randomUUID().slice(0,8);
  const data=k==="start"?{label:"Start",kind:k,value:""}:k==="text"?{label:"Text",kind:k,text:""}:{label:"Join text",kind:k,separator:""};
  setNodes(ns=>[...ns,{id,position:{x:120+ns.length*30,y:220+ns.length*20},data,type:k==="start"?"input":k==="concat"?"output":"default"}]);
  setSelected(id);
 }
 function save(){const blob=new Blob([JSON.stringify({schemaVersion:WORKFLOW_SCHEMA_VERSION,nodes,edges},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="relay-workflow.json";a.click();URL.revokeObjectURL(url);}
 async function load(file?:File){
  if(!file)return;
  if(file.size>MAX_IMPORT_BYTES){setResult("Import rejected: workflow file exceeds the 900 KB import limit.");return;}
  try{const v:unknown=JSON.parse(await file.text());if(!validateImport(v))throw new Error("Invalid workflow file");setNodes(v.nodes);setEdges(v.edges);setSelected(null);setResult("Workflow loaded and validated.");}
  catch{setResult("Import rejected: invalid or oversized workflow structure, node data, IDs, positions or edges.");}
 }
 async function runWorkflow(){
  setBusy(true);setResult("");
  const payload={schemaVersion:WORKFLOW_SCHEMA_VERSION,nodes:nodes.map(n=>({id:n.id,type:n.data.kind,data:n.data})),edges:edges.map(({source,target})=>({source,target}))};
  try{const response=await fetch("http://127.0.0.1:3001/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const body=await response.text();let data:unknown;try{data=JSON.parse(body);}catch{throw new Error(`API returned an invalid response (HTTP ${response.status}).`);}if(!response.ok){const message=data&&typeof data==="object"&&"error" in data?String((data as {error:unknown}).error):`Request failed (HTTP ${response.status}).`;throw new Error(message);}setResult(JSON.stringify(data,null,2));}
  catch(error){setResult(error instanceof Error?error.message:"Unable to reach the Relay API. Start it with: pnpm --filter @relay/api dev");}
  finally{setBusy(false);}
 }
 return <main>
  <header><div><h1>Relay</h1><p>Visual workflow automation · Experimental MVP</p></div><button onClick={runWorkflow} disabled={busy}>{busy?"Running…":"Run workflow"}</button></header>
  <nav className="toolbar"><button onClick={()=>addNode("start")}>+ Start</button><button onClick={()=>addNode("text")}>+ Text</button><button onClick={()=>addNode("concat")}>+ Join</button><button onClick={save}>Export JSON</button><label className="file-button">Import JSON<input type="file" accept=".json,application/json" onChange={e=>{const file=e.target.files?.[0];e.target.value="";void load(file);}}/></label><button onClick={()=>{setNodes([]);setEdges([]);setResult("");setSelected(null);}}>Clear canvas</button></nav>
  <section className="canvas"><ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={(_,n)=>setSelected(n.id)} onPaneClick={()=>setSelected(null)} fitView><Background/><Controls/><MiniMap/></ReactFlow></section>
  {active&&<section className="editor"><strong>Edit node: {active.id}</strong><label>Label<input value={String(active.data.label??"")} onChange={e=>update("label",e.target.value)}/></label>{kind==="start"&&<label>Value<input value={String(active.data.value??"")} onChange={e=>update("value",e.target.value)}/></label>}{kind==="text"&&<label>Text<textarea value={String(active.data.text??"")} onChange={e=>update("text",e.target.value)}/></label>}{kind==="concat"&&<label>Separator<input value={String(active.data.separator??"")} onChange={e=>update("separator",e.target.value)}/></label>}<button onClick={()=>{setEdges(es=>es.filter(e=>e.source!==active.id&&e.target!==active.id));setNodes(ns=>ns.filter(n=>n.id!==active.id));setSelected(null);}}>Delete node</button></section>}
  <p className="storage-status" role="status" aria-live="polite">{storageStatus==="saved"?"Workflow saved in this browser.":storageStatus==="saving"?"Saving workflow…":"Workflow could not be saved in this browser. Export JSON to keep a backup."}</p>
  {result&&<section className="result" aria-live="polite"><strong>Execution result</strong><pre>{result}</pre></section>}
  <footer>Built-in node types only. Experimental prototype; not for public deployment.</footer>
 </main>;
}
