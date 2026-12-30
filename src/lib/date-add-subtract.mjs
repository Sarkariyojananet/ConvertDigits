const DAY_MS=86400000;
const WEEKDAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MIN_DAY=-719162, MAX_DAY=2932896;

function makeUtcDate(year,month,day){
  const value=new Date(0);
  value.setUTCFullYear(year,month-1,day);
  return value;
}

function daysInMonth(year,month){
  if(month===2)return (year%4===0&&(year%100!==0||year%400===0))?29:28;
  return [4,6,9,11].includes(month)?30:31;
}

function parseDate(text){
  if(typeof text!=='string')throw new TypeError('Enter a date in YYYY-MM-DD format.');
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
  if(!m)throw new TypeError('Enter a date in YYYY-MM-DD format.');
  const year=Number(m[1]),month=Number(m[2]),day=Number(m[3]);
  if(year<1||month<1||month>12||day<1||day>daysInMonth(year,month))throw new RangeError('Enter a valid Gregorian calendar date in years 0001–9999.');
  return {year,month,day,ordinal:makeUtcDate(year,month,day).getTime()/DAY_MS};
}

export function calculateDateOffset({date,operation,amount,unit}){
  const start=parseDate(date);
  if(operation!=='add'&&operation!=='subtract')throw new TypeError('Choose add or subtract.');
  if(!['days','weeks','months','years'].includes(unit))throw new TypeError('Choose a supported calendar unit.');
  if(typeof amount!=='string'||!/^\d{1,12}$/.test(amount.trim()))throw new TypeError('Enter a positive whole number.');
  const quantity=Number(amount.trim());
  if(!Number.isSafeInteger(quantity)||quantity<1)throw new TypeError('Enter a positive whole number.');
  const sign=operation==='add'?1:-1;
  let ordinal,clamped=false;
  if(unit==='days'||unit==='weeks'){
    ordinal=start.ordinal+sign*quantity*(unit==='weeks'?7:1);
  }else{
    const targetIndex=(start.year-1)*12+(start.month-1)+sign*quantity*(unit==='years'?12:1);
    if(targetIndex<0||targetIndex>=9999*12)throw new RangeError('The result is outside years 0001–9999.');
    const year=Math.floor(targetIndex/12)+1,month=targetIndex%12+1;
    const day=Math.min(start.day,daysInMonth(year,month));
    clamped=day!==start.day;
    ordinal=makeUtcDate(year,month,day).getTime()/DAY_MS;
  }
  if(ordinal<MIN_DAY||ordinal>MAX_DAY)throw new RangeError('The result is outside years 0001–9999.');
  const d=new Date(ordinal*DAY_MS);
  const result=d.toISOString().slice(0,10);
  return {date:result,weekday:WEEKDAYS[d.getUTCDay()],calendarDays:Math.abs(ordinal-start.ordinal),clamped,originalDay:start.day,resultDay:d.getUTCDate()};
}
