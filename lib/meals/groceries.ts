import type { Ingredient, Lot, Recipe, Slot } from './types.ts';
import { assertRecipe } from './recipe.ts';
import { validDate } from './planner.ts';
export const ingredientKey = (i: Ingredient) => `${i.id}:${i.unit}:${i.form}`;
export type Grocery = { key:string; name:string; unit:string; demand:number; stock:number; need:number; packs?:number; purchase?:number; excess?:number };
export function groceries(slots: Slot[], inventory: Lot[], packages: Record<string,number> = {}): Grocery[] {
  const lots=structuredClone(inventory).sort((a,b)=>a.expires.localeCompare(b.expires));
  const rows=new Map<string,Grocery>();
  for (const s of [...slots].sort((a,b)=>a.date.localeCompare(b.date))) {
    if (s.outcome!=='planned') continue;
    assertRecipe(s.recipe);
    for (const i of s.recipe.ingredients) {
      const key=ingredientKey(i), q=i.quantity*s.servings/s.recipe.servings;
      const row=rows.get(key)??{key,name:i.name,unit:i.unit,demand:0,stock:0,need:0};
      let remaining=q; row.demand+=q;
      for (const l of lots) {
        if (ingredientKey(l)!==key || !l.confirmed || !validDate(l.expires) || l.expires<s.date) continue;
        const used=Math.min(remaining,Math.max(0,l.quantity-l.reserved));
        remaining-=used;l.quantity-=used;row.stock+=used;
      }
      row.need+=remaining;rows.set(key,row);
    }
  }
  for (const r of rows.values()) {
    const pack=packages[r.key];
    if (pack!==undefined) {
      if (!Number.isFinite(pack) || pack<=0) throw new Error('Package quantity must be known and positive');
      r.packs=Math.ceil(r.need/pack);r.purchase=r.packs*pack;r.excess=r.purchase-r.need;
    }
  }
  return [...rows.values()].sort((a,b)=>a.name.localeCompare(b.name));
}
export function dinnerInstant(date:string,time:string):string {
  if (!validDate(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Error('Invalid dinner date or time');
  const target=`${date}T${time}`;
  const format=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const matches=[4,5].map(h=>new Date(Date.parse(target+':00Z')+h*3600000)).filter(d=>format.format(d).replace(' ','T')===target);
  if(matches.length!==1) throw new Error('Dinner time is missing or ambiguous at a daylight-saving transition');
  return matches[0].toISOString();
}
export function scaledRecipe(recipe:Recipe,servings:number):Recipe {
  const ratio=servings/recipe.servings;
  const quantities=(text:string)=>text.replace(/(?<![\d./])(\d+(?:\s+\d+\/\d+|\/\d+|\.\d+)?)\s*(g|ml|each)\b/g,(original,n:string,unit:string)=>{
    const amount=n.split(/\s+/).reduce((sum,part)=>{const [a,b]=part.split('/').map(Number);return sum+(b===undefined?a:a/b);},0);
    return Number.isFinite(amount)?`${Number((amount*ratio).toFixed(6))} ${unit}`:original;
  });
  return {...recipe,servings,ingredients:recipe.ingredients.map(i=>({...i,quantity:i.quantity*ratio})),steps:recipe.steps.map(quantities),prep:recipe.prep.map(p=>({...p,text:quantities(p.text)}))};
}
export function preparation(slots:Slot[],time:string) {
  return slots.filter(s=>s.outcome==='planned').flatMap(s=>scaledRecipe(s.recipe,s.servings).prep.map(p=>({
    mealId:s.recipe.id,step:p.id,text:p.text,activeMinutes:p.activeMinutes,date:s.date,
    due:new Date(Date.parse(dinnerInstant(s.date,time))-p.leadMinutes*60000).toISOString(),
  })));
}
export const STORES = {
  wholefoods:{name:'Whole Foods',address:'143 Maple Ave E, Vienna, VA 22180',url:'https://www.wholefoodsmarket.com/stores/vienna'},
  safeway:{name:'Safeway',address:'3043 Nutley St, Fairfax, VA 22031',url:'https://local.safeway.com/safeway/va/fairfax/3043-nutley-st.html'},
};
