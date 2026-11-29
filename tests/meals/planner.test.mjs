import test from 'node:test';
import assert from 'node:assert/strict';
import { recipe } from './fixtures.mjs';
import { monday, addDays, localDate, candidates, arrange } from '../../lib/meals/planner.ts';
const fish = recipe({id:'fish',protein:'fish',ingredients:[{id:'fish',name:'Salmon',quantity:400,unit:'g',form:'raw',protein:'fish'}]});
const input = (overrides={}) => ({recipes:[recipe(),fish],preferences:{},history:[],pantry:[],week:{id:'2026-11-30',selected:[],rejected:[],offered:[]},...overrides});
test('planner treats a dislike as veto and rejection as temporary',()=>{
 assert.deepEqual(candidates(input({preferences:{fish:{amy:-1,scott:1}}})).map(r=>r.id),['chicken-fajitas']);
 assert.deepEqual(candidates(input({week:{id:'2026-11-30',selected:['fish'],rejected:['chicken-fajitas']}})),[]);
 assert.equal(candidates(input()).length,2);
});
test('planner blocks canonical repeats and unresolved plans only from the prior NY week',()=>{
 const history=[{mealId:'fish',date:'2026-11-29',protein:'fish',outcome:'cooked'}];
 assert.deepEqual(candidates(input({history,recipes:[{...fish,title:'Renamed',revision:2}]})),[]);
 assert.equal(candidates(input({history:[{...history[0],outcome:'skipped'}]})).length,2);
 assert.equal(candidates(input({history:[{...history[0],date:'2026-11-22'}]})).length,2);
 assert.equal(candidates(input({history:[{...history[0],outcome:'planned'}]})).length,1);
});
test('arrangement preserves every choice and varies proteins across week boundaries',()=>{
 assert.deepEqual(arrange([recipe(),fish],['2026-11-30','2026-12-01'],'chicken').map(s=>s.recipe.id),['fish','chicken-fajitas']);
 assert.equal(arrange([recipe(),recipe({id:'another'})],['2026-11-30','2026-12-01']),null);
});
test('calendar invariants hold through DST, leap days and NY midnight',()=>{
 assert.equal(localDate(new Date('2026-11-30T03:30:00Z')),'2026-11-29');
 for(let i=0;i<800;i++) {
  const d=addDays('2024-01-01',i),m=monday(d);
  assert.ok(m<=d && addDays(m,7)>d);
  assert.equal(new Date(m+'T12:00:00Z').getUTCDay(),1);
 }
 assert.throws(()=>monday('2026-02-30'));
});
