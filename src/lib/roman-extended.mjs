import {toRoman,fromRoman} from './roman.mjs';
export const MAX_EXTENDED_ROMAN=1000000;
const OVERLINE='\u0305';
function parseNumber(input){
  const text=String(input).trim();
  if(!/^\d{1,7}$/.test(text))throw Error('Enter a whole number from 1 to 1,000,000.');
  const n=Number(text);
  if(n<1||n>MAX_EXTENDED_ROMAN)throw Error('Enter a whole number from 1 to 1,000,000.');
  return n;
}
export function toExtendedRoman(input){
  const n=parseNumber(input);
  if(n<=3999)return toRoman(n);
  const thousands=Math.floor(n/1000),remainder=n%1000;
  return Array.from(toRoman(thousands),letter=>letter+OVERLINE).join('')+(remainder?toRoman(remainder):'');
}
export function toCalculatorInput(input){
  return toExtendedRoman(input).replace(/([IVXLCDM])\u0305/g,'_$1');
}
export function fromExtendedRoman(input){
  const raw=String(input).trim();
  if(!raw||raw.length>40||! /^(?:_[IVXLCDMivxlcdm]|[IVXLCDMivxlcdm]\u0305|[IVXLCDMivxlcdm])+$/.test(raw))
    throw Error('Enter standard Roman letters, overlined letters, or an underscore before each overlined letter, such as _I_V.');
  const tokens=raw.toUpperCase().match(/_[IVXLCDM]|[IVXLCDM]\u0305|[IVXLCDM]/g);
  let high='',low='',ordinary=false;
  for(const t of tokens){
    if(t.length===2){if(ordinary)throw Error('Overlined thousands must come before ordinary Roman symbols.');high+=t.startsWith('_')?t[1]:t[0];}
    else {ordinary=true;low+=t;}
  }
  if(!high){
    try{return fromRoman(low);}
    catch{throw Error('Enter a valid Roman numeral from 1 to 1,000,000 (I to M\u0305). Use standard letters through MMMCMXCIX (e.g., XIV), or overlines / underscore prefixes for thousands (e.g., I\u0305V\u0305 or _I_V for 4,000).');}
  }
  const h=fromRoman(high),l=low?fromRoman(low):0;
  if(h>1000||l>=1000||h*1000+l>MAX_EXTENDED_ROMAN)
    throw Error('Use overlined thousands followed by at most 999 ordinary units, up to 1,000,000 total.');
  return h*1000+l;
}
