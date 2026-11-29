import { SignatureV4 } from '@smithy/signature-v4';
import { HttpRequest } from '@smithy/protocol-http';
import { Sha256 } from '@aws-crypto/sha256-js';
import { defaultProvider } from '@aws-sdk/credential-provider-node';
import { MealError } from './state.ts';
import type { DynamoCall } from './store.ts';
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
