const DAY_MS = 86400000;
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const DEFAULT_WORKDAYS = [1, 2, 3, 4, 5];
const MAX_HOLIDAYS = 1000;

/** Offset in Gregorian calendar days; avoid local time and Date.UTC's 1900 handling of years 0-99. */
export function parseCalendarDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Enter a date in YYYY-MM-DD format.');
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) throw new Error('Enter a valid Gregorian date from year 0001 to 9999.');
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) throw new Error('Enter a valid Gregorian date.');
  return date.getTime() / DAY_MS;
}

export function weekdayOfDay(day) {
  // 1970-01-01 was Thursday, index 4.
  return ((day + 4) % 7 + 7) % 7;
}

export function parseHolidays(value = '') {
  if (typeof value !== 'string' || value.length > 11000) throw new Error('Enter up to 1,000 holiday dates.');
  const tokens = value.trim().split(/[\s,;]+/).filter(Boolean);
  if (tokens.length > MAX_HOLIDAYS) throw new Error('Enter up to 1,000 holiday dates.');
  const holidays = new Set();
  for (const token of tokens) {
    try {
      holidays.add(parseCalendarDay(token));
    } catch {
      throw new Error('Invalid holiday date: ' + token.slice(0, 40) + '. Use YYYY-MM-DD.');
    }
  }
  return holidays;
}

export function calculateBusinessDays({start, end, includeStart = true, includeEnd = true, workdays = DEFAULT_WORKDAYS, holidays = ''}) {
  const originalFirst = parseCalendarDay(start), originalLast = parseCalendarDay(end);
  if (originalFirst > originalLast) throw new Error('End date must not be before the start date.');
  if (typeof includeStart !== 'boolean' || typeof includeEnd !== 'boolean') throw new Error('Select valid date inclusion options.');
  if (!Array.isArray(workdays) || !workdays.length || workdays.length > 7 || workdays.some(n => !Number.isInteger(n) || n < 0 || n > 6) || new Set(workdays).size !== workdays.length) {
    throw new Error('Select at least one valid working weekday.');
  }
  const selected = new Set(workdays);
  const holidayDays = parseHolidays(holidays);
  const first = originalFirst + (includeStart ? 0 : 1);
  const last = originalLast - (includeEnd ? 0 : 1);
  const total = Math.max(0, last - first + 1);
  // Complete weeks plus at most six remaining days, even for century-long spans.
  let scheduled = Math.floor(total / 7) * selected.size;
  const firstWeekday = weekdayOfDay(first);
  for (let i = 0; i < total % 7; i++) if (selected.has((firstWeekday + i) % 7)) scheduled++;
  let holidaysExcluded = 0, nonworkHolidays = 0, outsideHolidays = 0;
  for (const day of holidayDays) {
    if (!total || day < first || day > last) outsideHolidays++;
    else if (selected.has(weekdayOfDay(day))) holidaysExcluded++;
    else nonworkHolidays++;
  }
  return {
    total, scheduled, businessDays: scheduled - holidaysExcluded,
    nonWorkingDays: total - scheduled, holidaysExcluded, nonworkHolidays, outsideHolidays,
    uniqueHolidays: holidayDays.size, startWeekday: WEEKDAYS[weekdayOfDay(originalFirst)],
    endWeekday: WEEKDAYS[weekdayOfDay(originalLast)], workdays: [...selected].sort((a,b) => a-b)
  };
}
