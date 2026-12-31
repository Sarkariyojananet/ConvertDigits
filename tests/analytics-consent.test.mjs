import test from 'node:test';
import assert from 'node:assert/strict';
import {MEASUREMENT_ID,CONSENT_KEY,CONSENT_DAYS,parseAnalyticsChoice,analyticsPageInfo,createAnalyticsController} from '../src/lib/analytics-consent.mjs';
const origin='https://convertdigits.com',path='/tools/number-systems/morse-code-translator/',now=1234567890000;
function mock({site=origin,href=origin+path,stored=null,referrer='https://example.com/private?email=test#text'}={}){
 const store=new Map();if(stored!==null)store.set(CONSENT_KEY,stored);
 const scripts=[],cookies=[];
 const win={location:{origin:site,pathname:path},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
 const doc={title:'Morse Code Translator',referrer,querySelector:()=>({href}),createElement:()=>({}),head:{appendChild:x=>scripts.push(x)},get cookie(){return '_ga=old; _ga_J0KRBEEKDS=old; theme=dark';},set cookie(v){cookies.push(v);}};
 return {win,doc,store,scripts,cookies,controller:createAnalyticsController(win,doc,()=>now)};
}
test('new and declined visitors never load Google tag or write analytics data',()=>{
 const m=mock();assert.equal(m.controller.restore(),null);assert.equal(m.win.dataLayer,undefined);assert.equal(m.scripts.length,0);
 m.controller.choose('decline');assert.equal(m.scripts.length,0);assert.equal(m.win['ga-disable-'+MEASUREMENT_ID],true);assert.equal(parseAnalyticsChoice(m.store.get(CONSENT_KEY),now),'decline');
});
test('allow loads only verified production GA ID and a sanitized page view once',()=>{
 const m=mock();m.controller.restore();m.controller.choose('allow');m.controller.choose('allow');assert.equal(m.scripts.length,1);
 assert.equal(m.scripts[0].src,'https://www.googletagmanager.com/gtag/js?id=G-J0KRBEEKDS');
 const rows=m.win.dataLayer.map(x=>Array.from(x));const config=rows.find(x=>x[0]==='config');
 assert.equal(config[1],MEASUREMENT_ID);assert.equal(config[2].send_page_view,false);assert.equal(config[2].allow_google_signals,false);assert.equal(config[2].allow_ad_personalization_signals,false);
 assert.equal(rows.filter(x=>x[0]==='event'&&x[1]==='page_view').length,1);
 const event=rows.find(x=>x[0]==='event');assert.equal(event[2].page_location,origin+path);assert.equal(event[2].page_referrer,'https://example.com/');
 assert(!JSON.stringify(rows).includes('email=test'));assert.equal(m.win['ga-disable-'+MEASUREMENT_ID],false);
});
test('withdrawal disables collection and clears only GA cookies; no duplicate view on reaccept',()=>{
 const m=mock();m.controller.choose('allow');m.controller.choose('decline');assert.equal(m.win['ga-disable-'+MEASUREMENT_ID],true);
 assert(m.cookies.some(x=>x.startsWith('_ga=')));assert(m.cookies.every(x=>!x.startsWith('theme=')));
 const consent=m.win.dataLayer.map(x=>Array.from(x)).filter(x=>x[0]==='consent').at(-1);assert.equal(consent[2].analytics_storage,'denied');
 m.controller.choose('allow');assert.equal(m.scripts.length,1);assert.equal(m.win.dataLayer.map(x=>Array.from(x)).filter(x=>x[0]==='event').length,1);
});
test('preview, noncanonical, expired or corrupt preferences fail closed',()=>{
 for(const cfg of [{site:'http://localhost:4321'},{site:'https://preview.workers.dev'},{href:origin+path+'?q=personal'},{href:origin+'/about/'}]){const m=mock(cfg);m.controller.choose('allow');assert.equal(m.scripts.length,0);assert.equal(m.win.dataLayer,undefined);}
 assert.equal(parseAnalyticsChoice('bad',now),null);assert.equal(parseAnalyticsChoice(JSON.stringify({choice:'allow',at:now-CONSENT_DAYS*86400000}),now),null);
 const m=mock({stored:JSON.stringify({choice:'allow',at:now-1000})});assert.equal(m.controller.restore(),'allow');assert.equal(m.scripts.length,1);
 assert.equal(analyticsPageInfo({origin,pathname:path},origin+path+'#private','title'),null);
});
