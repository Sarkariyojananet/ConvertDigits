const pairs = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const valid = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
const values = {I:1,V:5,X:10,L:50,C:100,D:500,M:1000};
export function toRoman(input) {
  const text = String(input).trim();
  if (!/^\d{1,4}$/.test(text)) throw new Error('Enter a whole number from 1 to 3,999.');
  let n = Number(text);
  if (n < 1 || n > 3999) throw new Error('Enter a whole number from 1 to 3,999.');
  let out = '';
  for (const [value,symbol] of pairs) { while (n >= value) { out += symbol; n -= value; } }
  return out;
}
export function fromRoman(input) {
  const raw = String(input).trim();
  const text = raw.toUpperCase();
  if (!/^[IVXLCDMivxlcdm]+$/.test(raw) || text.length > 15 || !valid.test(text)) throw new Error('Enter a standard Roman numeral from I to MMMCMXCIX (for example, XIV).');
  let n = 0;
  for (let i=0;i<text.length;i++) n += values[text[i]] < values[text[i+1]] ? -values[text[i]] : values[text[i]];
  return n;
}
