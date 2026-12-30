import test from 'node:test';
import assert from 'node:assert/strict';
import {isoWeekFromDate,dateFromISOWeek,weeksInISOYear} from '../src/lib/week-number.mjs';

test('known ISO year and date boundaries',()=>{
 const cases=[
 ['2003-12-29','2004-W01-1','2003-12-29','2004-01-04'],
 ['2020-12-31','2020-W53-4','2020-12-28','2021-01-03'],
 ['2021-01-03','2020-W53-7','2020-12-28','2021-01-03'],
 ['2024-02-29','2024-W09-4','2024-02-26','2024-03-03'],
 ['2024-12-30','2025-W01-1','2024-12-30','2025-01-05'],
 ['2027-01-01','2026-W53-5','2026-12-28','2027-01-03'],
 ['0001-01-01','0001-W01-1','0001-01-01','0001-01-07'],
 ['9999-12-31','9999-W52-5','9999-12-27','+010000-01-02']];
 for(const [input,iso,start,end] of cases){
 const r=isoWeekFromDate(input);
 assert.equal(r.iso,iso); assert.equal(r.start,start); assert.equal(r.end,end);
 assert.equal(dateFromISOWeek(r).date,input);
 }
});
test('53 ISO weeks in the Gregorian 400-year cycle',()=>{
 let longYears=0;
 for(let y=2000;y<2400;y++){
 const expected=new Date(Date.UTC(y,0,1)).getUTCDay()===4||(new Date(Date.UTC(y,1,29)).getUTCMonth()===1&&new Date(Date.UTC(y,0,1)).getUTCDay()===3)?53:52;
 assert.equal(weeksInISOYear(y),expected,y);
 if(expected===53)longYears++;
 }
 assert.equal(longYears,71);
});
test('invalid date and impossible week rejection',()=>{
 for(const v of ['', '2023-02-29','2024-02-30','1900-02-29','0000-01-01','2024-4-01','2024-13-01','2024-01-00','2024-00-01','2024-12-32'])assert.throws(()=>isoWeekFromDate(v));
 for(const v of [{year:2021,week:53,day:1},{year:2024,week:0,day:1},{year:2024,week:1,day:8},{year:2024,week:1,day:0},{year:2024,week:1,day:'1.5'},{year:9999,week:52,day:7}])assert.throws(()=>dateFromISOWeek(v));
});
test('all dates in a full Gregorian 400-year cycle round trip',()=>{
 const end=Date.UTC(2400,0,1);
 for(let ms=Date.UTC(2000,0,1);ms<end;ms+=86400000){
 const date=new Date(ms).toISOString().substring(0,10);
 const r=isoWeekFromDate(date);
 assert.equal(dateFromISOWeek(r).date,date);
 assert.equal(r.day,(new Date(ms).getUTCDay()+6)%7+1);
 assert.ok(r.week>=1&&r.week<=r.weeksInYear);
 }
});
