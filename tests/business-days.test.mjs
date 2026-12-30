import test from 'node:test';
import assert from 'node:assert/strict';
import {parseCalendarDay, weekdayOfDay, calculateBusinessDays as count} from '../src/lib/business-days.mjs';

test('inclusive weekdays, selectable endpoints, zero-day ranges', () => {
  const range = {start:'2026-12-28',end:'2027-01-03'};
  assert.deepEqual(count(range), {total:7,scheduled:5,businessDays:5,nonWorkingDays:2,holidaysExcluded:0,nonworkHolidays:0,outsideHolidays:0,uniqueHolidays:0,startWeekday:'Monday',endWeekday:'Sunday',workdays:[1,2,3,4,5]});
  assert.equal(count({...range,includeStart:false}).businessDays,4);
  assert.equal(count({...range,includeEnd:false}).total,6);
  assert.equal(count({...range,includeStart:false,includeEnd:false}).total,5);
  const same = {start:'2027-01-04',end:'2027-01-04'};
  assert.equal(count(same).businessDays,1);
  assert.equal(count({...same,includeStart:false}).businessDays,0);
  assert.equal(count({...same,includeEnd:false}).businessDays,0);
  assert.equal(count({...same,includeStart:false,includeEnd:false}).total,0);
});

test('custom schedules and holidays are deduplicated and never double-subtracted', () => {
  const range = {start:'2026-12-28',end:'2027-01-03',holidays:'2026-12-29, 2026-12-29\n2027-01-02;2027-01-04'};
  const regular = count(range);
  assert.equal(regular.businessDays,4);
  assert.equal(regular.holidaysExcluded,1);
  assert.equal(regular.nonworkHolidays,1);
  assert.equal(regular.outsideHolidays,1);
  assert.equal(regular.uniqueHolidays,3);
  const six = count({...range,workdays:[1,2,3,4,5,6]});
  assert.equal(six.businessDays,4);
  assert.equal(six.holidaysExcluded,2);
  assert.equal(six.nonWorkingDays,1);
  const friSat = count({...range,workdays:[0,1,2,3,4]});
  assert.equal(friSat.businessDays,4);
  assert.equal(friSat.holidaysExcluded,1);
  assert.equal(friSat.nonworkHolidays,1);
  assert.equal(count({...range,workdays:[0,1,2,3,4,5,6]}).businessDays,5);
});

test('leap years, historical Gregorian years and efficient long ranges', () => {
  assert.equal(parseCalendarDay('2024-03-01')-parseCalendarDay('2024-02-28'),2);
  assert.equal(parseCalendarDay('1900-03-01')-parseCalendarDay('1900-02-28'),1);
  assert.equal(parseCalendarDay('2000-03-01')-parseCalendarDay('2000-02-28'),2);
  assert.equal(weekdayOfDay(parseCalendarDay('0001-01-01')),1);
  assert.equal(weekdayOfDay(parseCalendarDay('1970-01-01')),4);
  const fourCenturies = count({start:'2000-01-01',end:'2399-12-31'});
  assert.equal(fourCenturies.total,146097);
  assert.equal(fourCenturies.businessDays,104355);
  assert.equal(count({start:'2024-02-28',end:'2024-03-01'}).businessDays,3);
  assert.equal(count({start:'0001-01-01',end:'9999-12-31',workdays:[0,1,2,3,4,5,6]}).businessDays,3652059);
});

test('reject invalid inputs, reversed dates, holiday syntax and invalid workweeks', () => {
  for(const bad of ['', '2026-02-29','1900-02-29','0000-01-01','2027-04-31','10000-01-01','2027-1-01','2027-01-01T00:00:00Z','2027-00-03']) assert.throws(()=>parseCalendarDay(bad), /date/i);
  const range = {start:'2027-01-01',end:'2027-01-10'};
  assert.throws(()=>count({start:range.end,end:range.start}),/before/);
  assert.throws(()=>count({...range,holidays:'2027-02-30'}),/holiday/);
  assert.throws(()=>count({...range,holidays:'01\/01\/2027'}),/holiday/);
  assert.throws(()=>count({...range,holidays:Array(1001).fill('2027-01-01').join(' ')}),/1,000/);
  for (const bad of [[],[7],[1,1],[1.5],['1']]) assert.throws(()=>count({...range,workdays:bad}),/weekday/);
  assert.throws(()=>count({...range,includeStart:'false'}),/inclusion/);
});

test('whole-week algorithm agrees with independent daily count for all nonempty weekday sets', () => {
  const start = '2024-01-31', end = '2024-03-20';
  for(let mask=1;mask<128;mask++) {
    const workdays=[0,1,2,3,4,5,6].filter(n=>mask&(1<<n));
    for(const includeStart of [false,true]) for(const includeEnd of [false,true]) {
      const first=new Date(start+'T00:00:00Z'), last=new Date(end+'T00:00:00Z');
      if(!includeStart) first.setUTCDate(first.getUTCDate()+1);
      if(!includeEnd) last.setUTCDate(last.getUTCDate()-1);
      let expected=0;
      for(let d=first;d<=last;d.setUTCDate(d.getUTCDate()+1)) if(workdays.includes(d.getUTCDay())) expected++;
      assert.equal(count({start,end,workdays,includeStart,includeEnd}).businessDays,expected);
    }
  }
});
