import test from 'node:test';
import assert from 'node:assert/strict';
import {parseRomanDate,convertRomanDate,isGregorianLeap} from '../src/lib/roman-date.mjs';
test('all explicit date orders and separators retain selected component order',()=>{assert.equal(convertRomanDate('18/06/1998','DMY','.').roman,'XVIII.VI.MCMXCVIII');assert.equal(convertRomanDate('06-18-1998','MDY','/').roman,'VI/XVIII/MCMXCVIII');assert.equal(convertRomanDate('1998.06.18','YMD',' ').roman,'MCMXCVIII VI XVIII');});
test('ambiguous dates interpreted only by explicit order',()=>{assert.equal(convertRomanDate('05/06/2026','DMY').iso,'2026-06-05');assert.equal(convertRomanDate('05/06/2026','MDY').iso,'2026-05-06');});
test('Gregorian leap rules and boundary years',()=>{for(const y of [4,400,1600,2000,2024])assert.equal(isGregorianLeap(y),true);for(const y of [1,100,1900,2100,3999])assert.equal(isGregorianLeap(y),false);assert.equal(convertRomanDate('29/02/2000').roman,'XXIX.II.MM');assert.equal(convertRomanDate('1/1/0001').roman,'I.I.I');assert.equal(convertRomanDate('31/12/3999').roman,'XXXI.XII.MMMCMXCIX');});
test('rejects invalid dates, mixed delimiters, incomplete and non-four-digit year',()=>{for(const v of ['','31/04/2026','29/02/1900','29/02/2100','00/01/2020','10/13/2020','01/01/0000','01/01/4000','1/2/24','1/2-2024','1/2/2024x','001/02/2024','2024/02/29'])assert.throws(()=>parseRomanDate(v));assert.throws(()=>convertRomanDate('01/01/2024','bad'));assert.throws(()=>convertRomanDate('01/01/2024','DMY','!'));});
test('normalized decimal and components',()=>{assert.deepEqual(convertRomanDate(' 7.4.2024 ','DMY','-'),{day:7,month:4,year:2024,roman:'VII-IV-MMXXIV',decimal:'07/04/2024',iso:'2024-04-07',components:{day:'VII',month:'IV',year:'MMXXIV'}});});


