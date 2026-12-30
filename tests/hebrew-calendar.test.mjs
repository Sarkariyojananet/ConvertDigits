import test from 'node:test';
import assert from 'node:assert/strict';
import {convertHebrewDate,isHebrewLeapYear,hebrewMonths,hebrewYearLength,hebrewNewYearJdn,hebrewToJdn,jdnToHebrew,MIN_HEBREW_YEAR,MAX_HEBREW_YEAR} from '../src/lib/hebrew-calendar.mjs';
const g=(year,month,day)=>convertHebrewDate({source:'gregorian',year,month,day});
const h=(year,month,day)=>convertHebrewDate({source:'hebrew',year,month,day});
test('published Hebrew calendar anchors and inverse equivalence',()=>{
 const cases=[[2023,9,16,'1 Tishrei 5784 AM'],[2024,4,23,'15 Nisan 5784 AM'],[2025,9,23,'1 Tishrei 5786 AM'],[2026,12,30,'20 Tevet 5787 AM']];
 for(const [y,m,d,expected] of cases){const r=g(y,m,d);assert.equal(r.hebrew.label,expected);assert.equal(h(r.hebrew.year,r.hebrew.month,r.hebrew.day).gregorian.iso,r.gregorian.iso);}
 assert.equal(g(2023,9,16).weekday,'Saturday');assert.equal(g(2023,9,16).jdn,2460204);
});
test('leap months, common-year Adar and varying Cheshvan/Kislev',()=>{
 assert.equal(isHebrewLeapYear(5784),true);assert.equal(isHebrewLeapYear(5785),false);
 assert.equal(hebrewMonths(5784).length,13);assert.equal(hebrewMonths(5785).length,12);
 assert.deepEqual(hebrewMonths(5784).filter(m=>m.key.startsWith('adar')).map(m=>[m.key,m.days]),[['adar1',30],['adar2',29]]);
 assert.deepEqual(hebrewMonths(5785).filter(m=>m.key.startsWith('adar')).map(m=>[m.key,m.days]),[['adar',29]]);
 assert.equal(hebrewYearLength(5784),383);assert.equal(hebrewYearLength(5785),355);
 assert.equal(g(2024,2,15).hebrew.label,'6 Adar I 5784 AM');assert.equal(g(2024,3,15).hebrew.label,'5 Adar II 5784 AM');assert.equal(g(2025,3,15).hebrew.label,'15 Adar 5785 AM');
});
test('fixed Hebrew year-length and New Year postponement invariants',()=>{
 for(let y=MIN_HEBREW_YEAR;y<=MAX_HEBREW_YEAR;y++){
  const n=hebrewYearLength(y),days=hebrewMonths(y).reduce((s,m)=>s+m.days,0);
  assert.equal(n,days,y);
  assert((isHebrewLeapYear(y)?[383,384,385]:[353,354,355]).includes(n),y);
  assert(![2,4,6].includes(hebrewNewYearJdn(y)%7),'Rosh Hashanah must not fall Wed, Fri or Sun: '+y);
 }
});
test('input validation, exact date boundaries and unsupported calendar',()=>{
 assert.equal(g(360,1,1).hebrew.label,'25 Tevet 4120 AM');
 assert.equal(g(9999,12,31).hebrew.label,'28 Cheshvan 13760 AM');
 assert.equal(h(4120,'tevet',25).gregorian.iso,'0360-01-01');
 assert.equal(h(13760,'cheshvan',28).gregorian.iso,'9999-12-31');
 for(const f of [()=>g(359,12,31),()=>g(10000,1,1),()=>g(2023,2,29),()=>h(4120,'tevet',24),()=>h(13760,'cheshvan',29),()=>h(5784,'adar',1),()=>h(5785,'adar1',1),()=>h(5784,'adar2',30),()=>h(5784,'cheshvan',30),()=>h('5784.5','tishrei',1),()=>h(5784,'nisan','NaN'),()=>convertHebrewDate({source:'other',year:2024,month:1,day:1})])assert.throws(f);
});
test('sampled conversion and round-trip against independent ICU Intl Hebrew calendar',()=>{
 const oracle=new Intl.DateTimeFormat('en-US-u-ca-hebrew',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
 const aliases={'Tishri':'Tishrei','Heshvan':'Cheshvan','Tamuz':'Tammuz','Iyyar':'Iyar'};
 let count=0;
 for(let y=360;y<=9999;y+=7)for(const m of [1,2,4,7,9,12])for(const d of [1,20]){
  const r=g(y,m,d);
  const p=Object.fromEntries(oracle.formatToParts(new Date(r.gregorian.iso+'T12:00:00Z')).map(x=>[x.type,x.value]));
  assert.deepEqual([r.hebrew.day,r.hebrew.monthName,r.hebrew.year],[Number(p.day),aliases[p.month]||p.month,Number(p.year)],r.gregorian.iso);
  assert.equal(hebrewToJdn(r.hebrew),r.jdn);
  assert.equal(jdnToHebrew(r.jdn).label,r.hebrew.label);
  count++;
 }
 assert.equal(count,16536);
});

