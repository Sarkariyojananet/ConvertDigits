export const TIME_ZONE_MIN_DATE = '1970-01-01';
export const TIME_ZONE_MAX_DATE = '2100-12-31';

export const POPULAR_TIME_ZONES = [
  ['UTC', 'Coordinated Universal Time (UTC)'],
  ['Asia/Kolkata', 'India — Delhi / Mumbai (IST)'],
  ['Asia/Karachi', 'Pakistan — Karachi / Islamabad'],
  ['Asia/Dhaka', 'Bangladesh — Dhaka'],
  ['Asia/Kathmandu', 'Nepal — Kathmandu'],
  ['Asia/Colombo', 'Sri Lanka — Colombo'],
  ['Asia/Dubai', 'UAE — Dubai'],
  ['Asia/Riyadh', 'Saudi Arabia — Riyadh'],
  ['Asia/Tehran', 'Iran — Tehran'],
  ['Asia/Singapore', 'Singapore'],
  ['Asia/Bangkok', 'Thailand — Bangkok'],
  ['Asia/Hong_Kong', 'Hong Kong'],
  ['Asia/Shanghai', 'China — Beijing / Shanghai'],
  ['Asia/Tokyo', 'Japan — Tokyo'],
  ['Asia/Seoul', 'South Korea — Seoul'],
  ['Europe/London', 'United Kingdom — London'],
  ['Europe/Dublin', 'Ireland — Dublin'],
  ['Europe/Paris', 'France — Paris'],
  ['Europe/Berlin', 'Germany — Berlin'],
  ['Europe/Madrid', 'Spain — Madrid'],
  ['Europe/Rome', 'Italy — Rome'],
  ['Europe/Amsterdam', 'Netherlands — Amsterdam'],
  ['Europe/Athens', 'Greece — Athens'],
  ['Europe/Istanbul', 'Türkiye — Istanbul'],
  ['Europe/Moscow', 'Russia — Moscow'],
  ['America/New_York', 'United States — New York (Eastern)'],
  ['America/Chicago', 'United States — Chicago (Central)'],
  ['America/Denver', 'United States — Denver (Mountain)'],
  ['America/Phoenix', 'United States — Phoenix (Arizona)'],
  ['America/Los_Angeles', 'United States — Los Angeles (Pacific)'],
  ['America/Anchorage', 'United States — Anchorage'],
  ['Pacific/Honolulu', 'United States — Honolulu'],
  ['America/Toronto', 'Canada — Toronto'],
  ['America/Vancouver', 'Canada — Vancouver'],
  ['America/St_Johns', "Canada — St. John's"],
  ['America/Mexico_City', 'Mexico — Mexico City'],
  ['America/Sao_Paulo', 'Brazil — São Paulo'],
  ['America/Buenos_Aires', 'Argentina — Buenos Aires'],
  ['Australia/Sydney', 'Australia — Sydney'],
  ['Australia/Melbourne', 'Australia — Melbourne'],
  ['Australia/Brisbane', 'Australia — Brisbane'],
  ['Australia/Adelaide', 'Australia — Adelaide'],
  ['Australia/Darwin', 'Australia — Darwin'],
  ['Australia/Perth', 'Australia — Perth'],
  ['Pacific/Auckland', 'New Zealand — Auckland'],
  ['Pacific/Chatham', 'New Zealand — Chatham Islands'],
  ['Africa/Johannesburg', 'South Africa — Johannesburg'],
  ['Africa/Cairo', 'Egypt — Cairo'],
  ['Africa/Lagos', 'Nigeria — Lagos'],
  ['Africa/Nairobi', 'Kenya — Nairobi']
];

const formatterCache = new Map();
const fmt = (zone) => {
  if (typeof zone !== 'string' || zone.length > 80 || !/^(?:UTC|[A-Za-z][A-Za-z0-9_+.-]*(?:\/[A-Za-z0-9_+.-]+)+)$/.test(zone)) {
    throw new RangeError('Choose a supported named time zone.');
  }
  if (!formatterCache.has(zone)) {
    let formatter;
    try {
      formatter = new Intl.DateTimeFormat('en-GB-u-ca-gregory-nu-latn', {
        timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
      });
    } catch {
      throw new RangeError('This browser does not support the selected time zone.');
    }
    if (formatterCache.size >= 512) formatterCache.clear();
    formatterCache.set(zone, formatter);
  }
  return formatterCache.get(zone);
};
const pad = (v, size = 2) => String(v).padStart(size, '0');
const dateLabel = (p) => `${pad(p.year, 4)}-${pad(p.month)}-${pad(p.day)}`;
const timeLabel = (p) => `${pad(p.hour)}:${pad(p.minute)}:${pad(p.second)}`;
const asUTC = (p) => Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
const dayValue = (p) => Date.UTC(p.year, p.month - 1, p.day) / 86400000;

