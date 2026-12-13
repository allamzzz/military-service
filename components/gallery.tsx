"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EMPTY, type TemplateModel } from "@/components/parts";
import { GROUPS, TEMPLATES, TemplateView, isTemplateId, type TemplateId } from "@/components/views/index";
import { LINES, chooseLine, lineById, readLine, subscribeLine } from "@/lib/lines";
import { useClock } from "@/lib/use-clock";

export function Gallery() {
  const clock = useClock();
  const lineId = useSyncExternalStore(subscribeLine, readLine, () => "left" as const);
  const line = lineById(lineId);
  const dockRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<TemplateId>("rain");

  const model: TemplateModel = {
    left: clock.left ?? EMPTY,
    pending: clock.status === "loading" || clock.status === "error",
    finished: clock.status === "done",
    error: clock.status === "error",
    lineAr: line.ar,
    lineEn: line.en,
    secondProgress: clock.secondProgress,
    minuteProgress: clock.minuteProgress,
    wall: clock.wall,
    dateline: clock.dateline,
  };

  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const apply = () => {
      document.documentElement.style.setProperty("--dock", `${dock.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(dock);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nodes = TEMPLATES.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id;
        if (!id || !isTemplateId(id)) return;
        setActive((current) => (current === id ? current : id));
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4, 0.75] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function jump(id: TemplateId) {
    setActive(id);
    const node = document.getElementById(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="gallery">
      <p className="live" aria-live="polite">
        {clock.spoken}
      </p>
      <header className="dock" ref={dockRef}>
        <div className="dock-top">
          <h1>اختار شكل الصفحة</h1>
          <p>تلتاشر قالب لنفس العدّاد. الأرقام حقيقية وبتتحدث كل ثانية بتوقيت القاهرة.</p>
        </div>
        <nav className="chip-row" aria-label="القوالب">
          {GROUPS.map((group) => (
            <div key={group.id} className="chip-cluster">
              <span className="chip-label">{group.label}</span>
              {TEMPLATES.filter((item) => item.group === group.id).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => jump(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <fieldset className="lines">
          <legend>الجملة اللي تظهر في الصفحة</legend>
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
          <p className="line-preview" dir="rtl" lang="ar">
            {line.ar}
          </p>
          <p className="line-preview-en" dir="ltr" lang="en">
            {line.en}
          </p>
        </fieldset>
      </header>
      <div className="reel">
        {TEMPLATES.map((item) => (
          <section key={item.id} id={item.id} className="frame" aria-labelledby={`${item.id}-name`}>
            <h2 id={`${item.id}-name`} className="frame-name">
              {item.fresh ? <span className="fresh">جديد</span> : null}
              {item.name}
            </h2>
            <TemplateView id={item.id} model={model} />
          </section>
        ))}
      </div>
    </div>
  );
}
