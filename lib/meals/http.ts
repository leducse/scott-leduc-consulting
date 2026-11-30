import { deliverOnce, runDue } from './notifications.ts';
import type { Deliver } from './notifications.ts';
import { fetchRecipePage, recipeDraft } from './import.ts';
import { randomUUID } from 'node:crypto';
import type { Actor, Household } from './types.ts';
import type { Identity } from './identity.ts';
import { updateMember } from './membership.ts';
import type { Store } from './store.ts';
import { command, MealError } from './state.ts';
import type { Command } from './state.ts';
import { candidates, localDate } from './planner.ts';
import { cookieToken, issue, ownerKeyMatches, requireCsrf, requireOrigin, scope, sessionCookie, verify } from './auth.ts';
export type Dependencies={store:Store;initial:()=>Household;secret:string;ownerKey:string;household:string;origin:string;now?:()=>number;deliver?:Deliver;workerKey?:string;identity?:Identity};
export const response=(body:unknown,status=200,headers:Record<string,string>={})=>Response.json(body,{status,headers:{'cache-control':'no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff',...headers}});
export async function jsonBody(request:Request):Promise<Record<string,unknown>> {
  if(!request.headers.get('content-type')?.startsWith('application/json')) throw new MealError('Use a JSON request',415);
  const reader=request.body?.getReader();let size=0;const chunks:Uint8Array[]=[];
  if(reader) try { while(true) {const {done,value}=await reader.read();if(done) break;size+=value.length;if(size>32000) throw new MealError('Request is too large',413);chunks.push(value);} }
  finally { await reader.cancel().catch(()=>{}); }
  try { const b=JSON.parse(Buffer.concat(chunks).toString());if(!b || typeof b!=='object' || Array.isArray(b)) throw new Error();return b; }
  catch { throw new MealError('Invalid JSON object',400); }
}
export function visible(h:Household,a:Actor) {
  if(a.role==='owner') return h;
  const ids=new Set([...candidates(h).map(r=>r.id),...h.week.selected]);
  return {revision:h.revision,settings:{dinners:h.settings.dinners,servings:h.settings.servings,dinnerTime:h.settings.dinnerTime},week:h.week,
    recipes:h.recipes.filter(r=>ids.has(r.id)),preferences:Object.fromEntries(Object.entries(h.preferences).map(([id,p])=>[id,{amy:p.amy??0}]))};
}
export function createHandler(d:Dependencies) {
  let attempts=0,reset=0;
  return async(request:Request):Promise<Response>=>{
    try {
      const path=new URL(request.url).pathname.replace(/^\/api\/meals/,'');
      const now=d.now?.()??Math.floor(Date.now()/1000);
      if(path==='/reminders'&&request.method==='POST') {
        if(!d.workerKey || !ownerKeyMatches(request.headers.get('authorization')??'','Bearer '+d.workerKey)) throw new MealError('Worker access required',401);
        if(!d.deliver) throw new MealError('Reminder delivery is not enabled',503);
        return response({results:await runDue(d.store,d.household,d.deliver,new Date(now*1000))});
      }
      if(d.secret.length<32 || !d.ownerKey) throw new MealError('Private access is not configured',503);
      if(request.method!=='GET' && request.method!=='POST') throw new MealError('Method not allowed',405);
      if(request.method==='POST') requireOrigin(request,d.origin);
      if(path==='/session' && request.method==='POST') {
        const body=await jsonBody(request);
        if(now>=reset) {attempts=0;reset=now+600;}
        if(++attempts>20) throw new MealError('Too many sign-in attempts. Try again later.',429);
        let claims:Actor&{household:string;exp?:number},lifetime=43200;
        if(typeof body.ownerKey==='string' && ownerKeyMatches(body.ownerKey,d.ownerKey)) {
          claims={role:'owner' as const,person:'scott' as const,household:d.household};
          if(!await d.store.load()) await d.store.save(d.initial(),null);
        } else if(typeof body.username==='string'){
          if(!d.identity)throw new MealError('Member sign-in is not configured',503);
          const h=await d.store.load(),member=h?.member;
          if(!member?.enabled||body.username.trim().toLowerCase()!==member.username)throw new MealError('Username or password is incorrect. Ask Scott if you need a reset.',401);
          let session;
          if(body.session!==undefined){
            if(typeof body.session!=='string')throw new MealError('Sign in again to set your password',401);
            const c=verify(body.session,d.secret,d.household,'password',now);scope(c,h!);session=c.challenge;
          }
          const result=await d.identity.signIn({username:member.username,password:body.password,session,newPassword:body.newPassword});
          if(result.kind==='new-password')return response({challenge:'new-password',session:issue({role:'member',person:'amy',memberId:member.subject,memberVersion:member.version,household:d.household,kind:'password',challenge:result.session},d.secret,180,now)});
          const current=await d.store.load();
          claims={role:'member' as const,person:'amy' as const,household:d.household,memberId:result.subject,memberVersion:member.version};
          if(!current)throw new MealError('Household is not ready',503);scope(claims,current);
          lifetime=body.remember===true?2592000:43200;
        } else if(typeof body.invite==='string') {
          const c=verify(body.invite,d.secret,d.household,'invite',now);const h=await d.store.load();
          if(!h) throw new MealError('Household is not ready',503);scope(c,h);claims=c;
        } else throw new MealError('Access key or selection link is invalid',401);
        if(claims.exp!==undefined)lifetime=Math.min(43200,claims.exp-now);
        const token=issue({...claims,kind:'session'},d.secret,lifetime,now);
        return response({ok:true},200,{'set-cookie':sessionCookie(token,d.origin.startsWith('https:'),lifetime)});
      }
      if(path==='/health'&&request.method==='GET'){await d.store.load();return response({status:'ready'});}
      const actor=verify(cookieToken(request),d.secret,d.household,'session',now);
      const h=await d.store.load();if(!h) throw new MealError('Household is not ready',503);scope(actor,h);
      const payload=(state:Household)=>({state:visible(state,actor),actor:{person:actor.person,role:actor.role},csrf:actor.csrf,capabilities:{email:!!d.deliver,members:!!d.identity}});
      if(request.method==='GET' && path==='') return response(payload(h));
      if(request.method!=='POST') throw new MealError('Not found',404);
      requireCsrf(request,actor);const body=await jsonBody(request);
      if(path==='/logout') return response({ok:true},200,{'set-cookie':sessionCookie('',d.origin.startsWith('https:'),0)});
      if(path==='/member'){
        if(actor.role!=='owner')throw new MealError('Owner access required',403);
        const next=await updateMember(h,body,d.identity);await d.store.save(next,h.revision);
        return response(payload(next));
      }
      if(path==='/invite') {
        if(actor.role!=='owner') throw new MealError('Owner access required',403);
        return response({token:issue({role:'selector',person:'amy',household:d.household,kind:'invite',week:h.week.id,inviteVersion:h.inviteVersion},d.secret,172800,now),expires:new Date((now+172800)*1000).toISOString()});
      }
      if(path==='/email') {
        if(actor.role!=='owner') throw new MealError('Owner access required',403);
        if(!d.deliver) throw new MealError('Email delivery is not enabled',503);
        if(body.revision!==h.revision) throw new MealError('Reload before sending the current week',409);
        const token=issue({role:'selector',person:'amy',household:d.household,kind:'invite',week:h.week.id,inviteVersion:h.inviteVersion},d.secret,172800,now);
        const result=await deliverOnce(d.store,{key:`${d.household}:${h.week.id}:${h.week.version}:${h.inviteVersion}:survey`,subject:'Choose this week’s dinners',text:`Choose dinners for the week of ${h.week.id}: ${d.origin}/apps/meals#invite=${encodeURIComponent(token)}`},d.deliver,current=>current.week.id===h.week.id&&current.week.version===h.week.version&&current.inviteVersion===h.inviteVersion);
        return response({result});
      }
      if(path==='/import') {
        if(actor.role!=='owner') throw new MealError('Owner access required',403);
        if(typeof body.url!=='string' || body.url.length>2000 || (body.html!==undefined && typeof body.html!=='string')) throw new MealError('A recipe source URL is required');
        return response(recipeDraft(typeof body.html==='string'?body.html:await fetchRecipePage(body.url),body.url));
      }
      if(path!=='') throw new MealError('Not found',404);
      if(!Number.isSafeInteger(body.revision) || !body.command || typeof body.command!=='object' || Array.isArray(body.command) || typeof (body.command as Command).type!=='string') throw new MealError('A command and revision are required');
      const next=command(h,body.command as Command,actor,Number(body.revision),localDate(new Date(now*1000)),new Date(now*1000));await d.store.save(next,h.revision);
      return response(payload(next));
    } catch(e) {
      const known=e instanceof MealError;
      return response({error:known?e.message:'Unable to complete the request. Reload and try again.',correlationId:randomUUID()},known?e.status:500);
    }
  };
}
