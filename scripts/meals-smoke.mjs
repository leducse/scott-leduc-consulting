import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:net';
import { once } from 'node:events';
const supplied=process.argv[2];
if(supplied){
 const u=new URL(supplied);assert.ok(['127.0.0.1','localhost'].includes(u.hostname),'Smoke targets must be loopback');
 assert.equal((await fetch(new URL('/apps/meals',u))).status,200);
 assert.equal((await fetch(new URL('/api/meals',u))).status,401);
 console.log('READ-ONLY SMOKE PASSED');
}else{
 const socket=createServer();socket.listen(0,'127.0.0.1');await once(socket,'listening');const port=socket.address().port;await new Promise(resolve=>socket.close(resolve));
 const root=await mkdtemp(join(tmpdir(),'meals-smoke-')),origin=`http://127.0.0.1:${port}`,ownerKey=randomBytes(32).toString('base64url');
 const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{env:{...process.env,MEALS_LOCAL_ONLY:'1',MEALS_DATA_DIR:root,MEALS_ORIGIN:origin,MEALS_OWNER_KEY:ownerKey,MEALS_SESSION_SECRET:randomBytes(48).toString('base64url'),MEALS_SEND_ENABLED:'0',MEALS_SCHEDULER_KEY:''},stdio:['ignore','pipe','pipe']});
 let output='';for(const stream of [child.stdout,child.stderr])stream.on('data',chunk=>{output=(output+chunk).slice(-3000);});
 try{
  let ready=false;
  for(let i=0;i<80;i++){if(child.exitCode!==null)throw new Error(output);try{ready=(await fetch(origin+'/apps/meals',{signal:AbortSignal.timeout(1000)})).status===200;}catch{}if(ready)break;await new Promise(resolve=>setTimeout(resolve,250));}
  assert.ok(ready,'Built server did not start');
  const post=(path,body,cookie='',csrf='',requestOrigin=origin)=>fetch(origin+'/api/meals'+path,{method:'POST',headers:{origin:requestOrigin,'content-type':'application/json',cookie,'x-meals-csrf':csrf},body:JSON.stringify(body),signal:AbortSignal.timeout(5000)});
  assert.equal((await fetch(origin+'/api/meals')).status,401);
  assert.equal((await post('/session',{ownerKey},'','','https://evil.invalid')).status,403);
  const login=await post('/session',{ownerKey});assert.equal(login.status,200);const cookie=login.headers.get('set-cookie').split(';')[0];
  const read=async(c=cookie)=>{const r=await fetch(origin+'/api/meals',{headers:{cookie:c}});assert.equal(r.status,200);assert.match(r.headers.get('cache-control'),/no-store/);return r.json();};
  let v=await read();const apply=async command=>{const r=await post('',{revision:v.state.revision,command},cookie,v.csrf);assert.equal(r.status,200,await r.clone().text());v=await r.json();};
  assert.equal((await post('',{revision:v.state.revision,command:{type:'refill'}},cookie)).status,403);
  assert.equal((await post('',{revision:999,command:{type:'refill'}},cookie,v.csrf)).status,409);
  assert.equal((await post('',{x:'x'.repeat(33000)},cookie,v.csrf)).status,413);
  assert.equal((await post('',{revision:v.state.revision,command:{type:'reject'}},cookie,v.csrf)).status,400);
  await apply({type:'settings',settings:{dinners:3,restrictionsConfirmed:true,allergies:'Synthetic smoke fixture only'}});
  const chosen=[];for(const id of v.state.week.offered){const r=v.state.recipes.find(r=>r.id===id);if(!chosen.some(x=>x.protein===r.protein))chosen.push(r);if(chosen.length===3)break;}
  assert.equal(chosen.length,3);for(const r of chosen)await apply({type:'choose',id:r.id});await apply({type:'finalize'});
  assert.equal(v.state.week.slots.length,3);assert.equal(v.state.week.status,'finalized');
  const inviteResponse=await post('/invite',{},cookie,v.csrf);const invite=await inviteResponse.json();const exchange=await post('/session',{invite:invite.token});assert.equal(exchange.status,200);const selectorCookie=exchange.headers.get('set-cookie').split(';')[0];
  const selector=await read(selectorCookie);assert.equal(selector.actor.role,'selector');assert.equal(selector.state.pantry,undefined);assert.equal(selector.state.archived,undefined);
  assert.equal((await post('',{revision:v.state.revision,command:{type:'revoke'}},selectorCookie,selector.csrf)).status,403);
  await apply({type:'revoke'});assert.equal((await fetch(origin+'/api/meals',{headers:{cookie:selectorCookie}})).status,403);
  assert.equal((await post('/reminders',{})).status,401);
  console.log('SMOKE PASSED: built route, owner planning, selector scope, revocation and local HTTP abuse checks');
 }finally{
  if(child.exitCode===null){child.kill('SIGTERM');await once(child,'exit');}await rm(root,{recursive:true,force:true});
 }
}
