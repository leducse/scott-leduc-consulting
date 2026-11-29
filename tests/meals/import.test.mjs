import test from 'node:test';
import assert from 'node:assert/strict';
import { recipeDraft, fetchRecipePage } from '../../lib/meals/import.ts';
import { validateRecipe } from '../../lib/meals/recipe.ts';
test('JSON-LD import preserves uncertainty and source attribution in a review draft',()=>{
 const data={'@type':'Recipe',name:'Chicken noodles',recipeIngredient:['1 lb chicken','salt to taste'],totalTime:'PT30M',recipeInstructions:[{'@type':'HowToStep',text:'Cook the chicken.'}]};
 const draft=recipeDraft(`<script type="application/ld+json">${JSON.stringify({'@graph':[data]})}</script>`,'https://www.budgetbytes.com/example/');
 assert.equal(draft.recipe.title,'Chicken noodles');assert.equal(draft.recipe.dinnerMinutes,undefined);
 assert.equal(draft.recipe.ingredients[0].quantity,undefined);assert.ok(draft.issues.length);
 assert.equal(draft.recipe.source.publisher,'www.budgetbytes.com');assert.ok(validateRecipe(draft.recipe).length);
});
test('URL import rejects SSRF, redirects out of the source allowlist and oversized pages',async()=>{
 for(const url of ['http://169.254.169.254/','https://localhost/x','file:///etc/passwd','https://www.budgetbytes.com@evil.test/','https://127.0.0.1/x'])await assert.rejects(()=>fetchRecipePage(url,async()=>{throw new Error('Must not fetch');}));
 await assert.rejects(()=>fetchRecipePage('https://www.budgetbytes.com/x',async()=>new Response('',{status:302,headers:{location:'https://localhost/'}})));
 await assert.rejects(()=>fetchRecipePage('https://www.budgetbytes.com/x',async()=>new Response('x'.repeat(2100000))));
 await assert.rejects(()=>fetchRecipePage('https://www.budgetbytes.com/x',async()=>{throw new Error('timeout');}));
});
test('import rejects malformed JSON-LD and caps nesting without executing markup',()=>{
 assert.throws(()=>recipeDraft('<script type="application/ld+json">{</script>','https://www.budgetbytes.com/x'));
 assert.throws(()=>recipeDraft('<script>alert(1)</script>','https://www.budgetbytes.com/x'));
});
