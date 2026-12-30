export const MIN_EPOCH_MS = -62135596800000;
export const MAX_EPOCH_MS = 253402300799999;

function ensureRange(milliseconds) {
  if (!Number.isSafeInteger(milliseconds) || milliseconds < MIN_EPOCH_MS || milliseconds > MAX_EPOCH_MS) {
    throw new RangeError('Enter a value between 0001-01-01 and 9999-12-31 UTC.');
  }
  return milliseconds;
}

function secondsText(milliseconds) {
  const absolute = Math.abs(milliseconds);
  const whole = Math.floor(absolute / 1000);
  const fraction = String(absolute % 1000).padStart(3, '0').replace(/0+$/, '');
  return (milliseconds < 0 ? '-' : '') + String(whole) + (fraction ? '.' + fraction : '');
}

export function describeEpoch(milliseconds) {
  const value = ensureRange(milliseconds);
  const date = new Date(value);
  const iso = date.toISOString();
  return {
    milliseconds: String(value),
    seconds: secondsText(value),
    iso,
    utc: iso.replace('T', ' ').replace('Z', ' UTC'),
    weekday: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][date.getUTCDay()],
  };
}

export function timestampToDate(value, unit) {
  if (unit !== 'seconds' && unit !== 'milliseconds') throw new TypeError('Select seconds or milliseconds.');
  if (typeof value !== 'string') throw new TypeError('Enter a timestamp.');
  const raw = value.trim();
  const pattern = unit === 'seconds' ? /^([+-]?)(\d+)(?:\.(\d{1,3}))?$/ : /^([+-]?)(\d+)$/;
  const parts = raw.length <= 24 && pattern.exec(raw);
  if (!parts) throw new TypeError(unit === 'seconds' ? 'Enter seconds as digits, with up to 3 decimal places.' : 'Enter milliseconds as a whole integer.');
  const magnitude = BigInt(parts[2]) * (unit === 'seconds' ? 1000n : 1n)
    + BigInt((parts[3] || '').padEnd(3, '0') || '0');
  const exact = parts[1] === '-' ? -magnitude : magnitude;
  if (exact < BigInt(MIN_EPOCH_MS) || exact > BigInt(MAX_EPOCH_MS)) {
    throw new RangeError('Timestamp is outside years 1–9999 UTC.');
  }
  return describeEpoch(Number(exact));
}

export function utcDateToTimestamp(dateText, timeText) {
  if (typeof dateText !== 'string' || typeof timeText !== 'string') throw new TypeError('Enter a UTC date and time.');
  const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateText.trim());
  const timeParts = /^(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/.exec(timeText.trim());
  if (!dateParts || !timeParts) throw new TypeError('Enter the UTC date as YYYY-MM-DD and time as HH:MM, HH:MM:SS or HH:MM:SS.sss.');
  const year = Number(dateParts[1]), month = Number(dateParts[2]), day = Number(dateParts[3]);
  const hour = Number(timeParts[1]), minute = Number(timeParts[2]), second = Number(timeParts[3] || 0);
  const ms = Number((timeParts[4] || '').padEnd(3, '0'));
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31 ||
      hour > 23 || minute > 59 || second > 59) {
    throw new RangeError('Enter a real Gregorian date and 24-hour UTC time. Seconds must be 00–59.');
  }
  // setUTCFullYear keeps the actual CE year rather than remapping 00–99 to 1900–1999.
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  date.setUTCHours(hour, minute, second, ms);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new RangeError('This date does not exist in the Gregorian calendar.');
  }
  return describeEpoch(date.getTime());
}
