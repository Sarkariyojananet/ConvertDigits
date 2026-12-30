import test from 'node:test'; import assert from 'node:assert/strict'; import {toRoman,fromRoman} from '../src/lib/roman.mjs';
test('known Roman numerals',()=>{for(const [n,s] of [[1,'I'],[4,'IV'],[9,'IX'],[49,'XLIX'],[99,'XCIX'],[2026,'MMXXVI'],[3999,'MMMCMXCIX']]){assert.equal(toRoman(n),s);assert.equal(fromRoman(s),n);}});
test('all standard Roman numerals round trip',()=>{for(let n=1;n<=3999;n++)assert.equal(fromRoman(toRoman(n)),n);});
test('lowercase and whitespace',()=>assert.equal(fromRoman(' xiv '),14));
test('reject invalid numerals',()=>{for(const v of ['','IIII','IL','IC','VV','MMMM','IIV','ABC','Ⅳ','X X','0'])assert.throws(()=>fromRoman(v));});
test('reject unsupported numbers',()=>{for(const v of ['','0','4000','1.1','-1','1e3','10000','12abc','  '])assert.throws(()=>toRoman(v));});

test('only standard ASCII letters are accepted',()=>{for(const v of ['ı','Ⅹ','Ｉ','İ','Х','Mı'])assert.throws(()=>fromRoman(v));});
