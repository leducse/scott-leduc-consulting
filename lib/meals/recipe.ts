import type { Recipe } from './types.ts';

export const normalize = (s: string) => s.normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g, '').toLowerCase();
export const validId = (x: unknown): x is string => typeof x === 'string' && /^[a-z][a-z0-9-]{0,79}$/.test(x) && !['constructor', 'prototype'].includes(x);
export function publicUrl(value: unknown): boolean {
  try {
    const u = new URL(String(value));
    return u.protocol === 'https:' && !u.username && !u.password && !u.port &&
      /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname) && !/(^|\.)(localhost|local|internal|test|invalid)$/i.test(u.hostname);
  } catch { return false; }
}
const object = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const text = (x: unknown, max = 2000): x is string => typeof x === 'string' && x.trim().length > 0 && x.length <= max;
const positive = (x: unknown, max = 100000) => typeof x === 'number' && Number.isFinite(x) && x > 0 && x <= max;
export function validateRecipe(value: unknown): string[] {
  if (!object(value)) return ['Recipe must be an object'];
  const r = value, errors: string[] = [];
  if (!validId(r.id) || !Number.isSafeInteger(r.revision) || Number(r.revision) < 1) errors.push('Stable meal id and positive revision required');
  if (!text(r.title, 120) || !text(r.cuisine, 80)) errors.push('Title and cuisine required');
  if (!['beef', 'chicken', 'fish', 'pork'].includes(String(r.protein))) errors.push('Supported main protein required');
  if (!positive(r.activeMinutes, 180) || !positive(r.dinnerMinutes, 59) || !Number.isInteger(r.servings) || !positive(r.servings, 20)) errors.push('Known active time, dinner under 60 minutes, and servings required');
  if (!Array.isArray(r.ingredients) || !r.ingredients.length || r.ingredients.length > 60) errors.push('Ingredients required (maximum 60)');
  else {
    for (const i of r.ingredients) {
      if (!object(i) || !validId(i.id) || !text(i.name, 150) || !positive(i.quantity) || !['g','ml','each'].includes(String(i.unit)) || !['raw','cooked','dry'].includes(String(i.form))) errors.push('Each ingredient needs an identity, amount, compatible unit and form');
    }
    if (!r.ingredients.some(i => object(i) && i.protein === r.protein && positive(i.quantity))) errors.push('Substantial main protein ingredient required');
  }
  if (!Array.isArray(r.steps) || !r.steps.length || r.steps.length > 30 || r.steps.some(s => !text(s))) errors.push('Cooking instructions required');
  if (!Array.isArray(r.prep) || r.prep.length > 20 || r.prep.some(p => !object(p) || !validId(p.id) || !text(p.text) || !positive(p.activeMinutes, 180) || !positive(p.leadMinutes, 10080))) errors.push('Earlier preparation must include effort and lead time');
  if (Array.isArray(r.prep) && new Set(r.prep.map(p=>object(p)?p.id:undefined)).size!==r.prep.length) errors.push('Earlier preparation task identities must be unique');
  if (r.source !== undefined && (!object(r.source) || !publicUrl(r.source.url) || !text(r.source.publisher, 120) || !text(r.source.note, 500))) errors.push('Safe source URL, publisher and adaptation note required');
  if (r.image !== undefined && (!object(r.image) || !publicUrl(r.image.url) || !text(r.image.credit, 200) || !['owned','licensed','public-domain'].includes(String(r.image.permission)))) errors.push('Image requires reuse permission and credit');
  // Validate all recipe text, including substitutions and preparation notes.
  if (/(mushroom|shiitake|porcini|portobell|cremini|crimini|chanterelle|enoki|maitake|morel|truffle|fungi)/.test(normalize(JSON.stringify(r)))) errors.push('Mushrooms and mushroom products are excluded');
  return [...new Set(errors)];
}
export function assertRecipe(value: unknown): asserts value is Recipe {
  const errors = validateRecipe(value);
  if (errors.length) throw new Error(errors.join('; '));
}
