const KEY = "countdown-line";

export const LINES = [
  {
    id: "left",
    label: "الوقت الباقي",
    ar: "الوقت الباقي على نهاية الخدمة العسكرية.",
    en: "The time left until military service ends.",
  },
  {
    id: "leave",
    label: "يوم الخروج",
    ar: "١ يونيو ٢٠٢٧ هو اليوم اللي هخرج فيه من الخدمة.",
    en: "1 June 2027 is the day I leave service.",
  },
  {
    id: "after",
    label: "بعد الخدمة",
    ar: "لما الخدمة تخلّص، الحياة اللي بعدها تبدأ.",
    en: "When service ends, the life after it starts.",
  },
  {
    id: "count",
    label: "ليه العدّاد",
    ar: "العدّاد بيحسب الوقت لحد ما أخلّص الخدمة.",
    en: "The countdown counts the time until I finish service.",
  },
] as const;

export type LineId = (typeof LINES)[number]["id"];

export function isLineId(value: string | null): value is LineId {
  return LINES.some((line) => line.id === value);
}

export function lineById(id: LineId) {
  const line = LINES.find((item) => item.id === id);
  if (!line) return LINES[0];
  return line;
}

const lineListeners = new Set<() => void>();

export function subscribeLine(listener: () => void) {
  lineListeners.add(listener);
  return () => {
    lineListeners.delete(listener);
  };
}

export function readLine(): LineId {
  try {
    const saved = window.localStorage.getItem(KEY);
    return isLineId(saved) ? saved : "left";
  } catch {
    return "left";
  }
}

export function chooseLine(id: LineId) {
  try {
    window.localStorage.setItem(KEY, id);
  } catch {
    // The page still switches the sentence for this visit.
  }
  lineListeners.forEach((listener) => listener());
}
