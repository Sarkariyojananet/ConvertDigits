import {numberToWords,parseWordNumber} from './number-to-words.mjs';
export const CURRENCIES=Object.freeze({
 INR:{name:'Indian rupee',one:'rupee',many:'rupees',minorOne:'paisa',minorMany:'paise',system:'indian'},
 USD:{name:'US dollar',one:'US dollar',many:'US dollars',minorOne:'cent',minorMany:'cents',system:'international'},
 GBP:{name:'British pound sterling',one:'pound sterling',many:'pounds sterling',minorOne:'penny',minorMany:'pence',system:'international'},
 EUR:{name:'Euro',one:'euro',many:'euros',minorOne:'cent',minorMany:'cents',system:'international'},
 CAD:{name:'Canadian dollar',one:'Canadian dollar',many:'Canadian dollars',minorOne:'cent',minorMany:'cents',system:'international'},
 AUD:{name:'Australian dollar',one:'Australian dollar',many:'Australian dollars',minorOne:'cent',minorMany:'cents',system:'international'},
 PKR:{name:'Pakistani rupee',one:'Pakistani rupee',many:'Pakistani rupees',minorOne:'paisa',minorMany:'paise',system:'indian'},
 BDT:{name:'Bangladeshi taka',one:'taka',many:'taka',minorOne:'poisha',minorMany:'poisha',system:'indian'}
});
function formatCase(text,letterCase){if(letterCase==='lower')return text.toLowerCase();if(letterCase==='upper')return text.toUpperCase();if(letterCase==='title')return text.toLowerCase().replace(/\b[a-z]/g,l=>l.toUpperCase()).replace(/\bUs\b/g,'US');if(letterCase==='sentence')return text[0].toUpperCase()+text.slice(1);throw Error('Choose a valid letter case.');}
/** @param {{ amount: any; currency?: string; system?: string; style?: string; letterCase?: string; only?: boolean; position?: string }} options */
export function amountToWords({amount,currency='INR',system,style='plain',letterCase='sentence',only=true,position='after'}){
 if(!Object.hasOwn(CURRENCIES,currency))throw Error('Choose a supported currency.');
 const c=CURRENCIES[currency],s=system||c.system;
 if(!['before','after'].includes(position))throw Error('Choose where to place the currency name.');
 if(typeof only!=='boolean')throw Error('Choose the ending format.');
 const p=parseWordNumber(amount,s);
 if(p.sign==='-')throw Error('Enter a non-negative monetary amount.');
 if(p.fraction.length>2)throw Error('Enter at most two decimal digits for the selected currency. Amounts are not rounded automatically.');
 const minor=p.fraction.padEnd(2,'0'),minorNumber=Number(minor),majorNumber=BigInt(p.digits);
 const major=numberToWords({number:p.digits,system:s,style,letterCase:'lower'}),minorWords=numberToWords({number:String(minorNumber),system:'international',style,letterCase:'lower'}).words;
 const currencyWord=majorNumber===1n?c.one:c.many,minorWord=minorNumber===1?c.minorOne:c.minorMany;
 const whole=position==='before'?currencyWord+' '+major.words:major.words+' '+currencyWord;
 let words=whole+(minorNumber?' and '+minorWords+' '+minorWord:'')+(only?' only':'');
 const fractionWords=major.words+' and '+minor+'/100 '+currencyWord+(only?' only':'');
 return {currency,currencyName:c.name,numeric:p.digits+'.'+minor,grouped:currency+' '+major.grouped+'.'+minor,words:formatCase(words,letterCase),fractionWords:formatCase(fractionWords,letterCase),major:p.digits,minor};
}

