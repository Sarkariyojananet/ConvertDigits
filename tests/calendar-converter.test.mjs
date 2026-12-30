import test from 'node:test';
import assert from 'node:assert/strict';
import {dateToJdn,jdnToCalendar,convertCalendarDate,leapYear,MIN_JDN,MAX_JDN} from '../src/lib/calendar-converter.mjs';
const d=(year,month,day)=>({year,month,day});
test('USNO Julian date anchors and exact weekday',()=>{
 let r=convertCalendarDate({source:'gregorian',...d(1978,1,1)});assert.equal(r.jdMidnight,2443509.5);assert.equal(r.weekday,'Sunday');
 r=convertCalendarDate({source:'gregorian',...d(2000,1,1)});assert.equal(r.jdn,2451545);assert.equal(r.jdMidnight,2451544.5);assert.equal(r.mjd,51544);assert.equal(r.weekday,'Saturday');assert.equal(r.julian.iso,'1999-12-19');
 r=convertCalendarDate({source:'julian',...d(1582,10,4)});assert.equal(r.jdMidnight,2299159.5);assert.equal(r.gregorian.iso,'1582-10-14');assert.equal(r.weekday,'Thursday');
 r=convertCalendarDate({source:'gregorian',...d(1582,10,15)});assert.equal(r.jdMidnight,2299160.5);assert.equal(r.julian.iso,'1582-10-05');assert.equal(r.weekday,'Friday');
});
test('century leap years differ in each calendar',()=>{assert.equal(leapYear(1900,'gregorian'),false);assert.equal(leapYear(1900,'julian'),true);assert.equal(leapYear(2000,'gregorian'),true);assert.throws(()=>dateToJdn(d(1900,2,29),'gregorian'));assert.equal(convertCalendarDate({source:'julian',...d(1900,2,29)}).gregorian.iso,'1900-03-13');assert.equal(convertCalendarDate({source:'gregorian',...d(2100,3,1)}).julian.iso,'2100-02-16');});
test('day-number mode returns both calendars',()=>{const r=convertCalendarDate({source:'jdn',jdn:'2451545'});assert.equal(r.gregorian.iso,'2000-01-01');assert.equal(r.julian.iso,'1999-12-19');assert.throws(()=>convertCalendarDate({source:'jdn',jdn:'2451544.5'}));});
test('reject invalid, ambiguous, out of range inputs',()=>{for(const x of [d(0,1,1),d(10000,1,1),d(2026,4,31),d(2026,2,29),d(2026,13,1),d(2026,1,0),d('20e2',1,1),d('',1,1)])assert.throws(()=>convertCalendarDate({source:'gregorian',...x}));assert.throws(()=>convertCalendarDate({source:'unknown',...d(2026,1,1)}));for(const x of [MIN_JDN-1,MAX_JDN+1,'1e6'])assert.throws(()=>convertCalendarDate({source:'jdn',jdn:x}));});
test('calendar edges and proleptic dates, no silent BC/year 10000 labels',()=>{const min=convertCalendarDate({source:'jdn',jdn:MIN_JDN}),max=convertCalendarDate({source:'jdn',jdn:MAX_JDN});assert.equal(min.julian.iso,'0001-01-01');assert.equal(min.gregorian,null);assert.equal(max.julian.iso,'9999-12-31');assert.equal(max.gregorian,null);assert.equal(convertCalendarDate({source:'gregorian',...d(1582,10,10)}).gregorian.iso,'1582-10-10');});
test('round trips across all centuries and a wide deterministic sample of both calendars',()=>{for(const cal of ['gregorian','julian']){for(let y=1;y<=9999;y+=13){for(const m of [1,2,3,6,12])for(const day of [1,28]){const date=d(y,m,day);assert.deepEqual(jdnToCalendar(dateToJdn(date,cal),cal),date);}}}});

