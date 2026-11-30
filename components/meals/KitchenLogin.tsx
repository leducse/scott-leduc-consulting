'use client';
import { useState } from 'react';
import { ChefHat } from 'lucide-react';
export function KitchenLogin({onSignedIn,initialError=''}:{onSignedIn:()=>Promise<void>;initialError?:string}){
 const [owner,setOwner]=useState(false),[username,setUsername]=useState(''),[password,setPassword]=useState(''),[key,setKey]=useState('');
 const [session,setSession]=useState(''),[confirm,setConfirm]=useState(''),[remember,setRemember]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(initialError);
 const submit=async(e:React.FormEvent)=>{
  e.preventDefault();setError('');
  if(session&&password!==confirm){setError('The new passwords do not match.');return;}
  setBusy(true);
  try{
   const body=owner?{ownerKey:key}:session?{username,session,newPassword:password,remember}:{username,password,remember};
   const r=await fetch('/api/meals/session',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}),data=await r.json();
   if(!r.ok){if(r.status===401&&session)setSession('');throw new Error(data.error);}
   if(data.challenge==='new-password'){setSession(data.session);return;}
   setSession('');await onSignedIn();
  }catch(e){setError(e instanceof Error?e.message:'Unable to connect. Try again.');}
  finally{setPassword('');setConfirm('');setKey('');setBusy(false);}
 };
 return <div className="meal-app"><div className="kitchen-login"><ChefHat size={38}/><span className="eyebrow">OUR KITCHEN</span><h1>A little less<br/>dinner planning.</h1><p>A private space to choose the week’s meals, shop once, and cook together.</p>
  <div className="inline-actions login-modes">{[false,true].map(mode=><button key={String(mode)} type="button" className={owner===mode?'secondary':'quiet'} aria-pressed={owner===mode} disabled={busy} onClick={()=>{setOwner(mode);setSession('');setPassword('');setKey('');setConfirm('');setError('');}}>{mode?'Owner access':'Member sign in'}</button>)}</div>
  {session&&<p className="notice">Choose your own password to finish setting up your account.</p>}{error&&<p role="alert" className="error">{error}</p>}
  <form onSubmit={submit}>
   {owner?<label>Owner access key<input type="password" autoComplete="current-password" value={key} onChange={e=>setKey(e.target.value)} required/></label>:<>
    <label>Username<input name="username" autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} readOnly={!!session} maxLength={32} required autoCapitalize="none" spellCheck={false}/></label>
    <label>{session?'New password':'Password'}<input name="password" type="password" autoComplete={session?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} minLength={session?15:undefined} maxLength={256} required/></label>
    {session&&<><label>Confirm new password<input type="password" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} minLength={15} maxLength={256} required/></label><p className="muted">Use 15 or more characters without spaces. A password manager can save it for you.</p></>}
    <label className="check-label remember-device"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/>Remember this device for 30 days</label>
   </>}
   <button disabled={busy}>{busy?'Opening…':session?'Save password and open':'Open kitchen'}</button>
  </form>
  <p className="muted">{owner?'Scott’s owner access key still works here.':'Scott can add your member account or reset your password from Sharing.'}</p>
 </div></div>;
}
