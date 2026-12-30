const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MAX_INPUT = 128;
const MAX_FRACTION = 32;

export function convertNumberBase(value, from, to) {
  if (!Number.isInteger(from) || from < 2 || from > 36 || !Number.isInteger(to) || to < 2 || to > 36)
    throw new Error('Choose a base from 2 to 36.');
  const raw = String(value ?? '').trim().toUpperCase();
  if (raw.length === 0 || raw.length > MAX_INPUT)
    throw new Error('Enter a number containing 1 to 128 characters.');
  const sign = raw.startsWith('-') ? '-' : '';
  let text = raw.replace(/^[+-]/, '');
  const prefix = {2:'0B',8:'0O',16:'0X'}[from];
  if (prefix && text.startsWith(prefix)) text = text.slice(2);
  if (!/^(?:[0-9A-Z]+(?:\.[0-9A-Z]+)?|\.[0-9A-Z]+)$/.test(text))
    throw new Error('Use digits and at most one radix point. Do not use separators or scientific notation.');
  const [whole, decimal=''] = text.split('.');
  const chars = whole+decimal;
  let n=0n;
  const base=BigInt(from);
  for(const ch of chars) {
    const d = DIGITS.indexOf(ch);
    if (d<0 || d>=from) throw new Error('Digit '+ch+' is not valid in base '+from+'.');
    n=n*base+BigInt(d);
  }
  const denominator=base**BigInt(decimal.length);
  const negative = sign && n !== 0n ? '-' : '';
  const gcd=(a,b)=>{while(b){const r=a%b;a=b;b=r;}return a};
  const divisor=gcd(n,denominator);
  const exactFraction = negative+(n/divisor).toString()+(denominator/divisor===1n?'':'/'+(denominator/divisor).toString());
  const integer=(n/denominator).toString(to).toUpperCase();
  let remainder=n%denominator;
  let fraction='',repeatAt=null;
  const seen=new Map();
  const dest=BigInt(to);
  while(remainder && fraction.length<MAX_FRACTION) {
    if(seen.has(remainder)){repeatAt=seen.get(remainder);break;}
    seen.set(remainder,fraction.length);
    remainder*=dest;
    fraction+=DIGITS[Number(remainder/denominator)];
    remainder%=denominator;
  }
  if(remainder && repeatAt===null && seen.has(remainder))repeatAt=seen.get(remainder);
  const exact=remainder===0n;
  const output=negative+integer+(fraction?'.'+fraction:'');
  const repeat=repeatAt===null?null:fraction.slice(repeatAt);
  // Parentheses mark the exact recurring block, not ordinary positional digits.
  const notation=repeat===null?output:negative+integer+'.'+fraction.slice(0,repeatAt)+'('+repeat+')';
  return {output,exact,repeat,notation,exactFraction,from,to};
}
