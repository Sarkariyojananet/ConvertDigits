import { dateToJdn } from './calendar-converter.mjs';

// A civil Gregorian date, not a local time or Unix timestamp.
export function parseGregorianIso(value, label='Date') {
  if (typeof value !== 'string') throw Error(label + ' must use YYYY-MM-DD.');
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) throw Error(label + ' must use YYYY-MM-DD.');
  const [, year, month, day] = match;
  try {
    return { iso: value, jdn: dateToJdn({ year, month, day }, 'gregorian') };
  } catch {
    throw Error(label + ' must be a real Gregorian date from 0001-01-01 to 9999-12-31.');
  }
}

export function calculateDateDifference({ start, end } = {}) {
  const first = parseGregorianIso(start, 'Start date');
  const last = parseGregorianIso(end, 'End date');
  const elapsedDays = last.jdn - first.jdn;
  if (elapsedDays < 0) throw Error('End date must be on or after the start date.');
  const inclusiveDays = elapsedDays + 1;
  return {
    start: first.iso,
    end: last.iso,
    elapsedDays,
    inclusiveDays,
    weeks: Math.floor(elapsedDays / 7),
    remainingDays: elapsedDays % 7,
    inclusiveWeeks: Math.floor(inclusiveDays / 7),
    inclusiveRemainingDays: inclusiveDays % 7
  };
}
