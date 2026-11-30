import type { Household } from './types.ts';
import type { Identity } from './identity.ts';
import { username } from './identity.ts';
import { MealError } from './state.ts';
// Credential changes happen only after owner/CSRF/revision checks in the HTTP boundary.
// A provider success followed by a failed CAS never authorizes an unrecorded subject.
export async function updateMember(h:Household,body:Record<string,unknown>,identity?:Identity):Promise<Household>{
  if(body.revision!==h.revision)throw new MealError('This week changed. Reload before saving.',409);
  const next=structuredClone(h),member=h.member;
  if(body.action==='disable'){
    if(!member)throw new MealError('Amy has no member account yet');
    next.member={...member,enabled:false,version:member.version+1};
  }else if(body.action==='create'||body.action==='reset'){
    if(!identity)throw new MealError('Member sign-in is not configured',503);
    if(typeof body.temporaryPassword!=='string')throw new MealError('A temporary password is required');
    if(body.action==='create'){
      if(member)throw new MealError('Amy already has an account. Reset her password instead.',409);
      const name=username(body.username),created=await identity.create(name,body.temporaryPassword);
      next.member={username:name,subject:created.subject,version:1,enabled:true};
    }else{
      if(!member)throw new MealError('Add Amy before resetting her password');
      await identity.reset(member.username,body.temporaryPassword);
      next.member={...member,enabled:true,version:member.version+1};
    }
  }else throw new MealError('Choose add, reset or remove member access');
  next.revision++;return next;
}
