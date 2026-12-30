import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDateDifference, parseGregorianIso } from '../src/lib/date-difference.mjs';

const diff = (start,end) => calculateDateDifference({start,end});

test('elapsed and inclusive calendar days, weeks and remaining days',()=>{
  assert.deepEqual(diff('2026-06-01','2026-06-16'),{
    start:'2026-06-01',end:'2026-06-16',elapsedDays:15,inclusiveDays:16,
    weeks:2,remainingDays:1,inclusiveWeeks:2,inclusiveRemainingDays:2
  });
  assert.equal(diff('2026-06-01','2026-06-08').weeks,1);
  assert.equal(diff('2026-06-01','2026-06-08').remainingDays,0);
});

test('same day is zero elapsed days and one inclusive day',()=>{
  const r=diff('2024-02-29','2024-02-29');
  assert.equal(r.elapsedDays,0);
  assert.equal(r.inclusiveDays,1);
  assert.equal(r.weeks,0);
  assert.equal(r.inclusiveRemainingDays,1);
});

test('Gregorian leap years and century exceptions',()=>{
  const cases=[
    ['1900-02-28','1900-03-01',1],
    ['2000-02-28','2000-03-01',2],
    ['2024-02-28','2024-03-01',2],
    ['2025-02-28','2025-03-01',1],
    ['2100-02-28','2100-03-01',1],
    ['2024-01-01','2025-01-01',366],
    ['2025-01-01','2026-01-01',365],
    ['2025-12-31','2026-01-01',1]
  ];
  for (const [start,end,days] of cases) assert.equal(diff(start,end).elapsedDays,days);
});

test('strict ISO Gregorian dates and reversed range fail explicitly',()=>{
  for (const bad of ['',null,123,'2026-1-01','2026-01-1',' 2026-01-01','2026-01-01 ','2026-02-29','2024-02-30','2026-04-31','2026-13-01','2026-00-01','2026-01-00','0000-01-01','10000-01-01','2026-01-01T00:00:00Z','2026-01-01\n']){
    assert.throws(()=>parseGregorianIso(bad));
  }
  assert.throws(()=>diff('2026-06-02','2026-06-01'),/End date must be/);
});

test('full CE range is exact; historical dates follow proleptic Gregorian rule',()=>{
  assert.equal(diff('0001-01-01','9999-12-31').elapsedDays,3652058);
  assert.equal(diff('1582-10-04','1582-10-15').elapsedDays,11);
  assert.equal(diff('2026-03-07','2026-03-09').elapsedDays,2);
});

test('day counts agree with independent UTC Date arithmetic for a deterministic range of dates',()=>{
  // setUTCFullYear avoids the special 1900 offset of Date.UTC for years 0–99.
  function millis(y,m,d){const date=new Date(0);date.setUTCFullYear(y,m-1,d);return date.getTime();}
  const iso=(y,m,d)=>String(y).padStart(4,'0')+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  for(let i=0;i<500;i++){
    const y1=1+(i*31)%8500,y2=y1+1+(i*17)%Math.min(1499,9999-y1);
    const m1=1+i%12,m2=1+(i*7)%12,d1=1+(i*11)%28,d2=1+(i*19)%28;
    const expected=(millis(y2,m2,d2)-millis(y1,m1,d1))/86400000;
    assert.equal(diff(iso(y1,m1,d1),iso(y2,m2,d2)).elapsedDays,expected);
  }
});
