// Minute precision, time of day only. No date or time-zone interpretation.
export function formatTime(hour,minute){
 if(!Number.isInteger(hour)||hour<0||hour>23||!Number.isInteger(minute)||minute<0||minute>59)throw Error('Enter a valid hour and minute.');
 const h=String(hour).padStart(2,'0'),m=String(minute).padStart(2,'0'),period=hour<12?'AM':'PM',hour12=hour%12||12;
 return {hour,minute,period,civilian:`${hour12}:${m} ${period}`,clock24:`${h}:${m}`,military:h+m};
}
export function from12Hour(value,period){
 const match=/^(\d{1,2}):(\d{2})$/.exec(String(value??'').trim());
 if(!match)throw Error('Enter a 12-hour time as H:MM, for example 8:30.');
 const h=Number(match[1]),m=Number(match[2]);
 if(h<1||h>12||m>59)throw Error('Use an hour from 1 to 12 and minutes from 00 to 59.');
 if(period!=='AM'&&period!=='PM')throw Error('Choose AM or PM.');
 return formatTime(h%12+(period==='PM'?12:0),m);
}
export function from24Hour(value){
 const s=String(value??'').trim(),match=/^(\d{2}):?(\d{2})$/.exec(s);
 if(!match)throw Error('Enter HH:MM or four military digits, for example 07:45 or 0745.');
 const h=Number(match[1]),m=Number(match[2]);
 if(h===24&&m===0)throw Error('24:00 or 2400 can denote the end of a dated day. Use 00:00 (0000) for midnight at the start of a day.');
 if(h>23||m>59)throw Error('Use a 24-hour time from 00:00 through 23:59.');
 return formatTime(h,m);
}
