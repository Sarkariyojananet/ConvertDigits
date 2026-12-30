import {dateToJdn,jdnToCalendar,formatCalendarDate,validateCalendarDate} from './calendar-converter.mjs';
export const HIJRI_MONTHS=Object.freeze(['Muharram','Safar','Rabi al-Awwal','Rabi al-Thani','Jumada al-Awwal','Jumada al-Thani','Rajab','Shaban','Ramadan','Shawwal','Dhu al-Qidah','Dhu al-Hijjah']);
export const GREGORIAN_MONTHS=Object.freeze(['January','February','March','April','May','June','July','August','September','October','November','December']);
export const HIJRI_EPOCH=1948440;
export const MAX_HIJRI_JDN=dateToJdn({year:9999,month:12,day:31},'gregorian');
const WEEKDAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function whole(value,min,max,label){const s=String(value??'').trim();if(!/^\d{1,4}$/.test(s))throw Error('Enter a whole '+label+'.');const n=Number(s);if(n<min||n>max)throw Error('Enter '+label+' from '+min+' to '+max+'.');return n;}
// Civil (Friday) epoch and type II leap schedule; USNO Explanatory Supplement 15.6.3.
export function hijriLeapYear(year){return (11*year+14)%30<11;}
export function hijriMonthDays(year,month){return month===12?(hijriLeapYear(year)?30:29):month%2===1?30:29;}
function yearStart(year){return HIJRI_EPOCH+354*(year-1)+Math.floor((3+11*year)/30);}
function monthOffset(month){return 29*(month-1)+Math.floor(month/2);}
export function jdnToHijri(jdn){
 if(!Number.isInteger(jdn)||jdn<HIJRI_EPOCH||jdn>MAX_HIJRI_JDN)throw Error('Date outside supported Hijri civil range.');
 let low=1,high=10000;
 while(low<high){const mid=Math.ceil((low+high)/2);if(yearStart(mid)<=jdn)low=mid;else high=mid-1;}
 const year=low;
 let month=1;
 while(month<12&&jdn>=yearStart(year)+monthOffset(month+1))month++;
 const day=jdn-yearStart(year)-monthOffset(month)+1;
 return {year,month,day};
}
export const MAX_HIJRI_DATE=Object.freeze(jdnToHijri(MAX_HIJRI_JDN));
export function hijriToJdn(input){
 const year=whole(input.year,1,MAX_HIJRI_DATE.year,'Hijri year'),month=whole(input.month,1,12,'month'),day=whole(input.day,1,31,'day');
 if(day>hijriMonthDays(year,month))throw Error('That day does not exist in the selected Hijri month and year.');
 const jdn=yearStart(year)+monthOffset(month)+day-1;
 if(jdn>MAX_HIJRI_JDN)throw Error('Date is later than the supported Gregorian limit of 31 December 9999.');
 return jdn;
}
function hijriFormat(date){
 const {year,month,day}=date;
 return {...date,label:day+' '+HIJRI_MONTHS[month-1]+' '+year+' AH',numeric:[String(year).padStart(4,'0'),String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-'),monthName:HIJRI_MONTHS[month-1],isLeap:hijriLeapYear(year),daysInMonth:hijriMonthDays(year,month),dayOfYear:monthOffset(month)+day};
}
export function convertHijriDate({source,year,month,day}){
 let jdn;
 if(source==='hijri')jdn=hijriToJdn({year,month,day});
 else if(source==='gregorian'){const valid=validateCalendarDate({year,month,day},'gregorian');jdn=dateToJdn(valid,'gregorian');if(jdn<HIJRI_EPOCH)throw Error('The supported calendar starts on 19 July 622 Gregorian (1 Muharram 1 AH).');}
 else throw Error('Choose Gregorian or Hijri calendar.');
 return {gregorian:formatCalendarDate(jdnToCalendar(jdn,'gregorian')),hijri:hijriFormat(jdnToHijri(jdn)),jdn,weekday:WEEKDAYS[jdn%7]};
}
