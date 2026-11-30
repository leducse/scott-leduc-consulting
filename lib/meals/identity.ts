import { MealError } from './state.ts';
export type CognitoAction='AdminCreateUser'|'AdminGetUser'|'AdminSetUserPassword'|'InitiateAuth'|'RespondToAuthChallenge'|'GetUser';
export type CognitoCall=(action:CognitoAction,body:Record<string,unknown>,admin:boolean)=>Promise<Record<string,unknown>>;
export type SignInInput={username:unknown;password?:unknown;session?:unknown;newPassword?:unknown};
export type SignInResult={kind:'new-password';session:string}|{kind:'authenticated';subject:string};
export type Identity={create:(username:string,password:string)=>Promise<{subject:string}>;reset:(username:string,password:string)=>Promise<void>;signIn:(input:SignInInput)=>Promise<SignInResult>};
export function username(value:unknown) {
  if(typeof value!=='string'||!/^[a-z0-9][a-z0-9_.-]{2,31}$/.test(value.trim().toLowerCase()))throw new MealError('Use a username of 3–32 letters, numbers, dots, dashes or underscores');
  return value.trim().toLowerCase();
}
function password(value:unknown,newPassword=false):string {
  if(typeof value!=='string'||value.length>(256)||value.length<(newPassword?15:1)||/\s/.test(value))throw new MealError(newPassword?'Use a password of 15–256 characters without spaces':'Username or password is incorrect',newPassword?400:401);
  return value;
}
export const temporaryPassword=(value:unknown)=>password(value,true);
function subject(attributes:unknown) {
  const sub=Array.isArray(attributes)?attributes.find(a=>a?.Name==='sub')?.Value:undefined;
  if(typeof sub!=='string'||!sub||sub.length>128)throw new MealError('Member sign-in is temporarily unavailable',503);
  return sub;
}
export function cognitoIdentity(call:CognitoCall,pool:string,client:string):Identity {
  const invoke=async(action:CognitoAction,body:Record<string,unknown>,admin=false)=>{
    try{return await call(action,body,admin);}catch(e){
      if(e instanceof MealError)throw e;
      const code=String((e as {code?:string}).code??'');
      if(['NotAuthorizedException','UserNotFoundException','PasswordResetRequiredException','CodeMismatchException','ExpiredCodeException'].includes(code))throw new MealError('Username or password is incorrect. Ask Scott if you need a reset.',401);
      if(['TooManyRequestsException','LimitExceededException'].includes(code))throw new MealError('Too many sign-in attempts. Try again later.',429);
      if(code==='UsernameExistsException')throw new MealError('That username already exists. Choose another username.',409);
      if(code==='InvalidPasswordException')throw new MealError('Use a password of at least 15 characters without spaces');
      throw new MealError('Member sign-in is temporarily unavailable',503);
    }
  };
  return {
    async create(name,temporaryPassword){
      const userName=username(name),value=password(temporaryPassword,true);
      try{
        const output=await invoke('AdminCreateUser',{UserPoolId:pool,Username:userName,TemporaryPassword:value,MessageAction:'SUPPRESS'},true);
        return {subject:subject((output.User as {Attributes?:unknown}|undefined)?.Attributes)};
      }catch(e){
        if(!(e instanceof MealError)||e.status!==409)throw e;
        // A persisted owner-only setup intent can recover an interrupted create.
        const user=await invoke('AdminGetUser',{UserPoolId:pool,Username:userName},true),id=subject(user.UserAttributes);
        await invoke('AdminSetUserPassword',{UserPoolId:pool,Username:userName,Password:value,Permanent:false},true);
        return {subject:id};
      }
    },
    async reset(name,temporaryPassword){await invoke('AdminSetUserPassword',{UserPoolId:pool,Username:username(name),Password:password(temporaryPassword,true),Permanent:false},true);},
    async signIn(input){
      const name=username(input.username);let output;
      if(input.session!==undefined){
        if(typeof input.session!=='string'||!input.session||input.session.length>2048)throw new MealError('Sign in again to set your password',401);
        output=await invoke('RespondToAuthChallenge',{ClientId:client,ChallengeName:'NEW_PASSWORD_REQUIRED',Session:input.session,ChallengeResponses:{USERNAME:name,NEW_PASSWORD:password(input.newPassword,true)}});
      }else output=await invoke('InitiateAuth',{ClientId:client,AuthFlow:'USER_PASSWORD_AUTH',AuthParameters:{USERNAME:name,PASSWORD:password(input.password)}});
      if(output.ChallengeName==='NEW_PASSWORD_REQUIRED'&&typeof output.Session==='string'&&output.Session.length<=2048)return {kind:'new-password',session:output.Session};
      const token=(output.AuthenticationResult as {AccessToken?:unknown}|undefined)?.AccessToken;
      if(typeof token!=='string'||!token)throw new MealError('Sign in again or ask Scott to reset your password',401);
      const user=await invoke('GetUser',{AccessToken:token});
      if(user.Username!==name)throw new MealError('Username or password is incorrect',401);
      return {kind:'authenticated',subject:subject(user.UserAttributes)};
    }
  };
}
