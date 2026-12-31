import test from 'node:test';
import assert from 'node:assert/strict';
import { MORSE,textToMorse,morseToText,translateMorse,morseTimeline,morsePCM,morseWav,SAMPLE_RATE } from '../src/lib/morse-code.mjs';
test('International alphabet and digits round trip independently',()=>{
 assert.equal(Object.keys(MORSE).length,49);
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const expected='.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----.';
 assert.equal(textToMorse(alphabet),expected);
 assert.equal(morseToText(expected),alphabet);
 for(const [char,code] of Object.entries(MORSE))assert.equal(morseToText(code),char);
});
test('Word boundaries, punctuation and normalized dots, dashes and case',()=>{
 assert.equal(textToMorse('Hello,  world!'.replace('!','?')),'.... . .-.. .-.. --- --..-- / .-- --- .-. .-.. -.. ..--..');
 assert.equal(morseToText('··· −−− ··· / .-'),'SOS A');
 assert.equal(textToMorse('A/B'),' .- -..-. -...'.trim());
 assert.equal(translateMorse('decode','... --- ...').output,'SOS');
});
test('Invalid and ambiguous input is rejected, not silently converted',()=>{
 for(const value of ['','hello!','é','हिंदी','ß','a'.repeat(1001)])assert.throws(()=>textToMorse(value));
 for(const value of ['','...---...','.....-','... // ---','/ ...','... /','abc','... 2','.'.repeat(10001)])assert.throws(()=>morseToText(value));
});
test('Morse timing follows ITU spacing, standard PARIS speed',()=>{
 const t=morseTimeline('.- / -...',20);
 assert.deepEqual(t.segments.map(s=>s.units),[1,1,3,7,3,1,1,1,1,1,1]);
 assert.equal(t.seconds,21*0.06);
 assert.equal(morseTimeline(textToMorse('PARIS'),20).seconds,43*0.06);
 assert.throws(()=>morseTimeline('.',0));
});
test('WAV file uses mono 16-bit PCM at 16 kHz, with silent gaps',()=>{
 const samples=morsePCM('.-', {wpm:20,hz:600,volume:50});
 assert.equal(samples.length,5*960);
 assert(samples.slice(0,960).some(v=>v!==0));
 assert(samples.slice(960,1920).every(v=>v===0));
 assert(samples.slice(1920).some(v=>v!==0));
 const wav=morseWav(samples),v=new DataView(wav);
 assert.equal(new TextDecoder().decode(wav.slice(0,4)),'RIFF');
 assert.equal(new TextDecoder().decode(wav.slice(8,12)),'WAVE');
 assert.equal(v.getUint32(24,true),SAMPLE_RATE);assert.equal(v.getUint16(34,true),16);
 assert.equal(v.getUint32(40,true),samples.length*2);assert.equal(wav.byteLength,44+samples.length*2);
 assert(morsePCM('.', {volume:0}).every(v=>v===0));
 assert.throws(()=>morsePCM(textToMorse('0'.repeat(1000)),{wpm:5}));
});
