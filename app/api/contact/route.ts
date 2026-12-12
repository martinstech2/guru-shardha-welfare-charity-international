import {NextResponse} from 'next/server';
import {email} from '../../../lib/site';
import {formConfig} from '../../../lib/form-config';
import {isSameOrigin,validateContact} from '../../../lib/validation';
export const runtime='nodejs';
const reply=(status:number,message:string)=>NextResponse.json({ok:status===200,message},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(request:Request){
 if(!formConfig().enabled)return reply(503,'Online delivery is not configured. Please email our team directly.');
 if(!isSameOrigin(request.headers.get('origin'),request.url))return reply(403,'Request not permitted.');
 if(!request.headers.get('content-type')?.startsWith('application/json'))return reply(415,'Invalid request format.');
 const reader=request.body?.getReader();if(!reader)return reply(400,'Invalid request.');
 let total=0;const decoder=new TextDecoder();let raw='';try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>16000){await reader.cancel();return reply(413,'Your message is too large.')}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();}catch{return reply(400,'Unable to read the request.');}
 let input:unknown;try{input=JSON.parse(raw)}catch{return reply(400,'Invalid request.');}const parsed=validateContact(input);if(!parsed.ok)return reply(400,parsed.error);const d=parsed.data;
 try{
 const check=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY!,response:d.token}),signal:AbortSignal.timeout(10000),cache:'no-store'});
 const verification=await check.json();if(!check.ok||verification.success!==true||verification.hostname!==new URL(request.url).hostname||verification.action!=='contact')return reply(400,'Spam protection verification failed. Please try again.');
 const delivery=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.CONTACT_FROM_EMAIL,to:[email],reply_to:d.email,subject:'Website inquiry: '+d.subject,text:'Name: '+d.name+'\nEmail: '+d.email+'\nPhone: '+(d.phone||'Not supplied')+'\n\n'+d.message}),signal:AbortSignal.timeout(15000),cache:'no-store'});
 if(!delivery.ok)return reply(502,'We could not send your message. Please try again or contact us by email.');
 const confirmation=await delivery.json();if(typeof confirmation.id!=='string')return reply(502,'Delivery could not be confirmed. Please contact us by email.');
 return reply(200,'Your message was accepted for delivery. Thank you for contacting us.');
 }catch{return reply(502,'Delivery is temporarily unavailable. Please contact us by email.');}
}
