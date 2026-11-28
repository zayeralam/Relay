import { useCallback, useMemo, useState } from "react";
import {
  ReactFlow, Background, Controls, MiniMap, addEdge,
  useEdgesState, useNodesState, type Connection, type Node,
} from "@xyflow/react";

type Kind = "start" | "text" | "concat";
const initialNodes: Node[] = [
  { id:"start", position:{x:80,y:120}, data:{label:"Start",value:"Hello",kind:"start"}, type:"input" },
  { id:"text", position:{x:300,y:120}, data:{label:"Text",text:"Relay",kind:"text"}, type:"default" },
  { id:"concat", position:{x:520,y:120}, data:{label:"Join text",separator:" ",kind:"concat"}, type:"output" },
];
const initialEdges=[{id:"e1",source:"start",target:"concat"},{id:"e2",source:"text",target:"concat"}];

export default function App(){
 const [nodes,setNodes,onNodesChange]=useNodesState(initialNodes);
 const [edges,setEdges,onEdgesChange]=useEdgesState(initialEdges);
 const [result,setResult]=useState("");
 const [busy,setBusy]=useState(false);
 const [selected,setSelected]=useState<string|null>(null);
 const active=nodes.find(n=>n.id===selected);
 const kind=(active?.data.kind as Kind|undefined);
 const update=(key:string,value:unknown)=>setNodes(ns=>ns.map(n=>n.id===selected?{...n,data:{...n.data,[key]:value}}:n));
 const onConnect=useCallback((c:Connection)=>setEdges(es=>addEdge(c,es)),[setEdges]);
 function addNode(k:Kind){
  const id=k+"-"+crypto.randomUUID().slice(0,8);
  const data=k==="start"?{label:"Start",kind:k,value:""}:k==="text"?{label:"Text",kind:k,text:""}:{label:"Join text",kind:k,separator:""};
  setNodes(ns=>[...ns,{id,position:{x:120+ns.length*30,y:220+ns.length*20},data,type:k==="start"?"input":k==="concat"?"output":"default"}]);
  setSelected(id);
 }
 function save(){const blob=new Blob([JSON.stringify({nodes,edges},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="relay-workflow.json";a.click();URL.revokeObjectURL(url);}
 async function load(file?:File){if(!file)return;try{const v=JSON.parse(await file.text());if(!Array.isArray(v.nodes)||!Array.isArray(v.edges))throw new Error("Invalid workflow file");setNodes(v.nodes);setEdges(v.edges);setResult("Workflow loaded.");}catch{setResult("Could not load file: expected a valid Relay JSON workflow.");}}
 async function runWorkflow(){
  setBusy(true);setResult("");
  const payload={nodes:nodes.map(n=>({id:n.id,type:n.data.kind,data:n.data})),edges:edges.map(({source,target})=>({source,target}))};
  try{const response=await fetch("http://127.0.0.1:3001/execute",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await response.json();setResult(response.ok?JSON.stringify(data,null,2):JSON.stringify(data,null,2));}
  catch{setResult("API unreachable. Start it with: pnpm --filter @relay/api dev");}
  finally{setBusy(false);}
 }
 return <main>
  <header><div><h1>Relay</h1><p>Visual workflow automation · Experimental MVP</p></div><button onClick={runWorkflow} disabled={busy}>{busy?"Running…":"Run workflow"}</button></header>
  <nav className="toolbar"><button onClick={()=>addNode("start")}>+ Start</button><button onClick={()=>addNode("text")}>+ Text</button><button onClick={()=>addNode("concat")}>+ Join</button><button onClick={save}>Export JSON</button><label className="file-button">Import JSON<input type="file" accept=".json,application/json" onChange={e=>load(e.target.files?.[0])}/></label><button onClick={()=>{setNodes([]);setEdges([]);setResult("");setSelected(null);}}>Clear canvas</button></nav>
  <section className="canvas"><ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={(_,n)=>setSelected(n.id)} onPaneClick={()=>setSelected(null)} fitView><Background/><Controls/><MiniMap/></ReactFlow></section>
  {active&&<section className="editor"><strong>Edit node: {active.id}</strong><label>Label<input value={String(active.data.label??"")} onChange={e=>update("label",e.target.value)}/></label>{kind==="start"&&<label>Value<input value={String(active.data.value??"")} onChange={e=>update("value",e.target.value)}/></label>}{kind==="text"&&<label>Text<textarea value={String(active.data.text??"")} onChange={e=>update("text",e.target.value)}/></label>}{kind==="concat"&&<label>Separator<input value={String(active.data.separator??"")} onChange={e=>update("separator",e.target.value)}/></label>}<button onClick={()=>{setEdges(es=>es.filter(e=>e.source!==active.id&&e.target!==active.id));setNodes(ns=>ns.filter(n=>n.id!==active.id));setSelected(null);}}>Delete node</button></section>}
  {result&&<section className="result" aria-live="polite"><strong>Execution result</strong><pre>{result}</pre></section>}
  <footer>Built-in node types only. Experimental prototype; not for public deployment.</footer>
 </main>;
}