"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { chooseLine, LINES, lineById, readLine, subscribeLine } from "@/lib/lines";
import {
  DONE_AR,
  DONE_EN,
  RELEASE_DATE_AR,
  RELEASE_DATE_EN,
  SEASON_MONTHS,
  TARGET_UTC,
  announcement,
  cairoDateline,
  dayLabel,
  dayLabelEn,
  hourLabel,
  hourLabelEn,
  minuteLabel,
  minuteLabelEn,
  remaining,
  secondLabel,
  secondLabelEn,
  type ClockStatus,
  type Remaining,
} from "@/lib/time";

type Clock = {
  status: ClockStatus;
  left: Remaining | null;
  dateline: { ar: string; en: string } | null;
  spoken: string;
  mark: string;
};

const EMPTY: Remaining = { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

function readClock(): Omit<Clock, "spoken"> & { spoken: string } {
  if (TARGET_UTC === null) {
    return {
      status: "error",
      left: null,
      dateline: null,
      spoken: "الساعة على الجهاز مش قادرة تتقرأ. حدّث الصفحة.",
      mark: "error",
    };
  }
  const now = new Date();
  const left = remaining(now.getTime(), TARGET_UTC);
  const dateline = cairoDateline(now);
  if (!dateline) {
    return {
      status: "error",
      left: null,
      dateline: null,
      spoken: "الساعة على الجهاز مش قادرة تتقرأ. حدّث الصفحة.",
      mark: "error",
    };
  }
  const status: ClockStatus = left.done ? "done" : "running";
  const mark = left.done ? "done" : `${left.days}-${left.hours}-${left.minutes}`;
  return { status, left, dateline, spoken: announcement(left), mark };
}

export function ResultSheet() {
  const lineId = useSyncExternalStore(subscribeLine, readLine, () => "after" as const);

  const [clock, setClock] = useState<Clock>({
    status: "loading",
    left: null,
    dateline: null,
    spoken: "الساعة بتتظبط.",
    mark: "loading",
  });

  useEffect(() => {
    const tick = () => {
      const next = readClock();
      setClock((current) =>
        next.mark === current.mark ? { ...next, spoken: current.spoken } : next,
      );
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, []);

  const left = clock.left ?? EMPTY;
  const pending = clock.status === "loading" || clock.status === "error";
  const finished = clock.status === "done";
  const line = lineById(lineId);

  return (
    <main className="sheet">
      <p className="live" aria-live="polite">
        {clock.spoken}
      </p>

      <header className="masthead">
        <p className="mast-ar">{clock.dateline?.ar ?? "القاهرة"}</p>
        <p className="mast-en" lang="en">
          {clock.dateline?.en ?? "Cairo"}
        </p>
      </header>

      <div className="rule" />

      <section className="tally" aria-labelledby="sentence" dir="ltr">
        <Figure
          value={left.days}
          pending={pending}
          quiet={finished}
          ar={dayLabel(left.days)}
          en={dayLabelEn(left.days)}
        />
        <Figure
          value={left.hours}
          pending={pending}
          quiet={finished}
          ar={hourLabel(left.hours)}
          en={hourLabelEn(left.hours)}
        />
        <Figure
          value={left.minutes}
          pending={pending}
          quiet={finished}
          ar={minuteLabel(left.minutes)}
          en={minuteLabelEn(left.minutes)}
        />
        <Figure
          value={left.seconds}
          pending={pending}
          quiet={finished}
          ar={secondLabel(left.seconds)}
          en={secondLabelEn(left.seconds)}
        />
      </section>

      <div className="rule" />

      <h1 id="sentence" className="sentence" lang="ar" dir="rtl">
        {clock.status === "error"
          ? "الساعة على الجهاز مش قادرة تتقرأ. حدّث الصفحة."
          : finished
            ? DONE_AR
            : line.ar}
      </h1>
      <p className="sentence-en" lang="en">
        {clock.status === "error"
          ? "This device's clock can't be read. Refresh the page."
          : finished
            ? DONE_EN
            : line.en}
      </p>

      {finished || clock.status === "error" ? null : (
        <fieldset className="lines">
          <legend>اختار الجملة</legend>
          <div className="line-list">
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
        </fieldset>
      )}

      <div className="rule" />

      <section className="season" dir="ltr" aria-label="الشهور لحد يوم الخلاص">
        {SEASON_MONTHS.map((month) => (
          <p key={month} className="month">
            {month}
          </p>
        ))}
        <p className="finale-date">
          <span>{RELEASE_DATE_AR}</span>
          <span className="finale-en" lang="en">
            {RELEASE_DATE_EN}
          </span>
        </p>
        <p className="finale-result">
          {finished ? (
            <span className="result-word">خلص</span>
          ) : (
            <span className="sr-only">النتيجة لسه ما اتكتبتش</span>
          )}
        </p>
      </section>

      <footer className="colophon">
        <p>بيقف مع بداية {RELEASE_DATE_AR}، بتوقيت القاهرة.</p>
        <p lang="en">Stops at the start of {RELEASE_DATE_EN}, Cairo time.</p>
      </footer>
    </main>
  );
}

function Figure({
  value,
  pending,
  quiet,
  ar,
  en,
}: {
  value: number;
  pending: boolean;
  quiet: boolean;
  ar: string;
  en: string;
}) {
  const text = pending ? "000" : String(value);
  return (
    <div className="cell">
      <div className="figure-row">
        <span className={pending ? "figure pending" : quiet ? "figure quiet" : "figure"} aria-hidden={pending}>
          {text.split("").map((digit, index) => (
            <span key={`${text.length - index}-${digit}`} className="flap">
              {digit}
            </span>
          ))}
        </span>
        <span className="unit-ar">{pending ? "…" : ar}</span>
      </div>
      <span className="unit-en" lang="en">
        {en}
      </span>
    </div>
  );
}
