import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateDateOffset} from '../src/lib/date-add-subtract.mjs';
const calc=(date,operation,amount,unit)=>calculateDateOffset({date,operation,amount:String(amount),unit});
test('Add and subtract days and weeks, with no extra inclusive day',()=>{
  assert.equal(calc('2026-12-31','add',1,'days').date,'2027-01-01');
  assert.equal(calc('2024-03-01','subtract',1,'days').date,'2024-02-29');
  assert.deepEqual(calc('2026-01-01','add',2,'weeks'),{date:'2026-01-15',weekday:'Thursday',calendarDays:14,clamped:false,originalDay:1,resultDay:15});
  assert.equal(calc('2026-01-01','subtract',2,'weeks').date,'2025-12-18');
});
test('Month-end clamp once, leap years and negative offsets',()=>{
  assert.equal(calc('2026-01-31','add',1,'months').date,'2026-02-28');
  assert.equal(calc('2024-01-31','add',1,'months').date,'2024-02-29');
  assert.equal(calc('2026-01-31','add',2,'months').date,'2026-03-31');
  assert.equal(calc('2026-03-31','subtract',1,'months').date,'2026-02-28');
  assert.equal(calc('2026-12-31','add',2,'months').date,'2027-02-28');
  assert.equal(calc('2026-01-30','subtract',1,'months').date,'2025-12-30');
  assert.equal(calc('2026-01-31','add',1,'months').clamped,true);
});
test('Year offsets and Gregorian century exceptions',()=>{
  assert.equal(calc('2024-02-29','add',1,'years').date,'2025-02-28');
  assert.equal(calc('2024-02-29','subtract',4,'years').date,'2020-02-29');
  assert.equal(calc('1896-02-29','add',4,'years').date,'1900-02-28');
  assert.equal(calc('1996-02-29','add',4,'years').date,'2000-02-29');
  assert.equal(calc('0099-12-31','add',1,'years').date,'0100-12-31');
});
test('Range boundaries, strictly positive integers and invalid dates',()=>{
  assert.equal(calc('0001-01-01','add',3652058,'days').date,'9999-12-31');
  assert.equal(calc('9999-12-31','subtract',3652058,'days').date,'0001-01-01');
  assert.throws(()=>calc('0001-01-01','subtract',1,'days'));
  assert.throws(()=>calc('9999-12-31','add',1,'months'));
  for(const date of ['2026-02-29','1900-02-29','0000-01-01','2026-04-31','2026-1-01','31/12/2026'])assert.throws(()=>calc(date,'add',1,'days'));
  for(const amount of ['0','-1','1.5','1e3','Infinity','1,000','','9999999999999'])assert.throws(()=>calc('2026-01-01','add',amount,'days'));
  assert.throws(()=>calc('2026-01-01','other',1,'days'));
  assert.throws(()=>calc('2026-01-01','add',1,'hours'));
});
test('Forward and reverse day and week arithmetic across sampled calendar dates',()=>{
  for(let year=4;year<9999;year+=31){
    const date=String(year).padStart(4,'0')+'-03-01';
    for(const unit of ['days','weeks']){
      const r=calc(date,'add',37,unit);
      assert.equal(calc(r.date,'subtract',37,unit).date,date);
      assert.equal(r.calendarDays,unit==='weeks'?259:37);
    }
  }
});
