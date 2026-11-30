import test from 'node:test';
import assert from 'node:assert/strict';
import { hostedAccess, buildMetadata } from '../../lib/meals/hosted.ts';
test('hosted access resolves a generated key only into server memory and caches it',async()=>{
 let calls=0;const read=hostedAccess(async()=>{calls++;return {SecretString:JSON.stringify({ownerKey:'synthetic-cloud-key-with-more-than-32-characters'})};});
 const a=await read('arn:aws:secretsmanager:us-east-1:123456789012:secret:meals',1000),b=await read('arn:aws:secretsmanager:us-east-1:123456789012:secret:meals',1001);
 assert.equal(a.ownerKey,b.ownerKey);assert.notEqual(a.sessionSecret,a.ownerKey);assert.equal(calls,1);
 await assert.rejects(()=>hostedAccess(async()=>({SecretString:'bad'}))('secret',1000));
});
test('build metadata allowlists non-secret runtime settings and rejects unsafe hosting',()=>{
 const m=buildMetadata({MEALS_ORIGIN:'https://meal-survey.example.com',MEALS_TABLE:'Meals',MEALS_AUTH_SECRET_ID:'arn:aws:secretsmanager:us-east-1:123456789012:secret:meals',MEALS_OWNER_KEY:'marker-must-not-leak',OTHER_SECRET:'marker-must-not-leak'});
 assert.equal(JSON.stringify(m).includes('marker-must-not-leak'),false);assert.equal(m.region,'us-east-1');
 assert.throws(()=>buildMetadata({MEALS_ORIGIN:'http://evil.example.com'}));
 assert.deepEqual(buildMetadata({}),{});
});
test('dedicated hosting exposes only meal routes and required assets',async()=>{
 const {hostedPath}=await import('../../lib/meals/hosted.ts');
 assert.equal(hostedPath('/','https://meals.example.com'),'redirect');
 for(const path of ['/apps/meals','/api/meals','/api/meals/health','/_next/static/a.js','/favicon.svg'])assert.equal(hostedPath(path,'https://meals.example.com'),'allow');
 for(const path of ['/api/contact','/api/apps/virtual-data-scientist/artifacts/a.json','/about','/api/meals-other'])assert.equal(hostedPath(path,'https://meals.example.com'),'deny');
 assert.equal(hostedPath('/about',undefined),'allow');
});
test('hosted identity metadata requires a same-region pool and client without credential values',()=>{
 const env={MEALS_ORIGIN:'https://meals.example.com',MEALS_TABLE:'Meals',MEALS_AUTH_SECRET_ID:'arn:aws:secretsmanager:us-east-1:123456789012:secret:meals',MEALS_USER_POOL_ID:'us-east-1_Testpool',MEALS_USER_POOL_CLIENT_ID:'abc123',MEMBER_PASSWORD:'synthetic-do-not-build'};
 const m=buildMetadata(env);assert.equal(m.userPoolId,'us-east-1_Testpool');assert.equal(m.userPoolClientId,'abc123');assert.equal(JSON.stringify(m).includes(env.MEMBER_PASSWORD),false);
 assert.throws(()=>buildMetadata({...env,MEALS_USER_POOL_CLIENT_ID:undefined}));assert.throws(()=>buildMetadata({...env,MEALS_USER_POOL_ID:'us-west-2_Testpool'}));
});
