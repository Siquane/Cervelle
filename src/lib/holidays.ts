// Mode vacances : textes montrés à l'enfant. Le calcul est fait par le serveur
// (Passerelle, server/src/lib/cervelle/holidays.ts) : pendant les vacances
// (vacances scolaires de la zone de la famille, ou jours ajoutés par un
// parent), la série est à l'abri, les gels ne servent pas, un jour travaillé
// fait quand même grandir la série, et Cervelle porte une tenue de vacances.

import type { HolidayKind, LearnerHoliday, Postcard } from "../api/types";

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

const WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

/** « 2027-01-04 » → « lundi 4 janvier ». */
export function dayLabel(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const month = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][m - 1];
  return `${WEEKDAYS[date.getDay()]} ${d === 1 ? "1er" : d} ${month}`;
}

/** Le lendemain d'un jour « AAAA-MM-JJ ». */
export function nextDay(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  const n = new Date(Date.UTC(y, m - 1, d + 1));
  return n.toISOString().slice(0, 10);
}

/** Une phrase sur Cervelle selon le type de vacances. */
const MOOD: Record<HolidayKind, string> = {
  toussaint: "Cervelle ramasse des feuilles et des citrouilles.",
  noel: "Cervelle décore le sapin.",
  hiver: "Cervelle part à la neige.",
  printemps: "Cervelle regarde pousser les fleurs.",
  ete: "Cervelle est à la plage.",
  pont: "Cervelle fait une petite pause.",
  autre: "Cervelle se repose avec toi.",
};

export function holidayMood(kind: HolidayKind): string {
  return MOOD[kind] ?? MOOD.autre;
}

/** Sous le titre des vacances : combien de temps encore. */
export function holidayUntil(h: NonNullable<LearnerHoliday["current"]>): string {
  if (h.daysLeft <= 0) return "Dernier jour de vacances";
  return `Jusqu'au ${dayLabel(h.end)}`;
}

/** La série pendant les vacances. */
export function shelterText(streak: number): string {
  if (streak <= 0) return "Repose-toi bien ! Chaque jour où tu travailles compte quand même.";
  return `Ta série de ${plural(streak, "jour", "jours")} est à l'abri. Si tu travailles, elle grandit quand même.`;
}

/** Les vacances arrivent. */
export function soonText(s: NonNullable<LearnerHoliday["soon"]>): string {
  const when = s.inDays <= 0 ? "aujourd'hui" : s.inDays === 1 ? "demain" : `dans ${s.inDays} jours`;
  return `Les vacances commencent ${when} ! Ta série sera à l'abri.`;
}

/** Les lignes de la carte postale du retour (jamais de note). */
export function postcardLines(p: Postcard, streak: number): { n: number; label: string }[] {
  const lines = [
    { n: p.workedDays, label: p.workedDays > 1 ? "jours où tu as travaillé" : "jour où tu as travaillé" },
    { n: p.learned, label: p.learned > 1 ? "notions que tu as apprises" : "notion que tu as apprise" },
  ].filter((l) => l.n > 0);
  if (streak > 0) lines.push({ n: streak, label: streak > 1 ? "jours de série, toujours là" : "jour de série, toujours là" });
  return lines;
}

/** Titre de la carte postale. */
export function postcardTitle(p: Postcard): string {
  return p.workedDays > 0 ? "Bon retour ! Tu as bien profité de tes vacances." : "Bon retour ! Les vacances, ça fait du bien.";
}

/** Pour l'espace parent : le bilan des vacances, sans note. */
export function parentPostcardText(p: Postcard): string {
  if (p.workedDays === 0 && p.learned === 0) return "Des vacances de repos. La série n'a rien perdu.";
  const parts = [plural(p.workedDays, "jour de travail", "jours de travail")];
  if (p.learned > 0) parts.push(plural(p.learned, "notion apprise", "notions apprises"));
  return `${parts.join(", ")}. La série n'a rien perdu.`;
}
