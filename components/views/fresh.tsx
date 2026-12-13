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

const STEPS = [
  { year: 2026, month: 12, ar: "ديسمبر", width: "42%", goal: false },
  { year: 2027, month: 1, ar: "يناير", width: "50%", goal: false },
  { year: 2027, month: 2, ar: "فبراير", width: "58%", goal: false },
  { year: 2027, month: 3, ar: "مارس", width: "66%", goal: false },
  { year: 2027, month: 4, ar: "أبريل", width: "74%", goal: false },
  { year: 2027, month: 5, ar: "مايو", width: "84%", goal: false },
  { year: 2027, month: 6, ar: "يونيو", width: "100%", goal: true },
] as const;

type StepState = "past" | "now" | "ahead" | "goal";

function stepState(
  step: (typeof STEPS)[number],
  wall: TemplateModel["wall"],
  finished: boolean,
): StepState {
  if (step.goal) return finished ? "past" : "goal";
  if (!wall || finished) return finished ? "past" : "ahead";
  if (wall.year > step.year || (wall.year === step.year && wall.month > step.month)) return "past";
  if (wall.year === step.year && wall.month === step.month) return "now";
  return "ahead";
}

function stepNote(state: StepState): string {
  switch (state) {
    case "past":
      return "عدّى";
    case "now":
      return "دلوقتي";
    case "ahead":
      return "جاي";
    case "goal":
      return "يوم الخروج";
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}

export function Rain({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-rain${model.finished ? " is-done" : ""}`}>
      <div className="storm" aria-hidden="true" />
      <div className="pane">
        <PlainTitle model={model} />
        <UnitsRow model={model} />
        <Story model={model} />
        <When />
      </div>
    </div>
  );
}

function UnitsRow({ model }: { model: TemplateModel }) {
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

export function Stair({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-stair${model.finished ? " is-done" : ""}`}>
      <div className="stair-copy">
        <PlainTitle model={model} />
        <UnitsRow model={model} />
        <Story model={model} />
        <When />
      </div>
      <ol className="steps">
        {STEPS.map((step, index) => {
          const state = stepState(step, model.wall, model.finished);
          return (
            <li key={step.ar} className={`step is-${state}`} style={{ animationDelay: `${index * 70}ms` }}>
              <span className="step-bar" style={{ width: step.width }} />
              <span className="step-name" dir="rtl">
                {step.goal ? "١ يونيو" : step.ar}
              </span>
              <span className="step-note">{stepNote(state)}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Ring({ model }: { model: TemplateModel }) {
  const minuteC = 2 * Math.PI * 100;
  const secondC = 2 * Math.PI * 84;
  const minuteOffset = minuteC * (1 - model.minuteProgress);
  const secondOffset = secondC * (1 - (model.finished ? 1 : model.secondProgress));
  const { left, pending } = model;

  return (
    <div className={`tpl tpl-ring${model.finished ? " is-done" : ""}`}>
      <PlainTitle model={model} />
      <div className="ring-wrap">
        <svg className="ring-svg" viewBox="0 0 220 220" aria-hidden="true">
          <g transform="rotate(-90 110 110)">
            <circle className="ring-track" cx="110" cy="110" r="100" />
            <circle
              className="ring-min"
              cx="110"
              cy="110"
              r="100"
              strokeDasharray={minuteC}
              strokeDashoffset={minuteOffset}
            />
            <circle className="ring-track inner" cx="110" cy="110" r="84" />
            <circle
              className="ring-sec"
              cx="110"
              cy="110"
              r="84"
              strokeDasharray={secondC}
              strokeDashoffset={secondOffset}
            />
          </g>
        </svg>
        <div className="ring-core">
          <Digits value={left.days} pending={pending} />
          <span className="unit-ar">{pending ? "…" : dayLabel(left.days)}</span>
          <span className="unit-en" lang="en">
            {dayLabelEn(left.days)}
          </span>
        </div>
      </div>
      <div className="units ring-rest" role="group" aria-label="الساعات والدقايق والثواني">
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
      <p className="ring-key">
        <span>الحلقة الداخلة بتلف مع كل ثانية.</span>
        <span lang="en">The inner ring turns with each second.</span>
      </p>
      <Story model={model} />
      <When />
    </div>
  );
}
