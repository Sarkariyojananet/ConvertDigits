// ISO 8601 week dates: week 1 contains 4 January (equivalently the first
// Thursday); Monday is day 1. Use UTC calendar arithmetic to avoid DST.
export const ISO_WEEKDAYS=Object.freeze(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']);
const DAY=86400000;
function integer(value,min,max,label){
 const s=String(value??'').trim();
 if(!/^\d{1,4}$/.test(s)||Number(s)<min||Number(s)>max)throw Error(`Enter ${label} from ${min} to ${max}.`);
 return Number(s);
}
function dateUTC(year,month,day){
 const date=new Date(0);
 date.setUTCFullYear(year,month-1,day);
 return date;
}
function validDate(date){
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Enter a date in YYYY-MM-DD format.');
 const [y,m,d]=date.split('-').map(Number);
 const day=dateUTC(y,m,d);
 if(y<1||y>9999||day.getUTCFullYear()!==y||day.getUTCMonth()!==m-1||day.getUTCDate()!==d)throw Error('Enter a valid Gregorian date from 0001-01-01 to 9999-12-31.');
 return day;
}
const weekday=d=>(d.getUTCDay()+6)%7+1;
const shift=(d,days)=>new Date(d.getTime()+days*DAY);
const monday=d=>shift(d,1-weekday(d));
const weekOne=year=>monday(dateUTC(year,1,4));
const formatDate=d=>d.toISOString().split('T')[0];
export function weeksInISOYear(value){
 const year=integer(value,1,9999,'ISO week-year');
 return (weekOne(year+1)-weekOne(year))/(7*DAY);
}
export function isoWeekFromDate(input){
 const date=validDate(input),start=monday(date),end=shift(start,6),year=shift(start,3).getUTCFullYear();
 const week=(start-weekOne(year))/(7*DAY)+1,day=weekday(date);
 return {date:formatDate(date),year,week,day,weekday:ISO_WEEKDAYS[day-1],start:formatDate(start),end:formatDate(end),weeksInYear:weeksInISOYear(year),iso:`${String(year).padStart(4,'0')}-W${String(week).padStart(2,'0')}-${day}`};
}
export function dateFromISOWeek({year:inputYear,week:inputWeek,day:inputDay}){
 const year=integer(inputYear,1,9999,'ISO week-year'),week=integer(inputWeek,1,weeksInISOYear(year),'week number for this ISO year'),day=integer(inputDay,1,7,'weekday');
 const date=shift(weekOne(year),(week-1)*7+day-1);
 if(date.getUTCFullYear()<1||date.getUTCFullYear()>9999)throw Error('This weekday falls outside the supported Gregorian date range.');
 return isoWeekFromDate(formatDate(date));
}

