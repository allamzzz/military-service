import assert from "node:assert/strict";
import test from "node:test";
import {
  CAIRO,
  TARGET_UTC,
  announcement,
  arabicUnit,
  dayLabel,
  hourLabel,
  minuteLabel,
  monthsLeft,
  remaining,
  serviceEnd,
  secondLabel,
  tickProgress,
} from "./time.ts";

test("target is the first moment of 1 June 2027 in Cairo", () => {
  assert.ok(TARGET_UTC);
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CAIRO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(TARGET_UTC));
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value;
  assert.equal(pick("year"), "2027");
  assert.equal(pick("month"), "06");
  assert.equal(pick("day"), "01");
  assert.equal(pick("hour"), "00");
  assert.equal(pick("minute"), "00");
  assert.equal(pick("second"), "00");
});

test("service end is 1 June 2027", () => {
  assert.deepEqual(serviceEnd(), {
    iso: "2027-06-01",
    ar: "١ يونيو ٢٠٢٧",
    en: "1 June 2027",
  });
});

test("remaining splits days, hours, minutes, and seconds", () => {
  const target = Date.UTC(2027, 5, 1, 0, 0, 0);
  const now = target - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  assert.deepEqual(remaining(now, target), {
    days: 2,
    hours: 3,
    minutes: 4,
    seconds: 5,
    done: false,
  });
  assert.equal(remaining(target, target).done, true);
  assert.equal(remaining(target + 5000, target).days, 0);
});

test("arabic units follow the count", () => {
  assert.equal(dayLabel(1), "يوم");
  assert.equal(dayLabel(2), "يومين");
  assert.equal(dayLabel(5), "أيام");
  assert.equal(dayLabel(170), "يوم");
  assert.equal(hourLabel(0), "ساعات");
  assert.equal(hourLabel(3), "ساعات");
  assert.equal(minuteLabel(48), "دقيقة");
  assert.equal(secondLabel(17), "ثانية");
  assert.equal(arabicUnit(2, { one: "a", two: "b", few: "c", many: "d" }), "b");
});

test("tick progress fills the current second and the current minute", () => {
  const target = 10_000;
  const at = tickProgress(target - 2500, target);
  assert.equal(at.second, 0.5);
  assert.ok(Math.abs(at.minute - 2.5 / 60) < 1e-9);
  assert.deepEqual(tickProgress(target, target), { second: 1, minute: 1 });
});

test("months left run from the current Cairo month through May 2027", () => {
  const december = monthsLeft({ year: 2026, month: 12, day: 13 });
  assert.deepEqual(
    december.map((month) => month.name),
    ["ديسمبر", "يناير", "فبراير", "مارس", "أبريل", "مايو"],
  );
  assert.equal(december[0]?.current, true);
  assert.equal(december[1]?.current, false);
  assert.deepEqual(
    monthsLeft({ year: 2027, month: 3, day: 2 }).map((month) => month.name),
    ["مارس", "أبريل", "مايو"],
  );
  assert.deepEqual(monthsLeft({ year: 2027, month: 6, day: 1 }), []);
});

test("announcement names the date when the count is finished", () => {
  const text = announcement({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
  assert.match(text, /الخدمة خلصت/);
  assert.match(text, /Service is finished/);
});
