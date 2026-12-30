import {toRoman} from './roman.mjs';
import {toExtendedRoman,toCalculatorInput} from './roman-extended.mjs';
export const TATTOO_FONTS=Object.freeze({
  serif:"Georgia, 'Times New Roman', serif",
  classical:"'Times New Roman', Georgia, serif",
  sans:"Arial, 'Segoe UI', sans-serif",
  modern:"system-ui, 'Segoe UI', sans-serif",
  mono:"'Courier New', Courier, monospace",
  garamond:"Garamond, 'Times New Roman', serif",
  palatino:"'Palatino Linotype', Palatino, Georgia, serif",
  cambria:"Cambria, Georgia, serif",
  verdana:"Verdana, 'Segoe UI', sans-serif",
  trebuchet:"'Trebuchet MS', Arial, sans-serif",
  impact:"Impact, 'Arial Black', sans-serif",
  script:"'Segoe Script', 'Brush Script MT', cursive",
  custom:"'ConvertDigitsCustomFont', Georgia, serif"
});
export const TATTOO_COLORS=Object.freeze({black:'#182033',navy:'#203861',brown:'#603921',burgundy:'#702c39'});
export const TATTOO_STYLES=Object.freeze({
  regular:{weight:'400',style:'normal',label:'Regular'},
  light:{weight:'300',style:'normal',label:'Light'},
  medium:{weight:'500',style:'normal',label:'Medium'},
  semibold:{weight:'600',style:'normal',label:'Semi-bold'},
  bold:{weight:'700',style:'normal',label:'Bold'},
  extrabold:{weight:'800',style:'normal',label:'Extra bold'},
  black:{weight:'900',style:'normal',label:'Heavy'},
  italic:{weight:'400',style:'italic',label:'Italic'},
  lightitalic:{weight:'300',style:'italic',label:'Light italic'},
  bolditalic:{weight:'700',style:'italic',label:'Bold italic'}
});
export function normalizeInkColor(value){
  const text=String(value??'').trim();
  if(Object.hasOwn(TATTOO_COLORS,text))return TATTOO_COLORS[text];
  if(/^#[0-9a-fA-F]{6}$/.test(text))return text.toLowerCase();
  throw Error('Enter a valid six-digit HEX ink color, such as #203861.');
}
export function validateFontFile(name,bytes){
  const extension=String(name).toLowerCase().match(/\.(ttf|otf|woff|woff2)$/)?.[1];
  if(!extension||!(bytes instanceof Uint8Array)||bytes.length<12||bytes.length>5*1024*1024)
    throw Error('Choose a TTF, OTF, WOFF or WOFF2 font file up to 5 MB.');
  const magic=String.fromCharCode(...bytes.subarray(0,4));
  const valid=(extension==='ttf'&&((bytes[0]===0&&bytes[1]===1&&bytes[2]===0&&bytes[3]===0)||magic==='true'))||
    (extension==='otf'&&magic==='OTTO')||(extension==='woff'&&magic==='wOFF')||(extension==='woff2'&&magic==='wOF2');
  if(!valid)throw Error('This file does not match the selected font format.');
  return true;
}
export const TATTOO_SEPARATORS=Object.freeze({dot:'.',slash:'/',dash:'-',space:' '});
export const TATTOO_ORDERS=Object.freeze({dmy:'Day / Month / Year',mdy:'Month / Day / Year',ymd:'Year / Month / Day'});
function whole(text,label,min,max){
  const value=String(text??'').trim();
  if(!/^\d{1,4}$/.test(value))throw Error('Enter a whole '+label+' from '+min+' to '+max+'.');
  const n=Number(value);if(n<min||n>max)throw Error('Enter a whole '+label+' from '+min+' to '+max+'.');return n;
}
export function isGregorianLeapYear(year){return Number.isInteger(year)&&year>=1&&(year%4===0&&(year%100!==0||year%400===0));}
export function romanTattooDate({year,month,day,order='dmy',separator='dot'}){
  const y=whole(year,'year',1,3999),m=whole(month,'month',1,12),d=whole(day,'day',1,31);
  const monthLengths=[31,isGregorianLeapYear(y)?29:28,31,30,31,30,31,31,30,31,30,31];
  if(d>monthLengths[m-1])throw Error('That day does not exist in the selected Gregorian month and year.');
  if(!Object.hasOwn(TATTOO_ORDERS,order))throw Error('Choose a valid date order.');
  if(!Object.hasOwn(TATTOO_SEPARATORS,separator))throw Error('Choose a supported separator.');
  const parts={d:toRoman(d),m:toRoman(m),y:toRoman(y)};
  return {text:Array.from(order,l=>parts[l]).join(TATTOO_SEPARATORS[separator]),iso:String(y).padStart(4,'0')+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'),order:TATTOO_ORDERS[order],parts};
}
export function tattooPreview({mode,number,year,month,day,order,separator,font='serif',style='regular',size=42,color='black'}){
  if(!['number','date'].includes(mode))throw Error('Choose number or date.');
  if(!Object.hasOwn(TATTOO_FONTS,font)||!Object.hasOwn(TATTOO_STYLES,style))throw Error('Choose a supported font and style.');
  const px=whole(size,'size',24,72);
  const converted=mode==='date'?romanTattooDate({year,month,day,order,separator}):{text:toExtendedRoman(number),calculatorInput:toCalculatorInput(number),iso:null,order:null};
  return {...converted,fontFamily:TATTOO_FONTS[font],fontStyle:TATTOO_STYLES[style].style,fontWeight:TATTOO_STYLES[style].weight,size:px,color:normalizeInkColor(color)};
}
