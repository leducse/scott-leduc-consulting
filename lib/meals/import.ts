import { MealError } from './state.ts';
import { publicUrl } from './recipe.ts';
const ALLOWED=new Set(['www.budgetbytes.com','www.canada.ca','www.myplate.gov']);
function sourceUrl(value:string) {
  if(!publicUrl(value) || !ALLOWED.has(new URL(value).hostname)) throw new MealError('Use a Budget Bytes, Health Canada or MyPlate HTTPS recipe link, or enter the recipe manually');
  return new URL(value);
}
export async function fetchRecipePage(url:string,fetcher:typeof fetch=fetch):Promise<string> {
  let current=sourceUrl(url);
  for(let i=0;i<4;i++) {
    const r=await fetcher(current,{redirect:'manual',signal:AbortSignal.timeout(8000),headers:{accept:'text/html'}});
    if([301,302,303,307,308].includes(r.status)) {await r.body?.cancel();current=sourceUrl(new URL(r.headers.get('location')??'',current).href);continue;}
    if(!r.ok) throw new MealError('The recipe page could not be loaded. Paste its JSON-LD or enter it manually.',422);
    const reader=r.body?.getReader(),chunks:Uint8Array[]=[];let size=0;
    if(reader)try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2000000)throw new MealError('Recipe page is too large',413);chunks.push(value);}}finally{await reader.cancel().catch(()=>{});}
    return Buffer.concat(chunks).toString();
  }
  throw new MealError('Too many recipe redirects',422);
}
export function recipeDraft(html:string,url:string) {
  if(!publicUrl(url) || html.length>2000000) throw new MealError('A safe source link and a smaller recipe page are required');
  const scripts=[...html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);
  // Also accept pasted JSON-LD itself. Never execute markup or fetch its image URLs.
  const roots=scripts.length?scripts:[html];let nodes=0;
  const find=(x:unknown,depth=0):Record<string,unknown>|undefined=>{
    if(++nodes>1000 || depth>10) throw new MealError('Recipe data is too deeply nested');
    if(!x || typeof x!=='object')return;
    if(Array.isArray(x)) {for(const child of x){const found=find(child,depth+1);if(found)return found;}return;}
    const o=x as Record<string,unknown>,type=o['@type'];
    if(type==='Recipe'||(Array.isArray(type)&&type.includes('Recipe')))return o;
    if(o['@graph'])return find(o['@graph'],depth+1);
  };
  let data:Record<string,unknown>|undefined;
  try{for(const root of roots){data=find(JSON.parse(root));if(data)break;}}catch(e){if(e instanceof MealError)throw e;throw new MealError('Invalid JSON-LD. Enter the recipe manually.');}
  if(!data)throw new MealError('No structured recipe found. Enter the recipe manually.');
  const lines=Array.isArray(data.recipeIngredient)?data.recipeIngredient.filter((x):x is string=>typeof x==='string').slice(0,60):[];
  const steps=(x:unknown):string[]=>typeof x==='string'?[x]:Array.isArray(x)?x.flatMap(steps):x&&typeof x==='object'?steps((x as {text?:unknown;itemListElement?:unknown}).text??(x as {itemListElement?:unknown}).itemListElement):[];
  return {recipe:{id:'review-required',revision:1,title:String(data.name??'').slice(0,120),cuisine:'',ingredients:lines.map((name,i)=>({id:`ingredient-${i+1}`,name})),steps:steps(data.recipeInstructions).slice(0,30),prep:[],source:{url,publisher:new URL(url).hostname,note:'Household adaptation; imported draft requires ingredient, quantity, timing and earlier-preparation review.'}},
    originalIngredients:lines,issues:['Confirm main protein and tag its ingredient.','Enter normalized ingredient identities, measured quantities, units and forms.','Confirm servings, total active time, dinner-session time and earlier preparation.','Review household restrictions and product labels; imported totalTime does not establish dinner time.']};
}
