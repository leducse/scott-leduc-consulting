import type { Actor, Household, Lot, Recipe, Settings } from './types.ts';
import { addDays, arrange, candidates, lastProtein, localDate, monday, validDate } from './planner.ts';
import { assertRecipe, validId, validateRecipe } from './recipe.ts';
import { dinnerInstant, ingredientKey, groceries } from './groceries.ts';
export class MealError extends Error {
  status: number;
  constructor(message:string,status=400) { super(message);this.status=status; }
}
function fail(message:string,status=400):never { throw new MealError(message,status); }
export function createHousehold(recipes:Recipe[],week=monday(addDays(localDate(),7))):Household {
  recipes.forEach(assertRecipe);
  const h:Household={revision:0,inviteVersion:0,settings:{weeklyBudget:null,dinners:5,servings:2,dinnerTime:'18:30',allergies:'',restrictionsConfirmed:false},recipes:structuredClone(recipes),preferences:{},history:[],pantry:[],archived:[],prepStatus:{},shopping:{},notifications:{},week:{id:week,version:1,status:'survey',selected:[],rejected:[],offered:[],slots:[]}};
  h.week.offered=candidates(h).slice(0,8).map(r=>r.id);return h;
}
export type Command =
 | {type:'choose'|'reject'|'unchoose';id:string}
 | {type:'refill'|'finalize'|'reopen'|'revoke'}
 | {type:'preference';id:string;rating:-1|0|1}
 | {type:'settings';settings:Partial<Settings>}
 | {type:'outcome';id:string;outcome:'cooked'|'skipped';consume:boolean}
 | {type:'pantry';lot:Lot}
 | {type:'delivery-review';key:string;outcome:'sent'|'not-sent';confirmed:boolean}
 | {type:'history-outcome';id:string;date:string;outcome:'cooked'|'skipped'}
 | {type:'replace';id:string;replacement:string;reviewed:boolean}
 | {type:'move';id:string;date:string}
 | {type:'prep';id:string;step:string;state:'done'|'snoozed'|'blocked';until?:string}
 | {type:'shopping';key:string;store:'wholefoods'|'safeway';pack?:number}
 | {type:'remove-lot';id:string}
 | {type:'next-week';date:string}
 | {type:'publish';recipe:Recipe;reviewed:boolean};
