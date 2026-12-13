const KEY = "countdown-line";

export const LINES = [
  {
    id: "still",
    label: "لسه في الشدة",
    ar: "لسه في الشدة. بس خلاص قربت أطلع.",
    en: "Still in the hardship. But I'm close to getting out.",
  },
  {
    id: "door",
    label: "الباب قرب",
    ar: "الخدمة لسه ضاغطة عليا، بس الباب بقى قريب.",
    en: "Service is still pressing on me, but the door is close now.",
  },
  {
    id: "end",
    label: "آخر الضيق",
    ar: "الضيق ده له آخر، وآخره ١ يونيو ٢٠٢٧.",
    en: "This tightness has an end, and that end is 1 June 2027.",
  },
  {
    id: "breath",
    label: "النفس يرجع",
    ar: "بعد ما أطلع، النفس يرجع.",
    en: "After I get out, I can breathe again.",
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
    return isLineId(saved) ? saved : "still";
  } catch {
    return "still";
  }
}

export function chooseLine(id: LineId) {
  try {
    window.localStorage.setItem(KEY, id);
  } catch {
    // The sentence still changes for this visit.
  }
  lineListeners.forEach((listener) => listener());
}
