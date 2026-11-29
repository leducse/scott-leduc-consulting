import { mkdir, lstat, open, readFile, rename, unlink } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import type { Household } from './types.ts';
import { MealError } from './state.ts';
export interface Store { load():Promise<Household|null>; save(h:Household,expected:number|null):Promise<void> }
function serialize(h:Household) {
  const s=JSON.stringify(h);
  if(Buffer.byteLength(s)>300000) throw new MealError('Household capacity reached. Export and archive first.',413);
  return s;
}
function deserialize(s:string):Household {
  const h=JSON.parse(s) as Household;
  if(!h || !Number.isSafeInteger(h.revision) || !h.week || !Array.isArray(h.recipes)) throw new MealError('Household data needs recovery',503);
  h.archived??=[];h.prepStatus??={};h.shopping??={};return h;
}
export class FileStore implements Store {
  private root:string;
  constructor(root:string) { this.root=resolve(root); }
  private async path() {
    await mkdir(this.root,{recursive:true,mode:0o700});
    if((await lstat(this.root)).isSymbolicLink()) throw new MealError('Invalid data directory',503);
    const path=join(this.root,'household.json');
    try { if((await lstat(path)).isSymbolicLink()) throw new MealError('Invalid data file',503); }
    catch(e) { if((e as NodeJS.ErrnoException).code!=='ENOENT') throw e; }
    return path;
  }
  async load() {
    const path=await this.path();
    try { return deserialize(await readFile(path,'utf8')); }
    catch(e) { if((e as NodeJS.ErrnoException).code==='ENOENT') return null;throw e; }
  }
  async save(h:Household,expected:number|null) {
    const content=serialize(h),path=await this.path(),lock=join(this.root,'write.lock'),tmp=join(this.root,`${randomUUID()}.tmp`);
    let handle;
    try { handle=await open(lock,'wx',0o600); }
    catch { throw new MealError('Another update is in progress. Reload and retry.',409); }
    try {
      const current=await this.load();
      if((current?.revision??null)!==expected) throw new MealError('This week changed. Reload before saving.',409);
      const file=await open(tmp,'wx',0o600);
      try { await file.writeFile(content);await file.sync(); } finally { await file.close(); }
      await rename(tmp,path);
    } finally { await handle.close();await unlink(lock);await unlink(tmp).catch(()=>{}); }
  }
}
type Attribute = {S?:string;N?:string};
export type DynamoCall = (action:'GetItem'|'PutItem',body:Record<string,unknown>)=>Promise<{Item?:Record<string,Attribute>}>;
export class DynamoStore implements Store {
  private call:DynamoCall;private table:string;private household:string;
  constructor(call:DynamoCall,table:string,household:string) { this.call=call;this.table=table;this.household=household; }
  async load() {
    const out=await this.call('GetItem',{TableName:this.table,Key:{id:{S:this.household}},ConsistentRead:true});
    return out.Item?.document?.S ? deserialize(out.Item.document.S) : null;
  }
  async save(h:Household,expected:number|null) {
    const body:Record<string,unknown>={TableName:this.table,Item:{id:{S:this.household},revision:{N:String(h.revision)},document:{S:serialize(h)}},
      ConditionExpression:expected===null?'attribute_not_exists(id)':'#revision = :expected',
      ...(expected===null?{}:{ExpressionAttributeNames:{'#revision':'revision'},ExpressionAttributeValues:{':expected':{N:String(expected)}}})};
    try { await this.call('PutItem',body); }
    catch(e) { if((e as {code?:string}).code==='ConditionalCheckFailedException') throw new MealError('This week changed. Reload before saving.',409);throw e; }
  }
}