export function command(current:Household,c:Command,actor:Actor,revision:number,today=localDate(),now=new Date()):Household {
  if(revision!==current.revision) fail('This week changed. Reload before saving.',409);
  if(actor.role==='selector' && (actor.week!==current.week.id || actor.inviteVersion!==current.inviteVersion)) fail('Selection link expired or revoked',403);
  if(actor.role==='member'&&(!current.member?.enabled||actor.memberId!==current.member.subject||actor.memberVersion!==current.member.version))fail('Member access changed. Sign in again or ask Scott.',401);
  if(actor.role!=='owner' && !['choose','reject','unchoose','refill','preference'].includes(c.type)) fail('Owner access required',403);
  if(['choose','reject','unchoose','preference','outcome','move','replace','prep','history-outcome','remove-lot'].includes(c.type)&&(!('id' in c)||!validId(c.id)))fail('A valid meal or inventory identity is required');
  const h=structuredClone(current),w=h.week;
  const survey=()=>{if(w.status!=='survey') fail('Reopen the plan before changing choices');};
  const eligible=()=>candidates({...h,week:{...w,selected:[]}});
  switch(c.type) {
    case 'choose':
      survey();if(!w.offered.includes(c.id) || !eligible().some(r=>r.id===c.id)) fail('Choose an eligible offered meal');
      if(w.selected.length>=h.settings.dinners) fail('All dinner slots are filled');
      if(!w.selected.includes(c.id)) w.selected.push(c.id);break;
    case 'unchoose': survey();w.selected=w.selected.filter(id=>id!==c.id);break;
    case 'reject': survey();if(!h.recipes.some(r=>r.id===c.id))fail('Unknown meal');w.selected=w.selected.filter(id=>id!==c.id);if(!w.rejected.includes(c.id)) w.rejected.push(c.id);break;
    case 'refill': survey();w.rejected=[...new Set([...w.rejected,...w.offered.filter(id=>!w.selected.includes(id))])];w.offered=candidates(h).slice(0,8).map(r=>r.id);break;
    case 'preference':
      if(!h.recipes.some(r=>r.id===c.id) || ![-1,0,1].includes(c.rating)) fail('Invalid preference');
      if(c.rating===-1 && w.selected.includes(c.id)) fail('Remove the chosen meal before marking it disliked');
      h.preferences[c.id]={...h.preferences[c.id],[actor.person]:c.rating};break;
    case 'settings': {
      survey();if(!c.settings||typeof c.settings!=='object'||Array.isArray(c.settings)||Object.keys(c.settings).some(k=>!['weeklyBudget','dinners','servings','dinnerTime','allergies','restrictionsConfirmed'].includes(k)))fail('Invalid household settings');const s={...h.settings,...c.settings};
      if(!Number.isInteger(s.dinners)||s.dinners<1||s.dinners>7||!Number.isInteger(s.servings)||s.servings<1||s.servings>12||typeof s.allergies!=='string'||s.allergies.length>1000||typeof s.restrictionsConfirmed!=='boolean') fail('Check dinners, servings and restrictions');
      if(s.weeklyBudget!==undefined && s.weeklyBudget!==null && (!Number.isFinite(s.weeklyBudget)||s.weeklyBudget<0||s.weeklyBudget>5000)) fail('Budget must be a nonnegative amount');
      dinnerInstant(w.id,s.dinnerTime);
      if(w.selected.length>s.dinners) fail('Remove extra chosen meals first');
      h.settings=s;break;
    }
    case 'finalize': {
      survey();if(!h.settings.restrictionsConfirmed) fail('Review household allergies and the ingredients before finalizing');
      if(w.selected.length!==h.settings.dinners) fail('Choose the configured number of dinners');
      const chosen=w.selected.map(id=>eligible().find(r=>r.id===id)??fail('A chosen meal is no longer eligible'));
      const dates=chosen.map((_,i)=>addDays(w.id,i));
      const slots=arrange(chosen,dates,lastProtein(h.history,w.id));
      if(!slots) fail('These choices cannot alternate proteins. Replace one meal.');
      w.slots=slots.map(s=>({...s,servings:h.settings.servings}));w.status='finalized';
      h.history=h.history.filter(x=>!(x.date>=w.id && x.date<=addDays(w.id,6) && x.outcome==='planned'));
      h.history.push(...w.slots.map(s=>({mealId:s.recipe.id,date:s.date,protein:s.recipe.protein,outcome:s.outcome})));break;
    }
    case 'reopen':
      if(w.slots.some(s=>s.outcome!=='planned')) fail('Start a new week after recording meal outcomes');
      w.status='survey';w.version++;w.slots=[];h.shopping={};h.prepStatus={};break;
    case 'outcome': {
      const s=w.slots.find(x=>x.recipe.id===c.id);
      if(!s || w.status!=='finalized' || s.outcome!=='planned' || !['cooked','skipped'].includes(c.outcome) || typeof c.consume!=='boolean') fail('Meal outcome already recorded or invalid');
      if(c.outcome==='cooked' && s.date>today) fail('Cannot record a future dinner as cooked');
      if(c.outcome==='cooked' && c.consume) for(const i of s.recipe.ingredients) {
        let remaining=i.quantity*s.servings/s.recipe.servings;
        for(const l of h.pantry.filter(l=>l.confirmed && l.expires>=s.date && ingredientKey(l)===ingredientKey(i)).sort((a,b)=>a.expires.localeCompare(b.expires))) {
          const used=Math.min(remaining,Math.max(0,l.quantity-l.reserved));l.quantity-=used;remaining-=used;
        }
      }
      if(c.outcome==='cooked'&&!c.consume)for(const l of h.pantry)if(s.recipe.ingredients.some(i=>ingredientKey(i)===ingredientKey(l)))l.confirmed=false;
      s.outcome=c.outcome;const event=h.history.find(x=>x.mealId===s.recipe.id && x.date===s.date);if(event) event.outcome=c.outcome;break;
    }
    case 'pantry': {
      const l=c.lot;
      if(!l || !validId(l.lotId)||!validId(l.id)||typeof l.name!=='string'||!l.name.trim()||l.name.length>150||!Number.isFinite(l.quantity)||l.quantity<=0||l.quantity>100000||!Number.isFinite(l.reserved)||l.reserved<0||l.reserved>l.quantity||!['g','ml','each'].includes(l.unit)||!['raw','dry','cooked'].includes(l.form)||!validDate(l.expires)||typeof l.confirmed!=='boolean'||!['pantry','fridge','freezer'].includes(l.location)) fail('Check inventory amount, form, confirmation and use-by date');
      h.pantry=h.pantry.filter(x=>x.lotId!==l.lotId);h.pantry.push(l);break;
    }
    case 'delivery-review':
      if(h.notifications[c.key]!=='uncertain'||c.confirmed!==true||!['sent','not-sent'].includes(c.outcome))fail('Verify an uncertain send with the recipient or provider before reconciling');
      if(c.outcome==='sent')h.notifications[c.key]='sent';else delete h.notifications[c.key];break;
    case 'history-outcome': {
      const event=h.history.find(x=>x.mealId===c.id&&x.date===c.date);
      if(!event||c.date>=w.id||c.date>today||!['cooked','skipped'].includes(c.outcome))fail('Choose a past household meal');
      if(c.outcome==='cooked'&&event.outcome!=='cooked'){
        const recipe=h.archived.flatMap(week=>week.slots).find(slot=>slot.recipe.id===c.id&&slot.date===c.date)?.recipe;
        for(const lot of h.pantry)if(!recipe||recipe.ingredients.some(i=>ingredientKey(i)===ingredientKey(lot)))lot.confirmed=false;
      }
      event.outcome=c.outcome;
      for(const week of h.archived)for(const slot of week.slots)if(slot.recipe.id===c.id&&slot.date===c.date)slot.outcome=c.outcome;
      break;
    }
    case 'replace': {
      const slot=w.slots.find(s=>s.recipe.id===c.id&&s.outcome==='planned'),replacement=candidates(h).find(r=>r.id===c.replacement);
      if(w.status!=='finalized'||!slot||slot.date<today||!replacement||c.reviewed!==true)fail('Choose and review an eligible replacement for a remaining dinner');
      if(replacement.prep.some(p=>Date.parse(dinnerInstant(slot.date,h.settings.dinnerTime))-p.leadMinutes*60000<now.getTime()))fail('Required earlier preparation no longer fits. Choose a recipe without that task.');
      const previous=lastProtein(h.history,w.id),proteins=w.slots.filter(s=>s.outcome!=='skipped').map(s=>s===slot?replacement.protein:s.recipe.protein);
      if(proteins.some((p,i)=>p===(i?proteins[i-1]:previous)))fail('Replacement repeats the protein on an adjacent cooking night');
      const old=slot.recipe.id;slot.recipe=structuredClone(replacement);w.selected=w.selected.map(id=>id===old?replacement.id:id);w.version++;h.shopping={};
      const event=h.history.find(x=>x.mealId===old&&x.date===slot.date);if(event)event.outcome='skipped';
      h.history.push({mealId:replacement.id,date:slot.date,protein:replacement.protein,outcome:'planned'});break;
    }
    case 'move': {
      const slot=w.slots.find(s=>s.recipe.id===c.id);
      if(w.status!=='finalized'||!slot||slot.outcome!=='planned'||!validDate(c.date)||c.date<w.id||c.date>addDays(w.id,6)||c.date<today||w.slots.some(s=>s.date===c.date && s!==slot)) fail('Choose an unused future date in this week');
      const old=slot.date;slot.date=c.date;w.slots.sort((a,b)=>a.date.localeCompare(b.date));
      const proteins=w.slots.filter(s=>s.outcome!=='skipped').map(s=>s.recipe.protein),previous=lastProtein(h.history,w.id);
      if(proteins.some((p,i)=>p===(i?proteins[i-1]:previous))) fail('This move repeats the main protein on adjacent cooking nights');
      const event=h.history.find(x=>x.mealId===c.id&&x.date===old);if(event)event.date=c.date;w.version++;break;
    }
    case 'prep': {
      const slot=w.slots.find(s=>s.recipe.id===c.id&&s.outcome==='planned');
      if(!slot?.recipe.prep.some(p=>p.id===c.step)||!['done','snoozed','blocked'].includes(c.state)) fail('Invalid preparation task');
      if(c.state==='snoozed'&&(!c.until||!Number.isFinite(Date.parse(c.until))||Date.parse(c.until)<=now.getTime()||Date.parse(c.until)>=Date.parse(dinnerInstant(slot.date,h.settings.dinnerTime)))) fail('Snooze until a future time before dinner');
      h.prepStatus[c.id+':'+c.step]={state:c.state,...(c.state==='snoozed'?{until:new Date(c.until!).toISOString()}:{})};break;
    }
    case 'shopping':
      if(w.status!=='finalized' || !groceries(w.slots,h.pantry).some(r=>r.key===c.key) || !['wholefoods','safeway'].includes(c.store) || (c.pack!==undefined && (!Number.isFinite(c.pack) || c.pack<=0 || c.pack>100000))) fail('Check item, store and package size');
      h.shopping[c.key]={store:c.store,...(c.pack===undefined?{}:{pack:c.pack})};break;
    case 'remove-lot': h.pantry=h.pantry.filter(x=>x.lotId!==c.id);break;
    case 'publish': {
      const errors=validateRecipe(c.recipe);if(errors.length)fail('Recipe review required: '+errors.join('; '));if(c.reviewed!==true) fail('Review all recipe ingredients, amounts, time and restrictions');
      const old=h.recipes.find(r=>r.id===c.recipe.id);
      if(old && c.recipe.revision!==old.revision+1) fail('Recipe revisions must increase by one');
      if(!old && c.recipe.revision!==1) fail('New recipes start at revision one');
      h.recipes=h.recipes.filter(r=>r.id!==c.recipe.id);h.recipes.push(c.recipe);w.offered=candidates(h).slice(0,8).map(r=>r.id);break;
    }
    case 'revoke':h.inviteVersion++;break;
    case 'next-week':
      if(!validDate(c.date)||monday(c.date)!==c.date||c.date<=w.id) fail('Choose a later Monday');
      if(w.slots.length)h.archived.push(structuredClone(w));
      h.shopping={};h.prepStatus={};h.week={id:c.date,version:1,status:'survey',selected:[],rejected:[],offered:[],slots:[]};h.inviteVersion++;h.week.offered=candidates(h).slice(0,8).map(r=>r.id);break;
    default:fail('Unknown command');
  }
  if(h.recipes.length>150||h.pantry.length>200||h.history.length>1000) fail('Household capacity reached. Export and archive before continuing.');
  h.revision++;return h;
}
