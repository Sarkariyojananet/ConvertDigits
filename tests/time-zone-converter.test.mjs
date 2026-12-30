import test from 'node:test';
import assert from 'node:assert/strict';
import {convertTimeZone as convert} from '../src/lib/time-zone-converter.mjs';

const go = (date, time, fromZone, toZone) => convert({date, time, fromZone, toZone});

test('UTC, India, Pakistan, Bangladesh, Nepal and Sri Lanka offsets', () => {
  const r=go('2026-12-30','12:00','UTC','Asia/Kolkata');
  assert.equal(r.target.local,'2026-12-30 17:30:00');
  assert.equal(r.target.offset,'UTC+05:30');
  assert.equal(r.differenceSeconds,19800);
  assert.equal(go('2026-12-30','12:00','Asia/Kolkata','Asia/Karachi').target.time,'11:30:00');
  assert.equal(go('2026-12-30','12:00','Asia/Kolkata','Asia/Dhaka').target.time,'12:30:00');
  assert.equal(go('2026-12-30','12:00','Asia/Kolkata','Asia/Kathmandu').target.time,'12:15:00');
  assert.equal(go('2026-12-30','12:00','Asia/Kolkata','Asia/Colombo').differenceSeconds,0);
});

test('New York and London seasonal offsets; different dates of clock changes',()=>{
  assert.equal(go('2024-01-15','09:00','America/New_York','Europe/London').target.time,'14:00:00');
  assert.equal(go('2024-07-15','09:00','America/New_York','Europe/London').target.time,'14:00:00');
  assert.equal(go('2024-03-15','09:00','America/New_York','Europe/London').target.time,'13:00:00');
  assert.equal(go('2024-10-30','09:00','America/New_York','Europe/London').target.time,'13:00:00');
  const before=go('2024-03-10','01:59','America/New_York','UTC');
  const after=go('2024-03-10','03:00','America/New_York','UTC');
  assert.equal(after.epochMs-before.epochMs,60000);
  assert.equal(before.source.offsetSeconds,-18000);
  assert.equal(after.source.offsetSeconds,-14400);
});

test('rejects missing and repeated times instead of silently selecting an instant',()=>{
  assert.throws(()=>go('2024-03-10','02:30','America/New_York','UTC'), /does not exist/);
  assert.throws(()=>go('2024-11-03','01:30','America/New_York','UTC'), /occurs more than once.*05:30:00Z.*06:30:00Z/);
  assert.throws(()=>go('2024-03-31','01:30','Europe/London','UTC'), /does not exist/);
  assert.throws(()=>go('2024-10-27','01:30','Europe/London','UTC'), /occurs more than once.*00:30:00Z.*01:30:00Z/);
  assert.throws(()=>go('2024-10-06','02:15','Australia/Lord_Howe','UTC'), /does not exist/);
  assert.throws(()=>go('2024-04-07','01:45','Australia/Lord_Howe','UTC'), /occurs more than once/);
  assert.equal(go('2024-11-03','05:30','UTC','America/New_York').target.offsetSeconds,-14400);
  assert.equal(go('2024-11-03','06:30','UTC','America/New_York').target.offsetSeconds,-18000);
});

test('calendar rollover including year change and International Date Line',()=>{
  const r=go('2024-12-31','23:30','America/Los_Angeles','Asia/Dhaka');
  assert.equal(r.target.local,'2025-01-01 13:30:00');
  assert.equal(r.dayChange,1);
  const prev=go('2025-01-01','02:00','Asia/Kolkata','America/New_York');
  assert.equal(prev.target.local,'2024-12-31 15:30:00');
  assert.equal(prev.dayChange,-1);
  assert.equal(go('2024-06-01','00:00','Pacific/Kiritimati','Pacific/Pago_Pago').dayChange,-2);
});

test('Australia, New Zealand and Europe with non-hour offsets',()=>{
  const adelaide=go('2024-01-15','12:00','Australia/Adelaide','Europe/Paris');
  assert.equal(adelaide.source.offsetSeconds,37800);
  assert.equal(adelaide.target.time,'02:30:00');
  assert.equal(go('2024-07-15','12:00','Australia/Adelaide','Europe/Paris').source.offsetSeconds,34200);
  assert.equal(go('2024-01-15','12:00','Pacific/Chatham','UTC').source.offsetSeconds,49500);
  assert.equal(go('2024-01-15','12:00','America/St_Johns','UTC').source.offsetSeconds,-12600);
  assert.equal(go('2024-07-15','12:00','America/St_Johns','UTC').source.offsetSeconds,-9000);
  assert.equal(go('2024-01-15','00:00','Africa/Monrovia','UTC').source.offsetSeconds,0);
  assert.equal(go('1971-01-15','12:00','Africa/Monrovia','UTC').source.offsetSeconds,-2670);
});

test('same zone, exact seconds, leap day, date bounds and invalid input',()=>{
  assert.equal(go('2024-02-29','23:59:59','UTC','UTC').target.local,'2024-02-29 23:59:59');
  assert.equal(go('1970-01-01','00:00','Pacific/Kiritimati','UTC').utc,'1970-01-01T10:40:00Z');
  for (const date of ['1969-12-31','2101-01-01','2023-02-29','2024-04-31','2024-4-1','']) assert.throws(()=>go(date,'12:00','UTC','UTC'));
  for (const time of ['24:00','12:60','12:00:60','2:00','']) assert.throws(()=>go('2024-01-01',time,'UTC','UTC'));
  for (const zone of ['EST','+05:30','Fake/Zone','']) assert.throws(()=>go('2024-01-01','12:00',zone,'UTC'));
  assert.equal(go('2100-12-31','23:59','America/New_York','UTC').target.date,'2101-01-01');
});
