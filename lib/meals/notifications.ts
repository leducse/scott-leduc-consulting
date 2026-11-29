import type { Household } from './types.ts';
import type { Store } from './store.ts';
import { MealError } from './state.ts';
import { addDays, localDate } from './planner.ts';
import { dinnerInstant, preparation } from './groceries.ts';
export type Message={key:string;subject:string;text:string};
export type Deliver=(message:Message)=>Promise<void>;
export function notices(h:Household,household:string) {
  if(h.week.status!=='finalized')return [];
  return preparation(h.week.slots,h.settings.dinnerTime).flatMap(p=>{
    const status=h.prepStatus?.[p.mealId+':'+p.step];if(status?.state==='done'||status?.state==='blocked')return [];
    const slot=h.week.slots.find(s=>s.recipe.id===p.mealId)!;
    const text=`${p.text}\n${p.activeMinutes} active minutes. Dinner ${p.date} ${h.settings.dinnerTime} Eastern.\n`+slot.recipe.ingredients.map(i=>`${i.quantity*slot.servings/slot.recipe.servings} ${i.unit} ${i.name}`).join(', ');
    const key=`${household}:${h.week.id}:${h.week.version}:${p.date}:${p.mealId}:${p.step}`;
    const due=status?.state==='snoozed'?status.until!:p.due;
    const notices=[{key:key+':due'+(status?.state==='snoozed'?':snooze:'+due:''),subject:`Dinner preparation: ${slot.recipe.title}`,text,due,expires:dinnerInstant(p.date,h.settings.dinnerTime)}];
    const prep=slot.recipe.prep.find(x=>x.id===p.step)!;
    if(prep.leadMinutes>=720&&!status)notices.unshift({key:key+':evening-before',subject:`Plan ahead: ${slot.recipe.title}`,text,due:dinnerInstant(addDays(localDate(new Date(p.due)),-1),'20:00'),expires:p.due});
    return notices;
  });
}
async function record(store:Store,key:string,state:'sent'|'uncertain') {
  for(let i=0;i<3;i++) {
    const h=await store.load();if(!h)throw new MealError('Household unavailable',503);
    try{await store.save({...h,revision:h.revision+1,notifications:{...h.notifications,[key]:state}},h.revision);return;}
    catch(e){if(!(e instanceof MealError)||e.status!==409)throw e;}
  }
  throw new MealError('Delivery status needs reconciliation',503);
}
export async function deliverOnce(store:Store,message:Message,deliver:Deliver,eligible:(h:Household)=>boolean=()=>true) {
  const h=await store.load();if(!h)throw new MealError('Household unavailable',503);
  if(!eligible(h))return 'obsolete';
  if(h.notifications[message.key])return 'already-processed';
  if(Object.keys(h.notifications).length>=1000)throw new MealError('Archive delivery history before sending more messages',413);
  try{await store.save({...h,revision:h.revision+1,notifications:{...h.notifications,[message.key]:'claimed'}},h.revision);}
  catch(e){if(e instanceof MealError&&e.status===409)return 'conflict';throw e;}
  try{await deliver(message);}catch{await record(store,message.key,'uncertain');return 'uncertain';}
  await record(store,message.key,'sent');return 'sent';
}
export async function runDue(store:Store,household:string,deliver:Deliver,now=new Date()) {
  const h=await store.load();if(!h)return [];
  const due=notices(h,household).filter(n=>n.due<=now.toISOString()&&n.expires>now.toISOString());
  const results=[];
  for(const n of due){const fresh=await store.load();if(!fresh||!notices(fresh,household).some(x=>x.key===n.key&&x.due<=now.toISOString()))continue;results.push(await deliverOnce(store,n,deliver,current=>notices(current,household).some(x=>x.key===n.key&&x.due<=now.toISOString()&&x.expires>now.toISOString())));}
  return results;
}
