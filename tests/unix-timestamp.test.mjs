import test from 'node:test';
import assert from 'node:assert/strict';
import { timestampToDate, utcDateToTimestamp, describeEpoch, MIN_EPOCH_MS, MAX_EPOCH_MS } from '../src/lib/unix-timestamp.mjs';

test('Unix epoch and explicit units, not digit-count guessing', () => {
  assert.equal(timestampToDate('0', 'seconds').iso, '1970-01-01T00:00:00.000Z');
  assert.equal(timestampToDate('1000', 'seconds').iso, '1970-01-01T00:16:40.000Z');
  assert.equal(timestampToDate('1000', 'milliseconds').iso, '1970-01-01T00:00:01.000Z');
  assert.equal(timestampToDate('1700000000', 'seconds').iso, '2023-11-14T22:13:20.000Z');
  assert.equal(timestampToDate('1700000000000', 'milliseconds').seconds, '1700000000');
  assert.equal(timestampToDate('2147483648', 'seconds').iso, '2038-01-19T03:14:08.000Z');
});

test('Exact millisecond precision and negative fractional seconds', () => {
  assert.deepEqual(timestampToDate('-0.001','seconds'), {
    milliseconds:'-1',seconds:'-0.001',iso:'1969-12-31T23:59:59.999Z',
    utc:'1969-12-31 23:59:59.999 UTC',weekday:'Wednesday'
  });
  assert.equal(timestampToDate('-1.25','seconds').milliseconds,'-1250');
  assert.equal(timestampToDate('+1.005','seconds').milliseconds,'1005');
  assert.equal(timestampToDate('0002.010','seconds').seconds,'2.01');
  assert.equal(timestampToDate('-0.000','seconds').seconds,'0');
  assert.equal(utcDateToTimestamp('2000-01-01','00:00:00.125').seconds,'946684800.125');
});

test('Gregorian UTC input and years 0001–0099 remain exact', () => {
  assert.equal(utcDateToTimestamp('0001-01-01','00:00').milliseconds,String(MIN_EPOCH_MS));
  assert.equal(utcDateToTimestamp('9999-12-31','23:59:59.999').milliseconds,String(MAX_EPOCH_MS));
  assert.equal(utcDateToTimestamp('0099-12-31','23:59:59').iso,'0099-12-31T23:59:59.000Z');
  assert.equal(utcDateToTimestamp('2024-02-29','12:34:56.7').iso,'2024-02-29T12:34:56.700Z');
  assert.equal(utcDateToTimestamp('1969-12-31','23:59:59.999').milliseconds,'-1');
});

test('Reject impossible dates, leap seconds, ambiguous formats and sub-millisecond precision', () => {
  for (const [date,time] of [['1900-02-29','12:00'],['2026-02-30','12:00'],['0000-01-01','00:00'],['2026-04-31','00:00'],['2026-01-01','24:00'],['2026-01-01','00:60'],['2026-12-31','23:59:60'],['2026-01-01','00:00:00.0001'],['01/01/2026','00:00'],['2026-01-01','00:00+05:30']]) {
    assert.throws(() => utcDateToTimestamp(date,time));
  }
  for (const value of ['1e3','NaN','Infinity','1,000','.5','1.','1.1234','0x10','', '12 34','10000000000000000000000000000000000']) assert.throws(() => timestampToDate(value,'seconds'));
  assert.throws(() => timestampToDate('1.0','milliseconds'));
  assert.throws(() => timestampToDate('1000','auto'));
  assert.throws(() => describeEpoch(MIN_EPOCH_MS-1));
  assert.throws(() => describeEpoch(MAX_EPOCH_MS+1));
});

test('Round-trip exact millis and seconds over boundaries and sampled epochs', () => {
  const values = [MIN_EPOCH_MS, MIN_EPOCH_MS+1, -86400001, -1001, -1000, -999, -1, 0, 1, 999, 1000, 1001, MAX_EPOCH_MS-1,MAX_EPOCH_MS];
  for (let i=0;i<500;i++) values.push(MIN_EPOCH_MS + Math.floor((MAX_EPOCH_MS-MIN_EPOCH_MS)*i/500));
  for (const value of values) {
    const r=describeEpoch(value), [date, time]=r.iso.slice(0,-1).split('T');
    assert.equal(utcDateToTimestamp(date,time).milliseconds,String(value));
    assert.equal(timestampToDate(r.seconds,'seconds').milliseconds,String(value));
  }
});
