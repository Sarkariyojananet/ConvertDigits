export const SYSTEMS=Object.freeze({international:'International (million / billion)',indian:'Indian (lakh / crore)'});
export const MAX_INTEGER_DIGITS=Object.freeze({international:18,indian:14});
const SMALL=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const SCALES=['','thousand','million','billion','trillion','quadrillion'];
function under100(n){return n<20?SMALL[n]:TENS[Math.floor(n/10)]+(n%10?'-'+SMALL[n%10]:'');}
function under1000(n,and){const h=Math.floor(n/100),r=n%100;if(!h)return under100(r);return SMALL[h]+' hundred'+(r?(and?' and ':' ')+under100(r):'');}
function joinParts(parts,remaining,and){if(!parts.length)return 'zero';if(and&&parts.length>1&&remaining>0&&remaining<100)return parts.slice(0,-1).join(' ')+' and '+parts.at(-1);return parts.join(' ');}
function international(n,and){const parts=[];let index=0;let remain=0;do {const r=Number(n%1000n);if(index===0)remain=r;if(r)parts.unshift(under1000(r,and)+(SCALES[index]?' '+SCALES[index]:''));n/=1000n;index++;}while(n>0n);return joinParts(parts,remain,and);}
function indian(n,and){const parts=[];let rest=n;for(const [value,name] of [[10000000n,'crore'],[100000n,'lakh'],[1000n,'thousand']]){const count=rest/value;if(count){parts.push((name==='crore'?indian(count,and):international(count,and))+' '+name);rest%=value;}}const r=Number(rest);if(r)parts.push(under1000(r,and));return joinParts(parts,r,and);}
export function parseWordNumber(input,system='international'){
 if(!Object.hasOwn(SYSTEMS,system))throw Error('Choose a supported counting system.');
 const raw=String(input??'').trim();
 if(!/^[+-]?(?:[\d,]+(?:\.\d+)?|\.\d+)$/.test(raw))throw Error('Enter a valid number using digits, an optional decimal point and correctly placed commas.');
 const negative=raw.startsWith('-'),unsigned=raw.replace(/^[+-]/,''),[integer='',fraction='']=unsigned.split('.');
 if(integer&&!(/^\d+$/.test(integer)||/^\d{1,3}(,\d{3})+$/.test(integer)||/^\d{1,2}(,\d{2})*,\d{3}$/.test(integer)))throw Error('Check comma placement. Use 1,234,567 or 12,34,567.');
 const digits=(integer.replaceAll(',','')||'0').replace(/^0+(?=\d)/,'');
 if(digits.length>MAX_INTEGER_DIGITS[system])throw Error('This counting system supports up to '+MAX_INTEGER_DIGITS[system]+' integer digits.');
 if(fraction.length>8)throw Error('Enter at most 8 digits after the decimal point.');
 const sign=negative&&(digits!=='0'||/[1-9]/.test(fraction))?'-':'';
 return {sign,digits,fraction,normalized:sign+digits+(fraction?'.'+fraction:'')};
}
function grouped(digits,system){if(system==='international')return digits.replace(/\B(?=(\d{3})+(?!\d))/g,',');if(digits.length<=3)return digits;const tail=digits.slice(-3),head=digits.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,',');return head+','+tail;}
export function numberToWords({number,system='international',style='plain',letterCase='sentence'}){
 if(!['plain','and'].includes(style))throw Error('Choose a valid wording style.');
 if(!['sentence','lower','upper','title'].includes(letterCase))throw Error('Choose a valid letter case.');
 const parsed=parseWordNumber(number,system),amount=BigInt(parsed.digits),useAnd=style==='and';
 let words=(parsed.sign?'minus ':'')+(system==='indian'?indian(amount,useAnd):international(amount,useAnd));
 if(parsed.fraction)words+=' point '+Array.from(parsed.fraction,d=>SMALL[Number(d)]).join(' ');
 if(letterCase==='sentence')words=words[0].toUpperCase()+words.slice(1);
 else if(letterCase==='upper')words=words.toUpperCase();
 else if(letterCase==='title')words=words.replace(/\b[a-z]/g,l=>l.toUpperCase());
 return {...parsed,words,grouped:parsed.sign+grouped(parsed.digits,system)+(parsed.fraction?'.'+parsed.fraction:''),system:SYSTEMS[system]};
}

