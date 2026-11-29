import test from 'node:test';
import assert from 'node:assert/strict';
import { recipe } from './fixtures.mjs';
import { groceries, dinnerInstant, preparation } from '../../lib/meals/groceries.ts';
const slot=(q,date='2026-11-30')=>({date,recipe:recipe({ingredients:[{id:'chicken',name:'Chicken',quantity:q,unit:'g',form:'raw',protein:'chicken'}]}),servings:2,outcome:'planned'});
const lot=(overrides={})=>({lotId:'lot',id:'chicken',name:'Chicken',quantity:200,unit:'g',form:'raw',reserved:0,confirmed:true,expires:'2026-12-03',location:'fridge',...overrides});
test('grocery calculation separates demand, usable stock, packages and projected excess',()=>{
 const [r]=groceries([slot(400),slot(500,'2026-12-01')],[lot()],{'chicken:g:raw':500});
 assert.deepEqual([r.demand,r.stock,r.need,r.packs,r.purchase,r.excess],[900,200,700,2,1000,300]);
});
test('grocery stock is confirmed, unreserved, compatible and usable on the meal date',()=>{
 for(const l of [lot({confirmed:false}),lot({expires:'2026-11-29'}),lot({reserved:200}),lot({form:'cooked'}),lot({unit:'each'})]) assert.equal(groceries([slot(400)],[l])[0].need,400);
 assert.equal(groceries([{...slot(400),outcome:'skipped'}],[lot()]).length,0);
 assert.equal(groceries([slot(400)],[lot({quantity:1000,reserved:100})])[0].need,0);
});
test('package coverage and nonnegative stock invariants hold for generated quantities',()=>{
 for(let q=1;q<1000;q+=7) {
  const [r]=groceries([slot(q)],[lot()],{'chicken:g:raw':125});
  assert.ok(r.need>=0 && r.purchase>=r.need && r.excess>=0 && r.excess<125);
 }
 assert.throws(()=>groceries([slot(400)],[],{'chicken:g:raw':0}));
});
test('preparation deadlines preserve New York wall time across DST and reject impossible time',()=>{
 assert.equal(dinnerInstant('2026-03-08','18:30'),'2026-03-08T22:30:00.000Z');
 assert.equal(dinnerInstant('2026-11-01','18:30'),'2026-11-01T23:30:00.000Z');
 assert.throws(()=>dinnerInstant('2026-03-08','02:30'));
 const s=slot(400);s.recipe.prep=[{id:'marinate',text:'Refrigerate marinade',activeMinutes:5,leadMinutes:120}];
 assert.equal(preparation([s],'18:30')[0].due,'2026-11-30T21:30:00.000Z');
});
test('cooking and preparation quantities scale from the same recipe revision as groceries',async()=>{
 const { scaledRecipe }=await import('../../lib/meals/groceries.ts');
 const r=recipe({prep:[{id:'marinate',text:'Refrigerate 400 g chicken',activeMinutes:5,leadMinutes:120}]});
 const scaled=scaledRecipe(r,4);assert.equal(scaled.ingredients[0].quantity,800);
 assert.match(scaled.prep[0].text,/800 g/);assert.equal(r.ingredients[0].quantity,400);
});
test('instruction scaling treats fractions and mixed numbers as complete quantities',async()=>{
 const { scaledRecipe }=await import('../../lib/meals/groceries.ts');
 const r=recipe({steps:['Add 1/2 g salt and 1 1/2 ml oil. Heat to 165°F.']});assert.equal(scaledRecipe(r,4).steps[0],'Add 1 g salt and 3 ml oil. Heat to 165°F.');
});
