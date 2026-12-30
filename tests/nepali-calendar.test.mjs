import test from 'node:test';
import assert from 'node:assert/strict';
import {convertNepaliDate,bsMonthLength,MIN_BS_YEAR,MAX_BS_YEAR,MIN_AD_DATE,MAX_AD_DATE,MIN_BS_DATE,MAX_BS_DATE} from '../src/lib/nepali-calendar.mjs';
const c=(source,year,month,day)=>convertNepaliDate({source,year,month,day});
function pair(bs,ad){
 const [by,bm,bd]=bs.split('-').map(Number),[ay,am,dd]=ad.split('-').map(Number);
 assert.equal(c('bs',by,bm,bd).gregorian.numeric,ad);
 assert.equal(c('gregorian',ay,am,dd).bs.numeric,bs);
}
test('source anchor and bounded year endpoints',()=>{
 assert.equal(MIN_AD_DATE,'1943-04-14');assert.equal(MAX_AD_DATE,'2027-04-13');
 assert.equal(MIN_BS_DATE,'2000-01-01');assert.equal(MAX_BS_DATE,'2083-12-30');
 pair('2000-01-01','1943-04-14');pair('2083-12-30','2027-04-13');
 assert.equal(c('bs',2083,1,1).weekday,'Tuesday');
 assert.equal(c('bs',2083,1,1).jdn,2461145);
});
test('historical Nepal government cross-checks across records',()=>{
 // National Statistics Office: eastern and western census dates.
 pair('2009-02-15','1952-05-28');pair('2011-02-15','1954-05-28');
 // Government Of Nepal legislation, MOFA, and Constitution Gazette.
 pair('2065-02-15','2008-05-28');pair('2072-01-12','2015-04-25');pair('2072-06-03','2015-09-20');
 // Embassy Tokyo and Consulate Chengdu annual schedules.
 pair('2082-01-01','2025-04-14');pair('2082-06-03','2025-09-19');pair('2082-09-17','2026-01-01');pair('2082-11-11','2026-02-23');
});
test('Nepal embassy 2083 public-date anchors span eleven months',()=>{
 for(const [bs,ad] of [
 ['2083-01-01','2026-04-14'],['2083-02-13','2026-05-27'],['2083-03-03','2026-06-17'],['2083-04-07','2026-07-23'],
 ['2083-05-10','2026-08-26'],['2083-06-20','2026-10-06'],['2083-07-04','2026-10-21'],['2083-07-25','2026-11-11'],
 ['2083-09-13','2026-12-28'],['2083-10-12','2027-01-26'],['2083-11-07','2027-02-19'],['2083-12-08','2027-03-22']
 ])pair(bs,ad);
});
test('invalid or out-of-range dates rejected instead of rolled forward',()=>{
 for(const input of [
 {source:'bs',year:2084,month:1,day:1},{source:'bs',year:1999,month:12,day:1},{source:'bs',year:2083,month:1,day:32},
 {source:'bs',year:2083,month:8,day:30},{source:'bs',year:2083,month:13,day:1},{source:'bs',year:'2083x',month:1,day:1},
 {source:'gregorian',year:1943,month:4,day:13},{source:'gregorian',year:2027,month:4,day:14},{source:'gregorian',year:2025,month:2,day:29},
 {source:'gregorian',year:2026,month:4,day:31},{source:'gregorian',year:2026,month:1,day:0},{source:'invalid',year:2026,month:1,day:1}
 ]) assert.throws(()=>convertNepaliDate(input));
 assert.equal(bsMonthLength(2083,3),32);assert.equal(c('bs',2083,3,32).bs.day,32);
 assert.equal(c('gregorian',2024,2,29).gregorian.day,29);
});
test('every date in the bounded dataset round trips, without skipped civil days',()=>{
 let previous=-1,count=0;
 for(let y=MIN_BS_YEAR;y<=MAX_BS_YEAR;y++)for(let m=1;m<=12;m++)for(let d=1;d<=bsMonthLength(y,m);d++){
  const result=c('bs',y,m,d);
  if(previous>=0)assert.equal(result.jdn,previous+1);
  const g=result.gregorian;
  const back=c('gregorian',g.year,g.month,g.day);
  assert.deepEqual([back.bs.year,back.bs.month,back.bs.day],[y,m,d]);
  assert.equal(back.weekday,result.weekday);previous=result.jdn;count++;
 }
 assert.ok(count>30_000);
 assert.equal(previous,c('bs',2083,12,30).jdn);
});
