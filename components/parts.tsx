import {
  CLOCK_ERROR_AR,
  CLOCK_ERROR_EN,
  DONE_AR,
  DONE_EN,
  HEAD_AR,
  HEAD_DONE_AR,
  HEAD_DONE_EN,
  HEAD_EN,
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
  type Remaining,
} from "@/lib/time";
import type { ClockSnap } from "@/lib/use-clock";

export const EMPTY: Remaining = { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

export type TemplateModel = {
  left: Remaining;
  pending: boolean;
  finished: boolean;
  error: boolean;
  lineAr: string;
  lineEn: string;
  secondProgress: number;
  minuteProgress: number;
  wall: ClockSnap["wall"];
  dateline: ClockSnap["dateline"];
};

export function Digits({
  value,
  pending,
  pad = 0,
}: {
  value: number;
  pending: boolean;
  pad?: number;
}) {
  const width = pad > 0 ? pad : 3;
  const text = pending ? "0".repeat(width) : String(value).padStart(pad, "0");
  return (
    <span className={pending ? "digits is-pending" : "digits"}>
      {text.split("").map((digit, index) => (
        <span key={`${text.length - index}-${digit}`} className="flap">
          {digit}
        </span>
      ))}
    </span>
  );
}

export function TileRow({
  value,
  pending,
  pad,
}: {
  value: number;
  pending: boolean;
  pad: number;
}) {
  const text = String(pending ? 0 : value).padStart(pad, "0");
  return (
    <span className={pending ? "tiles is-pending" : "tiles"}>
      {text.split("").map((digit, index) => (
        <span key={`${text.length - index}-${digit}`} className="tile">
          <span className="flap">{digit}</span>
        </span>
      ))}
    </span>
  );
}

export function Unit({
  value,
  pending,
  pad = 0,
  ar,
  en,
}: {
  value: number;
  pending: boolean;
  pad?: number;
  ar: string;
  en: string;
}) {
  return (
    <div className="unit">
      <Digits value={value} pending={pending} pad={pad} />
      <span className="unit-ar">{pending ? "…" : ar}</span>
      <span className="unit-en" lang="en">
        {en}
      </span>
    </div>
  );
}

export function Units({ model, dayPad = 0 }: { model: TemplateModel; dayPad?: number }) {
  const { left, pending } = model;
  return (
    <div className="units" role="group" aria-label="الوقت الباقي">
      <Unit value={left.days} pending={pending} pad={dayPad} ar={dayLabel(left.days)} en={dayLabelEn(left.days)} />
      <Unit value={left.hours} pending={pending} pad={2} ar={hourLabel(left.hours)} en={hourLabelEn(left.hours)} />
      <Unit
        value={left.minutes}
        pending={pending}
        pad={2}
        ar={minuteLabel(left.minutes)}
        en={minuteLabelEn(left.minutes)}
      />
      <Unit
        value={left.seconds}
        pending={pending}
        pad={2}
        ar={secondLabel(left.seconds)}
        en={secondLabelEn(left.seconds)}
      />
    </div>
  );
}

export function PlainTitle({ model }: { model: TemplateModel }) {
  const ar = model.finished ? HEAD_DONE_AR : HEAD_AR;
  const en = model.finished ? HEAD_DONE_EN : HEAD_EN;
  return (
    <header className="plain">
      <p className="plain-ar" dir="rtl" lang="ar">
        {ar}
      </p>
      <p className="plain-en" dir="ltr" lang="en">
        {en}
      </p>
    </header>
  );
}

export function Story({ model }: { model: TemplateModel }) {
  const ar = model.error ? CLOCK_ERROR_AR : model.finished ? DONE_AR : model.lineAr;
  const en = model.error ? CLOCK_ERROR_EN : model.finished ? DONE_EN : model.lineEn;
  return (
    <div className="story">
      <p className="story-ar" dir="rtl" lang="ar">
        {ar}
      </p>
      <p className="story-en" dir="ltr" lang="en">
        {en}
      </p>
    </div>
  );
}

export function When() {
  return (
    <p className="when">
      <span dir="rtl" lang="ar">
        {RELEASE_DATE_AR}
      </span>
      <span className="when-dot" aria-hidden="true">
        ·
      </span>
      <span dir="ltr" lang="en">
        {RELEASE_DATE_EN}
      </span>
    </p>
  );
}
