import { emailSender } from './email.ts';
import { resolve } from 'node:path';
import { FileStore, DynamoStore } from './store.ts';
import metadata from './hosted-config.json';
import { hostedAccess } from './hosted.ts';
import { dynamoTransport, secretReader, cognitoTransport } from './aws.ts';
import { cognitoIdentity } from './identity.ts';
import { createHandler, response } from './http.ts';
import { catalog } from './catalog.ts';
import { createHousehold } from './state.ts';
let handler:ReturnType<typeof createHandler>|undefined,validUntil=0;
const hosted=metadata as import('./hosted.ts').HostedMetadata;
const access=hostedAccess(secretReader(hosted.region??'us-east-1'));
export async function handle(request:Request) {
  try {
    if(!handler||Date.now()>=validUntil) {
      const cloud=hosted.secretId?await access(hosted.secretId):undefined;
      const origin=hosted.origin??process.env.MEALS_ORIGIN??'',secret=cloud?.sessionSecret??process.env.MEALS_SESSION_SECRET??'',ownerKey=cloud?.ownerKey??process.env.MEALS_OWNER_KEY??'';
      const parsedOrigin=new URL(origin);
      if(parsedOrigin.origin!==origin||(!['https:','http:'].includes(parsedOrigin.protocol))||parsedOrigin.username||parsedOrigin.password)return response({error:'Private meal planning is not configured'},503);
      const local=process.env.MEALS_LOCAL_ONLY==='1' && ['127.0.0.1','localhost'].includes(new URL(origin).hostname);
      if((!local&&parsedOrigin.protocol!=='https:')||!secret || secret.length<32 || ownerKey.length<32 || !origin || (!local && !hosted.table && !process.env.MEALS_TABLE)) return response({error:'Private meal planning is not configured'},503);
      const household=hosted.household??process.env.MEALS_HOUSEHOLD_ID??'household';
      const store=local?new FileStore(resolve(process.env.MEALS_DATA_DIR??'.meal-data')):new DynamoStore(dynamoTransport(hosted.region??process.env.AWS_REGION??'us-east-1'),hosted.table??process.env.MEALS_TABLE!,household);
      const deliver=process.env.MEALS_SEND_ENABLED==='1'&&process.env.SES_FROM_EMAIL&&process.env.MEALS_TO_EMAIL?emailSender(process.env.AWS_REGION??'us-east-1',process.env.SES_FROM_EMAIL,process.env.MEALS_TO_EMAIL):undefined;
      const pool=hosted.userPoolId??process.env.MEALS_USER_POOL_ID,client=hosted.userPoolClientId??process.env.MEALS_USER_POOL_CLIENT_ID;
      const identity=pool&&client?cognitoIdentity(cognitoTransport(hosted.region??'us-east-1'),pool,client):undefined;
      validUntil=hosted.secretId?Date.now()+300000:Infinity;
      handler=createHandler({store,secret,ownerKey,household,origin,deliver,identity,workerKey:(process.env.MEALS_SCHEDULER_KEY?.length??0)>=32?process.env.MEALS_SCHEDULER_KEY:undefined,initial:()=>createHousehold(catalog)});
    }
    return await handler(request);
  } catch { return response({error:'Private meal planning is unavailable'},503); }
}
