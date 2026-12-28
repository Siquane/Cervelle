const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

/** « 12 nov » from « 2026-11-12 » or an ISO date. */
export function shortDate(iso: string): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function longDate(iso: string): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

/** « 21 min », « 1 h 05 ». */
export function duration(seconds: number): string {
  const min = Math.round(seconds / 60);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
}

/** « 8h », « 16h30 » from « 08:00 », « 16:30 ». */
export function hourLabel(hhmm: string): string {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
}

/** Days from today to a « YYYY-MM-DD » date (0 = today). */
export function daysUntil(day: string): number {
  const today = new Date();
  const a = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = day.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - a) / 86_400_000);
}

export function whenLabel(day: string): string {
  const n = daysUntil(day);
  if (n === 0) return "aujourd'hui";
  if (n === 1) return "demain";
  if (n > 1 && n < 7) return `dans ${n} jours`;
  return `le ${shortDate(day)}`;
}

export const LEVEL_LABEL: Record<string, string> = {
  primaire: "Primaire",
  college: "Collège",
  lycee: "Lycée",
  superieur: "Études sup.",
  adulte: "Adulte",
};

export const MODE_LABEL: Record<string, string> = {
  fiches: "Fiches",
  qcm: "Quiz",
  cartes: "Cartes mémoire",
  interro: "Interro blanche",
  a_revoir: "À revoir",
  express: "Réviser 5 minutes",
  boss: "Combat de boss",
  minuteur: "Minuteur",
};

/** Today in the phone's zone, « YYYY-MM-DD ». */
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** « de Léo », mais « d'Anaïs » / « d'Élise » devant un prénom qui commence par une voyelle. */
export function de(name: string): string {
  return /^[aeiouyàâäéèêëîïôöùûüœæ]/i.test(name.trim()) ? `d'${name.trim()}` : `de ${name.trim()}`;
}

const WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

/** « lundi 8 h », « ce soir 20 h 30 », « demain 8 h » : when an offer ends, in the phone's time. */
export function untilLabel(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const hour = d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const gap = Math.round((day(d) - day(now)) / 86_400_000);
  if (gap === 0) return `${d.getHours() >= 18 ? "ce soir" : "aujourd'hui"} ${hour}`;
  if (gap === 1) return `demain ${hour}`;
  return `${WEEKDAYS[d.getDay()]} ${hour}`;
}

export type NotionCounts = { mastered: number; review: number; new: number };

/**
 * Ce qu'une leçon a déjà apporté, en notions et pas en pourcentage (une note
 * n'est pas le but) : « 3 notions à apprendre », « 1 notion apprise sur 3 »,
 * « Tout est appris ! ».
 */
export function notionsLabel(counts: NotionCounts): string {
  const total = counts.mastered + counts.review + counts.new;
  if (!total) return "Fiches en préparation";
  if (counts.mastered >= total) return "Tout est appris\u00a0!";
  if (!counts.mastered) return `${total} notion${total > 1 ? "s" : ""} à apprendre`;
  // « apprise sur 3 » reste ensemble (espaces insécables) : jamais « sur 3 » seul sur sa ligne.
  return `${counts.mastered} notion${counts.mastered > 1 ? "s" : ""} apprise${counts.mastered > 1 ? "s" : ""}\u00a0sur\u00a0${total}`;
}
