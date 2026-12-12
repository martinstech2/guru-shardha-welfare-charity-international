export type ContactData={name:string;email:string;phone:string;subject:string;message:string;token:string};
export function validateContact(input:unknown):{ok:true;data:ContactData}|{ok:false;error:string}{
 if(!input||typeof input!=='object'||Array.isArray(input))return {ok:false,error:'Invalid request.'};
 const r=input as Record<string,unknown>;
 if(r.website)return {ok:false,error:'Unable to submit this request.'};
 const field=(k:string)=>typeof r[k]==='string'?(r[k] as string).trim():'';
 const data={name:field('name'),email:field('email'),phone:field('phone'),subject:field('subject'),message:field('message'),token:field('token')};
 if(data.name.length<2||data.name.length>100||/[\r\n]/.test(data.name))return {ok:false,error:'Enter your full name (2–100 characters).'};
 if(data.email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||/[\r\n]/.test(data.email))return {ok:false,error:'Enter a valid email address.'};
 if(data.phone&&(!/^[+\d().\s-]{5,35}$/.test(data.phone)||/[\r\n]/.test(data.phone)))return {ok:false,error:'Enter a valid phone number or leave it blank.'};
 if(data.subject.length<3||data.subject.length>120||/[\r\n]/.test(data.subject))return {ok:false,error:'Enter a subject (3–120 characters).'};
 if(data.message.length<10||data.message.length>3000)return {ok:false,error:'Enter a message (10–3,000 characters).'};
 if(!data.token||data.token.length>2048)return {ok:false,error:'Complete the spam protection check.'};
 return {ok:true,data};
}
export function isSameOrigin(origin:string|null,requestUrl:string){try{return !!origin&&new URL(origin).origin===new URL(requestUrl).origin}catch{return false}}
