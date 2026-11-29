import test from 'node:test';
import assert from 'node:assert/strict';
import { issue, verify, requireOrigin, requireCsrf, ownerKeyMatches, scope } from '../../lib/meals/auth.ts';
const secret='synthetic-test-key-with-at-least-32-characters';
const claims={role:'selector',person:'amy',week:'2026-11-30',inviteVersion:2,household:'home',kind:'invite'};
test('auth rejects tampered, expired, wrong household and wrong token kinds',()=>{
 const token=issue(claims,secret,100,1000);
 assert.equal(verify(token,secret,'home','invite',1001).person,'amy');
 for(const [t,h,k,n] of [[token+'x','home','invite',1001],[token,'other','invite',1001],[token,'home','session',1001],[token,'home','invite',1100]]) assert.throws(()=>verify(t,secret,h,k,n));
 assert.throws(()=>issue(claims,'short',10,1000));
});
test('auth rejects cross-origin mutation, missing CSRF and stale selector scope',()=>{
 assert.throws(()=>requireOrigin(new Request('https://app.test',{headers:{origin:'https://evil.test'}}),'https://app.test'));
 assert.throws(()=>requireCsrf(new Request('https://app.test'),{csrf:'expected'}));
 assert.doesNotThrow(()=>requireCsrf(new Request('https://app.test',{headers:{'x-meals-csrf':'expected'}}),{csrf:'expected'}));
 assert.throws(()=>scope({...claims,inviteVersion:1},{inviteVersion:2,week:{id:claims.week}}));
 assert.equal(ownerKeyMatches('synthetic-owner-key','synthetic-owner-key'),true);
 assert.equal(ownerKeyMatches('x','synthetic-owner-key'),false);
});
