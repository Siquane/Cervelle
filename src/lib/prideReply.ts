import type { Pride, PrideReply } from "../api/types";

// Réponses d'un parent au journal de fierté (mêmes règles que Passerelle,
// `mobile/src/lib/prideReply.ts`).

/** Même liste que PRIDE_EMOJIS côté serveur (et une image 3D pour chacun ici). */
export const PRIDE_EMOJIS = [
  { emoji: "💛", label: "Un cœur" },
  { emoji: "👏", label: "Bravo" },
  { emoji: "🤩", label: "Waouh" },
  { emoji: "💪", label: "Quel courage" },
  { emoji: "🎉", label: "On fête ça" },
];
export const PRIDE_REPLY_MAX = 300;

/** Ce à quoi on répond : une fierté, ou « j'ai appris… ». */
export type ReplyKind = "proud" | "learned";
export type ReplyDraft = { emoji: string; text: string };

/** Toucher un émoji l'envoie ; toucher celui qui est déjà choisi le retire. */
export const toggleEmoji = (current: ReplyDraft, emoji: string): ReplyDraft => ({ ...current, emoji: current.emoji === emoji ? "" : emoji });

export const repliesFor = (replies: PrideReply[] | undefined, day: string) => {
  const list = (replies ?? []).filter((r) => r.day === day);
  return { mine: list.find((r) => r.mine) ?? null, others: list.filter((r) => !r.mine) };
};

/**
 * La page à montrer sur l'accueil du parent : la dernière envoyée, tant que ce
 * parent n'y a pas répondu (ou ne l'a pas lue, s'il n'y a aucune phrase).
 * `pages` : la semaine la plus récente d'abord.
 */
export function prideToAnswer(pages: (Pride | undefined)[]): Pride | null {
  const last = pages.find((p) => p?.sent);
  if (!last) return null;
  const answered = [...(last.replies ?? []), ...(last.journalReplies ?? [])].some((r) => r.mine);
  const done = last.proud.length || last.learned.length ? answered : last.seen;
  return done ? null : last;
}
