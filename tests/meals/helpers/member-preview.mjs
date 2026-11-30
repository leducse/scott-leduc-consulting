// Loopback-only browser fixture: real HTTP handler, in-memory data, synthetic identity.
// Run beside the Next preview and proxy browser /api/meals requests to port 3111.
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { createHandler } from '../../../lib/meals/http.ts';
import { createHousehold, MealError } from '../../../lib/meals/state.ts';
import { catalog } from '../../../lib/meals/catalog.ts';
import { cognitoIdentity } from '../../../lib/meals/identity.ts';
const origin='http://127.0.0.1:3110',accounts=new Map(),challenges=new Map();
let h=createHousehold(catalog,'2026-12-07');
const identity=cognitoIdentity(async(action,body)=>{
 if(action==='AdminCreateUser'){
  if(accounts.has(body.Username))throw Object.assign(new Error('Synthetic user exists'),{code:'UsernameExistsException'});
  const account={subject:randomUUID(),password:body.TemporaryPassword,temporary:true};accounts.set(body.Username,account);
  return {User:{Attributes:[{Name:'sub',Value:account.subject}]}};
 }
 if(action==='AdminGetUser'){const account=accounts.get(body.Username);return {UserAttributes:[{Name:'sub',Value:account?.subject}]};}
 if(action==='AdminSetUserPassword'){const account=accounts.get(body.Username);account.password=body.Password;account.temporary=true;return {};}
 if(action==='GetUser'){const [name,account]=[...accounts].find(([,a])=>a.subject===body.AccessToken)??[];return {Username:name,UserAttributes:[{Name:'sub',Value:account?.subject}]};}
 const name=action==='InitiateAuth'?body.AuthParameters.USERNAME:body.ChallengeResponses.USERNAME,account=accounts.get(name);
 if(action==='RespondToAuthChallenge'){
  if(challenges.get(body.Session)!==name)throw Object.assign(new Error('Synthetic challenge failed'),{code:'NotAuthorizedException'});
  challenges.delete(body.Session);account.password=body.ChallengeResponses.NEW_PASSWORD;account.temporary=false;
 }else if(account?.password!==body.AuthParameters.PASSWORD)throw Object.assign(new Error('Synthetic authentication failed'),{code:'NotAuthorizedException'});
 if(account.temporary){const session=randomUUID();challenges.set(session,name);return {ChallengeName:'NEW_PASSWORD_REQUIRED',Session:session};}
 return {AuthenticationResult:{AccessToken:account.subject}};
},'synthetic-pool','synthetic-client');
const handler=createHandler({origin,household:'preview',identity,secret:'synthetic-session-secret-for-browser-fixture-only',ownerKey:'local-demo-kitchen-access-for-preview-only',initial:()=>h,
 store:{load:async()=>structuredClone(h),save:async(next,expected)=>{if(expected!==h.revision)throw new MealError('Reload',409);h=structuredClone(next);}}});
const server=createServer(async(req,res)=>{
 try{
  const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>32000){res.writeHead(413).end();return;}chunks.push(chunk);}
  const request=new Request(origin+req.url,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:Buffer.concat(chunks)}:{})});
  const response=await handler(request);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(await response.text());
 }catch{res.writeHead(500,{'content-type':'application/json'}).end('{"error":"Synthetic fixture failed"}');}
});
server.listen(3111,'127.0.0.1',()=>console.log('Synthetic member browser fixture ready on loopback port 3111. No AWS calls or messages.'));
