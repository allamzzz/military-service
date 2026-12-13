"use client";

import { useSyncExternalStore } from "react";
import { LINES, chooseLine, lineById, readLine, subscribeLine } from "@/lib/lines";
import {
  CLOCK_ERROR_AR,
  CLOCK_ERROR_EN,
  RELEASE_DATE_AR,
  RELEASE_DATE_EN,
  dayLabel,
  dayLabelEn,
  hourLabel,
  hourLabelEn,
  minuteLabel,
  minuteLabelEn,
  secondLabel,
  secondLabelEn,
} from "@/lib/time";
import { useClock } from "@/lib/use-clock";

const SEGS = [
  "11,4 37,4 41,8 37,12 11,12 7,8",
  "40,11 44,15 44,35 40,39 36,35 36,15",
  "40,45 44,49 44,69 40,73 36,69 36,49",
  "11,72 37,72 41,76 37,80 11,80 7,76",
  "8,45 12,49 12,69 8,73 4,69 4,49",
  "8,11 12,15 12,35 8,39 4,35 4,15",
  "11,38 37,38 41,42 37,46 11,46 7,42",
] as const;

const MASK: Record<string, readonly boolean[]> = {
  "0": [true, true, true, true, true, true, false],
  "1": [false, true, true, false, false, false, false],
  "2": [true, true, false, true, true, false, true],
  "3": [true, true, true, true, false, false, true],
  "4": [false, true, true, false, false, true, true],
  "5": [true, false, true, true, false, true, true],
  "6": [true, false, true, true, true, true, true],
  "7": [true, true, true, false, false, false, false],
  "8": [true, true, true, true, true, true, true],
  "9": [true, true, true, true, false, true, true],
};

const OUT_AR = "طلعت. الشدة دي خلصت.";
const OUT_EN = "I'm out. This hardship is over.";

function Digit({ glyph, pending }: { glyph: string; pending: boolean }) {
  const mask = pending ? null : MASK[glyph];
  return (
    <svg className="digit" viewBox="0 0 48 84" aria-hidden="true">
      {SEGS.map((points, index) => (
        <polygon key={points} className={mask?.[index] ? "seg on" : "seg off"} points={points} />
      ))}
    </svg>
  );
}

function Group({
  value,
  pending,
  pad,
  ar,
  en,
  big = false,
}: {
  value: number;
  pending: boolean;
  pad: number;
  ar: string;
  en: string;
  big?: boolean;
}) {
  const text = String(pending ? 0 : value).padStart(pad, "0");
  return (
    <div className={big ? "group is-days" : "group"}>
      <div className="slots">
        {text.split("").map((glyph, index) => (
          <Digit key={`${index}-${glyph}`} glyph={glyph} pending={pending} />
        ))}
      </div>
      <span className="unit-ar">{pending ? "…" : ar}</span>
      <span className="unit-en" lang="en">
        {en}
      </span>
    </div>
  );
}

function Colon() {
  return (
    <span className="colon" aria-hidden="true">
      <i />
      <i />
    </span>
  );
}

export function NightClock() {
  const clock = useClock();
  const lineId = useSyncExternalStore(subscribeLine, readLine, () => "still" as const);
  const line = lineById(lineId);
  const pending = clock.status === "loading" || clock.status === "error";
  const finished = clock.status === "done";
  const error = clock.status === "error";
  const left = clock.left ?? { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };
  const sentenceAr = error ? CLOCK_ERROR_AR : finished ? OUT_AR : line.ar;
  const sentenceEn = error ? CLOCK_ERROR_EN : finished ? OUT_EN : line.en;
  const state = error ? "is-error" : finished ? "is-done" : "is-running";

  return (
    <main className={`night ${state}`}>
      <p className="live" aria-live="polite">
        {clock.spoken}
      </p>
      <div className="face" dir="ltr" aria-hidden={pending ? true : undefined}>
        <Group
          big
          value={left.days}
          pending={pending}
          pad={3}
          ar={dayLabel(left.days)}
          en={dayLabelEn(left.days)}
        />
        <div className="hms">
          <Group
            value={left.hours}
            pending={pending}
            pad={2}
            ar={hourLabel(left.hours)}
            en={hourLabelEn(left.hours)}
          />
          <Colon />
          <Group
            value={left.minutes}
            pending={pending}
            pad={2}
            ar={minuteLabel(left.minutes)}
            en={minuteLabelEn(left.minutes)}
          />
          <Colon />
          <Group
            value={left.seconds}
            pending={pending}
            pad={2}
            ar={secondLabel(left.seconds)}
            en={secondLabelEn(left.seconds)}
          />
        </div>
      </div>
      <h1 className="sentence" dir="rtl" lang="ar">
        {sentenceAr}
      </h1>
      <p className="sentence-en" dir="ltr" lang="en">
        {sentenceEn}
      </p>
      <p className="date">
        <span dir="rtl" lang="ar">
          {RELEASE_DATE_AR}
        </span>
        <span aria-hidden="true">·</span>
        <span dir="ltr" lang="en">
          {RELEASE_DATE_EN}
        </span>
      </p>
      {finished || error ? null : (
        <div className="choices" role="group" aria-label="اختار الجملة">
          {LINES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={line.id === item.id}
              onClick={() => chooseLine(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
