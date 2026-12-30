import test from 'node:test';
import assert from 'node:assert/strict';
import {convertSakaDate,sakaMonthDays,isSakaLeapYear,sakaToJdn,jdnToSaka} from '../src/lib/saka-calendar.mjs';
const date=(year,month,day)=>({year,month,day});
const g=(year,month,day)=>convertSakaDate({source:'gregorian',...date(year,month,day)});
const s=(year,month,day)=>convertSakaDate({source:'saka',...date(year,month,day)});
test('official adoption and calendar anchors',()=>{
 assert.equal(g(1957,3,22).saka.label,'1 Chaitra 1879 Saka');
 assert.equal(g(1957,3,22).weekday,'Friday');
 assert.equal(g(2026,3,22).saka.label,'1 Chaitra 1948 Saka');
 assert.equal(g(2026,12,30).saka.label,'9 Pausha 1948 Saka');
 assert.equal(g(2024,3,21).saka.label,'1 Chaitra 1946 Saka');
 assert.equal(s(1946,1,31).gregorian.iso,'2024-04-20');
 assert.equal(s(1948,2,1).gregorian.iso,'2026-04-21');
});
test('all twelve month start dates follow IMD fixed calendar table',()=>{
 const equivalents=['2026-03-22','2026-04-21','2026-05-22','2026-06-22','2026-07-23','2026-08-23','2026-09-23','2026-10-23','2026-11-22','2026-12-22','2027-01-21','2027-02-20'];
 for(let m=1;m<=12;m++)assert.equal(s(1948,m,1).gregorian.iso,equivalents[m-1]);
 for(let m=2;m<=12;m++)assert.equal(s(1946,m,1).gregorian.iso,equivalents[m-1].replace(/2026|2027/g,x=>String(Number(x)-2)));
});
test('leap years and transition at New Year',()=>{
 assert.equal(isSakaLeapYear(1946),true);assert.equal(isSakaLeapYear(1948),false);
 assert.equal(isSakaLeapYear(1922),true);assert.equal(isSakaLeapYear(2022),false);
 assert.equal(sakaMonthDays(1948,1),30);assert.equal(sakaMonthDays(1946,1),31);
 assert.equal(g(2024,3,20).saka.label,'30 Phalguna 1945 Saka');
 assert.equal(g(2026,3,21).saka.label,'30 Phalguna 1947 Saka');
 assert.throws(()=>s(1948,1,31),/30 days/);assert.throws(()=>s(1948,7,31),/30 days/);
 assert.equal(s(1947,12,30).gregorian.iso,'2026-03-21');
});
test('bounds and invalid input',()=>{
 assert.equal(g(9999,12,31).saka.label,'10 Pausha 9921 Saka');
 assert.equal(s(9921,10,10).gregorian.iso,'9999-12-31');
 for(const args of [[1957,3,21],[1956,12,31],[10000,1,1],[2026,2,29],[2026,4,31],[2026,0,1],[2026,2,'1.1'],['2e3',1,1]])assert.throws(()=>g(...args));
 for(const args of [[1878,12,30],[9921,10,11],[9922,1,1],[1948,13,1],[1948,2,0],[1948,1,''],[1948,1,32]])assert.throws(()=>s(...args));
 assert.throws(()=>convertSakaDate({source:'unknown',...date(2026,1,1)}));
});
test('round trip day count in both directions across centuries',()=>{
 for(let y=1879;y<9921;y+=17)for(let m=1;m<=12;m++)for(const d of [1,sakaMonthDays(y,m)]){
  const j=sakaToJdn(date(y,m,d)),r=jdnToSaka(j);assert.deepEqual([r.year,r.month,r.day],[y,m,d]);
  const conversion=s(y,m,d),back=g(conversion.gregorian.year,conversion.gregorian.month,conversion.gregorian.day);assert.equal(back.jdn,j);
 }
});
test('independent Intl Indian calendar oracle agrees for 2,064 sampled dates',()=>{
 const formatter=new Intl.DateTimeFormat('en-u-ca-indian-nu-latn',{timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'});
 assert.equal(formatter.resolvedOptions().calendar,'indian');
 for(let y=1958;y<=2300;y+=2)for(let m=1;m<=12;m++){
  const dt=new Date(Date.UTC(y,m-1,15,12)),parts=Object.fromEntries(formatter.formatToParts(dt).map(p=>[p.type,p.value]));
  const actual=g(y,m,15).saka;
  assert.deepEqual([actual.year,actual.month,actual.day],[Number(parts.year),Number(parts.month),Number(parts.day)]);
 }
});

