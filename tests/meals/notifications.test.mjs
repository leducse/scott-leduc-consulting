import test from 'node:test';
import assert from 'node:assert/strict';
import { recipe } from './fixtures.mjs';
import { createHousehold, command, MealError } from '../../lib/meals/state.ts';
import { notices, deliverOnce, runDue } from '../../lib/meals/notifications.ts';
const owner={role:'owner',person:'scott'};
function planned(){let h=createHousehold([recipe({prep:[{id:'marinate',text:'Refrigerate 400 g chicken',activeMinutes:5,leadMinutes:120}]})],'2026-11-30');for(const c of [{type:'settings',settings:{dinners:1,restrictionsConfirmed:true}},{type:'choose',id:'chicken-fajitas'},{type:'finalize'}])h=command(h,c,owner,h.revision);return h;}
function memory(h){return{load:async()=>structuredClone(h),save:async(n,expected)=>{if(h.revision!==expected)throw new MealError('conflict',409);h=structuredClone(n);}};}
test('notices include version, quantities and earlier deadlines, cancel on move and skip',()=>{
 let h=planned();const first=notices(h,'home')[0];assert.match(first.text,/400 g/);assert.match(first.key,/2026-11-30/);
 h=command(h,{type:'move',id:'chicken-fajitas',date:'2026-12-01'},owner,h.revision);assert.notEqual(notices(h,'home')[0].key,first.key);assert.ok(notices(h,'home')[0].due>first.due);
 h=command(h,{type:'outcome',id:'chicken-fajitas',outcome:'skipped',consume:false},owner,h.revision);assert.equal(notices(h,'home').length,0);
});
test('outbound delivery claims once and never retries an uncertain send',async()=>{
 const store=memory(planned()),message={key:'test-message',subject:'Dinner',text:'Synthetic message'};let calls=0;
 await Promise.all([deliverOnce(store,message,async()=>{calls++;}),deliverOnce(store,message,async()=>{calls++;})]);assert.equal(calls,1);assert.equal((await store.load()).notifications[message.key],'sent');
 const failed=memory(planned());await deliverOnce(failed,message,async()=>{throw new Error('timeout');});assert.equal((await failed.load()).notifications[message.key],'uncertain');
 await deliverOnce(failed,message,async()=>{throw new Error('must not retry');});
});
test('worker sends only due current preparation notices and honors acknowledgements',async()=>{
 let h=planned();const time=notices(h,'home')[0].due;const store=memory(h);let calls=0;
 await runDue(store,'home',async()=>{calls++;},new Date(Date.parse(time)-1));assert.equal(calls,0);
 await runDue(store,'home',async()=>{calls++;},new Date(time));assert.equal(calls,1);
 await runDue(store,'home',async()=>{calls++;},new Date(time));assert.equal(calls,1);
 h=command(h,{type:'prep',id:'chicken-fajitas',step:'marinate',state:'done'},owner,h.revision);assert.equal(notices(h,'home').length,0);
});
