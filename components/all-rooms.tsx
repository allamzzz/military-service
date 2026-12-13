"use client";

import { useSyncExternalStore } from "react";
import { LINES, chooseLine, lineById, readLine, subscribeLine, type LineId } from "@/lib/lines";
import {
  CLOCK_ERROR_AR,
  CLOCK_ERROR_EN,
  type ClockStatus,
  RELEASE_DATE_AR,
  RELEASE_DATE_EN,
  dayLabel,
  hourLabel,
  minuteLabel,
  secondLabel,
} from "@/lib/time";
import { useClock } from "@/lib/use-clock";

const OUT_AR = "طلعت. الشدة دي خلصت.";
const OUT_EN = "I'm out. This hardship is over.";

const ROOMS = [
  { id: "pitch", label: "الملعب" },
  { id: "stair", label: "السلم" },
  { id: "board", label: "اللوحة" },
  { id: "plain", label: "الصفحة" },
] as const;

function wordsFor(status: ClockStatus, ar: string, en: string) {
  switch (status) {
    case "loading":
    case "running":
      return { ar, en };
    case "error":
      return { ar: CLOCK_ERROR_AR, en: CLOCK_ERROR_EN };
    case "done":
      return { ar: OUT_AR, en: OUT_EN };
    default: {
      const neverStatus: never = status;
      return neverStatus;
    }
  }
}

function RoomNav({ current }: { current: (typeof ROOMS)[number]["id"] }) {
  return (
    <nav className="room-nav" aria-label="الأشكال">
      {ROOMS.map((room) => (
        <a key={room.id} href={`#${room.id}`} aria-current={room.id === current ? "true" : undefined}>
          {room.label}
        </a>
      ))}
    </nav>
  );
}

function Choices({ lineId, hidden }: { lineId: LineId; hidden: boolean }) {
  if (hidden) return null;
  return (
    <div className="choices" role="group" aria-label="اختار الجملة">
      {LINES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={lineId === item.id}
          onClick={() => chooseLine(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function Flaps({ text }: { text: string }) {
  return (
    <span className="flaps" dir="ltr">
      {text.split("").map((glyph, index) => (
        <span key={`${index}-${glyph}`} className="flap">
          {glyph}
        </span>
      ))}
    </span>
  );
}

export function AllRooms() {
  const clock = useClock();
  const lineId = useSyncExternalStore(subscribeLine, readLine, () => "still" as const);
  const line = lineById(lineId);
  const pending = clock.status === "loading" || clock.status === "error";
  const hiddenChoices = clock.status === "done" || clock.status === "error";
  const said = wordsFor(clock.status, line.ar, line.en);
  const left = clock.left ?? { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };
  const days = pending ? "…" : String(left.days);
  const hours = pending ? "…" : String(left.hours).padStart(2, "0");
  const minutes = pending ? "…" : String(left.minutes).padStart(2, "0");
  const seconds = pending ? "…" : String(left.seconds).padStart(2, "0");
  const dayWord = pending ? "…" : dayLabel(left.days);
  const hourWord = pending ? "…" : hourLabel(left.hours);
  const minuteWord = pending ? "…" : minuteLabel(left.minutes);
  const secondWord = pending ? "…" : secondLabel(left.seconds);

  return (
    <div className="deck">
      <p className="live" aria-live="polite">
        {clock.spoken}
      </p>

      <section className="room room-pitch" id="pitch">
        <div className="pitch-light" aria-hidden="true" />
        <div className="room-body">
          <p className="days" dir="ltr">
            {days}
          </p>
          <p className="day-word">{dayWord}</p>
          <p className="hms" dir="ltr">
            <span>
              {hours} {hourWord}
            </span>
            <span>
              {minutes} {minuteWord}
            </span>
            <span>
              {seconds} {secondWord}
            </span>
          </p>
          <h1 className="sentence">{said.ar}</h1>
          <p className="sentence-en" lang="en" dir="ltr">
            {said.en}
          </p>
          <p className="date">
            <span lang="ar">{RELEASE_DATE_AR}</span>
            <span lang="en" dir="ltr">
              {RELEASE_DATE_EN}
            </span>
          </p>
        </div>
        <Choices lineId={lineId} hidden={hiddenChoices} />
        <RoomNav current="pitch" />
      </section>

      <section className="room room-stair" id="stair">
        <div className="stair-main">
          <div className="stair-copy">
            <p className="days" dir="ltr">
              {days}
            </p>
            <p className="day-word">{dayWord}</p>
            <p className="hms" dir="ltr">
              <span>
                {hours} {hourWord}
              </span>
              <span>
                {minutes} {minuteWord}
              </span>
              <span>
                {seconds} {secondWord}
              </span>
            </p>
            <h2 className="sentence">{said.ar}</h2>
            <p className="sentence-en" lang="en" dir="ltr">
              {said.en}
            </p>
          </div>
          <div className="stair-side">
            <span className="bulb" aria-hidden="true" />
            <Choices lineId={lineId} hidden={hiddenChoices} />
            <div className="door">
              <p className="date">
                <span lang="ar">{RELEASE_DATE_AR}</span>
                <span lang="en" dir="ltr">
                  {RELEASE_DATE_EN}
                </span>
              </p>
            </div>
          </div>
        </div>
        <RoomNav current="stair" />
      </section>

      <section className="room room-board" id="board">
        <div className="board">
          <div className="board-row">
            <Flaps text={pending ? "---" : String(left.days).padStart(3, "0")} />
            <span className="board-unit">{dayWord}</span>
          </div>
          <div className="board-row">
            <Flaps text={hours} />
            <span className="board-unit">{hourWord}</span>
          </div>
          <div className="board-row">
            <Flaps text={minutes} />
            <span className="board-unit">{minuteWord}</span>
          </div>
          <div className="board-row">
            <Flaps text={seconds} />
            <span className="board-unit">{secondWord}</span>
          </div>
          <p className="board-line">{said.ar}</p>
          <p className="board-en" lang="en" dir="ltr">
            {said.en}
          </p>
          <p className="board-date">
            <span className="lamp" aria-hidden="true" />
            <span lang="en" dir="ltr">
              {RELEASE_DATE_EN}
            </span>
          </p>
          <Choices lineId={lineId} hidden={hiddenChoices} />
        </div>
        <RoomNav current="board" />
      </section>

      <section className="room room-plain" id="plain">
        <div className="room-body">
          <p className="plain-days" dir="ltr">
            <span>{days}</span>
            <span className="day-word">{dayWord}</span>
          </p>
          <p className="hms" dir="ltr">
            <span>
              {hours} {hourWord}
            </span>
            <span>
              {minutes} {minuteWord}
            </span>
            <span className="seconds">
              {seconds} {secondWord}
            </span>
          </p>
          <h2 className="sentence">{said.ar}</h2>
          <p className="sentence-en" lang="en" dir="ltr">
            {said.en}
          </p>
          <p className="date">
            <span lang="ar">{RELEASE_DATE_AR}</span>
            <span lang="en" dir="ltr">
              {RELEASE_DATE_EN}
            </span>
          </p>
          <Choices lineId={lineId} hidden={hiddenChoices} />
        </div>
        <RoomNav current="plain" />
      </section>
    </div>
  );
}
