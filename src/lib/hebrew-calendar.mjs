import {dateToJdn,jdnToCalendar,formatCalendarDate} from './calendar-converter.mjs';
export const MIN_GREGORIAN_YEAR=360;
export const MAX_GREGORIAN_YEAR=9999;
export const MIN_HEBREW_YEAR=4120;
export const MAX_HEBREW_YEAR=13760;
export const GREGORIAN_MONTHS=Object.freeze(['January','February','March','April','May','June','July','August','September','October','November','December']);
export const HEBREW_MONTH_LABELS=Object.freeze({tishrei:'Tishrei',cheshvan:'Cheshvan',kislev:'Kislev',tevet:'Tevet',shevat:'Shevat',adar:'Adar',adar1:'Adar I',adar2:'Adar II',nisan:'Nisan',iyar:'Iyar',sivan:'Sivan',tammuz:'Tammuz',av:'Av',elul:'Elul'});
const dayNames=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const minJdn=dateToJdn({year:MIN_GREGORIAN_YEAR,month:1,day:1},'gregorian');
const maxJdn=dateToJdn({year:MAX_GREGORIAN_YEAR,month:12,day:31},'gregorian');
function whole(value,min,max,label){const s=String(value??'').trim();if(!/^\d{1,5}$/.test(s))throw Error('Enter a whole '+label+'.');const v=Number(s);if(v<min||v>max)throw Error('Enter '+label+' from '+min+' to '+max+'.');return v;}
export function isHebrewLeapYear(year){return (7*year+1)%19<7;}
// Traditional computed Hebrew calendar: 1080 parts per hour, 29 days 12 hours
// 793 parts per mean lunation, and the four Rosh Hashanah postponement rules.
// USNO Jewish Calendar and Explanatory Supplement, ch. 15, document the rules.
function elapsedDays(year){
 const months=Math.floor((235*year-234)/19);
 const parts=204+793*(months%1080);
 const hours=5+12*months+793*Math.floor(months/1080)+Math.floor(parts/1080);
 let day=1+29*months+Math.floor(hours/24);
 const molad=(hours%24)*1080+(parts%1080);
 if(molad>=19440 || (day%7===2&&molad>=9924&&!isHebrewLeapYear(year)) || (day%7===1&&molad>=16789&&isHebrewLeapYear(year-1)))day++;
 if([0,3,5].includes(day%7))day++;
 return day;
}
// 1 Tishrei 5784 is 2023-09-16 Gregorian, independently tabulated by Hebcal.
// Anchor the elapsed-day count to the same noon integer JDN used by the site.
const HEBREW_EPOCH=dateToJdn({year:2023,month:9,day:16},'gregorian')-elapsedDays(5784);
export function hebrewNewYearJdn(year){return HEBREW_EPOCH+elapsedDays(year);}
export function hebrewYearLength(year){return hebrewNewYearJdn(year+1)-hebrewNewYearJdn(year);}
/** @returns {Array<{ key: keyof typeof HEBREW_MONTH_LABELS; label: string; days: number; index: number }>} */
export function hebrewMonths(year){
 const y=whole(year,MIN_HEBREW_YEAR,MAX_HEBREW_YEAR,'Hebrew year');
 const length=hebrewYearLength(y),leap=isHebrewLeapYear(y);
 const pairs=[['tishrei',30],['cheshvan',length%10===5?30:29],['kislev',length%10===3?29:30],['tevet',29],['shevat',30],...(leap?[['adar1',30],['adar2',29]]:[['adar',29]]),['nisan',30],['iyar',29],['sivan',30],['tammuz',29],['av',30],['elul',29]];
 return pairs.map(([key,days],i)=>({key,label:HEBREW_MONTH_LABELS[key],days,index:i+1}));
}
function checkSpan(jdn){if(!Number.isInteger(jdn)||jdn<minJdn||jdn>maxJdn)throw Error('Supported Gregorian dates are 1 January '+MIN_GREGORIAN_YEAR+' through 31 December '+MAX_GREGORIAN_YEAR+'.');return jdn;}
export function hebrewToJdn({year,month,day}){
 const y=whole(year,MIN_HEBREW_YEAR,MAX_HEBREW_YEAR,'Hebrew year');
 const months=hebrewMonths(y),index=months.findIndex(m=>m.key===month);
 if(index<0)throw Error('Choose a Hebrew month available in this year (Adar differs in common and leap years).');
 const d=whole(day,1,months[index].days,'day in '+months[index].label);
 return checkSpan(hebrewNewYearJdn(y)+months.slice(0,index).reduce((sum,m)=>sum+m.days,0)+d-1);
}
export function jdnToHebrew(jdn){
 checkSpan(jdn);
 let lo=MIN_HEBREW_YEAR,hi=MAX_HEBREW_YEAR;
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(hebrewNewYearJdn(mid)<=jdn)lo=mid;else hi=mid-1;}
 const year=lo,yearDay=jdn-hebrewNewYearJdn(year)+1,yearLength=hebrewYearLength(year);
 let remain=yearDay;const list=hebrewMonths(year);let m=list[0];
 for(const item of list){m=item;if(remain<=item.days)break;remain-=item.days;}
 return {year,month:m.key,monthName:m.label,monthIndex:m.index,monthDays:m.days,day:remain,yearDay,yearLength,leap:isHebrewLeapYear(year),label:remain+' '+m.label+' '+year+' AM'};
}
export function convertHebrewDate({source,year,month,day}){
 if(!['gregorian','hebrew'].includes(source))throw Error('Choose Gregorian or Hebrew calendar.');
 const jdn=source==='gregorian'?checkSpan(dateToJdn({year,month,day},'gregorian')):hebrewToJdn({year,month,day});
 const hebrew=jdnToHebrew(jdn);
 const gregorian=formatCalendarDate(jdnToCalendar(jdn,'gregorian'));
 return {hebrew,gregorian,jdn,weekday:dayNames[jdn%7],yearType:(hebrew.leap?'Leap year':'Common year')+' ('+hebrew.yearLength+' days)'};
}

