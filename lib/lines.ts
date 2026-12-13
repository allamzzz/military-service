export const LINES = [
  {
    id: "after",
    label: "الحياة اللي بعدها",
    ar: "يوم ما أخلّص الخدمة. والحياة اللي بعدها.",
    en: "The day I finish service. And the life after it.",
  },
  {
    id: "until",
    label: "لحد ما ييجي",
    ar: "لحد ما اليوم ده ييجي.",
    en: "Until that day arrives.",
  },
  {
    id: "begin",
    label: "وبعدين أبدأ",
    ar: "فاضل الوقت ده، وبعدين أبدأ.",
    en: "This much time left. Then I begin.",
  },
  {
    id: "waiting",
    label: "اليوم اللي هستناه",
    ar: "١ يونيو ٢٠٢٧. اليوم اللي هستناه.",
    en: "1 June 2027. The day I'm waiting for.",
  },
] as const;

export type LineId = (typeof LINES)[number]["id"];

export function isLineId(value: string | null): value is LineId {
  return LINES.some((line) => line.id === value);
}

export function lineById(id: LineId) {
  const line = LINES.find((item) => item.id === id);
  if (!line) {
    return LINES[0];
  }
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
  const saved = window.localStorage.getItem("sheet-line");
  return isLineId(saved) ? saved : "after";
}

export function chooseLine(id: LineId) {
  window.localStorage.setItem("sheet-line", id);
  lineListeners.forEach((listener) => listener());
}
