import test from 'node:test';
import assert from 'node:assert/strict';
import {convertCharacterEncoding as convert} from '../src/lib/character-encoding.mjs';
const run=(input,encoding='utf-8',mode='text')=>convert({input,encoding,mode});

test('true ASCII, all 128 byte values, including controls',()=>{
  const text=String.fromCharCode(...Array.from({length:128},(_,i)=>i));
  const r=run(text,'ascii');
  assert.equal(r.bytes,128);assert.equal(r.pointCount,128);
  assert.equal(run(r.hex,'ascii','hex').text,text);
  assert.equal(run(r.binary,'ascii','binary').text,text);
  assert.throws(()=>run('\u00e9','ascii'),/ASCII/);
  assert.throws(()=>run('80','ascii','hex'),/ASCII/);
});
test('UTF-8, Hindi, accents, emoji and supplementary code points',()=>{
  const text='A\u00e9\u0939\u093f\u{1f600}';
  const r=run(text);
  assert.equal(r.hex,'41 C3 A9 E0 A4 B9 E0 A4 BF F0 9F 98 80');
  assert.equal(r.codepoints,'U+0041 U+00E9 U+0939 U+093F U+1F600');
  assert.equal(r.pointCount,5);
  assert.equal(run(r.binary,'utf-8','binary').text,text);
  assert.equal(run(r.hex.replaceAll(' ',''),'utf-8','hex').text,text);
});
test('UTF-16 LE and BE actual byte order including surrogate pairs',()=>{
  const text='A\u{1f600}';
  for(const [encoding,hex] of [['utf-16le','41 00 3D D8 00 DE'],['utf-16be','00 41 D8 3D DE 00']]){
    const r=run(text,encoding);assert.equal(r.hex,hex);
    assert.equal(r.bytes,6);assert.equal(r.pointCount,2);
    assert.equal(run(hex,encoding,'hex').text,text);
    assert.equal(run(r.binary,encoding,'binary').text,text);
  }
});
test('Unicode scalar code point input, whitespace, and invalid ranges',()=>{
  assert.equal(run('u+41 U+1f600\nU+0000','utf-8','codepoints').text,'A\u{1f600}\u0000');
  assert.equal(run('U+10FFFF','utf-8','codepoints').hex,'F4 8F BF BF');
  for(const bad of ['41','U+110000','U+D800','U+DFFF','U+1234567','U+0041,U+0042','U+G',' '])assert.throws(()=>run(bad,'utf-8','codepoints'));
});
test('strict UTF decoding, partial bytes and malformed input',()=>{
  for(const hex of ['C0 80','ED A0 80','FF','F0 9F'])assert.throws(()=>run(hex,'utf-8','hex'),/valid UTF-8/);
  for(const [enc,hex] of [['utf-16le','41'],['utf-16le','00 D8'],['utf-16be','DC 00']])assert.throws(()=>run(hex,enc,'hex'),/valid UTF-16/);
  for(const bad of ['A','41,42','0x41','4 1','GG',' '])assert.throws(()=>run(bad,'utf-8','hex'));
  for(const bad of ['010','0100 0001','01000002','0b01000001'])assert.throws(()=>run(bad,'utf-8','binary'));
  for(const bad of ['',null,'\ud800','\udfff'])assert.throws(()=>run(bad));
});
test('BOM retained and no normalization or automatic BOM insertion',()=>{
  for(const [enc,bom] of [['utf-8','EF BB BF'],['utf-16le','FF FE'],['utf-16be','FE FF']]){
    assert.equal(run(bom,enc,'hex').text,'\ufeff');
    assert.equal(run('\ufeff',enc).hex,bom);
    assert.notEqual(run('\u00e9',enc).hex,run('e\u0301',enc).hex);
  }
});
test('strict caps and mode/encoding validation',()=>{
  assert.equal(run('A'.repeat(4096)).bytes,4096);
  assert.equal(run('A'.repeat(2048),'utf-16le').bytes,4096);
  assert.throws(()=>run('A'.repeat(2049),'utf-16be'),/4,096/);
  assert.throws(()=>run('41'.repeat(4097),'ascii','hex'),/4,096/);
  assert.throws(()=>run(' '.repeat(65537)),/65,536/);
  assert.throws(()=>run('A','windows-1252'),/supported/);
  assert.throws(()=>run('A','utf-8','octal'),/supported/);
});
