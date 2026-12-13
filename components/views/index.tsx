import type { ReactElement } from "react";
import type { TemplateModel } from "@/components/parts";
import { Rain, Ring, Stair } from "@/components/views/fresh";
import { Flap, Metro, Plate } from "@/components/views/marks";
import { Calendar, Dawn, Lamp, Sheet } from "@/components/views/paper";
import { Mosaic, Notebook, Poster } from "@/components/views/type";

export const GROUPS = [
  { id: "fresh", label: "مجموعة جديدة" },
  { id: "mark", label: "لوحات" },
  { id: "type", label: "حروف" },
  { id: "room", label: "ورق وجو" },
] as const;

export type GroupId = (typeof GROUPS)[number]["id"];

export const TEMPLATES = [
  { id: "rain", group: "fresh", name: "شباك المطر", fresh: true },
  { id: "stair", group: "fresh", name: "سلم الشهور", fresh: true },
  { id: "ring", group: "fresh", name: "حلقة الوقت", fresh: true },
  { id: "metro", group: "mark", name: "خط المترو", fresh: false },
  { id: "flap", group: "mark", name: "لوحة القلاب", fresh: false },
  { id: "plate", group: "mark", name: "يافطة الشارع", fresh: false },
  { id: "poster", group: "type", name: "البوستر الأسود", fresh: false },
  { id: "mosaic", group: "type", name: "إطار الموزاييك", fresh: false },
  { id: "notebook", group: "type", name: "ورقة الكشكول", fresh: false },
  { id: "sheet", group: "room", name: "ورقة الجرنال", fresh: false },
  { id: "lamp", group: "room", name: "اللمبة", fresh: false },
  { id: "calendar", group: "room", name: "التقويم", fresh: false },
  { id: "dawn", group: "room", name: "خط الفجر", fresh: false },
] as const;

export type TemplateId = (typeof TEMPLATES)[number]["id"];

const VIEWS: Record<TemplateId, (props: { model: TemplateModel }) => ReactElement> = {
  rain: Rain,
  stair: Stair,
  ring: Ring,
  metro: Metro,
  flap: Flap,
  plate: Plate,
  poster: Poster,
  mosaic: Mosaic,
  notebook: Notebook,
  sheet: Sheet,
  lamp: Lamp,
  calendar: Calendar,
  dawn: Dawn,
};

export function isTemplateId(value: string): value is TemplateId {
  return TEMPLATES.some((item) => item.id === value);
}

export function TemplateView({ id, model }: { id: TemplateId; model: TemplateModel }) {
  const View = VIEWS[id];
  return <View model={model} />;
}
