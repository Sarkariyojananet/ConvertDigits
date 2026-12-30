import test from 'node:test';
import assert from 'node:assert/strict';
import {buildRomanChart,parseChartEndpoint,romanChartCsv,romanChartFilename,MAX_CHART_ROWS} from '../src/lib/roman-chart.mjs';
import {fromRoman} from '../src/lib/roman.mjs';
import {fromExtendedRoman} from '../src/lib/roman-extended.mjs';
test('complete ordered reference 1 to 100 uses standard notation',()=>{
 const rows=buildRomanChart(1,100);assert.equal(rows.length,100);
 assert.deepEqual(rows[0],{number:1,roman:'I',calculatorInput:'I'});assert.equal(rows[3].roman,'IV');assert.equal(rows[48].roman,'XLIX');assert.equal(rows[98].roman,'XCIX');assert.equal(rows[99].roman,'C');
 rows.forEach((row,i)=>{assert.equal(row.number,i+1);assert.equal(fromRoman(row.roman),row.number);assert.equal(row.calculatorInput,row.roman);});
});
test('custom bounds, inclusive endpoint and 500-row cap through one million',()=>{
 const rows=buildRomanChart('999501','1000000');assert.equal(rows.length,MAX_CHART_ROWS);assert.deepEqual(rows.at(-1),{number:1000000,roman:'M\u0305',calculatorInput:'_M'});assert.deepEqual(buildRomanChart(500,500),[{number:500,roman:'D',calculatorInput:'D'}]);assert.throws(()=>buildRomanChart(1,501),/500 numbers/);assert.throws(()=>buildRomanChart(2,1),/greater than or equal/);assert.equal(parseChartEndpoint(' 0049 '),49);
 rows.forEach(r=>{assert.equal(fromExtendedRoman(r.roman),r.number);assert.equal(fromExtendedRoman(r.calculatorInput),r.number);});
});
test('extended group crossing 3,999 and exact ASCII forms',()=>{
 const rows=buildRomanChart(3999,4001);
 assert.deepEqual(rows,[{number:3999,roman:'MMMCMXCIX',calculatorInput:'MMMCMXCIX'},{number:4000,roman:'I\u0305V\u0305',calculatorInput:'_I_V'},{number:4001,roman:'I\u0305V\u0305I',calculatorInput:'_I_VI'}]);
});
test('invalid input rejects decimals, exponent, signs, nonstandard numerals and out of range',()=>{
 for(const input of ['',0,-1,1000001,1.5,'1e2','+1','XIV','12345678','Infinity','NaN','1,000','１２'])assert.throws(()=>parseChartEndpoint(input),/whole number/);
});
test('UTF-8 CSV includes BOM, CRLF, visual and ASCII notation and stable filename',()=>{
 const text=romanChartCsv(3999,4001);
 assert.equal(text,'\uFEFFNumber,Roman numeral,Calculator input\r\n3999,MMMCMXCIX,MMMCMXCIX\r\n4000,I\u0305V\u0305,_I_V\r\n4001,I\u0305V\u0305I,_I_VI\r\n');
 assert.deepEqual([...new TextEncoder().encode(text).slice(0,3)],[239,187,191]);
 assert.equal(romanChartFilename('0049','0050'),'roman-numerals-49-50.csv');
 assert.equal(romanChartCsv(1,100).split('\r\n').length,102);
 assert.throws(()=>romanChartCsv(1,1000));assert.throws(()=>romanChartFilename(-1,1));
});
