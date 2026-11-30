import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
test('hosted infrastructure retains state, generates secrets, and scopes application access',async()=>{
 const t=JSON.parse(await readFile(new URL('../../infra/meals.json',import.meta.url),'utf8')),r=t.Resources;
 assert.equal(r.Household.Properties.BillingMode,'PAY_PER_REQUEST');assert.equal(r.Household.DeletionPolicy,'Retain');assert.equal(r.Household.Properties.PointInTimeRecoverySpecification.PointInTimeRecoveryEnabled,true);
 assert.ok(r.AccessSecret.Properties.GenerateSecretString);assert.equal(r.AccessSecret.Properties.SecretString,undefined);assert.equal(r.SecretKey.Properties.EnableKeyRotation,true);
 const statements=r.ComputeRole.Properties.Policies[0].PolicyDocument.Statement;
 for(const s of statements)assert.notEqual(s.Resource,'*');
 assert.equal(r.Branch.Properties.AppId.Ref,'AppId');assert.equal(r.Branch.Properties.ComputeRoleArn['Fn::GetAtt'][0],'ComputeRole');
 assert.equal(JSON.stringify(r.Branch.Properties.EnvironmentVariables).includes('MEALS_OWNER_KEY'),false);
});
test('compute trust binds the exact branch and missing household context cannot grant access',async()=>{
 const r=JSON.parse(await readFile(new URL('../../infra/meals.json',import.meta.url),'utf8')).Resources;
 const trust=r.ComputeRole.Properties.AssumeRolePolicyDocument.Statement[0];assert.ok(trust.Condition.StringEquals['aws:SourceAccount']);assert.match(trust.Condition.ArnEquals['aws:SourceArn']['Fn::Sub'],/branches\/\$\{BranchName\}/);
 const state=r.ComputeRole.Properties.Policies[0].PolicyDocument.Statement.find(s=>s.Sid==='HouseholdState');assert.equal(state.Condition.Null['dynamodb:LeadingKeys'],'false');
});
test('repository buildspec prepares hosted metadata before compilation on Node 24',async()=>{
 const spec=await readFile(new URL('../../amplify.yml',import.meta.url),'utf8');assert.match(spec,/nvm use 24/);assert.match(spec,/node scripts\/meals-build-config.mjs/);assert.ok(spec.indexOf('meals-build-config.mjs')<spec.indexOf('npm run build'));
});
test('member identity is retained, admin-created and limited to exact-pool provisioning',async()=>{
 const r=JSON.parse(await readFile(new URL('../../infra/meals.json',import.meta.url),'utf8')).Resources,pool=r.MemberPool,client=r.MemberClient;
 assert.equal(pool.DeletionPolicy,'Retain');assert.equal(pool.Properties.DeletionProtection,'ACTIVE');assert.equal(pool.Properties.UserPoolTier,'LITE');
 assert.equal(pool.Properties.AdminCreateUserConfig.AllowAdminCreateUserOnly,true);assert.equal(pool.Properties.MfaConfiguration,'OFF');assert.equal(pool.Properties.Policies.PasswordPolicy.MinimumLength,15);
 assert.equal(client.Properties.GenerateSecret,false);assert.equal(client.Properties.PreventUserExistenceErrors,'ENABLED');assert.deepEqual(client.Properties.ExplicitAuthFlows,['ALLOW_USER_PASSWORD_AUTH']);
 const policy=r.ComputeRole.Properties.Policies[0].PolicyDocument.Statement.find(s=>s.Sid==='MemberAccounts');
 assert.deepEqual(policy.Action,['cognito-idp:AdminCreateUser','cognito-idp:AdminGetUser','cognito-idp:AdminSetUserPassword']);assert.deepEqual(policy.Resource,{'Fn::GetAtt':['MemberPool','Arn']});
 for(const name of ['MEALS_USER_POOL_ID','MEALS_USER_POOL_CLIENT_ID'])assert.ok(r.Branch.Properties.EnvironmentVariables.some(e=>e.Name===name));
});