function getParts(epochMs, formatter) {
  const result = {};
  for (const { type, value } of formatter.formatToParts(new Date(epochMs))) {
    if (['year', 'month', 'day', 'hour', 'minute', 'second'].includes(type)) result[type] = Number(value);
  }
  if (!['year', 'month', 'day', 'hour', 'minute', 'second'].every((k) => Number.isInteger(result[k])) || result.hour > 23) {
    throw new Error('The browser could not format a complete 24-hour date.');
  }
  return result;
}

function parseWallDateTime(date, time) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < TIME_ZONE_MIN_DATE || date > TIME_ZONE_MAX_DATE) {
    throw new RangeError('Enter a date between 1 January 1970 and 31 December 2100.');
  }
  const m = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(time ?? '');
  if (!m) throw new RangeError('Enter a valid 24-hour clock time.');
  const [year, month, day] = date.split('-').map(Number);
  const parts = { year, month, day, hour: Number(m[1]), minute: Number(m[2]), second: Number(m[3] ?? 0) };
  const actual = new Date(asUTC(parts));
  if (actual.getUTCFullYear() !== year || actual.getUTCMonth() + 1 !== month || actual.getUTCDate() !== day ||
      parts.hour > 23 || parts.minute > 59 || parts.second > 59) {
    throw new RangeError('Enter a real calendar date and clock time. Leap seconds are not supported.');
  }
  return parts;
}

function describeOffset(seconds, prefix = 'UTC') {
  const sign = seconds < 0 ? '−' : '+';
  const abs = Math.abs(seconds);
  const suffix = abs % 60 ? ':' + pad(abs % 60) : '';
  return prefix + sign + pad(Math.floor(abs / 3600)) + ':' + pad(Math.floor(abs % 3600 / 60)) + suffix;
}

function zoneDate(epochMs, zone, formatter) {
  const parts = getParts(epochMs, formatter);
  const offsetSeconds = (asUTC(parts) - epochMs) / 1000;
  return { zone, date: dateLabel(parts), time: timeLabel(parts), local: dateLabel(parts) + ' ' + timeLabel(parts),
    offsetSeconds, offset: describeOffset(offsetSeconds), parts };
}

export function convertTimeZone({ date, time, fromZone, toZone } = {}) {
  const parts = parseWallDateTime(date, time);
  const sourceFmt = fmt(fromZone), targetFmt = fmt(toZone);
  const wall = asUTC(parts);
  // Sample both sides of possible civil offset changes. A verified candidate
  // must reproduce all six requested local date/time components.
  const offsets = new Set();
  for (let hours = -48; hours <= 48; hours += 0.5) {
    const observed = wall + hours * 3600000;
    offsets.add(asUTC(getParts(observed, sourceFmt)) - observed);
  }
  const candidates = [];
  for (const offset of offsets) {
    const instant = wall - offset;
    if (asUTC(getParts(instant, sourceFmt)) === wall) candidates.push(instant);
  }
  candidates.sort((a, b) => a - b);
  if (!candidates.length) {
    throw new RangeError('This local time does not exist in the source zone because its clock changed. Choose a valid time before or after the change.');
  }
  if (candidates.length > 1) {
    const choices = candidates.map((instant) => new Date(instant).toISOString().replace('.000Z', 'Z')).join(' or ');
    throw new RangeError('This local time occurs more than once. Choose UTC as source and enter the intended instant (' + choices + '), or choose an unambiguous local time.');
  }
  const epochMs = candidates[0];
  const source = zoneDate(epochMs, fromZone, sourceFmt), target = zoneDate(epochMs, toZone, targetFmt);
  const dayChange = dayValue(target.parts) - dayValue(source.parts);
  const differenceSeconds = target.offsetSeconds - source.offsetSeconds;
  const difference = differenceSeconds === 0 ? 'Same UTC offset' : describeOffset(differenceSeconds, '');
  const dayLabel = dayChange === 0 ? 'Same calendar date' : dayChange === 1 ? 'Next calendar date' : dayChange === -1 ? 'Previous calendar date' :
    Math.abs(dayChange) + ' calendar dates ' + (dayChange > 0 ? 'later' : 'earlier');
  return { source, target, utc: new Date(epochMs).toISOString().replace('.000Z', 'Z'),
    epochMs, differenceSeconds, difference, dayChange, dayLabel };
}
