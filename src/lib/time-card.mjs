export const DAY_NAMES=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export function parseClock(value) {
  if(typeof value!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error('Enter a valid clock time (hours and minutes).');
  const [h,m]=value.split(':').map(Number);
  return h*60+m;
}
export function formatMinutes(minutes) {
  if(!Number.isSafeInteger(minutes)||minutes<0)throw new Error('Invalid minutes.');
  return Math.floor(minutes/60)+'h '+String(minutes%60).padStart(2,'0')+'m';
}
export function decimalHours(minutes) {
  if(!Number.isSafeInteger(minutes)||minutes<0)throw new Error('Invalid minutes.');
  return (minutes/60).toFixed(2);
}
export function calculateShift(row){
  const {start='',end='',breakMinutes='',overnight=false}=row;
  if(typeof overnight!=='boolean'||typeof start!=='string'||typeof end!=='string'||typeof breakMinutes!=='string')throw new Error('Invalid shift input.');
  const value=breakMinutes.trim();
  if(!start&&!end&&!value&&!overnight)return null;
  if(!start||!end)throw new Error('Enter both start and end times, or leave the entire day blank.');
  const first=parseClock(start),last=parseClock(end);
  let gross=last-first+(overnight?1440:0);
  if(gross<0)throw new Error('End is earlier than start. Select next day for overnight shifts.');
  if(gross>1440)throw new Error('A shift cannot exceed 24 hours. Check the next-day option.');
  if(value&&!/^\d{1,4}$/.test(value))throw new Error('Break must be a whole number of minutes.');
  const breaks=value?Number(value):0;
  if(breaks>gross)throw new Error('Break cannot exceed the shift duration.');
  return {gross,breaks,net:gross-breaks};
}
const empty=()=>({gross:0,breaks:0,net:0,days:0});
function add(total,shift){
  if(!shift)return;
  total.gross+=shift.gross;total.breaks+=shift.breaks;total.net+=shift.net;total.days++;
}
export function calculateTimeCard(rows,weeks=1){
  if(!Array.isArray(rows)||![1,2].includes(weeks)||rows.length!==weeks*7)throw new Error('Select one or two weeks and provide the matching day entries.');
  /** @type {Array<{gross:number,breaks:number,net:number}|null>} */
  const rowResults=[];
  const result={...empty(),weeks:Array.from({length:weeks},empty),rows:rowResults};
  rows.forEach((row,i)=>{
    if(!row||typeof row!=='object'||Array.isArray(row))throw new Error('Invalid day entry.');
    let shift;
    try{shift=calculateShift(row);}catch(error){throw new Error('Week '+(Math.floor(i/7)+1)+' '+DAY_NAMES[i%7]+': '+(error instanceof Error?error.message:'Invalid shift.'));}
    result.rows.push(shift);add(result,shift);add(result.weeks[Math.floor(i/7)],shift);
  });
  if(result.days===0)throw new Error('Enter at least one complete shift.');
  return result;
}
