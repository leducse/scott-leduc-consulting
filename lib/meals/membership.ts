import type { Household } from './types.ts';
import type { Identity } from './identity.ts';
import type { Store } from './store.ts';
import { username, temporaryPassword } from './identity.ts';
import { MealError } from './state.ts';
// Revoke and persist a recoverable setup intent before any credential mutation.
export async function updateMember(store:Store,h:Household,body:Record<string,unknown>,identity?:Identity,now=Math.floor(Date.now()/1000)):Promise<Household>{
  if(body.revision!==h.revision)throw new MealError('This week changed. Reload before saving.',409);
  const next=structuredClone(h),member=h.member;
  if(body.action==='disable'){
    if(!member)throw new MealError('Amy has no member account yet');
    next.member={...member,enabled:false,version:member.version+1};
    next.revision++;await store.save(next,h.revision);return next;
  }else if(body.action==='create'||body.action==='reset'){
    if((member?.setupUntil??0)>now)throw new MealError('Account setup is still running. Wait a few minutes, then reload and retry.',409);
    if(!identity)throw new MealError('Member sign-in is not configured',503);
    const value=temporaryPassword(body.temporaryPassword);
    if(body.action==='create'&&member)throw new MealError('Amy already has an account. Reset her password instead.',409);
    if(body.action==='reset'&&!member)throw new MealError('Add Amy before resetting her password');
    const pending={username:member?.username??username(body.username),subject:member?.subject??'',version:(member?.version??0)+1,enabled:false,setupUntil:now+300};
    next.member=pending;next.revision++;await store.save(next,h.revision);
    let resolved=pending.subject;
    try{
      if(resolved)await identity.reset(pending.username,value);
      else resolved=(await identity.create(pending.username,value)).subject;
    }catch(e){
      throw new MealError('Amy is signed out, but account setup did not finish. Wait five minutes, then reload and retry with a new temporary password.',e instanceof MealError?e.status:503);
    }
    const current=await store.load(),active=current?.member;
    if(!current||!active||active.enabled||active.version!==pending.version||active.subject!==pending.subject||active.username!==pending.username)throw new MealError('Member access changed during setup. Reload before trying again.',409);
    const complete={...current,revision:current.revision+1,member:{username:pending.username,version:pending.version,subject:resolved,enabled:true}};
    await store.save(complete,current.revision);return complete;
  }else throw new MealError('Choose add, reset or remove member access');
}
