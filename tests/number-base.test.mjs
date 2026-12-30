import {test} from 'node:test';
import assert from 'node:assert/strict';
import {convertNumberBase as c} from '../src/lib/number-base.mjs';
test('known whole-number and prefix conversions, optional signs',()=>{
  for (const [v,a,b,out] of [['101101',2,10,'45'],['45',10,2,'101101'],['0xFF',16,10,'255'],['255',10,16,'FF'],['0o157',8,10,'111'],['111',10,8,'157'],['42',10,3,'1120'],['-0b101',2,16,'-5'],['-0',10,2,'0'],['ZZ',36,10,'1295']]) {
    const r=c(v,a,b);assert.equal(r.output,out);assert(r.exact);
  }
});
test('exact fractional conversions and reduced rational',()=>{
  for (const [v,a,b,out,rational] of [['101.101',2,10,'5.625','45/8'],['0.125',10,2,'0.001','1/8'],['A.F',16,10,'10.9375','175/16'],['17.4',8,2,'1111.1','31/2'],['-.5',10,16,'-0.8','-1/2']]){
    const r=c(v,a,b);assert.equal(r.output,out);assert.equal(r.exactFraction,rational);assert(r.exact);
  }
});
test('repeating and truncated results are explicitly not exact positional strings',()=>{
  const a=c('0.1',10,2);assert(!a.exact);assert.equal(a.notation,'0.0(0011)');assert.equal(a.exactFraction,'1/10');
  const b=c('0.1',3,10);assert(!b.exact);assert.equal(b.notation,'0.(3)');
  const t=c('0.00000000000000000000000000000000001',10,2);assert(!t.exact);assert.equal(t.output.split('.')[1].length,32);
});
test('large integers round trip exactly in every supported base',()=>{
  const n='98765432109876543210987654321098765432109876543210';
  for(let a=2;a<=36;a++){const r=c(n,10,a);if(r.output.length<=128)assert.equal(c(r.output,a,10).output,n);}
  const v='Z'.repeat(128);assert.equal(c(v,36,2).output, (36n**128n-1n).toString(2));
});
test('invalid digits, bases, syntax and lengths fail',()=>{
  for(const [v,a,b] of [['102',2,10],['8',8,10],['G',16,10],['1e3',10,2],['1,000',10,2],['1.2.3',10,2],['',10,2],['+',10,2],['0x',16,10],['1'.repeat(129),2,10],['1',1,10],['1',2,37]])assert.throws(()=>c(v,a,b));
});
