import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../../lib/meals/catalog.ts';
import { validateRecipe } from '../../lib/meals/recipe.ts';
test('starter catalog supplies source-backed meals with distinct identities and safe recipes',()=>{
 assert.equal(catalog.length,12);assert.equal(new Set(catalog.map(r=>r.id)).size,12);
 for(const r of catalog){assert.deepEqual(validateRecipe(r),[],r.id);assert.ok(r.source.url);assert.match(r.source.note,/adaptation/i);}
 for(const p of ['beef','chicken','fish','pork']) assert.equal(catalog.filter(r=>r.protein===p).length,3);
});
test('catalog keeps different meat cuts and canned produce in separate grocery identities',()=>{
 const main=id=>catalog.find(r=>r.id===id).ingredients.find(i=>i.protein);
 assert.notEqual(main('air-fryer-salmon').id,main('tomato-fish').id);
 assert.notEqual(main('pork-chops').id,main('ginger-pork').id);
 assert.notEqual(catalog.find(r=>r.id==='beef-taco-soup').ingredients.find(i=>/tomato/i.test(i.name)).id,catalog.find(r=>r.id==='beef-tacos').ingredients.find(i=>/tomato/i.test(i.name)).id);
});
