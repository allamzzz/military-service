import { PlainTitle, Story, Units, When, type TemplateModel } from "@/components/parts";
import { RELEASE_DATE_AR, RELEASE_DATE_EN, SEASON_MONTHS } from "@/lib/time";

export function Sheet({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-sheet${model.finished ? " is-done" : ""}`}>
      <article className="paper">
        <header className="masthead">
          <p className="plain-ar" dir="rtl">
            {model.dateline?.ar ?? "القاهرة"}
          </p>
          <p className="plain-en" dir="ltr" lang="en">
            {model.dateline?.en ?? "Cairo"}
          </p>
        </header>
        <div className="rule" />
        <PlainTitle model={model} />
        <Units model={model} />
        <div className="rule" />
        <Story model={model} />
        <div className="rule" />
        <section className="season" dir="ltr" aria-label="الشهور لحد يوم الخروج">
          {SEASON_MONTHS.map((month) => (
            <p key={month} className="month">
              {month}
            </p>
          ))}
          <p className="finale-date">
            <span dir="rtl">{RELEASE_DATE_AR}</span>
            <span className="finale-en" lang="en">
              {RELEASE_DATE_EN}
            </span>
          </p>
          <p className="finale-result">{model.finished ? <span className="result-word">خلص</span> : "لسه"}</p>
        </section>
        <footer className="colophon">
          <p>بيقف مع بداية {RELEASE_DATE_AR}، بتوقيت القاهرة.</p>
          <p lang="en">Stops at the start of {RELEASE_DATE_EN}, Cairo time.</p>
        </footer>
      </article>
    </div>
  );
}

export function Lamp({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-lamp${model.finished ? " is-done" : ""}`}>
      <div className="glow" aria-hidden="true" />
      <article className="lamp-card">
        <PlainTitle model={model} />
        <Units model={model} />
        <Story model={model} />
        <When />
      </article>
    </div>
  );
}

export function Calendar({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-calendar${model.finished ? " is-done" : ""}`}>
      <div className="stack-pages">
        <article className="pagelet">
          <div className="spiral" aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <header className="pagelet-band">
            <span dir="rtl">{RELEASE_DATE_AR}</span>
            <span lang="en">{RELEASE_DATE_EN}</span>
          </header>
          <PlainTitle model={model} />
          <Units model={model} />
          <Story model={model} />
        </article>
      </div>
    </div>
  );
}

export function Dawn({ model }: { model: TemplateModel }) {
  return (
    <div className={`tpl tpl-dawn${model.finished ? " is-done" : ""}`}>
      <div className="sky">
        <PlainTitle model={model} />
        <Units model={model} />
      </div>
      <div className="horizon">
        <span className="sun" aria-hidden="true" />
        <When />
      </div>
      <div className="ground">
        <Story model={model} />
      </div>
    </div>
  );
}
