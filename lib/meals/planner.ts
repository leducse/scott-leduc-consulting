import type { History, Lot, Preferences, Protein, Recipe, Slot } from './types.ts';
import { validateRecipe } from './recipe.ts';
export function localDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone:'America/New_York', year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(now);
  return ['year','month','day'].map(k => parts.find(p => p.type === k)!.value).join('-');
}
export function validDate(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date+'T12:00:00Z').toISOString().slice(0,10) === date;
}
export function addDays(date: string, n: number): string {
  if (!validDate(date)) throw new Error('Invalid calendar date');
  return new Date(Date.parse(date+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
}
export function monday(date = localDate()): string {
  if (!validDate(date)) throw new Error('Invalid calendar date');
  return addDays(date,-((new Date(date+'T12:00:00Z').getUTCDay()+6)%7));
}
type Input = { recipes: Recipe[]; preferences: Preferences; history: History[]; pantry: Lot[]; week: {id:string;selected:string[];rejected:string[]} };
export function candidates(h: Input): Recipe[] {
  const start=monday(h.week.id), previous=addDays(start,-7);
  const blocked=new Set([...h.week.selected,...h.week.rejected,...h.history.filter(x=>x.date>=previous && x.date<start && x.outcome!=='skipped').map(x=>x.mealId)]);
  const score=(r:Recipe) => Object.values(h.preferences[r.id]??{}).reduce<number>((a,b)=>a+b,0)*100-r.activeMinutes+
    r.ingredients.filter(i=>h.pantry.some(l=>l.id===i.id && l.unit===i.unit && l.form===i.form && l.confirmed && l.expires>=start && l.quantity>l.reserved)).length;
  return h.recipes.filter(r=>!validateRecipe(r).length && !blocked.has(r.id) && !Object.values(h.preferences[r.id]??{}).includes(-1))
    .sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
}
export function arrange(recipes: Recipe[], dates: string[], previous?: Protein): Slot[] | null {
  if (recipes.length!==dates.length || new Set(recipes.map(r=>r.id)).size!==recipes.length) return null;
  const search=(rest:Recipe[], slots:Slot[], last?:Protein):Slot[]|null => {
    if (!rest.length) return slots;
    for (let i=0;i<rest.length;i++) {
      const r=rest[i];
      if (r.protein===last) continue;
      const result=search(rest.filter((_,j)=>i!==j),[...slots,{date:dates[slots.length],recipe:structuredClone(r),servings:r.servings,outcome:'planned'}],r.protein);
      if (result) return result;
    }
    return null;
  };
  return search(recipes,[],previous);
}
export const lastProtein = (history:History[], before:string) => history.filter(x=>x.date<before && x.outcome!=='skipped').sort((a,b)=>b.date.localeCompare(a.date))[0]?.protein;
