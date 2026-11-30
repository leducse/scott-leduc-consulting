import { createHmac } from 'node:crypto';
import { MealError } from './state.ts';
export type HostedMetadata={origin?:string;table?:string;secretId?:string;region?:string;household?:string;userPoolId?:string;userPoolClientId?:string};
export function buildMetadata(env:Record<string,string|undefined>):HostedMetadata {
  if(!env.MEALS_ORIGIN&&!env.MEALS_TABLE&&!env.MEALS_AUTH_SECRET_ID)return {};
  const origin=new URL(env.MEALS_ORIGIN??'');
  if(origin.protocol!=='https:'||origin.origin!==env.MEALS_ORIGIN||origin.username||origin.password)throw new Error('Hosted meals require an HTTPS origin');
  if(!/^[A-Za-z0-9_.-]{3,255}$/.test(env.MEALS_TABLE??'')||!/^arn:aws:secretsmanager:[a-z0-9-]+:\d{12}:secret:[A-Za-z0-9/_+=.@-]+$/.test(env.MEALS_AUTH_SECRET_ID??''))throw new Error('Hosted table and secret ARN are required');
  const region=env.MEALS_AWS_REGION??'us-east-1';if(!/^[a-z]{2}-[a-z]+-\d$/.test(region))throw new Error('Invalid hosted region');
  const pool=env.MEALS_USER_POOL_ID,client=env.MEALS_USER_POOL_CLIENT_ID;
  if((pool||client)&&(!pool?.startsWith(region+'_')||!/^[a-z]{2}-[a-z]+-\d_[A-Za-z0-9]+$/.test(pool)||!/^[a-z0-9]{1,128}$/.test(client??'')))throw new Error('Member pool and client must be configured together in the hosted region');
  return {origin:origin.origin,table:env.MEALS_TABLE,secretId:env.MEALS_AUTH_SECRET_ID,region,household:env.MEALS_HOUSEHOLD_ID??'household',...(pool?{userPoolId:pool,userPoolClientId:client}:{})};
}
type Access={ownerKey:string;sessionSecret:string};
export function hostedAccess(fetchSecret:(id:string)=>Promise<{SecretString?:string}>) {
  const cache=new Map<string,{expires:number;value:Promise<Access>}>();
  return async(id:string,now=Date.now()):Promise<Access>=>{
    const found=cache.get(id);if(found&&found.expires>now)return found.value;
    const value=(async()=>{
      try {
        const output=await fetchSecret(id),payload=JSON.parse(output.SecretString??'{}');
        if(typeof payload.ownerKey!=='string'||payload.ownerKey.length<32)throw new Error();
        return {ownerKey:payload.ownerKey,sessionSecret:createHmac('sha256',payload.ownerKey).update('meals/session-signing/v1').digest('hex')};
      }catch{cache.delete(id);throw new MealError('Private access is unavailable',503);}
    })();cache.set(id,{expires:now+300000,value});return value;
  };
}
export function hostedPath(path:string,origin?:string):'allow'|'deny'|'redirect' {
  if(!origin)return 'allow';
  if(path==='/')return 'redirect';
  return path==='/apps/meals'||path.startsWith('/apps/meals/')||path==='/api/meals'||path.startsWith('/api/meals/')||path.startsWith('/_next/')||path==='/favicon.svg'?'allow':'deny';
}
