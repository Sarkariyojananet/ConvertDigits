import { toRoman } from './roman.mjs';
export const DATE_ORDERS=Object.freeze(['DMY','MDY','YMD']);
export const DATE_SEPARATORS=Object.freeze(['.','/','-',' ']);
export function isGregorianLeap(year){return year%4===0&&(year%100!==0||year%400===0);}
export function parseRomanDate(input,order='DMY'){
 if(!DATE_ORDERS.includes(order))throw Error('Choose a supported date order.');
 const parts=String(input).trim().match(/^(\d{1,4})([./-])(\d{1,4})\2(\d{1,4})$/);
 if(!parts)throw Error('Enter three numbers separated by matching slashes, hyphens or periods.');
 const raw=[parts[1],parts[3],parts[4]], values={};
 for(let i=0;i<3;i++){
  const part=order[i],s=raw[i];
  if(part==='Y'&&s.length!==4)throw Error('Use a four-digit year, such as 2026 or 0001.');
  if(part!=='Y'&&s.length>2)throw Error('Day and month must contain one or two digits.');
  values[part]=Number(s);
 }
 const {D:day,M:month,Y:year}=values;
 if(year<1||year>3999)throw Error('Year must be from 0001 to 3999.');
 if(month<1||month>12)throw Error('Month must be from 1 to 12. Check the date order.');
 const max=[31,isGregorianLeap(year)?29:28,31,30,31,30,31,31,30,31,30,31][month-1];
 if(day<1||day>max)throw Error('Day must be from 1 to '+max+' for this month and year.');
 return {day,month,year};
}
export function convertRomanDate(input,order='DMY',separator='.'){
 if(!DATE_SEPARATORS.includes(separator))throw Error('Choose a supported output separator.');
 const {day,month,year}=parseRomanDate(input,order);
 const roman={D:toRoman(day),M:toRoman(month),Y:toRoman(year)};
 const decimal={D:String(day).padStart(2,'0'),M:String(month).padStart(2,'0'),Y:String(year).padStart(4,'0')};
 return {day,month,year,roman:order.split('').map(k=>roman[k]).join(separator),decimal:order.split('').map(k=>decimal[k]).join('/'),iso:decimal.Y+'-'+decimal.M+'-'+decimal.D,components:{day:roman.D,month:roman.M,year:roman.Y}};
}

