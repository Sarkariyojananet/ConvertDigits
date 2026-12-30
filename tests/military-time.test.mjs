import test from 'node:test';
import assert from 'node:assert/strict';
import {formatTime,from12Hour,from24Hour} from '../src/lib/military-time.mjs';
test('midnight, noon, and other known conversions',()=>{
 for(const [input,period,clock,military,civilian] of [['12:00','AM','00:00','0000','12:00 AM'],['12:00','PM','12:00','1200','12:00 PM'],['1:05','PM','13:05','1305','1:05 PM'],['7:45','AM','07:45','0745','7:45 AM'],['11:59','PM','23:59','2359','11:59 PM']]){
 const result=from12Hour(input,period);
 assert.equal(result.clock24,clock);assert.equal(result.military,military);assert.equal(result.civilian,civilian);
 assert.deepEqual(from24Hour(clock),result);assert.deepEqual(from24Hour(military),result);
 }
});
test('every one of the 1440 minutes round trips in both formats',()=>{
 for(let h=0;h<24;h++)for(let m=0;m<60;m++){
 const expected=formatTime(h,m),[civil,period]=expected.civilian.split(' ');
 assert.deepEqual(from12Hour(civil,period),expected);
 assert.deepEqual(from24Hour(expected.clock24),expected);
 assert.deepEqual(from24Hour(expected.military),expected);
 }
});
test('reject invalid times, missing period, seconds, date boundary, and non-digits',()=>{
 for(const s of ['', '0:30','13:00','12:60','4:9','12:00:00','12.30','9:00 PM'])assert.throws(()=>from12Hour(s,'AM'));
 assert.throws(()=>from12Hour('12:00',''));assert.throws(()=>from12Hour('12:00','UTC'));
 for(const s of ['', '2400','24:00','24:01','25:00','2360','1260','9:00','930','09:00:00','09:00Z','-100','12:30 PM'])assert.throws(()=>from24Hour(s));
});

