import test from 'node:test';
import assert from 'node:assert/strict';
import { textToBinary,binaryToText,translateBinary,MAX_BINARY_BYTES,MAX_BINARY_INPUT_LENGTH } from '../src/lib/binary-translator.mjs';

test('ASCII conversion and contiguous bytes',()=>{
  const r=textToBinary('Hi');
  assert.deepEqual(r,{text:'Hi',binary:'01001000 01101001',bytes:2,bits:16});
  assert.equal(binaryToText('0100100001101001').text,'Hi');
  assert.equal(binaryToText('01001000\n01101001').text,'Hi');
  assert.equal(binaryToText(' \t0100100001101001\r\n').text,'Hi');
});

test('Unicode uses UTF-8 bytes, including Hindi and emoji',()=>{
  for (const s of ['नमस्ते','👋','हिन्दी 🌏','é','e\u0301','中','A\u0000B']){
    const expected=Array.from(Buffer.from(s,'utf8'),b=>b.toString(2).padStart(8,'0')).join(' ');
    const r=textToBinary(s);
    assert.equal(r.binary,expected);
    assert.equal(binaryToText(expected).text,s);
    assert.equal(r.bytes,Buffer.byteLength(s,'utf8'));
  }
  assert.equal(textToBinary('😀').binary,'11110000 10011111 10011000 10000000');
});

test('whitespace and line-ending bytes are preserved by the pure converter',()=>{
  for(const s of [' ','\n','\t','A\r\nB','  leading and trailing  ']) assert.equal(binaryToText(textToBinary(s).binary).text,s);
});

test('preserves a leading UTF-8 BOM as U+FEFF and does not normalize Unicode',()=>{
  const r=binaryToText('11101111 10111011 10111111 01000001');
  assert.equal(r.text,'\uFEFFA');
  assert.equal(binaryToText(textToBinary('\uFEFF').binary).text,'\uFEFF');
  assert.notEqual(textToBinary('é').binary,textToBinary('e\u0301').binary);
});

test('rejects incomplete bytes, invalid alphabet and malformed UTF-8',()=>{
  for(const bad of ['',null,' ','0000000','01000001 1','0100 0001','01000002','0b01000001','01000001,01000010','01000001\u00A001000010','11000000 10000000','11100000 10000000 10000000','11101101 10100000 10000000','11110000 10011111','11110100 10010000 10000000 10000000','10000000']){
    assert.throws(()=>binaryToText(bad));
  }
  for(const bad of ['',null,'\uD800','\uDC00','A\uD800B'])assert.throws(()=>textToBinary(bad));
});

test('limits input length and bytes without truncating data',()=>{
  assert.equal(textToBinary('A'.repeat(MAX_BINARY_BYTES)).bytes,MAX_BINARY_BYTES);
  assert.equal(textToBinary('😀'.repeat(MAX_BINARY_BYTES/4)).bytes,MAX_BINARY_BYTES);
  assert.throws(()=>textToBinary('😀'.repeat(MAX_BINARY_BYTES/4+1)),/4,096/);
  assert.throws(()=>textToBinary('A'.repeat(MAX_BINARY_BYTES+1)),/4,096/);
  assert.equal(binaryToText('01000001'.repeat(MAX_BINARY_BYTES)).text.length,MAX_BINARY_BYTES);
  assert.throws(()=>binaryToText('01000001'.repeat(MAX_BINARY_BYTES+1)),/4,096/);
  assert.throws(()=>binaryToText(' '.repeat(MAX_BINARY_INPUT_LENGTH+1)),/too long/);
});

test('direction dispatcher requires a supported explicit direction',()=>{
  assert.equal(translateBinary({direction:'text-to-binary',input:'A'}).binary,'01000001');
  assert.equal(translateBinary({direction:'binary-to-text',input:'01000001'}).text,'A');
  assert.throws(()=>translateBinary({direction:'numeric',input:'101'}),/Choose/);
});
