import {parseWordNumber} from './number-to-words.mjs';
export const SCALE_UNITS=Object.freeze([
 {key:'number',label:'Number (units)',power:0},{key:'thousand',label:'Thousand',power:3},{key:'lakh',label:'Lakh',power:5},{key:'million',label:'Million',power:6},{key:'crore',label:'Crore',power:7},{key:'billion',label:'Billion',power:9},{key:'trillion',label:'Trillion',power:12}
]);
function shift(parsed,delta){
 const digits=parsed.digits+parsed.fraction,pos=parsed.digits.length+delta;
 let int,frac;if(pos<=0){int='0';frac='0'.repeat(-pos)+digits;}else if(pos>=digits.length){int=digits+'0'.repeat(pos-digits.length);frac='';}else{int=digits.slice(0,pos);frac=digits.slice(pos);}
 int=int.replace(/^0+(?=\d)/,'');frac=frac.replace(/0+$/,'');return parsed.sign+int+(frac?'.'+frac:'');
}
function group(text,indian=false){const negative=text.startsWith('-'),[whole,fraction]=text.replace(/^-/,'').split('.');let s=whole;if(indian&&whole.length>3)s=whole.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,',')+','+whole.slice(-3);else if(!indian)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,',');return (negative?'-':'')+s+(fraction?'.'+fraction:'');}
export function convertScale({value,from='million'}){
 const source=SCALE_UNITS.find(u=>u.key===from);if(!source)throw Error('Choose a supported source unit.');
 const parsed=parseWordNumber(value,'international'),raw=shift(parsed,source.power);
 return {source:source.label,input:parsed.normalized,raw,international:group(raw),indian:group(raw,true),results:SCALE_UNITS.map(u=>{const amount=shift(parsed,source.power-u.power);return {...u,value:amount,formatted:group(amount)};})};
}

