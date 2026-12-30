import test from 'node:test';
import assert from 'node:assert/strict';
import {timeDuration as calc,parseClock,formatDuration} from '../src/lib/time-duration.mjs';
test('same-day and overnight duration with exact break deduction',()=>{
 const r=calc({startTime:'09:15',endTime:'17:45',breakMinutes:'30'});assert.equal(r.gross,30600);assert.equal(r.net,28800);assert.equal(r.netText,'8h 0m 0s');assert.equal(r.hours,8);
 const o=calc({startTime:'22:30',endTime:'06:15',dayOffset:'next',breakMinutes:'45'});assert.equal(o.grossText,'7h 45m 0s');assert.equal(o.netText,'7h 0m 0s');
});
test('same time means zero or 24 hours depending on explicit next day',()=>{
 assert.equal(calc({startTime:'09:00',endTime:'09:00'}).net,0);assert.equal(calc({startTime:'09:00',endTime:'09:00',dayOffset:'next'}).net,86400);
});
test('date mode counts Gregorian leap days, year changes, and full range',()=>{
 const r=calc({mode:'dates',startDate:'2024-02-28',startTime:'21:15',endDate:'2024-03-01',endTime:'01:45'});assert.equal(r.netText,'1d 4h 30m 0s');
 assert.equal(calc({mode:'dates',startDate:'2026-12-31',startTime:'23:59:59',endDate:'2027-01-01',endTime:'00:00:01'}).net,2);
 const x=calc({mode:'dates',startDate:'0001-01-01',startTime:'00:00',endDate:'9999-12-31',endTime:'23:59:59'});assert(Number.isSafeInteger(x.net));assert(x.net>300000000000);
});
test('second precision and decimal unit conversion',()=>{
 const r=calc({startTime:'00:00:00',endTime:'00:01:30'});assert.equal(r.net,90);assert.equal(r.hours,.025);assert.equal(r.minutes,1.5);
 assert.equal(parseClock('23:59:59'),86399);assert.equal(formatDuration(90061),'1d 1h 1m 1s');
});
test('invalid clocks, reversed intervals, unrealistic breaks and invalid dates reject',()=>{
 for(const v of ['24:00','12:60','12:00:60','9:00','09:00.5',''])assert.throws(()=>parseClock(v));
 for(const x of [{startTime:'22:00',endTime:'06:00'},{startTime:'10:00',endTime:'11:00',breakMinutes:'61'},{startTime:'10:00',endTime:'11:00',breakMinutes:'-1'},{startTime:'10:00',endTime:'11:00',breakMinutes:'1.5'},{startTime:'10:00',endTime:'11:00',mode:'dates',startDate:'2025-02-29',endDate:'2025-03-01'},{startTime:'10:00',endTime:'11:00',dayOffset:'maybe'},{mode:'dates',startDate:'2027-01-02',startTime:'00:00',endDate:'2027-01-01',endTime:'23:00'}])assert.throws(()=>calc(x));
});
test('500 deterministic civil interval checks against independent UTC formula',()=>{
 for(let i=0;i<500;i++){const start=(i*73)%86400,end=(i*929)%86400;const clock=n=>[Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');const mode=end<start?'next':'same';const expected=(mode==='next'?86400:0)+end-start;assert.equal(calc({startTime:clock(start),endTime:clock(end),dayOffset:mode}).net,expected);}
});

import {clockDurationToDecimal,decimalHoursToDuration} from '../src/lib/time-duration.mjs';
test('hours and decimal hours convert both directions, with truthful precision',()=>{
 const r=clockDurationToDecimal({hours:'7',minutes:'30',seconds:'0'});
 assert.equal(r.decimal,'7.5');assert(!r.rounded);assert.equal(r.seconds,27000);
 assert.equal(decimalHoursToDuration('7.30').clockText,'7h 18m 0s');
 assert.equal(decimalHoursToDuration('0.125').clockText,'0h 7m 30s');
 assert.equal(decimalHoursToDuration('0.0001').seconds,0);assert(decimalHoursToDuration('0.0001').rounded);
 const d=clockDurationToDecimal({hours:'0',minutes:'0',seconds:'1'});assert.equal(d.decimal,'0.000278');assert(d.rounded);
 assert.equal(clockDurationToDecimal({hours:'0',minutes:'0',seconds:'0'}).decimal,'0');
 assert.equal(clockDurationToDecimal({hours:'1000000',minutes:'0',seconds:'0'}).decimal,'1000000');
 for(const v of ['-1','1e3','0.1234567','1000000.1',''])assert.throws(()=>decimalHoursToDuration(v));
 assert.throws(()=>clockDurationToDecimal({hours:'1',minutes:'60',seconds:'0'}));
});
