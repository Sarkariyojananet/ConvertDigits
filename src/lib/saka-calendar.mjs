import {dateToJdn,jdnToCalendar,formatCalendarDate,leapYear,validateCalendarDate} from './calendar-converter.mjs';
export const GREGORIAN_MONTHS=Object.freeze(['January','February','March','April','May','June','July','August','September','October','November','December']);
export const SAKA_MONTHS=Object.freeze(['Chaitra','Vaisakha','Jyaishtha','Ashadha','Sravana','Bhadra','Asvina','Kartika','Agrahayana','Pausha','Magha','Phalguna']);
export const MIN_SAKA_YEAR=1879;
export const MAX_SAKA_YEAR=9921;
export const MIN_GREGORIAN_YEAR=1957;
export const MAX_GREGORIAN_YEAR=9999;
const WEEKDAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MIN_JDN=dateToJdn({year:1957,month:3,day:22},'gregorian');
const MAX_JDN=dateToJdn({year:9999,month:12,day:31},'gregorian');
function integer(input,min,max,label){
  const text=String(input??'').trim();
  if(!/^\d{1,4}$/.test(text))throw Error('Enter a whole '+label+'.');
  const n=Number(text);
  if(n<min||n>max)throw Error('Enter '+label+' from '+min.toLocaleString('en-US')+' to '+max.toLocaleString('en-US')+'.');
  return n;
}
// India's civil National Calendar (not the traditional lunisolar Saka era).
// IMD Positional Astronomy Centre, Rashtriya Panchang,
// https://packolkata.imd.gov.in/panchang/en/explanation
export function isSakaLeapYear(year){return leapYear(integer(year,MIN_SAKA_YEAR,MAX_SAKA_YEAR,'Saka year')+78,'gregorian');}
export function sakaMonthDays(year,month){
 const m=integer(month,1,12,'month');
 const leap=isSakaLeapYear(year);
 return m===1?(leap?31:30):m<=6?31:30;
}
function yearStart(year){
 const g=year+78;
 return dateToJdn({year:g,month:3,day:leapYear(g,'gregorian')?21:22},'gregorian');
}
function checkRange(jdn){
 if(jdn<MIN_JDN||jdn>MAX_JDN)throw Error('Supported dates run from 22 March 1957 to 31 December 9999 Gregorian (1 Chaitra 1879 to 10 Pausha 9921 Saka).');
 return jdn;
}
export function sakaToJdn({year,month,day}){
 const y=integer(year,MIN_SAKA_YEAR,MAX_SAKA_YEAR,'Saka year'),m=integer(month,1,12,'month'),d=integer(day,1,31,'day');
 if(d>sakaMonthDays(y,m))throw Error(SAKA_MONTHS[m-1]+' has only '+sakaMonthDays(y,m)+' days in this Saka year.');
 let jdn=yearStart(y)+d-1;
 for(let i=1;i<m;i++)jdn+=sakaMonthDays(y,i);
 return checkRange(jdn);
}
export function jdnToSaka(jdn){
 if(!Number.isInteger(jdn))throw Error('Enter an integer day number.');
 checkRange(jdn);
 const g=jdnToCalendar(jdn,'gregorian');
 let year=g.year-78;
 if(jdn<yearStart(year))year--;
 let offset=jdn-yearStart(year),month=1;
 const yearDay=offset+1;
 while(offset>=sakaMonthDays(year,month)){offset-=sakaMonthDays(year,month);month++;}
 const day=offset+1;
 return {year,month,day,monthName:SAKA_MONTHS[month-1],label:day+' '+SAKA_MONTHS[month-1]+' '+year+' Saka',numeric:[String(year).padStart(4,'0'),String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-'),yearDay,leap:isSakaLeapYear(year)};
}
export function convertSakaDate({source,year,month,day}){
 let jdn;
 if(source==='gregorian'){
  const date=validateCalendarDate({year,month,day},'gregorian');
  jdn=checkRange(dateToJdn(date,'gregorian'));
 }else if(source==='saka')jdn=sakaToJdn({year,month,day});
 else throw Error('Choose Gregorian or Indian National Saka calendar.');
 return {gregorian:formatCalendarDate(jdnToCalendar(jdn,'gregorian')),saka:jdnToSaka(jdn),weekday:WEEKDAYS[jdn%7],jdn};
}

