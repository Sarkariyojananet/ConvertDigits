// International Morse code, based on ITU-R M.1677-1 (letters, figures, punctuation).
export const MORSE = Object.freeze({
 A:'.-', B:'-...', C:'-.-.', D:'-..', E:'.', F:'..-.', G:'--.', H:'....', I:'..', J:'.---', K:'-.-', L:'.-..', M:'--', N:'-.', O:'---', P:'.--.', Q:'--.-', R:'.-.', S:'...', T:'-', U:'..-', V:'...-', W:'.--', X:'-..-', Y:'-.--', Z:'--..',
 '0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',
 '.':'.-.-.-',',':'--..--',':':'---...','?':'..--..',"'":'.----.','-':'-....-','/':'-..-.','(':'-.--.',')':'-.--.-','"':'.-..-.','=':'-...-','+':'.-.-.','@':'.--.-.'
});
const DECODE=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));
export const MAX_TEXT=1000, MAX_CODE=10000, SAMPLE_RATE=16000, MAX_AUDIO_SECONDS=180;
export function textToMorse(text) {
 if(typeof text!=='string'||!text.trim())throw Error('Enter some text to translate.');
 if(text.length>MAX_TEXT)throw Error('Enter no more than 1,000 text characters.');
 const clean=text.replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2010-\u2015\u2212]/g,'-').trim().replace(/\s+/g,' ');
 // Only uppercase ASCII letters; do not silently expand or transliterate unsupported glyphs.
 const words=clean.split(' ').map(word=>Array.from(word).map(ch=>{
   const key=/^[a-z]$/.test(ch)?ch.toUpperCase():ch;
   if(!Object.hasOwn(MORSE,key))throw Error('Unsupported character: '+ch+'. Use A-Z, 0-9 or punctuation from the chart.');
   return MORSE[key];
 }).join(' '));
 return words.join(' / ');
}
export function morseToText(code) {
 if(typeof code!=='string'||!code.trim())throw Error('Enter Morse code to decode.');
 if(code.length>MAX_CODE)throw Error('Enter no more than 10,000 Morse characters.');
 const clean=code.trim().replace(/[\u00b7\u2022\u22c5]/g,'.').replace(/[\u2010-\u2015\u2212]/g,'-');
 if(!/^[.\-/\s]+$/.test(clean))throw Error('Use dots, dashes, spaces and / between words.');
 const words=clean.split('/');
 if(words.some(w=>!w.trim()))throw Error('Use a single / between words, not at the beginning or end.');
 const text=words.map(word=>word.trim().split(/\s+/).map(symbol=>{
  if(!Object.hasOwn(DECODE,symbol))throw Error('Unknown Morse group: '+symbol+'. Separate each letter with a space.');
  return DECODE[symbol];
 }).join('')).join(' ');
 if(text.length>MAX_TEXT)throw Error('The message exceeds 1,000 decoded characters.');
 return text;
}
export function translateMorse(direction,input) {
 if(direction==='encode'){const code=textToMorse(input);return {code,text:morseToText(code),output:code};}
 if(direction==='decode'){const text=morseToText(input);return {code:textToMorse(text),text,output:text};}
 throw Error('Choose a conversion direction.');
}
// Canonical timing: 1 unit dot, 3 dash, 1 intra-letter, 3 inter-letter, 7 inter-word.
export function morseTimeline(code,wpm=20){
 if(!Number.isInteger(wpm)||wpm<5||wpm>40)throw Error('Speed must be 5-40 WPM.');
 const canonical=textToMorse(morseToText(code));
 const words=canonical.split(' / '),segments=[];
 words.forEach((word,wi)=>{
   if(wi)segments.push({tone:false,units:7});
   word.split(' ').forEach((letter,li)=>{
     if(li)segments.push({tone:false,units:3});
     [...letter].forEach((mark,mi)=>{
       if(mi)segments.push({tone:false,units:1});
       segments.push({tone:true,units:mark==='.'?1:3});
     });
   });
 });
 const unitSeconds=1.2/wpm;
 return {segments,unitSeconds,seconds:segments.reduce((n,s)=>n+s.units,0)*unitSeconds};
}
export function morsePCM(code,{wpm=20,hz=600,volume=50}={}){
 if(!Number.isInteger(hz)||hz<300||hz>1000)throw Error('Pitch must be 300-1,000 Hz.');
 if(!Number.isInteger(volume)||volume<0||volume>100)throw Error('Volume must be 0-100%.');
 const timeline=morseTimeline(code,wpm);
 if(timeline.seconds>MAX_AUDIO_SECONDS)throw Error('Audio is limited to three minutes. Shorten the message or increase speed.');
 const unitSamples=Math.round(timeline.unitSeconds*SAMPLE_RATE);
 const samples=new Int16Array(timeline.segments.reduce((n,s)=>n+s.units,0)*unitSamples);
 const gain=volume/100*0.75, ramp=Math.min(64,Math.floor(unitSamples/4));
 let pos=0;
 for(const s of timeline.segments){
   const len=s.units*unitSamples;
   if(s.tone)for(let i=0;i<len;i++){
      const envelope=Math.min(1,i/ramp,(len-1-i)/ramp);
      samples[pos+i]=Math.round(32767*gain*envelope*Math.sin(2*Math.PI*hz*i/SAMPLE_RATE));
   }
   pos+=len;
 }
 return samples;
}
export function morseWav(samples){
 const bytes=new ArrayBuffer(44+samples.length*2),v=new DataView(bytes);
 const tag=(offset,s)=>[...s].forEach((c,i)=>v.setUint8(offset+i,c.charCodeAt(0)));
 tag(0,'RIFF');v.setUint32(4,36+samples.length*2,true);tag(8,'WAVE');tag(12,'fmt ');
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,SAMPLE_RATE,true);
 v.setUint32(28,SAMPLE_RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,samples.length*2,true);
 samples.forEach((s,i)=>v.setInt16(44+2*i,s,true));
 return bytes;
}
