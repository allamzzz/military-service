"use client";

import { useSyncExternalStore } from "react";
import {
  type CairoWall,
  type ClockStatus,
  CLOCK_ERROR_AR,
  type Remaining,
  TARGET_UTC,
  announcement,
  cairoDateline,
  cairoWall,
  remaining,
  tickProgress,
} from "@/lib/time";

export type ClockSnap = {
  status: ClockStatus;
  left: Remaining | null;
  spoken: string;
  secondProgress: number;
  minuteProgress: number;
  wall: CairoWall | null;
  dateline: { ar: string; en: string } | null;
};

const SERVER_CLOCK: ClockSnap = {
  status: "loading",
  left: null,
  spoken: "الساعة بتتظبط.",
  secondProgress: 0,
  minuteProgress: 0,
  wall: null,
  dateline: null,
};

const ERROR_CLOCK: ClockSnap = {
  status: "error",
  left: null,
  spoken: CLOCK_ERROR_AR,
  secondProgress: 0,
  minuteProgress: 0,
  wall: null,
  dateline: null,
};

let snap: ClockSnap = SERVER_CLOCK;
let snapKey = "server";
let spoken = SERVER_CLOCK.spoken;
let spokenMark = "server";

function currentSpoken(status: ClockStatus, left: Remaining | null): string {
  const mark =
    status === "running" && left ? `${left.days}-${left.hours}-${left.minutes}` : status;
  if (mark === spokenMark) return spoken;
  spokenMark = mark;
  if (status === "error" || !left) spoken = CLOCK_ERROR_AR;
  else if (status === "loading") spoken = SERVER_CLOCK.spoken;
  else spoken = announcement(left);
  return spoken;
}

export function readClock(): ClockSnap {
  if (TARGET_UTC === null) return ERROR_CLOCK;
  const nowMs = Date.now();
  const left = remaining(nowMs, TARGET_UTC);
  const progress = tickProgress(nowMs, TARGET_UTC);
  const wall = cairoWall(new Date(nowMs));
  const dateline = cairoDateline(new Date(nowMs));
  if (!dateline && !left) return ERROR_CLOCK;
  const status: ClockStatus = left.done ? "done" : "running";
  const key = `${status}|${left.days}|${left.hours}|${left.minutes}|${left.seconds}|${Math.round(progress.second * 20)}`;
  if (key === snapKey) return snap;
  snapKey = key;
  snap = {
    status,
    left,
    spoken: currentSpoken(status, left),
    secondProgress: progress.second,
    minuteProgress: progress.minute,
    wall,
    dateline,
  };
  return snap;
}

function subscribeClock(listener: () => void) {
  const id = window.setInterval(listener, 50);
  listener();
  return () => window.clearInterval(id);
}

function serverClock(): ClockSnap {
  return SERVER_CLOCK;
}

export function useClock(): ClockSnap {
  return useSyncExternalStore(subscribeClock, readClock, serverClock);
}
