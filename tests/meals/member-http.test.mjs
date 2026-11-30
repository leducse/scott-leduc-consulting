import test from 'node:test';
import assert from 'node:assert/strict';
import { createHousehold, MealError } from '../../lib/meals/state.ts';
import { catalog } from '../../lib/meals/catalog.ts';
import { createHandler } from '../../lib/meals/http.ts';
const origin='https://app.test',secret='synthetic-session-key-at-least-32-characters',temporaryPassword='Synthetic-temporary-password';
function setup(){
 let h=createHousehold(catalog,'2026-11-30'),calls=0,race=false,wrongSubject=false;
 const store={load:async()=>structuredClone(h),save:async(next,expected)=>{if(expected!==h.revision||race)throw new MealError('Reload before saving',409);h=structuredClone(next);}};
 const identity={create:async()=>{calls++;return {subject:'provider-amy'};},reset:async()=>{calls++;},signIn:async input=>{
  if(input.password===temporaryPassword)return {kind:'new-password',session:'synthetic-challenge'};
  if(input.session==='synthetic-challenge'||input.password==='Synthetic-final-password')return {kind:'authenticated',subject:wrongSubject?'someone-else':'provider-amy'};
  throw new MealError('Username or password is incorrect',401);
 }};
 const handler=createHandler({store,initial:()=>h,identity,secret,ownerKey:'synthetic-owner',household:'home',origin,now:()=>1796036400});
 const req=(path='',body,cookie='',csrf='')=>new Request(origin+'/api/meals'+path,{method:body===undefined?'GET':'POST',headers:{origin,'content-type':'application/json',cookie,'x-meals-csrf':csrf},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const login=async body=>{const r=await handler(req('/session',body));return {response:r,cookie:r.headers.get('set-cookie')?.split(';')[0]??''};};
 const view=async cookie=>(await handler(req('',undefined,cookie))).json();
 return {handler,req,login,view,current:()=>h,calls:()=>calls,setRace:value=>{race=value;},wrongSubject:()=>{wrongSubject=true;}};
}
test('owner creates a member and first-password completion grants remembered selection-only access',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
 const body={action:'create',revision:0,username:'amy',temporaryPassword};
 assert.equal((await t.handler(t.req('/member',body,owner.cookie))).status,403);assert.equal(t.calls(),0);
 const created=await t.handler(t.req('/member',body,owner.cookie,v.csrf));assert.equal(created.status,200);
 assert.equal(JSON.stringify(await created.json()).includes(temporaryPassword),false);
 const challenge=await t.login({username:'amy',password:temporaryPassword}),challengeData=await challenge.response.json();assert.equal(challenge.cookie,'');assert.equal(challengeData.challenge,'new-password');
 const member=await t.login({username:'amy',session:challengeData.session,newPassword:'Synthetic-final-password',remember:true});
 assert.equal(member.response.status,200);assert.match(member.response.headers.get('set-cookie'),/HttpOnly; SameSite=Strict/);assert.match(member.response.headers.get('set-cookie'),/Max-Age=2592000; Secure/);
 const m=await t.view(member.cookie);assert.equal(m.actor.person,'amy');assert.equal(m.actor.role,'member');
 for(const key of ['member','pantry','history','notifications'])assert.equal(m.state[key],undefined);
 const id=m.state.week.offered[0],saved=await t.handler(t.req('',{revision:1,command:{type:'preference',id,rating:1}},member.cookie,m.csrf));
 assert.equal(saved.status,200);assert.equal((await saved.json()).state.preferences[id].amy,1);
 assert.equal((await t.handler(t.req('/member',{action:'disable',revision:2},member.cookie,m.csrf))).status,403);
 assert.equal((await t.handler(t.req('',{revision:2,command:{type:'finalize'}},member.cookie,m.csrf))).status,403);
});
test('removing or resetting membership rejects old sessions and preserves household selections',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
 await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
 const member=await t.login({username:'amy',password:'Synthetic-final-password'});
 assert.equal((await t.handler(t.req('/member',{action:'disable',revision:1},owner.cookie,v.csrf))).status,200);
 assert.equal((await t.handler(t.req('',undefined,member.cookie))).status,401);
 assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,401);
 assert.equal((await t.handler(t.req('/member',{action:'reset',revision:2,temporaryPassword},owner.cookie,v.csrf))).status,200);
 assert.equal((await t.handler(t.req('',undefined,member.cookie))).status,401);
 assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,200);
 assert.deepEqual(t.current().week.selected,[]);assert.equal(t.current().member.version,3);
});
test('provider subject mismatch and failed household saves never grant member access',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie),body={action:'create',revision:0,username:'amy',temporaryPassword};
 t.setRace(true);assert.equal((await t.handler(t.req('/member',body,owner.cookie,v.csrf))).status,409);
 assert.equal(t.current().member,undefined);assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,401);
 t.setRace(false);await t.handler(t.req('/member',body,owner.cookie,v.csrf));t.wrongSubject();
 assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,401);
 assert.equal((await t.handler(t.req('/member',{action:'disable',revision:0},owner.cookie,v.csrf))).status,409);
});
test('password setup challenges cannot survive an owner reset or authorize a household read',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
 await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
 const challenge=await (await t.login({username:'amy',password:temporaryPassword})).response.json();
 assert.equal((await t.handler(t.req('',undefined,'meals_session='+challenge.session))).status,401);
 await t.handler(t.req('/member',{action:'reset',revision:1,temporaryPassword},owner.cookie,v.csrf));
 assert.equal((await t.login({username:'amy',session:challenge.session,newPassword:'Synthetic-final-password'})).response.status,401);
});
