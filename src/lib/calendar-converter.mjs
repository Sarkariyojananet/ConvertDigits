const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKDAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export const CALENDARS=Object.freeze({gregorian:'Gregorian',julian:'Julian'});
function calendarType(calendar){if(!Object.hasOwn(CALENDARS,calendar))throw Error('Choose Gregorian or Julian calendar.');return calendar;}
function whole(input,min,max,label){const s=String(input??'').trim();if(!/^\d{1,7}$/.test(s))throw Error('Enter a whole '+label+'.');const n=Number(s);if(n<min||n>max)throw Error('Enter '+label+' from '+min.toLocaleString('en-US')+' to '+max.toLocaleString('en-US')+'.');return n;}
export function leapYear(year,calendar){calendarType(calendar);return year%4===0&&(calendar==='julian'||year%100!==0||year%400===0);}
export function monthDays(year,month,calendar){return [31,leapYear(year,calendar)?29:28,31,30,31,30,31,31,30,31,30,31][month-1];}
export function validateCalendarDate({year,month,day},calendar){calendarType(calendar);const y=whole(year,1,9999,'year'),m=whole(month,1,12,'month'),d=whole(day,1,31,'day');if(d>monthDays(y,m,calendar))throw Error('That day does not exist in the selected '+CALENDARS[calendar]+' month and year.');return {year:y,month:m,day:d};}
// Integer day count labels the calendar day at Greenwich noon. See USNO's
// Julian Date Converter and the Explanatory Supplement, chapter 15.
function dayNumber(y,m,d,calendar){const a=Math.floor((14-m)/12),year=y+4800-a,month=m+12*a-3;const base=d+Math.floor((153*month+2)/5)+365*year+Math.floor(year/4);return calendar==='gregorian'?base-Math.floor(year/100)+Math.floor(year/400)-32045:base-32083;}
export function dateToJdn(input,calendar){const {year,month,day}=validateCalendarDate(input,calendar);return dayNumber(year,month,day,calendar);}
const bounds=Object.fromEntries(Object.keys(CALENDARS).map(c=>[c,[dayNumber(1,1,1,c),dayNumber(9999,12,31,c)]]));
export const MIN_JDN=Math.min(...Object.values(bounds).map(x=>x[0]));
export const MAX_JDN=Math.max(...Object.values(bounds).map(x=>x[1]));
export function jdnToCalendar(jdn,calendar){
 calendarType(calendar);if(!Number.isInteger(jdn))throw Error('Enter an integer Julian day number.');
 const [min,max]=bounds[calendar];if(jdn<min||jdn>max)return null;
 let lo=1,hi=9999;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(dayNumber(mid,1,1,calendar)<=jdn)lo=mid;else hi=mid-1;}
 const year=lo;let month=1;while(month<12&&dayNumber(year,month+1,1,calendar)<=jdn)month++;
 return {year,month,day:jdn-dayNumber(year,month,1,calendar)+1};
}
export function formatCalendarDate(date){if(!date)return null;return {...date,iso:[String(date.year).padStart(4,'0'),String(date.month).padStart(2,'0'),String(date.day).padStart(2,'0')].join('-'),label:date.day+' '+MONTHS[date.month-1]+' '+date.year+' CE'};}
export function convertCalendarDate({source,year,month,day,jdn}){
 let number;if(source==='jdn')number=whole(jdn,MIN_JDN,MAX_JDN,'Julian day number');else number=dateToJdn({year,month,day},source);
 return {gregorian:formatCalendarDate(jdnToCalendar(number,'gregorian')),julian:formatCalendarDate(jdnToCalendar(number,'julian')),jdn:number,jdMidnight:number-0.5,mjd:number-2400001,weekday:WEEKDAYS[number%7]};
}

