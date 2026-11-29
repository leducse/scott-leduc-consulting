import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import type { Deliver } from './notifications.ts';
// maxAttempts=1: an uncertain delivery is reconciled rather than blindly resent.
export function emailSender(region:string,from:string,to:string):Deliver {
  const client=new SESClient({region,maxAttempts:1});
  return async message=>{
    await client.send(new SendEmailCommand({Source:from,Destination:{ToAddresses:[to]},Message:{Subject:{Data:message.subject,Charset:'UTF-8'},Body:{Text:{Data:message.text,Charset:'UTF-8'}}}}),{abortSignal:AbortSignal.timeout(8000)});
  };
}
