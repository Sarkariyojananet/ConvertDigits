import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateShift,calculateTimeCard,formatMinutes,decimalHours,parseClock} from '../src/lib/time-card.mjs';
const blank=()=>({start:'',end:'',breakMinutes:'',overnight:false});
const row=(start,end,breakMinutes='',overnight=false)=>({start,end,breakMinutes,overnight});
test('clock minutes and display format',()=>{
 assert.equal(parseClock('00:00'),0);assert.equal(parseClock('23:59'),1439);
 for(const bad of ['24:00','12:60','8:00','12:30:00','',null])assert.throws(()=>parseClock(bad));
 assert.equal(formatMinutes(505),'8h 25m');assert.equal(decimalHours(505),'8.42');assert.equal(decimalHours(480),'8.00');
});
test('day shift, break, overnight, 24 hours and blank rows',()=>{
 assert.equal(calculateShift(blank()),null);
 assert.deepEqual(calculateShift(row('09:00','17:30','30')),{gross:510,breaks:30,net:480});
 assert.deepEqual(calculateShift(row('22:00','06:00','45',true)),{gross:480,breaks:45,net:435});
 assert.deepEqual(calculateShift(row('08:00','08:00','',true)),{gross:1440,breaks:0,net:1440});
 assert.deepEqual(calculateShift(row('08:00','08:00')),{gross:0,breaks:0,net:0});
 assert.deepEqual(calculateShift(row('10:00','11:00','60')),{gross:60,breaks:60,net:0});
});
test('reject incomplete, reversed, overlong, excessive or fractional break rows',()=>{
 for(const bad of [row('08:00',''),row('','17:00'),row('','','5'),row('','','',true),row('18:00','08:00'),row('08:00','18:00','',true),row('08:00','09:00','61'),row('08:00','09:00','1.5'),row('08:00','09:00','-5'),row('08:00','09:00','1e1'),row('08:00','09:00','2','false')])assert.throws(()=>calculateShift(bad));
});
test('weekly and biweekly exact totals, unfilled days skipped',()=>{
 const rows=Array.from({length:14},blank);
 rows[0]=row('09:00','17:30','30');
 rows[1]=row('22:00','06:00','45',true);
 rows[6]=row('09:00','09:01');
 rows[7]=row('09:00','09:01');
 rows[13]=row('09:00','09:01');
 const result=calculateTimeCard(rows,2);
 assert.deepEqual(result.weeks,[{gross:991,breaks:75,net:916,days:3},{gross:2,breaks:0,net:2,days:2}]);
 assert.equal(result.gross,993);assert.equal(result.breaks,75);assert.equal(result.net,918);assert.equal(result.days,5);
 assert.equal(decimalHours(result.net),'15.30');
 assert.equal(calculateTimeCard(rows.slice(0,7)).net,916);
});
test('reject invalid schedule, empty timesheet, day-specific error',()=>{
 assert.throws(()=>calculateTimeCard(Array.from({length:7},blank)),/at least one/);
 assert.throws(()=>calculateTimeCard([],1),/matching/);
 assert.throws(()=>calculateTimeCard(Array.from({length:7},blank),3),/one or two/);
 const rows=Array.from({length:7},blank); rows[3]=row('09:00','08:00');
 assert.throws(()=>calculateTimeCard(rows),/Week 1 Thursday/);
});
