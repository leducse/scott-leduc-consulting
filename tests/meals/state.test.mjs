import test from 'node:test';
import assert from 'node:assert/strict';
import { recipe } from './fixtures.mjs';
import { createHousehold, command } from '../../lib/meals/state.ts';
const owner={person:'scott',role:'owner'},selector={person:'amy',role:'selector',week:'2026-11-30',inviteVersion:0};
const recipes=[recipe(),recipe({id:'fish',protein:'fish',ingredients:[{id:'fish',name:'Salmon',quantity:400,unit:'g',form:'raw',protein:'fish'}]})];
const initial=()=>createHousehold(recipes,'2026-11-30');
const run=(h,c,a=owner)=>command(h,c,a,h.revision,'2026-12-02');
test('household preserves accepted choices on refill and keeps ratings separate',()=>{
 let h=initial();h=run(h,{type:'choose',id:'fish'},selector);h=run(h,{type:'refill'},selector);
 assert.deepEqual(h.week.selected,['fish']);assert.deepEqual(h.preferences,{});
 assert.equal(h.week.offered.includes('fish'),false);
 assert.throws(()=>run(h,{type:'settings',settings:{dinners:2}},selector));
 assert.throws(()=>command(h,{type:'refill'},owner,0));
});
test('finalization freezes recipe revisions and requires reviewed restrictions and compatible choices',()=>{
 let h=initial();h=run(h,{type:'settings',settings:{dinners:2,restrictionsConfirmed:true}});
 h=run(h,{type:'choose',id:'fish'});h=run(h,{type:'choose',id:'chicken-fajitas'});
 h=run(h,{type:'finalize'});assert.equal(h.week.status,'finalized');
 h.recipes[0].title='Changed catalog';assert.equal(h.week.slots.find(s=>s.recipe.id==='chicken-fajitas').recipe.title,'Chicken fajitas');
 assert.equal(h.history.every(x=>x.outcome==='planned'),true);
 assert.throws(()=>run(h,{type:'choose',id:'fish'}));
 h=run(h,{type:'outcome',id:'fish',outcome:'cooked',consume:false});
 assert.equal(h.history.find(x=>x.mealId==='fish').outcome,'cooked');
 assert.throws(()=>run(h,{type:'outcome',id:'fish',outcome:'cooked',consume:true}));
});
test('household rejects invalid settings, unreviewed finalization and revoked selectors',()=>{
 const h=initial();assert.throws(()=>run(h,{type:'settings',settings:{dinners:99}}));
 assert.throws(()=>run(h,{type:'finalize'}));
 assert.throws(()=>run({...h,inviteVersion:1},{type:'refill'},selector));
 assert.throws(()=>run(h,{type:'publish',recipe:recipe({revision:2})}));
 assert.throws(()=>run(h,{type:'next-week',date:'2026-11-30'}));
});
test('shopping review is owner-only and pantry consumption requires explicit confirmation',()=>{
 let h=initial();h=run(h,{type:'settings',settings:{dinners:1,restrictionsConfirmed:true}});h=run(h,{type:'choose',id:'chicken-fajitas'});h=run(h,{type:'finalize'});
 h=run(h,{type:'shopping',key:'chicken:g:raw',store:'safeway',pack:500});assert.equal(h.shopping['chicken:g:raw'].pack,500);
 assert.throws(()=>run(h,{type:'shopping',key:'chicken:g:raw',store:'other',pack:0}));
 const lot={lotId:'lot',id:'chicken',name:'Chicken',quantity:500,unit:'g',form:'raw',reserved:0,confirmed:true,expires:'2026-12-01',location:'fridge'};
 h=run(h,{type:'pantry',lot});h=run(h,{type:'outcome',id:'chicken-fajitas',outcome:'cooked',consume:true});assert.equal(h.pantry[0].quantity,100);
});
