import { Digits, PlainTitle, Story, Unit, When, type TemplateModel } from "@/components/parts";
import {
  dayLabel,
  dayLabelEn,
  hourLabel,
  hourLabelEn,
  minuteLabel,
  minuteLabelEn,
  secondLabel,
  secondLabelEn,
} from "@/lib/time";

export function Poster({ model }: { model: TemplateModel }) {
  const { left, pending } = model;
  return (
    <div className={`tpl tpl-poster${model.finished ? " is-done" : ""}`}>
      <PlainTitle model={model} />
      <div className="poster-days">
        <Digits value={left.days} pending={pending} />
        <span className="unit-ar">{pending ? "…" : dayLabel(left.days)}</span>
        <span className="unit-en" lang="en">
          {dayLabelEn(left.days)}
        </span>
      </div>
      <div className="poster-side">
        <Side value={left.hours} pending={pending} ar={hourLabel(left.hours)} en={hourLabelEn(left.hours)} />
        <Side value={left.minutes} pending={pending} ar={minuteLabel(left.minutes)} en={minuteLabelEn(left.minutes)} />
        <Side value={left.seconds} pending={pending} ar={secondLabel(left.seconds)} en={secondLabelEn(left.seconds)} />
      </div>
      <Story model={model} />
      <When />
    </div>
  );
}

function Side({
  value,
  pending,
  ar,
  en,
}: {
  value: number;
  pending: boolean;
  ar: string;
  en: string;
}) {
  return (
    <div className="side-unit">
      <Digits value={value} pending={pending} pad={2} />
      <span>
        <span className="unit-ar">{pending ? "…" : ar}</span>
        <span className="unit-en" lang="en">
          {en}
        </span>
      </span>
    </div>
  );
}

export function Mosaic({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-mosaic${model.finished ? " is-done" : ""}`}>
      <div className="mosaic-card">
        <PlainTitle model={model} />
        <UnitBlock model={model} />
        <Story model={model} />
        <When />
      </div>
    </div>
  );
}

export function Notebook({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-notebook${model.finished ? " is-done" : ""}`}>
      <div className="notebook-inner">
        <PlainTitle model={model} />
        <When />
        <UnitBlock model={model} />
        <Story model={model} />
      </div>
    </div>
  );
}

function UnitBlock({ model }: { model: TemplateModel }) {
  const { left, pending } = model;
  return (
    <div className="units" role="group" aria-label="الوقت الباقي">
      <Unit value={left.days} pending={pending} ar={dayLabel(left.days)} en={dayLabelEn(left.days)} />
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
