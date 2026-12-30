import {numberToWords,MAX_INTEGER_DIGITS} from './number-to-words.mjs';
const SMALL=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const VALUES=new Map([...SMALL.map((w,i)=>[w,i]),...TENS.map((w,i)=>[w,(i+2)*10])]);
const INTERNATIONAL=new Map([['thousand',1000n],['million',1000000n],['billion',1000000000n],['trillion',1000000000000n],['quadrillion',1000000000000000n]]);
const INDIAN_LOW=new Map([['thousand',1000n],['lakh',100000n]]);
const canonicalTokens=s=>s.toLowerCase().replace(/-/g,' ').split(/\s+/).filter(Boolean);
function error(){throw Error('Enter one standard English number phrase, such as two lakh fifty thousand or one hundred and five.');}
function normalize(value){
 const s=String(value??'').trim().toLowerCase();
 if(!s||s.length>1000||!/^[a-z\s,-]+$/.test(s)||/[,-]\s*[,-]/.test(s)||/^[,-]|[,-]$/.test(s))error();
 let t=s.replace(/-/g,' ').replace(/,/g,' ').split(/\s+/).filter(Boolean).map(w=>({negative:'minus',lakhs:'lakh',lacs:'lakh',lac:'lakh',crores:'crore'})[w]||w);
 t=t.map((w,i)=>w==='a'&&['hundred','thousand','lakh','crore','million','billion','trillion','quadrillion'].includes(t[i+1])?'one':w);
 if(t[0]==='point')t.unshift('zero');if(t[0]==='minus'&&t[1]==='point')t.splice(1,0,'zero');return t;
}
function small(tokens){if(!tokens.length)error();let n=0;for(const t of tokens){if(t==='hundred'){if(n<1||n>9)error();n*=100;}else if(VALUES.has(t))n+=VALUES.get(t);else error();if(n>999)error();}return n;}
function grouped(tokens,scales){if(!tokens.length)return 0n;let total=0n,last=10n**20n,start=0;for(let i=0;i<tokens.length;i++){const scale=scales.get(tokens[i]);if(scale){if(scale>=last||i===start)error();const n=small(tokens.slice(start,i));if(n===0)error();total+=BigInt(n)*scale;last=scale;start=i+1;}}if(start<tokens.length)total+=BigInt(small(tokens.slice(start)));return total;}
function indian(tokens){const i=tokens.indexOf('crore');if(i<0)return grouped(tokens,INDIAN_LOW);if(i===0||tokens.lastIndexOf('crore')!==i)error();const head=grouped(tokens.slice(0,i),INDIAN_LOW),tail=grouped(tokens.slice(i+1),INDIAN_LOW);if(!head||tail>=10000000n)error();return head*10000000n+tail;}
function andPositions(tokens){let i=0;const out=[];for(const t of tokens){if(t==='and')out.push(i);else i++;}return out;}
export function wordsToNumber(input){
 const original=normalize(input);let negative=original[0]==='minus',tokens=negative?original.slice(1):original.slice();if(!tokens.length||tokens.includes('minus'))error();
 const point=tokens.indexOf('point');if(point>=0&&tokens.lastIndexOf('point')!==point)error();
 const integer=point<0?tokens:tokens.slice(0,point),decimal=point<0?[]:tokens.slice(point+1);
 if(point>=0&&(!decimal.length||decimal.length>8||decimal.some(x=>SMALL.indexOf(x)<0||SMALL.indexOf(x)>9)))throw Error('After point, enter 1 to 8 individual digit words, from zero to nine.');
 const clean=integer.filter(t=>t!=='and');if(!clean.length)error();
 const isIndian=clean.some(t=>t==='lakh'||t==='crore');if(isIndian&&clean.some(t=>INTERNATIONAL.has(t)&&t!=='thousand'))throw Error('Use either Indian lakh/crore or international scale words, not both in one phrase.');
 const system=isIndian?'indian':'international',value=isIndian?indian(clean):grouped(clean,INTERNATIONAL);
 if(String(value).length>MAX_INTEGER_DIGITS[system])throw Error('The number exceeds the supported '+MAX_INTEGER_DIGITS[system]+' integer digits for this wording system.');
 const fraction=decimal.map(t=>String(SMALL.indexOf(t))).join(''),numeric=(negative&&(value!==0n||/[1-9]/.test(fraction))?'-':'')+String(value)+(point>=0?'.'+fraction:'');
 const plain=numberToWords({number:numeric,system,style:'plain',letterCase:'lower'}),withAnd=numberToWords({number:numeric,system,style:'and',letterCase:'lower'});
 // Canonical comparison rejects malformed phrases that incidentally sum to a value.
 const plainTokens=canonicalTokens(plain.words),withAndTokens=canonicalTokens(withAnd.words);
 const normalizedInput=original.filter(t=>t!=='and');
 // A negative zero is harmless; normalize the sign only for a true zero.
 if(negative&&numeric[0]!=='-')normalizedInput.shift();
 if(normalizedInput.join(' ')!==plainTokens.join(' '))throw Error('Use standard number-word order. For example, use forty-two, not four twenty; do not repeat scale words.');
 const inputAnd=andPositions(negative&&numeric[0]!=='-'?original.slice(1):original),validAnd=new Set(andPositions(withAndTokens));
 if(new Set(inputAnd).size!==inputAnd.length||inputAnd.some(pos=>!validAnd.has(pos)))throw Error('Place “and” only between standard number groups, such as one hundred and five.');
 return {number:numeric,system,international:numberToWords({number:numeric,system:'international'}).grouped,indian:String(value).length<=MAX_INTEGER_DIGITS.indian?numberToWords({number:numeric,system:'indian'}).grouped:null,words:plain.words};
}

