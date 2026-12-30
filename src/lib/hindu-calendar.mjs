import { Body, Observer, SearchRiseSet, SearchMoonPhase, MoonPhase, SunPosition } from 'astronomy-engine';
import { validateCalendarDate } from './calendar-converter.mjs';

export const MIN_HINDU_YEAR=1900;
export const MAX_HINDU_YEAR=2100;
export const HINDU_LOCATIONS=Object.freeze({
 central:Object.freeze({name:'IMD Central Station (23°11′ N, 82°30′ E)',lat:23+11/60,lon:82.5}),
 delhi:Object.freeze({name:'New Delhi',lat:28.614,lon:77.209}),
 hisar:Object.freeze({name:'Hisar, Haryana',lat:29.149,lon:75.721}),
 varanasi:Object.freeze({name:'Varanasi',lat:25.317,lon:82.974}),
 kolkata:Object.freeze({name:'Kolkata',lat:22.573,lon:88.363}),
 mumbai:Object.freeze({name:'Mumbai',lat:19.076,lon:72.878}),
 chennai:Object.freeze({name:'Chennai',lat:13.083,lon:80.27}),
 ahmedabad:Object.freeze({name:'Ahmedabad',lat:23.023,lon:72.571})
});
export const HINDU_MONTHS=Object.freeze(['Chaitra','Vaishakha','Jyeshtha','Ashadha','Shravana','Bhadrapada','Ashvina','Kartika','Margashirsha','Pausha','Magha','Phalguna']);
const TITHIS=['Pratipada','Dvitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dvadashi','Trayodashi','Chaturdashi'];
const DAY=86400000, IST=5.5*3600000;
const norm=x=>((x%360)+360)%360;
const AYANAMSA_EPOCH=Date.UTC(2026,2,22);
const AYANAMSA_ANCHOR=24+13/60+30/3600;
// IMD Rashtriya Panchang 2026–27, 1 Chaitra (22 March 2026): 24°13'30".
 // A linear mean-precession approximation to the IMD increasing ayanamsa convention.
