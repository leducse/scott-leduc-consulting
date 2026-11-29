'use client';
import { useCallback, useEffect, useState } from 'react';
import { Check, ChefHat, Clock, Leaf, LockKeyhole } from 'lucide-react';
import type { Actor, Household, Recipe } from '@/lib/meals/types';
import type { Command } from '@/lib/meals/state';
import { PlanPanel, ShoppingPanel, PantryPanel, HistoryPanel } from './PlanViews';
import { SettingsPanel } from './SettingsPanel';
import { SharingPanel } from './SharingPanel';
import { scaledRecipe } from '@/lib/meals/groceries';
import './meals.css';
export type View={state:Household;actor:Actor;csrf:string;capabilities?:{email:boolean}};
export type Act=(command:Command)=>Promise<boolean>;
export function RecipeDetails({recipe,servings=recipe.servings}:{recipe:Recipe;servings?:number}){
 const r=scaledRecipe(recipe,servings);
 return <details className="recipe-details"><summary>Recipe & ingredients</summary>
  <p>Quantities for {servings} servings. {servings!==recipe.servings&&`Instructions originated at ${recipe.servings} servings; review any count-based quantities, pan capacity and timing.`}</p><p>{r.ingredients.map(i=>`${i.quantity} ${i.unit} ${i.name}`).join(' · ')}</p>
  {r.prep.map(p=><p className="notice" key={p.id}>Earlier prep: {p.text} ({p.activeMinutes} min active)</p>)}
  <ol>{r.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>
  {r.source?<p><a href={r.source.url} target="_blank" rel="noreferrer">Source: {r.source.publisher}</a><br/>{r.source.note}</p>:<p>Household original recipe</p>}
  <small>Recipe revision {r.revision}. Check product labels and household restrictions. <a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" target="_blank" rel="noreferrer">Cooking temperature guidance</a></small>
 </details>;
}
export default function MealApp(){
 const [tab,setTab]=useState('survey');
 const [view,setView]=useState<View|null>(null),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[key,setKey]=useState('');
 const load=useCallback(async()=>{const r=await fetch('/api/meals',{cache:'no-store'});const data=await r.json();if(r.ok){setView(data);setError('');}else {setView(null);if(r.status!==401)setError(data.error);}setLoading(false);},[]);
 useEffect(()=>{let alive=true;void(async()=>{
  const invite=new URLSearchParams(location.hash.slice(1)).get('invite');
  if(invite){history.replaceState(null,'',location.pathname);const r=await fetch('/api/meals/session',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({invite})});if(!r.ok && alive)setError((await r.json()).error);}
  if(alive)await load();
 })().catch(()=>{if(alive){setError('Unable to connect to your kitchen. Try reloading.');setLoading(false);}});return()=>{alive=false;};},[load]);
 const login=async(e:React.FormEvent)=>{e.preventDefault();setBusy(true);setError('');try{const r=await fetch('/api/meals/session',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ownerKey:key})});setKey('');if(!r.ok)throw new Error((await r.json()).error);await load();}catch(e){setError((e as Error).message);}finally{setBusy(false);}};
 const act:Act=async(command)=>{if(!view)return false;setBusy(true);setError('');try{const r=await fetch('/api/meals',{method:'POST',headers:{'content-type':'application/json','x-meals-csrf':view.csrf},body:JSON.stringify({revision:view.state.revision,command})});const data=await r.json();if(!r.ok){if(r.status===409)await load();throw new Error(data.error);}setView(data);return true;}catch(e){setError((e as Error).message);return false;}finally{setBusy(false);}};
 if(loading)return <div className="meal-app"><div className="kitchen-loading">Opening your kitchen…</div></div>;
 if(!view)return <div className="meal-app"><div className="kitchen-login"><ChefHat size={38}/><span className="eyebrow">OUR KITCHEN</span><h1>A little less<br/>dinner planning.</h1><p>A private space to choose the week’s meals, shop once, and cook together.</p>{error&&<p role="alert" className="error">{error}</p>}<form onSubmit={login}><label>Owner access key<input type="password" autoComplete="current-password" value={key} onChange={e=>setKey(e.target.value)} required/></label><button disabled={busy}>Open kitchen</button></form><p className="muted"><LockKeyhole size={15}/> Choosing meals? Open the selection link Scott shared with you.</p></div></div>;
 const h=view.state,w=h.week,chosen=w.selected.map(id=>h.recipes.find(r=>r.id===id)).filter((r):r is Recipe=>!!r);
 const options=h.recipes.filter(r=>w.offered.includes(r.id)&&!w.selected.includes(r.id)&&!w.rejected.includes(r.id)&&!Object.values(h.preferences[r.id]??{}).includes(-1));
 return <div className="meal-app"><div className="kitchen-wrap" aria-busy={busy}>
  <header className="kitchen-header"><a className="kitchen-brand" href="/apps/meals"><ChefHat size={27}/><span>our kitchen<small>Scott & Amy</small></span></a><span className="private-label"><LockKeyhole size={14}/> Private household</span><button className="quiet" onClick={async()=>{await fetch('/api/meals/logout',{method:'POST',headers:{'content-type':'application/json','x-meals-csrf':view.csrf},body:'{}'});setView(null);}}>Sign out</button></header>
  <nav className="kitchen-nav" aria-label="Kitchen sections">{[['survey','Choose meals'],['plan','My week'],...(view.actor.role==='owner'?[['shopping','Shopping list'],['pantry','Pantry'],['settings','Settings'],['sharing','Sharing'],['history','History']]:[])].map(([id,label])=><button key={id} className="quiet" aria-current={tab===id?'page':undefined} onClick={()=>setTab(id)}>{label}</button>)}</nav>
  <div className="week-heading"><div><p className="eyebrow">WEEK OF {new Date(w.id+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'America/New_York'}).toUpperCase()}</p><h1>What sounds good<br/>this week?</h1><p>Choose {h.settings.dinners} dinners. We’ll take care of the list.</p></div><div className="kitchen-note"><Leaf size={25}/><strong>Simple meals. More variety.</strong><p>Beef, chicken, fish & pork.<br/>Under an hour at dinner.<br/>Mushrooms stay off the menu.</p></div></div>
  {error&&<div role="alert" className="error">{error} <button className="quiet" onClick={()=>void load()}>Reload</button></div>}
  {tab==='history'?<HistoryPanel view={view} act={act} busy={busy}/>:tab==='sharing'?<SharingPanel view={view} act={act} busy={busy}/>:tab==='settings'?<SettingsPanel view={view} act={act} busy={busy}/>:tab==='plan'?<PlanPanel view={view} act={act} busy={busy}/>:tab==='shopping'?<ShoppingPanel view={view} act={act} busy={busy}/>:tab==='pantry'?<PantryPanel view={view} act={act} busy={busy}/>:<div className="survey-layout"><section><div className="section-heading"><h2>On the menu</h2><span>{options.length} options · {h.settings.servings} servings</span></div>
   {w.status==='finalized'?<div className="empty"><Check/><h2>Your week is ready.</h2><p>Your choices and recipe revisions are saved.</p></div>:<>
   <div className="recipe-grid">{options.map(r=><article className="meal-card" key={r.id}><div className={'meal-card-top '+r.protein}><span>{r.protein}</span><ChefHat size={32}/><small>Recipe photo unavailable</small></div><div className="meal-card-body"><span className="eyebrow">{r.cuisine}</span><h3>{r.title}</h3><p className="timing"><Clock size={15}/>{r.dinnerMinutes} min dinner · {r.activeMinutes} min active</p>{r.prep.length>0&&<p className="prep-label">Earlier prep required</p>}<RecipeDetails recipe={r} servings={h.settings.servings}/><div className="choice-actions"><button disabled={busy} onClick={()=>void act({type:'choose',id:r.id})}>Choose</button><button className="secondary" disabled={busy} onClick={()=>void act({type:'reject',id:r.id})}>Not this week</button></div><fieldset className="ratings" disabled={busy}><legend>Your preference, {view.actor.person}</legend>{([-1,0,1] as const).map((rating,i)=><button type="button" className="quiet" key={rating} aria-pressed={(h.preferences[r.id]?.[view.actor.person]??0)===rating} onClick={()=>void act({type:'preference',id:r.id,rating})}>{['Dislike','Neutral','Like'][i]}</button>)}</fieldset></div></article>)}</div>
   {!options.length&&<div className="empty"><h3>Let’s find another option.</h3><p>We’ve reached the end of this batch. Your chosen meals are safe. Show other options, or ask Scott to add a reviewed recipe in Settings.</p></div>}
   <button className="secondary refill" disabled={busy} onClick={()=>void act({type:'refill'})}>Show other options</button></>}
  </section><aside className="chosen-panel"><span className="eyebrow">YOUR WEEK</span><h2>{chosen.length} of {h.settings.dinners} dinners chosen</h2><progress max={h.settings.dinners} value={chosen.length}/><p className="muted">Choose what you’ll enjoy. Change your mind anytime before the plan is finalized.</p>{chosen.map(r=><div className="chosen-meal" key={r.id}><Check size={17}/><div><strong>{r.title}</strong><small>{r.protein} · {r.dinnerMinutes} min</small></div>{w.status==='survey'&&<button className="quiet" disabled={busy} aria-label={`Remove ${r.title}`} onClick={()=>void act({type:'unchoose',id:r.id})}>Remove</button>}</div>)}{Array.from({length:Math.max(0,h.settings.dinners-chosen.length)},(_,i)=><div className="open-slot" key={i}>A dinner still to choose</div>)}<small>Choosing a meal doesn’t mark it cooked or change your lasting preferences.</small></aside></div>}
 </div></div>;
}
