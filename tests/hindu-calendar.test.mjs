import test from 'node:test';
import assert from 'node:assert/strict';
import {convertHinduDate,HINDU_LOCATIONS,MIN_HINDU_YEAR,MAX_HINDU_YEAR,estimateAyanamsa} from '../src/lib/hindu-calendar.mjs';
const at=(year,month,day,extra={})=>convertHinduDate({year,month,day,...extra});
const comparable=r=>[r.month,r.paksha,r.tithi,r.vikramYear];
test('IMD central station date labels and tithi boundary agree with March 22, 2026 Panchang',()=>{
 const r=at(2026,3,22);assert.deepEqual(comparable(r),['Chaitra','Shukla','Chaturthi',2083]);assert.equal(r.sunrise,'06:02 IST');assert.equal(r.tithiEnd,'2026-03-22 21:17 IST');assert.equal(r.weekday,'Sunday');
});
test('IMD North Indian and Amanta fortnight month labels',()=>{
 const n=at(2026,4,3),a=at(2026,4,3,{convention:'amanta'});assert.deepEqual(comparable(n),['Vaishakha','Krishna','Pratipada',2083]);assert.equal(a.month,'Chaitra');assert.equal(n.tithi,a.tithi);
 const d=at(2026,12,29);assert.deepEqual(comparable(d),['Pausha','Krishna','Shashthi',2083]);assert.equal(d.amantaMonth,'Margashirsha');assert.equal(d.tithiEnd,'2026-12-29 13:26 IST');
});
test('IMD regional calendar confirms intercalary Jyeshtha and recovery from it',()=>{
 const start=at(2026,5,17),dark=at(2026,6,1),ordinaryDark=at(2026,7,1);
 assert.deepEqual(comparable(start),['Adhika Jyeshtha','Shukla','Pratipada',2083]);
 assert.deepEqual(comparable(dark),['Adhika Jyeshtha','Krishna','Pratipada',2083]);
 assert.equal(ordinaryDark.month,'Ashadha');assert.equal(ordinaryDark.amantaMonth,'Jyeshtha');
});
test('Vikram year changes at Chaitra conjunction, not a constant offset or fixed festival day',()=>{
 const sunrise=at(2026,3,19),noon=at(2026,3,19,{time:'12:00'});
 assert.deepEqual(comparable(sunrise),['Chaitra','Krishna','Amavasya',2082]);
 assert.deepEqual(comparable(noon),['Chaitra','Shukla','Pratipada',2083]);
 assert.equal(noon.observedAt,'12:00 IST');assert.equal(noon.reference,'Clock time');assert.match(noon.warnings.join(' '),/not a festival/);
 const next=at(2027,4,7);assert.equal(next.vikramYear,2084);assert.equal(next.month,'Chaitra');
});
test('clock time can cross tithi boundary; place controls local sunrise',()=>{
 const morning=at(2026,12,29,{time:'10:00'}),late=at(2026,12,29,{time:'14:00'});
 assert.equal(morning.tithi,'Shashthi');assert.equal(late.tithi,'Saptami');
 const west=at(2026,12,29,{location:'mumbai'}),east=at(2026,12,29,{location:'kolkata'});
 assert.notEqual(west.sunrise,east.sunrise);
 for(const l of Object.keys(HINDU_LOCATIONS))assert.equal(at(2026,12,29,{location:l,time:'14:00'}).tithi,'Saptami');
});
test('invalid Gregorian inputs, unsupported years, location, month convention and clock times fail',()=>{
 for(const [y,m,d] of [[1899,1,1],[2101,1,1],[1900,2,29],[2026,2,30],[2026,13,1],[2026,1,0]])assert.throws(()=>at(y,m,d));
 assert.doesNotThrow(()=>at(2000,2,29));
 for(const time of ['24:00','12:60','1:00','noon',null])assert.throws(()=>at(2026,1,1,{time}));
 assert.throws(()=>at(2026,1,1,{location:'unknown'}));assert.throws(()=>at(2026,1,1,{location:'__proto__'}));assert.throws(()=>at(2026,1,1,{convention:'other'}));
});
test('full year-range sampled, first and last supported dates, bounded valid outputs',()=>{
 for(let y=MIN_HINDU_YEAR;y<=MAX_HINDU_YEAR;y++)for(const [m,d] of [[1,1],[3,15],[4,15],[7,1],[12,31]]){
  const r=at(y,m,d);assert(r.vikramYear===y+56||r.vikramYear===y+57);assert(r.tithiNumber>=1&&r.tithiNumber<=15);assert(/^(Shukla|Krishna)$/.test(r.paksha));assert(/^\d{2}:\d{2} IST$/.test(r.sunrise));assert.equal(r.date,y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'));
 }
});
test('ayanamsa anchor as given in IMD March 22 2026 Panchang',()=>{assert.equal(estimateAyanamsa(new Date(Date.UTC(2026,2,22))),24+13/60+30/3600);});

test('model flags a potential Adhika Chaitra year transition',()=>{const r=at(2029,4,1);assert.match(r.warnings.join(' '),/extra Chaitra month/);});
