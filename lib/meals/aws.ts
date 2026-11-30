import { SignatureV4 } from '@smithy/signature-v4';
import { HttpRequest } from '@smithy/protocol-http';
import { Sha256 } from '@aws-crypto/sha256-js';
import { defaultProvider } from '@aws-sdk/credential-provider-node';
import { MealError } from './state.ts';
import type { DynamoCall } from './store.ts';
import type { CognitoCall } from './identity.ts';
// Only evaluated by the server runtime; tests inject DynamoCall and never sign.
export function dynamoTransport(region:string):DynamoCall {
  if(!/^[a-z]{2}-[a-z]+-\d$/.test(region)) throw new MealError('Invalid AWS region',503);
  const hostname=`dynamodb.${region}.amazonaws.com`;
  const signer=new SignatureV4({service:'dynamodb',region,credentials:defaultProvider(),sha256:Sha256});
  return async(action,body)=>{
    const request=await signer.sign(new HttpRequest({protocol:'https:',hostname,method:'POST',path:'/',headers:{host:hostname,'content-type':'application/x-amz-json-1.0','x-amz-target':`DynamoDB_20120810.${action}`},body:JSON.stringify(body)}));
    const response=await fetch(`https://${hostname}/`,{method:'POST',headers:request.headers,body:request.body,signal:AbortSignal.timeout(8000),redirect:'error'});
    const output=await response.json();
    if(!response.ok) throw Object.assign(new Error('Storage request failed'),{code:String(output.__type??'').split('#').pop()});
    return output;
  };
}
// The deployed application resolves its own secret through its dedicated compute role.
// Values stay in server memory and are never returned, logged or written to build files.
export function secretReader(region:string) {
  if(!/^[a-z]{2}-[a-z]+-\d$/.test(region))throw new MealError('Invalid region',503);
  const hostname=`secretsmanager.${region}.amazonaws.com`;
  const signer=new SignatureV4({service:'secretsmanager',region,credentials:defaultProvider(),sha256:Sha256});
  return async(id:string):Promise<{SecretString?:string}>=>{
    const req=await signer.sign(new HttpRequest({protocol:'https:',hostname,method:'POST',path:'/',headers:{host:hostname,'content-type':'application/x-amz-json-1.1','x-amz-target':'secretsmanager.GetSecretValue'},body:JSON.stringify({SecretId:id})}));
    const response=await fetch(`https://${hostname}/`,{method:'POST',headers:req.headers,body:req.body,redirect:'error',signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw new MealError('Private access is unavailable',503);
    return response.json();
  };
}
// Public sign-in calls use the pool client; only provisioning/reset uses IAM signing.
export function cognitoTransport(region:string):CognitoCall {
  if(!/^[a-z]{2}-[a-z]+-\d$/.test(region))throw new MealError('Invalid region',503);
  const hostname=`cognito-idp.${region}.amazonaws.com`;
  const signer=new SignatureV4({service:'cognito-idp',region,credentials:defaultProvider(),sha256:Sha256});
  return async(action,body,admin)=>{
    const signal=AbortSignal.timeout(8000);
    const raw=new HttpRequest({protocol:'https:',hostname,method:'POST',path:'/',headers:{host:hostname,'content-type':'application/x-amz-json-1.1','x-amz-target':`AWSCognitoIdentityProviderService.${action}`},body:JSON.stringify(body)});
    const request=admin?await signer.sign(raw):raw;
    signal.throwIfAborted();
    const response=await fetch(`https://${hostname}/`,{method:'POST',headers:request.headers,body:request.body,redirect:'error',signal});
    const output=await response.json();
    if(!response.ok)throw Object.assign(new Error('Identity request failed'),{code:String(output.__type??'').split('#').pop()});
    return output;
  };
}
