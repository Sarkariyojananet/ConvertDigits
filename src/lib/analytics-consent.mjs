// Only the owner-approved ConvertDigits GA4 property. No GTM container or advertising tags.
export const MEASUREMENT_ID='G-J0KRBEEKDS';
export const CONSENT_KEY='convertdigits-analytics-consent-v1';
export const CONSENT_DAYS=180;
const MAX_AGE=CONSENT_DAYS*86400000;
const SITE='https://convertdigits.com';
const noAds={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
export function parseAnalyticsChoice(raw,now=Date.now()){
 try{const v=JSON.parse(raw||'null');return v && (v.choice==='allow'||v.choice==='decline') &&
   Number.isFinite(v.at) && v.at<=now && now-v.at<MAX_AGE?v.choice:null;}catch{return null;}
}
export function analyticsPageInfo(location, canonicalHref, title, referrer=''){
 try{
  const canonical=new URL(canonicalHref);
  if(location.origin!==SITE||canonical.origin!==SITE||canonical.pathname!==location.pathname||canonical.search||canonical.hash)return null;
  let safeReferrer='';
  if(referrer){const r=new URL(referrer);if(r.protocol==='https:'||r.protocol==='http:')safeReferrer=r.origin===SITE?r.origin+r.pathname:r.origin+'/';}
  return {page_location:canonical.href,page_title:title,page_referrer:safeReferrer};
 }catch{return null;}
}
export function createAnalyticsController(win,doc,clock=Date.now){
 const disabledKey='ga-disable-'+MEASUREMENT_ID;
 let state=null,started=false,pageViewSent=false;
 win[disabledKey]=true;
 function read(){try{return parseAnalyticsChoice(win.localStorage.getItem(CONSENT_KEY),clock());}catch{return null;}}
 function persist(choice){try{win.localStorage.setItem(CONSENT_KEY,JSON.stringify({choice,at:clock()}));}catch{}}
 function clearCookies(){
  // Delete only GA cookies for this site; no unrelated storage.
  try{const names=doc.cookie.split(';').map(v=>v.trim().split('=')[0]).filter(n=>/^_ga(?:_[A-Z0-9]+)?$/.test(n));
  for(const n of names){doc.cookie=n+'=; Max-Age=0; path=/; SameSite=Lax; Secure';doc.cookie=n+'=; Max-Age=0; path=/; domain=convertdigits.com; SameSite=Lax; Secure';}}catch{}
 }
 function stop(){
  win[disabledKey]=true;
  if(started&&typeof win.gtag==='function')win.gtag('consent','update',{analytics_storage:'denied',...noAds});
  if(win.location.origin===SITE)clearCookies();
 }
 function start(){
  const page=analyticsPageInfo(win.location,doc.querySelector('link[rel="canonical"]')?.href,doc.title,doc.referrer);
  if(!page)return; // Local, preview, and noncanonical pages never load GA.
  win[disabledKey]=false;
  if(!started){
   started=true;
   win.dataLayer=win.dataLayer||[];
   win.gtag=function(){win.dataLayer.push(arguments);};
   // Basic consent mode: even the denied defaults are queued only after the visitor opted in.
   win.gtag('consent','default',{analytics_storage:'denied',...noAds});
   win.gtag('consent','update',{analytics_storage:'granted',...noAds});
   win.gtag('set',{...page,ads_data_redaction:true,url_passthrough:false});
   win.gtag('js',new Date(clock()));
   win.gtag('config',MEASUREMENT_ID,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:CONSENT_DAYS*86400,cookie_update:false});
   const tag=doc.createElement('script');tag.id='cd-ga4-tag';tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+MEASUREMENT_ID;doc.head.appendChild(tag);
  }else win.gtag('consent','update',{analytics_storage:'granted',...noAds});
  if(!pageViewSent){pageViewSent=true;win.gtag('event','page_view',{...page,send_to:MEASUREMENT_ID});}
 }
 function apply(choice,save=true){
  state=choice==='allow'||choice==='decline'?choice:null;
  if(save&&state)persist(state);
  if(state==='allow')start();else stop();
  return state;
 }
 return {restore:()=>apply(read(),false),choose:choice=>apply(choice,true),get state(){return state;}};
}
