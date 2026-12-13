"use client";

import {
  CLOCK_ERROR_AR,
  CLOCK_ERROR_EN,
  type ClockStatus,
  dayLabel,
  hourLabel,
  minuteLabel,
  monthsLeft,
  secondLabel,
  serviceEnd,
} from "@/lib/time";
import { useClock } from "@/lib/use-clock";

const NEAR_AR = "خلاص قربت.";
const NEAR_EN = "Almost over.";
const OUT_AR = "خلصت.";
const OUT_EN = "It's over.";

function phrase(status: ClockStatus) {
  switch (status) {
    case "loading":
    case "running":
      return { ar: NEAR_AR, en: NEAR_EN };
    case "done":
      return { ar: OUT_AR, en: OUT_EN };
    case "error":
      return { ar: CLOCK_ERROR_AR, en: CLOCK_ERROR_EN };
    default: {
      const neverStatus: never = status;
      return neverStatus;
    }
  }
}

export function ClothCount() {
  const clock = useClock();
  const pending = clock.status === "loading" || clock.status === "error";
  const said = phrase(clock.status);
  const left = clock.left ?? { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };
  const days = pending ? "…" : String(left.days);
  const hours = pending ? "…" : String(left.hours).padStart(2, "0");
  const minutes = pending ? "…" : String(left.minutes).padStart(2, "0");
  const seconds = pending ? "…" : String(left.seconds).padStart(2, "0");
  const months = monthsLeft(clock.wall);
  const end = serviceEnd();

  return (
    <main className="cloth">
      <p className="live" aria-live="polite">
        {clock.spoken}
      </p>
      <div className="center">
        <p className="end">انتهاء الخدمة</p>
        <p className="end-date">
          <time dateTime={end.iso}>{end.ar}</time>
        </p>
        <p className="end-en" lang="en" dir="ltr">
          {end.en}
        </p>
        <p className="days" dir="ltr">
          {days}
        </p>
        <p className="day-word">{pending ? "…" : dayLabel(left.days)}</p>
        <p className="hms" dir="ltr">
          <span>
            {hours}
            <small>{pending ? "" : hourLabel(left.hours)}</small>
          </span>
          <span>
            {minutes}
            <small>{pending ? "" : minuteLabel(left.minutes)}</small>
          </span>
          <span>
            {seconds}
            <small>{pending ? "" : secondLabel(left.seconds)}</small>
          </span>
        </p>
        <ol className="months" aria-label="الشهور الباقية">
          {months.map((month) => (
            <li key={month.key} className={month.current ? "is-now" : undefined}>
              {month.name}
            </li>
          ))}
        </ol>
        <p className="near">{said.ar}</p>
        <p className="near-en" lang="en" dir="ltr">
          {said.en}
        </p>
      </div>
    </main>
  );
}
