import test from 'node:test';
import assert from 'node:assert/strict';
import {handleContact} from '../src/worker/contact.mjs';
const url='https://convertdigits.com/api/contact';
const sample={name:'Test Visitor',email:'visitor@example.com',tool:'/tools/date-time/week-number-calculator/',type:'Suggestion or other feedback',message:'This is a test message only.',website:'',token:'test-token'};
const mock=(extra={})=>{const sent=[];const env={CONTACT_DESTINATION:'owner@example.com',TURNSTILE_SECRET:'mock-secret',TURNSTILE_SITE_KEY:'mock-public-site-key',CONTACT_EMAIL:{send:async m=>{sent.push(m);return {messageId:'simulated-123'}}},CONTACT_LIMIT:{limit:async()=>({success:true})},...extra};return {env,sent}};
const req=(data=sample,origin='https://convertdigits.com',method='POST')=>new Request(url,{method,headers:{Origin:origin,'Content-Type':'application/json'},...(method==='POST'?{body:JSON.stringify(data)}:{})});
const verify=async()=>Response.json({success:true,hostname:'convertdigits.com',action:'contact_form'});
test('configuration endpoint reveals public site key only and fails closed when not configured',async()=>{
 const {env}=mock();const status=await handleContact(new Request(url),env);assert.deepEqual(await status.json(),{enabled:true,siteKey:'mock-public-site-key'});
 assert.deepEqual(await (await handleContact(new Request(url),{})).json(),{enabled:false,siteKey:null});assert.equal((await handleContact(req(),{},verify)).status,503);
});
test('accepted submission goes only to server-configured recipient, no private data returned',async()=>{
 const {env,sent}=mock();const r=await handleContact(req({...sample,to:'attacker@example.com',from:'attacker@example.com'}),env,verify);
 assert.equal(r.status,200);const result=await r.text();assert.match(result,/submitted/);assert(!result.includes(env.CONTACT_DESTINATION));assert(!result.includes('simulated-123'));
 assert.equal(sent.length,1);assert.equal(sent[0].to,env.CONTACT_DESTINATION);assert.equal(sent[0].from,'contact@convertdigits.com');assert.equal(sent[0].replyTo,sample.email);assert(sent[0].text.includes(sample.message));assert(!('html' in sent[0]));
});
test('bad inputs, foreign origin, honeypot, header injection and oversized body cannot send',async()=>{
 const {env,sent}=mock();for(const data of [{...sample,message:'x'},{...sample,email:'invalid'},{...sample,email:'visitor@example.com\r\nBcc:a@b.co'},{...sample,website:'bot'},{...sample,type:'fake'},{...sample,tool:'https://evil.example/'},{...sample,message:'x'.repeat(13000)}])assert.equal((await handleContact(req(data),env,verify)).status,400);
 assert.equal((await handleContact(req(sample,'https://evil.example'),env,verify)).status,403);
 assert.equal(sent.length,0);
});
test('rate limitation, invalid or mismatched Turnstile validation prevent send',async()=>{
 const {env,sent}=mock();for(const verification of [{success:false},{success:true,hostname:'other.example',action:'contact_form'},{success:true,hostname:'convertdigits.com',action:'bad'}])assert.equal((await handleContact(req(),env,async()=>Response.json(verification))).status,403);
 assert.equal((await handleContact(req(),{...env,CONTACT_LIMIT:{limit:async()=>({success:false})}},verify)).status,429);
 assert.equal(sent.length,0);
});
test('email and verification failures return generic safe status',async()=>{
 const {env}=mock({CONTACT_EMAIL:{send:async()=>{throw Error('private recipient owner@example.com')}}});
 const r=await handleContact(req(),env,verify);assert.equal(r.status,502);assert(!(await r.text()).includes('owner@example.com'));
 assert.equal((await handleContact(req(),env,async()=>{throw Error('network')})).status,503);
});
