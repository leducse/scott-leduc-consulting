import test from 'node:test';
import assert from 'node:assert/strict';
import { validateRecipe } from '../../lib/meals/recipe.ts';

export const recipe = (overrides = {}) => ({
  id: 'chicken-fajitas', revision: 1, title: 'Chicken fajitas', protein: 'chicken',
  cuisine: 'Tex-Mex', activeMinutes: 20, dinnerMinutes: 35, servings: 2,
  ingredients: [{ id: 'chicken', name: 'Chicken breast', quantity: 400, unit: 'g', form: 'raw', protein: 'chicken' }],
  steps: ['Cook chicken to 165°F and serve.'], prep: [], ...overrides,
});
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
