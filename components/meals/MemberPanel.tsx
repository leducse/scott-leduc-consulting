'use client';
import { useState } from 'react';
import type { View } from './MealApp';
export function MemberPanel({view,onRefresh}:{view:View;onRefresh:()=>Promise<void>}){
 const member=view.state.member,[username,setUsername]=useState('amy'),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const update=async(action:'create'|'reset'|'disable')=>{
  setBusy(true);setMessage('');
  try{
   const r=await fetch('/api/meals/member',{method:'POST',headers:{'content-type':'application/json','x-meals-csrf':view.csrf},body:JSON.stringify({revision:view.state.revision,action,username,temporaryPassword:password})}),data=await r.json();
   if(!r.ok){await onRefresh();throw new Error(data.error);}
   setMessage(action==='disable'?'Amy’s account access is removed and her sessions are signed out.':`Share username ${data.state.member.username} and the temporary password you entered with Amy. She’ll choose her own password when she signs in.`);
   await onRefresh();
  }catch(e){setMessage(e instanceof Error?e.message:'Unable to update member access. Reload and try again.');}
  finally{setPassword('');setBusy(false);}
 };
 return <section className="member-panel"><h3>Amy’s member account</h3><p>Meal selection only: Amy can choose dinners and save her own preferences. Her account works across weeks.</p>
  {view.capabilities?.members?<>
   {member&&<p className="notice">Username: <strong>{member.username}</strong> · {member.enabled?'Access enabled':member.subject?'Access removed':'Setup unfinished'}</p>}
   {member?.setupUntil&&<p className="notice">Account setup is unfinished. If you just started it, wait a few minutes before retrying. Amy’s account access stays off until setup succeeds.</p>}
   <form onSubmit={e=>{e.preventDefault();void update(member?'reset':'create');}}>
    {!member&&<label>Member username<input autoComplete="off" autoCapitalize="none" spellCheck={false} value={username} onChange={e=>setUsername(e.target.value)} minLength={3} maxLength={32} required/></label>}
    <label>Temporary password<input type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} minLength={15} maxLength={256} required/></label>
    <p className="muted">Use 15 or more characters without spaces. Share it directly with Amy; she’ll replace it on first sign-in. This app won’t send a message.</p>
    <div className="inline-actions"><button disabled={busy}>{!member?'Add Amy':member.subject?'Reset Amy’s password':'Finish Amy’s setup'}</button>{member?.enabled&&<button type="button" className="secondary" disabled={busy} onClick={()=>void update('disable')}>Remove Amy’s account access</button>}</div>
   </form><p className="muted">Amy opens <a href="/apps/meals">the same kitchen page</a> and chooses Member sign in. Resetting a password restores removed access and signs out previous sessions. The separate selection links below keep their own expiry; revoke those too if needed.</p>
  </>:<p className="muted">Member sign-in is not configured in this environment. Existing selection links still work.</p>}
  {message&&<p role="status" className="notice">{message}</p>}
 </section>;
}
