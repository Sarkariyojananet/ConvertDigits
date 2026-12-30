import {toExtendedRoman,fromExtendedRoman,toCalculatorInput,MAX_EXTENDED_ROMAN} from './roman-extended.mjs';
const ops={add:'+',subtract:'−',multiply:'×',divide:'÷'};
export function parseRomanOperand(input){
  const raw=String(input).trim();
  if(/^[0-9]{1,7}$/.test(raw)){const n=Number(raw);toExtendedRoman(n);return n;}
  return fromExtendedRoman(raw);
}
function gcd(a,b){while(b){const next=a%b;a=b;b=next;}return Math.abs(a);}
export function calculateRoman(first,second,operation){
  if(!Object.hasOwn(ops,operation))throw Error('Choose addition, subtraction, multiplication or division.');
  const a=parseRomanOperand(first),b=parseRomanOperand(second);
  let numerator=0,denominator=1;
  if(operation==='add')numerator=a+b;
  else if(operation==='subtract')numerator=a-b;
  else if(operation==='multiply')numerator=a*b;
  else {numerator=a;denominator=b;}
  const divisor=gcd(numerator,denominator);
  numerator/=divisor;denominator/=divisor;
  const number=numerator/denominator;
  let remainder=denominator;
  while(remainder%2===0)remainder/=2;
  while(remainder%5===0)remainder/=5;
  const approximate=remainder!==1;
  const decimalText=approximate?'≈ '+number.toFixed(6).replace(/0+$/,'').replace(/\.$/,''):String(number);
  const roman=denominator===1&&number>=1&&number<=MAX_EXTENDED_ROMAN?toExtendedRoman(number):null;
  const ascii=roman?toCalculatorInput(number):null;
  const note=roman?(number>3999?'Extended notation. Calculator input: '+ascii:'Standard Roman numeral result.'):denominator!==1?'Fractional values have no representation in this Roman numeral convention.':number===0?'Zero has no representation in this Roman numeral convention.':number<0?'Negative values have no representation in this Roman numeral convention.':'The result is above 1,000,000, the supported Roman numeral limit.';
  return {a,b,aRoman:toExtendedRoman(a),bRoman:toExtendedRoman(b),operation:ops[operation],numerator,denominator,decimalText,exact:denominator===1?String(numerator):numerator+'/'+denominator,roman,ascii,note,approximate};
}