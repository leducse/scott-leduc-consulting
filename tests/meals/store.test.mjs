import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHousehold } from '../../lib/meals/state.ts';
import { FileStore, DynamoStore } from '../../lib/meals/store.ts';
test('file boundary persists atomically and rejects stale/concurrent writes',async()=>{
 const root=await mkdtemp(join(tmpdir(),'meal-store-'));
 try {
  const a=new FileStore(root),b=new FileStore(root),h=createHousehold([],'2026-11-30');
  assert.equal(await a.load(),null);await a.save(h,null);assert.deepEqual(await b.load(),h);
  const results=await Promise.allSettled([a.save({...h,revision:1},0),b.save({...h,revision:1},0)]);
  assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
  await assert.rejects(()=>b.save({...h,revision:2},0));
  await assert.rejects(()=>a.save({...h,revision:2,extra:'x'.repeat(310000)},1));
 }finally{await rm(root,{recursive:true,force:true});}
});
test('file boundary rejects a symlinked data directory',async()=>{
 const root=await mkdtemp(join(tmpdir(),'meal-symlink-'));
 try { await symlink(root,join(root,'link'));await assert.rejects(()=>new FileStore(join(root,'link')).load()); }
 finally{await rm(root,{recursive:true,force:true});}
});
test('Dynamo boundary uses strong reads and conditional writes with a fake transport',async()=>{
 const calls=[];const h=createHousehold([],'2026-11-30');
 const store=new DynamoStore(async(action,body)=>{calls.push({action,body});return action==='GetItem'?{Item:{document:{S:JSON.stringify(h)}}}:{};},'Meals','home');
 assert.deepEqual(await store.load(),h);await store.save(h,null);await store.save({...h,revision:1},0);
 assert.equal(calls[0].body.ConsistentRead,true);
 assert.match(calls[1].body.ConditionExpression,/attribute_not_exists/);
 assert.equal(calls[2].body.ExpressionAttributeValues[':expected'].N,'0');
 const conflict=new DynamoStore(async()=>{throw Object.assign(new Error('internal'),{code:'ConditionalCheckFailedException'});},'Meals','home');
 await assert.rejects(()=>conflict.save(h,0),e=>e.status===409);
});
