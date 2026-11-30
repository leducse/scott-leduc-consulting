import test from 'node:test';
import assert from 'node:assert/strict';
import { issue, verify, scope } from '../../lib/meals/auth.ts';
import { createHousehold, command } from '../../lib/meals/state.ts';
import { catalog } from '../../lib/meals/catalog.ts';
import { visible } from '../../lib/meals/http.ts';
const secret='synthetic-test-key-with-at-least-32-characters';
const actor={role:'member',person:'amy',memberId:'provider-amy',memberVersion:1};
function home(){const h=createHousehold(catalog,'2026-11-30');h.member={username:'amy',subject:'provider-amy',version:1,enabled:true};return h;}
test('persistent membership survives week changes but fails after removal or credential reset',()=>{
 const claims=verify(issue({...actor,household:'home',kind:'session'},secret,2592000,1000),secret,'home','session',1001);
 const h=home();h.week.id='2026-12-07';assert.doesNotThrow(()=>scope(claims,h));
 for(const member of [undefined,{...h.member,enabled:false},{...h.member,version:2},{...h.member,subject:'another-user'}])assert.throws(()=>scope(claims,{...h,member}));
 for(const bad of [{...actor,person:'scott'},{...actor,memberId:undefined},{...actor,memberVersion:0}])assert.throws(()=>verify(issue({...bad,household:'home',kind:'session'},secret,100,1000),secret,'home','session',1001));
});
test('persistent member can choose and save only her own preferences without owner data',()=>{
 const h=home(),id=h.week.offered[0];
 const next=command(h,{type:'preference',id,rating:1},actor,h.revision);
 assert.equal(next.preferences[id].amy,1);assert.equal(next.preferences[id].scott,undefined);
 assert.equal(command(h,{type:'choose',id},actor,h.revision).week.selected[0],id);
 const projection=visible(h,actor);for(const key of ['member','pantry','history','notifications'])assert.equal(projection[key],undefined);
 for(const c of [{type:'finalize'},{type:'settings',settings:{dinners:3}},{type:'revoke'},{type:'next-week',date:'2026-12-07'}])assert.throws(()=>command(h,c,actor,h.revision));
 assert.throws(()=>command({...h,member:{...h.member,enabled:false}},{type:'choose',id},actor,h.revision));
});
