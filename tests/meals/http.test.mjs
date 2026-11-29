import test from 'node:test';
import assert from 'node:assert/strict';
import { createHousehold } from '../../lib/meals/state.ts';
import { createHandler } from '../../lib/meals/http.ts';
const origin='https://app.test',secret='synthetic-session-key-at-least-32-characters';
function setup(){
 let h=null;
 const store={load:async()=>structuredClone(h),save:async(next,expected)=>{assert.equal(h?.revision??null,expected);h=structuredClone(next);}};
 const handler=createHandler({store,initial:()=>createHousehold([],'2026-11-30'),secret,ownerKey:'synthetic-owner-key',household:'home',origin});
 const req=(path='',body,cookie='',csrf='')=>new Request(origin+'/api/meals'+path,{method:body===undefined?'GET':'POST',headers:{origin,'content-type':'application/json',cookie,'x-meals-csrf':csrf},...(body===undefined?{}:{body:JSON.stringify(body)})});
 return {handler,req};
}
test('HTTP protects reads, creates an owner session and rejects stale writes and CSRF',async()=>{
 const {handler,req}=setup();assert.equal((await handler(req())).status,401);
 assert.equal((await handler(req('/session',{ownerKey:'bad'}))).status,401);
 const login=await handler(req('/session',{ownerKey:'synthetic-owner-key'}));assert.equal(login.status,200);
 const cookie=login.headers.get('set-cookie').split(';')[0];const data=await (await handler(req('',undefined,cookie))).json();
 assert.equal(data.actor.role,'owner');
 assert.equal((await handler(req('',{revision:0,command:{type:'refill'}},cookie))).status,403);
 assert.equal((await handler(req('',{revision:99,command:{type:'refill'}},cookie,data.csrf))).status,409);
 const save=await handler(req('',{revision:0,command:{type:'refill'}},cookie,data.csrf));assert.equal(save.status,200);
 assert.match(save.headers.get('cache-control'),/no-store/);
});
test('HTTP selector cannot read pantry or run owner commands; GET never changes state',async()=>{
 const {handler,req}=setup();const login=await handler(req('/session',{ownerKey:'synthetic-owner-key'}));
 const cookie=login.headers.get('set-cookie').split(';')[0];const owner=await (await handler(req('',undefined,cookie))).json();
 const invite=await (await handler(req('/invite',{},cookie,owner.csrf))).json();
 const exchange=await handler(req('/session',{invite:invite.token}));const selectorCookie=exchange.headers.get('set-cookie').split(';')[0];
 const selected=await (await handler(req('',undefined,selectorCookie))).json();
 assert.equal(selected.state.pantry,undefined);assert.equal(selected.state.history,undefined);assert.equal(selected.state.settings.allergies,undefined);
 assert.equal(selected.state.revision,0);
 assert.equal((await handler(req('',{revision:0,command:{type:'revoke'}},selectorCookie,selected.csrf))).status,403);
 await handler(req('',{revision:0,command:{type:'revoke'}},cookie,owner.csrf));
 assert.equal((await handler(req('',undefined,selectorCookie))).status,403);
});
test('HTTP rejects oversized, malformed and cross-origin bodies without disclosing errors',async()=>{
 const {handler,req}=setup();assert.equal((await handler(req('/session',{x:'x'.repeat(33000)}))).status,413);
 const r=await handler(new Request(origin+'/api/meals/session',{method:'POST',headers:{origin:'https://evil.test','content-type':'application/json'},body:'{}'}));assert.equal(r.status,403);
 const malformed=await handler(new Request(origin+'/api/meals/session',{method:'POST',headers:{origin,'content-type':'application/json'},body:'{'}));assert.equal(malformed.status,400);
 assert.ok((await malformed.json()).correlationId);
});
test('HTTP rejects malformed known commands and recipe drafts with explicit client errors',async()=>{
 const {handler,req}=setup(),login=await handler(req('/session',{ownerKey:'synthetic-owner-key'})),cookie=login.headers.get('set-cookie').split(';')[0],v=await(await handler(req('',undefined,cookie))).json();
 for(const command of [{type:'reject'},{type:'reject',id:'../../etc/passwd'},{type:'settings',settings:'invalid'},{type:'publish',reviewed:true,recipe:{id:'invalid'}}]) {
  const result=await handler(req('',{revision:0,command},cookie,v.csrf));assert.equal(result.status,400,JSON.stringify(command));
 }
});
test('readiness verifies storage without disclosing or changing household records',async()=>{
 const {handler,req}=setup();const r=await handler(req('/health'));assert.equal(r.status,200);assert.deepEqual(await r.json(),{status:'ready'});assert.equal((await handler(req())).status,401);
});
