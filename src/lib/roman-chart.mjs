import {MAX_EXTENDED_ROMAN,toExtendedRoman,toCalculatorInput} from './roman-extended.mjs';
export const MAX_CHART_ROWS=500;
export function parseChartEndpoint(value,label='Number'){
 const text=String(value).trim();if(!/^\d{1,7}$/.test(text))throw Error(label+' must be a whole number from 1 to 1,000,000.');
 const n=Number(text);if(n<1||n>MAX_EXTENDED_ROMAN)throw Error(label+' must be a whole number from 1 to 1,000,000.');return n;
}
export function buildRomanChart(start,end){
 const first=parseChartEndpoint(start,'Start'),last=parseChartEndpoint(end,'End');
 if(last<first)throw Error('End must be greater than or equal to start.');
 if(last-first+1>MAX_CHART_ROWS)throw Error('Choose a range of no more than '+MAX_CHART_ROWS+' numbers at a time.');
 return Array.from({length:last-first+1},(_,index)=>{const number=first+index;return {number,roman:toExtendedRoman(number),calculatorInput:toCalculatorInput(number)};});
}
export function romanChartCsv(start,end){
 const rows=buildRomanChart(start,end);return '\uFEFFNumber,Roman numeral,Calculator input\r\n'+rows.map(r=>r.number+','+r.roman+','+r.calculatorInput).join('\r\n')+'\r\n';
}
export function romanChartFilename(start,end){
 const rows=buildRomanChart(start,end);return 'roman-numerals-'+rows[0].number+'-'+rows[rows.length-1].number+'.csv';
}
