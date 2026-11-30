import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { Actor, MemberAccount } from './types.ts';
import { MealError } from './state.ts';
export type Claims = Actor & { household:string;kind:'session'|'invite'|'password';exp:number;csrf:string;challenge?:string };
type Input = Omit<Claims,'exp'|'csrf'>;
const same=(a:string,b:string)=>timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());
export const ownerKeyMatches=(input:string,expected:string)=>!!expected && same(input,expected);
function signature(payload:string,secret:string) {
  if(secret.length<32) throw new MealError('Private access is not configured',503);
  return createHmac('sha256',secret).update(payload).digest('base64url');
}
export function issue(claims:Input,secret:string,lifetime=43200,now=Math.floor(Date.now()/1000)):string {
  const payload=Buffer.from(JSON.stringify({...claims,exp:now+lifetime,csrf:randomBytes(24).toString('base64url')})).toString('base64url');
  return `${payload}.${signature(payload,secret)}`;
}
export function verify(token:string,secret:string,household:string,kind:Claims['kind'],now=Math.floor(Date.now()/1000)):Claims {
  try {
    if(token.length>(kind==='password'?4500:2000)) throw new Error();
    const parts=token.split('.');
    if(parts.length!==2 || !same(signature(parts[0],secret),parts[1])) throw new Error();
    const c=JSON.parse(Buffer.from(parts[0],'base64url').toString()) as Claims;
    if(kind==='password'&&(c.role!=='member'||typeof c.challenge!=='string'||!c.challenge||c.challenge.length>2048))throw new Error();
    if(c.household!==household || c.kind!==kind || !Number.isSafeInteger(c.exp) || c.exp<=now || typeof c.csrf!=='string' || c.csrf.length<20 ||
      !((c.role==='owner' && c.person==='scott') || (c.role==='selector' && c.person==='amy' && typeof c.week==='string' && Number.isSafeInteger(c.inviteVersion)) ||
      (c.role==='member'&&c.person==='amy'&&(c.kind==='session'||c.kind==='password')&&typeof c.memberId==='string'&&c.memberId.length>0&&c.memberId.length<=128&&Number.isSafeInteger(c.memberVersion)&&(c.memberVersion??0)>0))) throw new Error();
    return c;
  } catch { throw new MealError('Sign in again or request a new selection link',401); }
}
export function requireOrigin(request:Request,origin:string) {
  if(request.headers.get('origin')!==origin) throw new MealError('Request origin rejected',403);
}
export function requireCsrf(request:Request,c:{csrf:string}) {
  if(!same(request.headers.get('x-meals-csrf')??'',c.csrf)) throw new MealError('Reload before saving',403);
}
export function scope(c:Actor,h:{inviteVersion:number;week:{id:string};member?:MemberAccount}) {
  if(c.role==='selector' && (c.week!==h.week.id || c.inviteVersion!==h.inviteVersion)) throw new MealError('Selection link expired or revoked',403);
  if(c.role==='member'&&(!h.member?.enabled||c.memberId!==h.member.subject||c.memberVersion!==h.member.version))throw new MealError('Member access changed. Sign in again or ask Scott.',401);
}
export function sessionCookie(token:string,secure:boolean,seconds=43200) {
  return `meals_session=${token}; HttpOnly; SameSite=Strict; Path=/api/meals; Max-Age=${seconds}${secure?'; Secure':''}`;
}
export function cookieToken(request:Request):string {
  return request.headers.get('cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith('meals_session='))?.slice(14)??'';
}
