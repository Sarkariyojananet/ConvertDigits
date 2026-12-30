import test from 'node:test';
import assert from 'node:assert/strict';
import {HIJRI_EPOCH,MAX_HIJRI_JDN,MAX_HIJRI_DATE,hijriLeapYear,hijriMonthDays,hijriToJdn,jdnToHijri,convertHijriDate} from '../src/lib/hijri-calendar.mjs';
const h=(year,month,day)=>convertHijriDate({source:'hijri',year,month,day});
const g=(year,month,day)=>convertHijriDate({source:'gregorian',year,month,day});
test('Friday Hijri civil epoch as specified by USNO chapter 15.6.3',()=>{
 assert.equal(HIJRI_EPOCH,1948440);
 assert.equal(h(1,1,1).gregorian.iso,'0622-07-19');
 assert.equal(h(1,1,1).weekday,'Friday');
 assert.deepEqual(g(622,7,19).hijri.numeric,'0001-01-01');
});
test('USNO 2027 tabular observance date anchors',()=>{
 assert.equal(h(1448,9,1).gregorian.iso,'2027-02-08');
 assert.equal(h(1448,10,1).gregorian.iso,'2027-03-10');
 assert.equal(h(1449,1,1).gregorian.iso,'2027-06-06');
 assert.equal(g(2026,12,30).hijri.label,'20 Rajab 1448 AH');
});
test('Type II 30-year cycle and alternating month lengths',()=>{
 assert.deepEqual(Array.from({length:30},(_,i)=>i+1).filter(hijriLeapYear),[2,5,7,10,13,16,18,21,24,26,29]);
 for(let year=1;year<=60;year++){for(let m=1;m<=11;m++)assert.equal(hijriMonthDays(year,m),m%2===1?30:29);assert.equal(hijriMonthDays(year,12),hijriLeapYear(year)?30:29);}
 assert.equal(hijriToJdn({year:31,month:1,day:1})-HIJRI_EPOCH,10631);
 assert.equal(h(2,12,30).hijri.dayOfYear,355);
});
test('day/month/year validation and hard range boundaries',()=>{
 assert.equal(g(9999,12,31).jdn,MAX_HIJRI_JDN);
 assert.deepEqual(MAX_HIJRI_DATE,{year:9666,month:4,day:2});
 assert.equal(h(9666,4,2).gregorian.iso,'9999-12-31');
 for(const [y,m,d] of [[1,2,30],[1,12,30],[0,1,1],[9666,4,3],[9667,1,1],[1448,13,1],[1448,1,0],[1448,1,31],['1e3',1,1]])assert.throws(()=>h(y,m,d));
 for(const [y,m,d] of [[622,7,18],[2026,2,29],[1900,2,29],[2026,4,31]])assert.throws(()=>g(y,m,d));
 assert.throws(()=>convertHijriDate({source:'other',year:1,month:1,day:1}));
 assert.throws(()=>jdnToHijri(HIJRI_EPOCH-1));
});
test('round trip across entire supported calendar including days around leap transitions',()=>{
 let samples=0;
 for(let jdn=HIJRI_EPOCH;jdn<=MAX_HIJRI_JDN;jdn+=137){const date=jdnToHijri(jdn);assert.equal(hijriToJdn(date),jdn);samples++;}
 assert(samples>24000);
});
test('independent ICU islamic-civil date checks across centuries',()=>{
 const formatter=new Intl.DateTimeFormat('en-US-u-ca-islamic-civil',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
 let samples=0;
 for(let year=625;year<=9999;year+=13)for(let month=1;month<=12;month+=3)for(const day of [1,15,28]){
  const parts=Object.fromEntries(formatter.formatToParts(new Date(Date.UTC(year,month-1,day,12))).filter(p=>['year','month','day'].includes(p.type)).map(p=>[p.type,Number(p.value)]));
  const converted=g(year,month,day).hijri;
  assert.deepEqual({year:converted.year,month:converted.month,day:converted.day},parts,year+'-'+month+'-'+day);
  samples++;
 }
 assert(samples>8000);
});
