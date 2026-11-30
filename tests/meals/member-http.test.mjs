import test from 'node:test';
import assert from 'node:assert/strict';
import { createHousehold, MealError } from '../../lib/meals/state.ts';
import { catalog } from '../../lib/meals/catalog.ts';
import { createHandler } from '../../lib/meals/http.ts';
const origin='https://app.test',secret='synthetic-session-key-at-least-32-characters',temporaryPassword='Synthetic-temporary-password';
function setup(){
 let now=1796036400,h=createHousehold(catalog,'2026-11-30'),calls=0,race=false,wrongSubject=false,resetEffect=async()=>{},createEffect=async()=>{};
 const store={load:async()=>structuredClone(h),save:async(next,expected)=>{if(expected!==h.revision||race)throw new MealError('Reload before saving',409);h=structuredClone(next);}};
 const identity={create:async()=>{calls++;await createEffect();return {subject:'provider-amy'};},reset:async()=>{calls++;await resetEffect();},signIn:async input=>{
  if(input.password===temporaryPassword)return {kind:'new-password',session:'synthetic-challenge'};
  if(input.session==='synthetic-challenge'||input.password==='Synthetic-final-password')return {kind:'authenticated',subject:wrongSubject?'someone-else':'provider-amy'};
  throw new MealError('Username or password is incorrect',401);
 }};
 const handler=createHandler({store,initial:()=>h,identity,secret,ownerKey:'synthetic-owner',household:'home',origin,now:()=>now});
 const req=(path='',body,cookie='',csrf='')=>new Request(origin+'/api/meals'+path,{method:body===undefined?'GET':'POST',headers:{origin,'content-type':'application/json',cookie,'x-meals-csrf':csrf},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const login=async body=>{const r=await handler(req('/session',body));return {response:r,cookie:r.headers.get('set-cookie')?.split(';')[0]??''};};
 const view=async cookie=>(await handler(req('',undefined,cookie))).json();
 return {handler,req,login,view,current:()=>h,calls:()=>calls,setRace:value=>{race=value;},wrongSubject:()=>{wrongSubject=true;},onReset:fn=>{resetEffect=fn;},onCreate:fn=>{createEffect=fn;},advance:seconds=>{now+=seconds;}};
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
 const id=m.state.week.offered[0],saved=await t.handler(t.req('',{revision:m.state.revision,command:{type:'preference',id,rating:1}},member.cookie,m.csrf));
 assert.equal(saved.status,200);assert.equal((await saved.json()).state.preferences[id].amy,1);
 assert.equal((await t.handler(t.req('/member',{action:'disable',revision:t.current().revision},member.cookie,m.csrf))).status,403);
 assert.equal((await t.handler(t.req('',{revision:t.current().revision,command:{type:'finalize'}},member.cookie,m.csrf))).status,403);
});
test('removing or resetting membership rejects old sessions and preserves household selections',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
 await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
 const member=await t.login({username:'amy',password:'Synthetic-final-password'});
 assert.equal((await t.handler(t.req('/member',{action:'disable',revision:t.current().revision},owner.cookie,v.csrf))).status,200);
 assert.equal((await t.handler(t.req('',undefined,member.cookie))).status,401);
 assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,401);
 assert.equal((await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf))).status,200);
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
 await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));
 assert.equal((await t.login({username:'amy',session:challenge.session,newPassword:'Synthetic-final-password'})).response.status,401);
});
test('reset revokes access before the provider call and remains revoked on uncertain or conflicted completion',async()=>{
 for(const failure of ['provider','save']){
  const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
  await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
  const member=await t.login({username:'amy',password:'Synthetic-final-password'});
  let revokedDuringProvider=false;
  t.onReset(async()=>{revokedDuringProvider=(await t.handler(t.req('',undefined,member.cookie))).status===401;if(failure==='provider')throw new MealError('Synthetic timeout',503);t.setRace(true);});
  const reset=await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));
  assert.equal(reset.status,failure==='provider'?503:409);assert.equal(revokedDuringProvider,true);
  assert.equal(t.current().member.enabled,false);assert.equal((await t.handler(t.req('',undefined,member.cookie))).status,401);
  t.setRace(false);t.onReset(async()=>{});t.advance(301);
  assert.equal((await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf))).status,200);
  assert.equal((await t.handler(t.req('',undefined,member.cookie))).status,401);assert.equal(t.current().member.enabled,true);
 }
});
test('interrupted creation retains a disabled intent and recovers the same username',async()=>{
 for(const failure of ['provider','save']){
  const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
  t.onCreate(async()=>{if(failure==='provider')throw new MealError('Synthetic uncertain create',503);t.setRace(true);});
  const create=await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
  assert.equal(create.status,failure==='provider'?503:409);assert.equal(t.current().member.username,'amy');assert.equal(t.current().member.enabled,false);assert.equal(t.current().member.subject,'');
  assert.equal((await t.login({username:'amy',password:'Synthetic-final-password'})).response.status,401);
  t.onCreate(async()=>{});t.setRace(false);t.advance(301);
  assert.equal((await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf))).status,200);
  assert.equal(t.current().member.username,'amy');assert.equal(t.current().member.subject,'provider-amy');assert.equal(t.current().member.enabled,true);
 }
});
test('reset completion preserves concurrent meal updates and cannot override a later removal',async()=>{
 for(const mutation of ['preference','disable']){
  const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
  await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
  const id=t.current().week.offered[0];
  t.onReset(async()=>{const r=await t.handler(t.req(mutation==='disable'?'/member':'',mutation==='disable'?{action:'disable',revision:t.current().revision}:{revision:t.current().revision,command:{type:'preference',id,rating:1}},owner.cookie,v.csrf));assert.equal(r.status,200);});
  const reset=await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));
  assert.equal(reset.status,mutation==='disable'?409:200);assert.equal(t.current().member.enabled,mutation!=='disable');
  if(mutation==='preference')assert.equal(t.current().preferences[id].scott,1);
 }
});

test('overlapping credential operations are serialized and failed leases require expiry before owner recovery',async()=>{
 const t=setup(),owner=await t.login({ownerKey:'synthetic-owner'}),v=await t.view(owner.cookie);
 await t.handler(t.req('/member',{action:'create',revision:0,username:'amy',temporaryPassword},owner.cookie,v.csrf));
 let overlappingStatus=0;
 t.onReset(async()=>{const r=await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));overlappingStatus=r.status;});
 const reset=await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));
 assert.equal(overlappingStatus,409);assert.equal(reset.status,200);assert.equal(t.current().member.setupUntil,undefined);
 t.onReset(async()=>{throw new MealError('Synthetic uncertain provider completion',503);});
 await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf));
 const calls=t.calls();assert.equal((await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf))).status,409);assert.equal(t.calls(),calls);
 t.advance(301);t.onReset(async()=>{});
 assert.equal((await t.handler(t.req('/member',{action:'reset',revision:t.current().revision,temporaryPassword},owner.cookie,v.csrf))).status,200);assert.equal(t.current().member.enabled,true);
});
