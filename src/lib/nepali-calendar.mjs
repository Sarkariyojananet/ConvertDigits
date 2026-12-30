/*! @preserve
 * Month-length data derived from nepali-date-converter v3.4.2.
 * Source: https://github.com/subeshb1/Nepali-Date/blob/f14e039965ec50ebe0a5954b5eff006957238b9e/src/date-config.ts
 * Source range: BS 2000–2090; this tool uses only BS 2000–2083.
MIT License

Copyright (c) 2020 Subesh Bhandari <subeshb1@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 */
export const MIN_BS_YEAR=2000;
export const MAX_BS_YEAR=2083;
export const MIN_AD_YEAR=1943;
export const MAX_AD_YEAR=2027;
export const GREGORIAN_MONTHS=Object.freeze(['January','February','March','April','May','June','July','August','September','October','November','December']);
export const BS_MONTHS=Object.freeze(['Baisakh','Jestha','Asar','Shrawan','Bhadra','Ashwin','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra']);
export const DATA_SOURCE='nepali-date-converter 3.4.2 (MIT), BS 2000–2083';
const MONTH_LENGTHS=[
  [30,32,31,32,31,30,30,30,29,30,29,31], // 2000
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2001
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2002
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2003
  [30,32,31,32,31,30,30,30,29,30,29,31], // 2004
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2005
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2006
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2007
  [31,31,31,32,31,31,29,30,30,29,29,31], // 2008
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2009
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2010
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2011
  [31,31,31,32,31,31,29,30,30,29,30,30], // 2012
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2013
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2014
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2015
  [31,31,31,32,31,31,29,30,30,29,30,30], // 2016
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2017
  [31,32,31,32,31,30,30,29,30,29,30,30], // 2018
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2019
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2020
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2021
  [31,32,31,32,31,30,30,30,29,29,30,30], // 2022
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2023
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2024
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2025
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2026
  [30,32,31,32,31,30,30,30,29,30,29,31], // 2027
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2028
  [31,31,32,31,32,30,30,29,30,29,30,30], // 2029
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2030
  [30,32,31,32,31,30,30,30,29,30,29,31], // 2031
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2032
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2033
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2034
  [30,32,31,32,31,31,29,30,30,29,29,31], // 2035
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2036
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2037
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2038
  [31,31,31,32,31,31,29,30,30,29,30,30], // 2039
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2040
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2041
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2042
  [31,31,31,32,31,31,29,30,30,29,30,30], // 2043
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2044
  [31,32,31,32,31,30,30,29,30,29,30,30], // 2045
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2046
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2047
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2048
  [31,32,31,32,31,30,30,30,29,29,30,30], // 2049
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2050
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2051
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2052
  [31,32,31,32,31,30,30,30,29,29,30,30], // 2053
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2054
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2055
  [31,31,32,31,32,30,30,29,30,29,30,30], // 2056
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2057
  [30,32,31,32,31,30,30,30,29,30,29,31], // 2058
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2059
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2060
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2061
  [30,32,31,32,31,31,29,30,29,30,29,31], // 2062
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2063
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2064
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2065
  [31,31,31,32,31,31,29,30,30,29,29,31], // 2066
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2067
  [31,31,32,32,31,30,30,29,30,29,30,30], // 2068
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2069
  [31,31,31,32,31,31,29,30,30,29,30,30], // 2070
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2071
  [31,32,31,32,31,30,30,29,30,29,30,30], // 2072
  [31,32,31,32,31,30,30,30,29,29,30,31], // 2073
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2074
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2075
  [31,32,31,32,31,30,30,30,29,29,30,30], // 2076
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2077
  [31,31,31,32,31,31,30,29,30,29,30,30], // 2078
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2079
  [31,32,31,32,31,30,30,30,29,29,30,30], // 2080
  [31,32,31,32,31,30,30,30,29,30,29,31], // 2081
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2082
  [31,31,32,31,31,31,30,29,30,29,30,30], // 2083
];
const DAY=86_400_000;
const EPOCH=Date.UTC(1943,3,14);
const WEEKS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const sum=values=>values.reduce((a,b)=>a+b,0);
const yearStarts=[0];
for(const row of MONTH_LENGTHS)yearStarts.push(yearStarts.at(-1)+sum(row));
const totalDays=yearStarts.at(-1);
const pad=n=>String(n).padStart(2,'0');
const numeric=(y,m,d)=>String(y)+'-'+pad(m)+'-'+pad(d);
function fromMillis(ms) {const d=new Date(ms);return {year:d.getUTCFullYear(),month:d.getUTCMonth()+1,day:d.getUTCDate()};}
export const MIN_AD_DATE='1943-04-14';
const endDate=fromMillis(EPOCH+(totalDays-1)*DAY);
export const MAX_AD_DATE=numeric(endDate.year,endDate.month,endDate.day);
export const MIN_BS_DATE='2000-01-01';
export const MAX_BS_DATE=numeric(MAX_BS_YEAR,12,MONTH_LENGTHS.at(-1).at(-1));
function integer(field,label,min,max){
  const raw=String(field??'').trim();
  if(!/^\d{1,4}$/.test(raw))throw Error('Enter a whole '+label+'.');
  const n=Number(raw);
  if(n<min||n>max)throw Error('Enter '+label+' from '+min+' to '+max+'.');
  return n;
}
export function bsMonthLength(year,month){
 const y=integer(year,'BS year',MIN_BS_YEAR,MAX_BS_YEAR),m=integer(month,'month',1,12);
 return MONTH_LENGTHS[y-MIN_BS_YEAR][m-1];
}
function bsOffset(input){
 const year=integer(input.year,'BS year',MIN_BS_YEAR,MAX_BS_YEAR),month=integer(input.month,'month',1,12);
 const row=MONTH_LENGTHS[year-MIN_BS_YEAR],day=integer(input.day,'day',1,row[month-1]);
 return yearStarts[year-MIN_BS_YEAR]+sum(row.slice(0,month-1))+day-1;
}
function adOffset(input){
 const y=integer(input.year,'AD year',MIN_AD_YEAR,MAX_AD_YEAR),m=integer(input.month,'month',1,12),d=integer(input.day,'day',1,31);
 const ms=Date.UTC(y,m-1,d),actual=fromMillis(ms);
 if(actual.year!==y||actual.month!==m||actual.day!==d)throw Error('That day does not exist in the selected Gregorian month and year.');
 const offset=(ms-EPOCH)/DAY;
 if(offset<0||offset>=totalDays)throw Error('Supported Gregorian dates are '+MIN_AD_DATE+' through '+MAX_AD_DATE+'.');
 return offset;
}
function bsAt(offset){
 let a=0,b=MONTH_LENGTHS.length-1;
 while(a<b){const mid=Math.ceil((a+b)/2);if(yearStarts[mid]<=offset)a=mid;else b=mid-1;}
 let remaining=offset-yearStarts[a],m=0;while(remaining>=MONTH_LENGTHS[a][m]){remaining-=MONTH_LENGTHS[a][m];m++;}
 return {year:MIN_BS_YEAR+a,month:m+1,day:remaining+1};
}
export function convertNepaliDate(input){
 if(input.source!=='gregorian'&&input.source!=='bs')throw Error('Choose Gregorian (AD) or Nepali (BS) calendar.');
 const offset=input.source==='bs'?bsOffset(input):adOffset(input);
 const ms=EPOCH+offset*DAY,ad=fromMillis(ms),bs=bsAt(offset);
 const row=MONTH_LENGTHS[bs.year-MIN_BS_YEAR],yearDay=offset-yearStarts[bs.year-MIN_BS_YEAR]+1;
 return {
  gregorian:{...ad,numeric:numeric(ad.year,ad.month,ad.day),label:ad.day+' '+GREGORIAN_MONTHS[ad.month-1]+' '+ad.year+' AD'},
  bs:{...bs,numeric:numeric(bs.year,bs.month,bs.day),label:bs.day+' '+BS_MONTHS[bs.month-1]+' '+bs.year+' BS',yearDay,monthLength:row[bs.month-1],yearLength:sum(row)},
  weekday:WEEKS[new Date(ms).getUTCDay()],jdn:Math.floor(ms/DAY)+2440588
 };
}