export function estimateAyanamsa(date){return AYANAMSA_ANCHOR+(date.getTime()-AYANAMSA_EPOCH)/(365.2425*DAY)*50.29/3600;}
function signAt(date){
 const longitude=norm(SunPosition(date).elon-estimateAyanamsa(date));
 return {sign:Math.floor(longitude/30),nearBoundary:Math.min(longitude%30,30-longitude%30)<0.1};
}
function moonSearch(angle,date,days){const s=SearchMoonPhase(angle,date,days);if(!s)throw Error('The lunar phase search could not be completed for this date.');return s.date;}
function nextNewMoon(date){return moonSearch(0,new Date(date.getTime()+120000),35);}
function previousNewMoon(date){return moonSearch(0,date,-35);}
function lunarMonth(start,end){
 const a=signAt(start),b=signAt(end),step=(b.sign-a.sign+12)%12;
 return {name:HINDU_MONTHS[(a.sign+1)%12],adhika:step===0,skipped:step>1,uncertain:a.nearBoundary||b.nearBoundary};
}
function monthLabel(m){return (m.adhika?'Adhika ':'')+m.name;}
function istDate(date){return new Date(date.getTime()+IST);}
function dateString(date){return istDate(date).toISOString().slice(0,10);}
function localTime(date){const d=istDate(date);return String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')+' IST';}
function localStamp(date){return dateString(date)+' '+localTime(date);}
function newYearMoon(year){
 let start=moonSearch(0,new Date(Date.UTC(year,1,1)),35);
 for(let i=0;i<5;i++){
  const s=signAt(start);
  if(s.sign===11){const following=signAt(nextNewMoon(start));return {start,uncertain:s.nearBoundary||following.nearBoundary,intercalary:following.sign===11};}
  start=nextNewMoon(start);
 }
 throw Error('Unable to establish the Chaitra new moon for this year.');
}
function tithiAt(phase){
 const index=Math.min(29,Math.floor(norm(phase)/12)),paksha=index<15?'Shukla':'Krishna',day=index%15+1;
 return {index,day,paksha,name:day===15?(paksha==='Shukla'?'Purnima':'Amavasya'):TITHIS[day-1]};
}
export function convertHinduDate({year,month,day,location='central',convention='purnimanta',time=''}){
 const g=validateCalendarDate({year,month,day},'gregorian');
 if(g.year<MIN_HINDU_YEAR||g.year>MAX_HINDU_YEAR)throw Error('Supported Gregorian years are 1900–2100.');
 const place=HINDU_LOCATIONS[location];
 if(!Object.hasOwn(HINDU_LOCATIONS,location)||!place)throw Error('Choose a supported Indian location.');
 if(!['purnimanta','amanta'].includes(convention))throw Error('Choose a lunar-month convention.');
 const midnight=new Date(Date.UTC(g.year,g.month-1,g.day)-IST);
 const observer=new Observer(place.lat,place.lon,0);
 const sunriseResult=SearchRiseSet(Body.Sun,observer,+1,midnight,1);
 if(!sunriseResult)throw Error('Sunrise could not be calculated at this location.');
 const sunrise=sunriseResult.date;
 let sample=sunrise;
 if(time!==''){
  if(typeof time!=='string'||!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Enter a valid 24-hour IST time (HH:MM).');
  const [h,m]=time.split(':').map(Number);sample=new Date(midnight.getTime()+(h*60+m)*60000);
 }
 const tithiPhase=MoonPhase(sample),tithi=tithiAt(tithiPhase);
 const end=moonSearch(((tithi.index+1)*12)%360,sample,2);
 // Resolve new moons using the phase itself, including near the beginning of a lunation.
 const start=previousNewMoon(sample),next=nextNewMoon(start),following=nextNewMoon(next);
 const amanta=lunarMonth(start,next),nextAmanta=lunarMonth(next,following);
 // In Purnimanta the waning fortnight has the next month name, except the
 // extra lunation retains its own name in both the waxing and waning halves.
 const chosen=convention==='purnimanta'&&tithi.paksha==='Krishna'&&!amanta.adhika?{...nextAmanta,adhika:false}:amanta;
 // If the upcoming month is an intercalary one, its preceding dark half is
 // the ordinary month name, not Adhika. The extra dark half stays Adhika.
 const yearMoon=newYearMoon(g.year);
 const vikramYear=g.year+(sample.getTime()>=yearMoon.start.getTime()?57:56);
 const weekday=new Date(Date.UTC(g.year,g.month-1,g.day)).toLocaleDateString('en-GB',{weekday:'long',timeZone:'UTC'});
 const warnings=[];
 if(Math.min(norm(tithiPhase)%12,12-norm(tithiPhase)%12)<0.12)warnings.push('The selected instant is close to a tithi change; another ephemeris or local sunrise convention may give a different label.');
 if(amanta.uncertain||nextAmanta.uncertain||yearMoon.uncertain)warnings.push('A new moon is close to a sidereal solar sign boundary. The month or year label is an estimate; confirm it with a regional Panchang.');
 if(yearMoon.intercalary)warnings.push('An extra Chaitra month is estimated in this year. The model uses the first Chaitra new moon as the year transition; confirm the regional year convention.'); if(amanta.skipped||nextAmanta.skipped)warnings.push('A rare skipped-month (Kshaya) interval is nearby. Regional month naming may differ; use a published local Panchang.');
 if(Math.abs(sample.getTime()-yearMoon.start.getTime())<DAY)warnings.push('The Chaitra new moon falls near this date (model: '+localStamp(yearMoon.start)+'). The year shown is at the selected instant, not a festival observance date.');
 return {date:dateString(sample),location:place.name,convention,weekday,sunrise:localTime(sunrise),reference:time?'Clock time':'Local sunrise',observedAt:localTime(sample),tithiEnd:localStamp(end),paksha:tithi.paksha,tithiNumber:tithi.day,tithi:tithi.name,month:monthLabel(chosen),amantaMonth:monthLabel(amanta),vikramYear,warnings};
}

