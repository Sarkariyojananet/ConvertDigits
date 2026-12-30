const PUBLIC_EMAIL='contact@convertdigits.com';
const MAX_BODY=12000;
const topics=new Set(['Unexpected conversion result','Tool not working','PDF or download issue','Accessibility or display issue','Suggestion or other feedback']);
const emailPattern=/^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const toolPattern=/^\/tools\/[a-z0-9-]+\/[a-z0-9-]+\/$/;
const json=(value,status=200,extra={})=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow',...extra}});
const fail=(message,status,extra)=>json({ok:false,message},status,extra);
const configured=env=>typeof env.CONTACT_DESTINATION==='string'&&emailPattern.test(env.CONTACT_DESTINATION)&&!!env.TURNSTILE_SECRET&&!!env.TURNSTILE_SITE_KEY&&typeof env.CONTACT_EMAIL?.send==='function'&&typeof env.CONTACT_LIMIT?.limit==='function';
async function limitedJson(request){
 const size=Number(request.headers.get('content-length')||0);
 if(size>MAX_BODY)throw new Error('Message too large.');
 if(!request.body)throw new Error('No message provided.');
 const reader=request.body.getReader();let total=0;const parts=[];
 try{while(true){const {value,done}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX_BODY){await reader.cancel();throw new Error('Message too large.');}parts.push(value);}}finally{reader.releaseLock();}
 const bytes=new Uint8Array(total);let offset=0;for(const p of parts){bytes.set(p,offset);offset+=p.length;}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
const string=(v,min,max)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max;
const hasControl=s=>Array.from(s).some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127);
export async function handleContact(request,env,fetcher=fetch){
 const url=new URL(request.url);
 if(request.method==='GET')return json({enabled:configured(env),siteKey:configured(env)?env.TURNSTILE_SITE_KEY:null});
 if(request.method!=='POST')return fail('Method not allowed.',405,{'Allow':'GET, POST'});
 if(request.headers.get('Origin')!==url.origin)return fail('Please submit the form from this website.',403);
 if(!configured(env))return fail('Online contact is not available yet.',503);
 if((request.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase()!=='application/json')return fail('Invalid message format.',415);
 let data;try{data=await limitedJson(request);}catch{return fail('Invalid or oversized message.',400);}
 if(!data||typeof data!=='object'||Array.isArray(data))return fail('Invalid message format.',400);
 if(typeof data.website!=='string'||data.website.trim())return fail('Submission rejected.',400);
 if(!string(data.name,1,100)||hasControl(data.name)||!string(data.email,3,254)||hasControl(data.email)||!emailPattern.test(data.email.trim())||
    !string(data.message,10,2000)||!topics.has(data.type)||typeof data.tool!=='string'||data.tool.length>160||
    (data.tool!==''&&data.tool!=='other'&&!toolPattern.test(data.tool))||!string(data.token,1,2048))return fail('Please check the required fields and verification.',400);
 try{
  const key=request.headers.get('CF-Connecting-IP')||'unknown';
  const limit=await env.CONTACT_LIMIT.limit({key});if(!limit.success)return fail('Too many messages. Please wait a minute and try again.',429,{'Retry-After':'60'});
  const params=new URLSearchParams({secret:env.TURNSTILE_SECRET,response:data.token});
  const response=await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:params});
  if(!response.ok)return fail('Verification temporarily unavailable. Please try again.',503);
  const verified=await response.json();
  if(verified.success!==true||verified.hostname!==url.hostname||verified.action!=='contact_form')return fail('Verification expired or failed. Please verify again.',403);
 }catch{return fail('Verification temporarily unavailable. Please try again.',503);}
 try{
  const result=await env.CONTACT_EMAIL.send({
   from:PUBLIC_EMAIL,to:env.CONTACT_DESTINATION,replyTo:data.email.trim(),subject:'ConvertDigits website feedback: '+data.type,
   text:['Name: '+data.name.trim(),'Reply email: '+data.email.trim(),'Tool: '+(data.tool.startsWith('/tools/')?'https://convertdigits.com'+data.tool:'General feedback'),'Category: '+data.type,'','Message:',data.message.trim()].join('\n')
  });
  if(typeof result?.messageId!=='string'||!result.messageId)return fail('Unable to submit the message. Please try again later.',502);
  return json({ok:true,message:'Your message was submitted. Thank you for contacting ConvertDigits.'});
 }catch{return fail('Unable to submit the message. Please try again later.',502);}
}
export default {async fetch(request,env){
 const path=new URL(request.url).pathname;
 if(path==='/api/contact'||path==='/api/contact/')return handleContact(request,env);
 return env.ASSETS.fetch(request);
}};
