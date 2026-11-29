import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRecipe } from '../../lib/meals/recipe.ts';

import { recipe } from './fixtures.mjs';
test('recipe accepts a complete meal and rejects hidden mushrooms', () => {
  assert.deepEqual(validateRecipe(recipe()), []);
  for (const name of ['Mushroom stock', 'shiitake powder', 'porcini sauce', 'ｍｕｓｈｒｏｏｍ', 'mush\u200broom']) {
    assert.ok(validateRecipe(recipe({ title: name })).some(x => /mushroom/i.test(x)));
  }
});
test('recipe enforces protein and strict dinner time independently of earlier prep', () => {
  assert.ok(validateRecipe(recipe({ protein: 'tofu' })).length);
  assert.ok(validateRecipe(recipe({ dinnerMinutes: 60 })).length);
  assert.ok(validateRecipe(recipe({ dinnerMinutes: null })).length);
  assert.ok(validateRecipe(recipe({ ingredients: [] })).length);
  assert.deepEqual(validateRecipe(recipe({ prep: [{ id: 'marinate', text: 'Marinate in refrigerator', activeMinutes: 5, leadMinutes: 120 }] })), []);
});
test('recipe rejects unknown amounts, unsafe URLs and unlicensed images', () => {
  assert.ok(validateRecipe(recipe({ ingredients: [{ id:'x', name:'Chicken', quantity:0, unit:'g', form:'raw' }] })).length);
  assert.ok(validateRecipe(recipe({ source: { url:'javascript:alert(1)', publisher:'Example', note:'Adapted' } })).length);
  assert.ok(validateRecipe(recipe({ image: { url:'https://example.org/photo.jpg', credit:'Author' } })).length);
});
test('recipe rejects duplicate preparation task identities',()=>{
 const p={id:'marinate',text:'Refrigerate chicken',activeMinutes:5,leadMinutes:120};assert.ok(validateRecipe(recipe({prep:[p,{...p,text:'Second independent task'}]})).length);
});
