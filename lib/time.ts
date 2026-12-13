export const CAIRO = "Africa/Cairo";

const TARGET = { year: 2027, month: 6, day: 1, hour: 0, minute: 0, second: 0 };

const EASTERN = "٠١٢٣٤٥٦٧٨٩";

export type ClockStatus = "loading" | "running" | "done" | "error";

export type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

type UnitForms = {
  one: string;
  two: string;
  few: string;
  many: string;
};

const DAY: UnitForms = { one: "يوم", two: "يومين", few: "أيام", many: "يوم" };
const HOUR: UnitForms = { one: "ساعة", two: "ساعتين", few: "ساعات", many: "ساعة" };
const MINUTE: UnitForms = { one: "دقيقة", two: "دقيقتين", few: "دقايق", many: "دقيقة" };
const SECOND: UnitForms = { one: "ثانية", two: "ثانيتين", few: "ثواني", many: "ثانية" };

export const SEASON_MONTHS = [
  "ديسمبر ٢٠٢٦",
  "يناير ٢٠٢٧",
  "فبراير ٢٠٢٧",
  "مارس ٢٠٢٧",
  "أبريل ٢٠٢٧",
  "مايو ٢٠٢٧",
] as const;

export const RELEASE_DATE_AR = "١ يونيو ٢٠٢٧";
export const RELEASE_DATE_EN = "1 June 2027";

export const HEAD_AR = "فاضل على نهاية الخدمة";
export const HEAD_EN = "Time left until service ends";

export const HEAD_DONE_AR = "الخدمة خلصت";
export const HEAD_DONE_EN = "Service is finished.";

export const DONE_AR = "١ يونيو ٢٠٢٧. الخدمة خلصت.";
export const DONE_EN = "1 June 2027. Service is finished.";

export const CLOCK_ERROR_AR = "الساعة على الجهاز مش قادرة تتقرأ. حدّث الصفحة.";
export const CLOCK_ERROR_EN = "This device's clock can't be read. Refresh the page.";

function cairoOffsetMs(utc: number): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CAIRO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utc));
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  const asUtc = Date.UTC(
    pick("year"),
    pick("month") - 1,
    pick("day"),
    pick("hour"),
    pick("minute"),
    pick("second"),
  );
  return asUtc - utc;
}

export function zonedStartUtc(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
): number | null {
  const expected = Date.UTC(year, month - 1, day, hour, minute, second);
  let utc = expected;
  try {
    for (let attempt = 0; attempt < 4; attempt += 1) {
      utc = expected - cairoOffsetMs(utc);
    }
    const wall = utc + cairoOffsetMs(utc);
    if (Math.abs(wall - expected) > 1500) return null;
    return utc;
  } catch {
    return null;
  }
}

export const TARGET_UTC = zonedStartUtc(
  TARGET.year,
  TARGET.month,
  TARGET.day,
  TARGET.hour,
  TARGET.minute,
  TARGET.second,
);

export function remaining(nowMs: number, targetMs: number): Remaining {
  const delta = Math.max(0, targetMs - nowMs);
  const total = Math.floor(delta / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: targetMs <= nowMs,
  };
}

export function arabicUnit(count: number, forms: UnitForms): string {
  if (count === 0) return forms.few;
  if (count === 1) return forms.one;
  if (count === 2) return forms.two;
  if (count >= 3 && count <= 10) return forms.few;
  return forms.many;
}

export function englishUnit(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}

export function dayLabel(count: number): string {
  return arabicUnit(count, DAY);
}

export function hourLabel(count: number): string {
  return arabicUnit(count, HOUR);
}

export function minuteLabel(count: number): string {
  return arabicUnit(count, MINUTE);
}

export function secondLabel(count: number): string {
  return arabicUnit(count, SECOND);
}

export function dayLabelEn(count: number): string {
  return englishUnit(count, "day", "days");
}

export function hourLabelEn(count: number): string {
  return englishUnit(count, "hour", "hours");
}

export function minuteLabelEn(count: number): string {
  return englishUnit(count, "minute", "minutes");
}

export function secondLabelEn(count: number): string {
  return englishUnit(count, "second", "seconds");
}

export function toEasternDigits(value: string): string {
  return value.replace(/\d/g, (digit) => EASTERN[Number(digit)] ?? digit);
}

export function cairoDateline(now: Date): { ar: string; en: string } | null {
  try {
    const ar = new Intl.DateTimeFormat("ar-EG-u-nu-arab", {
      timeZone: CAIRO,
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
    const en = new Intl.DateTimeFormat("en-GB", {
      timeZone: CAIRO,
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(now);
    return { ar: `القاهرة · ${ar}`, en: `Cairo · ${en}` };
  } catch {
    return null;
  }
}

const MONTH_AR = [
  "",
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
] as const;

const MONTH_EN = [
  "",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function serviceEnd(): { iso: string; ar: string; en: string } {
  const month = MONTH_AR[TARGET.month] ?? "";
  const monthEn = MONTH_EN[TARGET.month] ?? "";
  const iso = `${TARGET.year}-${String(TARGET.month).padStart(2, "0")}-${String(TARGET.day).padStart(2, "0")}`;
  return {
    iso,
    ar: `${toEasternDigits(String(TARGET.day))} ${month} ${toEasternDigits(String(TARGET.year))}`,
    en: `${TARGET.day} ${monthEn} ${TARGET.year}`,
  };
}

export type MonthMark = {
  key: string;
  name: string;
  current: boolean;
};

export function monthsLeft(wall: CairoWall | null): MonthMark[] {
  if (!wall) return [];
  const endYear = TARGET.year;
  const endMonth = TARGET.month;
  if (wall.year > endYear || (wall.year === endYear && wall.month >= endMonth)) return [];
  const marks: MonthMark[] = [];
  let year = wall.year;
  let month = wall.month;
  while (year < endYear || (year === endYear && month < endMonth)) {
    const name = MONTH_AR[month];
    if (!name) break;
    marks.push({
      key: `${year}-${month}`,
      name,
      current: year === wall.year && month === wall.month,
    });
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
    if (marks.length > 18) break;
  }
  return marks;
}

export type CairoWall = { year: number; month: number; day: number };

export function cairoWall(now: Date): CairoWall | null {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: CAIRO,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const pick = (type: Intl.DateTimeFormatPartTypes) =>
      Number(parts.find((part) => part.type === type)?.value);
    const year = pick("year");
    const month = pick("month");
    const day = pick("day");
    if (!year || !month || !day) return null;
    return { year, month, day };
  } catch {
    return null;
  }
}

export function tickProgress(nowMs: number, targetMs: number): { second: number; minute: number } {
  if (targetMs <= nowMs) return { second: 1, minute: 1 };
  const delta = targetMs - nowMs;
  const into = delta % 1000;
  const second = (1000 - into) / 1000;
  const seconds = Math.floor(delta / 1000) % 60;
  return { second, minute: (seconds + second) / 60 };
}

export function announcement(left: Remaining): string {
  if (left.done) {
    return `${DONE_AR} ${DONE_EN}`;
  }
  return `فاضل ${left.days} ${dayLabel(left.days)} و${left.hours} ${hourLabel(left.hours)} و${left.minutes} ${minuteLabel(left.minutes)} و${left.seconds} ${secondLabel(left.seconds)}. ${left.days} ${dayLabelEn(left.days)}, ${left.hours} ${hourLabelEn(left.hours)}, ${left.minutes} ${minuteLabelEn(left.minutes)}, ${left.seconds} ${secondLabelEn(left.seconds)} until ${RELEASE_DATE_EN}.`;
}
