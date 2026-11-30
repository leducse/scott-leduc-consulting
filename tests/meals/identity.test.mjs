import test from 'node:test';
import assert from 'node:assert/strict';
import { cognitoIdentity } from '../../lib/meals/identity.ts';
test('managed member creation suppresses messages and resets require a new password',async()=>{
 const calls=[],identity=cognitoIdentity(async(action,body,admin)=>{calls.push({action,body,admin});return {User:{Username:'amy',Attributes:[{Name:'sub',Value:'provider-amy'}]}};},'pool','client');
 assert.deepEqual(await identity.create(' Amy ','Synthetic-start-password'),{subject:'provider-amy'});
 assert.equal(calls[0].body.MessageAction,'SUPPRESS');assert.equal(calls[0].body.Username,'amy');assert.equal(calls[0].admin,true);
 await identity.reset('amy','Synthetic-reset-password');assert.equal(calls[1].body.Permanent,false);
 await assert.rejects(()=>identity.create('bad user','short'));assert.equal(calls.length,2);
});
test('password challenge completes with a verified provider identity and exposes no tokens',async()=>{
 const calls=[],identity=cognitoIdentity(async(action,body)=>{
  calls.push({action,body});
  if(action==='InitiateAuth')return {ChallengeName:'NEW_PASSWORD_REQUIRED',Session:'opaque-setup-session'};
  if(action==='RespondToAuthChallenge')return {AuthenticationResult:{AccessToken:'synthetic-provider-token'}};
  return {Username:'amy',UserAttributes:[{Name:'sub',Value:'provider-amy'}]};
 },'pool','client');
 assert.deepEqual(await identity.signIn({username:'amy',password:'Synthetic-start-password'}),{kind:'new-password',session:'opaque-setup-session'});
 const result=await identity.signIn({username:'amy',session:'opaque-setup-session',newPassword:'Synthetic-final-password'});
 assert.deepEqual(result,{kind:'authenticated',subject:'provider-amy'});
 assert.equal(calls[1].body.ChallengeResponses.NEW_PASSWORD,'Synthetic-final-password');
 assert.equal(JSON.stringify(result).includes('token'),false);
});
test('identity errors are safe and an unexpected provider identity cannot authenticate',async()=>{
 for(const [name,status] of [['NotAuthorizedException',401],['TooManyRequestsException',429],['AccessDeniedException',503]]){
  const identity=cognitoIdentity(async()=>{throw Object.assign(new Error('secret-marker'),{code:name});},'pool','client');
  await assert.rejects(()=>identity.signIn({username:'amy',password:'Synthetic-password'}),e=>e.status===status&&!e.message.includes('secret-marker'));
 }
 const identity=cognitoIdentity(async action=>action==='GetUser'?{Username:'someone-else',UserAttributes:[{Name:'sub',Value:'other'}]}:{AuthenticationResult:{AccessToken:'synthetic-token'}},'pool','client');
 await assert.rejects(()=>identity.signIn({username:'amy',password:'Synthetic-password'}));
});
test('owner retry recovers an already provisioned username and requires a fresh temporary password',async()=>{
 const calls=[],identity=cognitoIdentity(async(action,body)=>{
  calls.push({action,body});if(action==='AdminCreateUser')throw Object.assign(new Error('Synthetic existing user'),{code:'UsernameExistsException'});
  if(action==='AdminGetUser')return {UserAttributes:[{Name:'sub',Value:'provider-amy'}]};return {};
 },'pool','client');
 assert.deepEqual(await identity.create('amy','Synthetic-retry-password'),{subject:'provider-amy'});
 assert.deepEqual(calls.map(c=>c.action),['AdminCreateUser','AdminGetUser','AdminSetUserPassword']);assert.equal(calls[2].body.Permanent,false);
});
