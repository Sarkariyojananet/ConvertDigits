import {parseGregorianIso} from './date-difference.mjs';
const DAY=86400;
export function parseClock(value,label='Time'){
 if(typeof value!=='string')throw Error('Enter '+label.toLowerCase()+'.');
 const m=/^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
 if(!m||Number(m[1])>23||Number(m[2])>59||Number(m[3]||0)>59)throw Error('Enter a valid '+label.toLowerCase()+' using a 24-hour clock (00:00 to 23:59:59).');
 return Number(m[1])*3600+Number(m[2])*60+Number(m[3]||0);
}
export function formatDuration(value){
 if(!Number.isSafeInteger(value)||value<0)throw Error('Invalid duration.');
 const d=Math.floor(value/DAY),h=Math.floor(value%DAY/3600),m=Math.floor(value%3600/60),s=value%60;
 return (d?d+'d ':'')+h+'h '+m+'m '+s+'s';
}
/** @param {{ startTime: string; endTime: string; mode?: string; dayOffset?: string; startDate?: string; endDate?: string; breakMinutes?: string }} options */
export function timeDuration({startTime,endTime,mode='clock',dayOffset='same',startDate='',endDate='',breakMinutes=''}={}){
 const start=parseClock(startTime,'Start time'),end=parseClock(endTime,'End time');
 let days;
 if(mode==='clock'){
  if(dayOffset!=='same'&&dayOffset!=='next')throw Error('Choose same day or next day.');
  days=dayOffset==='next'?1:0;
 }else if(mode==='dates'){
  days=parseGregorianIso(endDate,'End date').jdn-parseGregorianIso(startDate,'Start date').jdn;
 }else throw Error('Choose a calculation mode.');
 const gross=days*DAY+end-start;
 if(gross<0)throw Error(mode==='clock'?'End time is before start time. Select next day if the period crosses midnight.':'End date and time must not be before the start.');
 const b=String(breakMinutes??'').trim();
 if(b&&!/^\d{1,10}$/.test(b))throw Error('Enter break length in whole minutes, or leave it blank.');
 const breakSeconds=Number(b||0)*60;
 if(breakSeconds>gross)throw Error('Break time cannot exceed the total duration.');
 const net=gross-breakSeconds;
 return {gross,breakSeconds,net,grossText:formatDuration(gross),breakText:formatDuration(breakSeconds),netText:formatDuration(net),hours:net/3600,minutes:net/60};
}

const MAX_HOURS=1000000;
function boundedWhole(value,max,label){
 const s=String(value??'').trim();
 if(!/^\d{1,7}$/.test(s)||Number(s)>max)throw Error('Enter '+label+' from 0 to '+max+'.');
 return Number(s);
}
export function clockDurationToDecimal({hours,minutes,seconds}={}){
 const h=boundedWhole(hours,MAX_HOURS,'hours'),m=boundedWhole(minutes,59,'minutes'),s=boundedWhole(seconds,59,'seconds');
 const total=h*3600+m*60+s;
 if(total>MAX_HOURS*3600)throw Error('Duration must be at most 1,000,000 hours.');
 const decimal=(total/3600).toFixed(6).replace(/\.?0+$/,'');
 // Check exactness using the displayed decimal as a rational number.
 const [whole,f='']=decimal.split('.');
 const den=10n**BigInt(f.length),num=BigInt(whole)*den+BigInt(f||0);
 const rounded=num*3600n!==BigInt(total)*den;
 return {decimal,seconds:total,clockText:formatDuration(total),rounded};
}
export function decimalHoursToDuration(value){
 const m=/^(\d{1,7})(?:\.(\d{1,6}))?$/.exec(String(value??'').trim());
 if(!m)throw Error('Enter non-negative decimal hours, with up to six decimal places.');
 const den=10n**BigInt((m[2]||'').length),num=BigInt(m[1])*den+BigInt(m[2]||0);
 if(num>BigInt(MAX_HOURS)*den)throw Error('Duration must be at most 1,000,000 hours.');
 const scaled=num*3600n;
 const seconds=Number((scaled+den/2n)/den);
 return {decimal:String(Number(value)),seconds,clockText:formatDuration(seconds),rounded:scaled%den!==0n};
}
