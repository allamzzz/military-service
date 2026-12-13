import { PlainTitle, Story, TileRow, Units, When, type TemplateModel } from "@/components/parts";
import { RELEASE_DATE_AR, RELEASE_DATE_EN, dayLabel, dayLabelEn, hourLabel, hourLabelEn, minuteLabel, minuteLabelEn, secondLabel, secondLabelEn } from "@/lib/time";

const STOPS = ["ديسمبر", "يناير", "فبراير", "مارس", "أبريل", "مايو"] as const;

export function Metro({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-metro${model.finished ? " is-done" : ""}`}>
      <PlainTitle model={model} />
      <Units model={model} />
      <div className="track" dir="ltr">
        <div className="track-inner">
          <div className="rail" />
          <div className="train" aria-hidden="true" />
          <ol>
            {STOPS.map((stop) => (
              <li key={stop}>{stop}</li>
            ))}
            <li className="terminus">
              <span className="end-dot" />
              <span dir="rtl" lang="ar">
                {RELEASE_DATE_AR}
              </span>
              <span lang="en">{RELEASE_DATE_EN}</span>
            </li>
          </ol>
        </div>
      </div>
      <Story model={model} />
    </div>
  );
}

export function Flap({ model }: { model: TemplateModel }) {
  const { left, pending } = model;
  const cells = [
    { key: "d", value: left.days, pad: 3, ar: dayLabel(left.days), en: dayLabelEn(left.days) },
    { key: "h", value: left.hours, pad: 2, ar: hourLabel(left.hours), en: hourLabelEn(left.hours) },
    { key: "m", value: left.minutes, pad: 2, ar: minuteLabel(left.minutes), en: minuteLabelEn(left.minutes) },
    { key: "s", value: left.seconds, pad: 2, ar: secondLabel(left.seconds), en: secondLabelEn(left.seconds) },
  ];

  return (
    <div className={`tpl tpl-flap${model.finished ? " is-done" : ""}`}>
      <div className="board">
        <span className="lamp-dot" aria-hidden="true" />
        <div className="board-row" dir="ltr">
          {cells.map((cell) => (
            <div key={cell.key} className="board-cell">
              <TileRow value={cell.value} pending={pending} pad={cell.pad} />
              <span className="unit-ar">{pending ? "…" : cell.ar}</span>
              <span className="unit-en" lang="en">
                {cell.en}
              </span>
            </div>
          ))}
        </div>
        <div className="board-foot">
          <PlainTitle model={model} />
          <Story model={model} />
          <When />
        </div>
      </div>
    </div>
  );
}

export function Plate({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-plate${model.finished ? " is-done" : ""}`}>
      <div className="plate">
        <span className="screw a" />
        <span className="screw b" />
        <span className="screw c" />
        <span className="screw d" />
        <When />
        <PlainTitle model={model} />
        <Units model={model} />
        <div className="plate-rule" />
        <Story model={model} />
      </div>
    </div>
  );
}
