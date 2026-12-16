// Gels de série : textes montrés à l'enfant. Le calcul est fait par le serveur
// (Passerelle, server/src/lib/cervelle/game.ts) : 1 gel gagné tous les 7 jours
// de révision, 2 au plus, utilisé tout seul quand un jour est raté.

export interface Freezes {
  /** Gels en réserve. */
  count: number;
  max: number;
  /** Jours de révision encore nécessaires pour gagner le suivant (null : réserve pleine). */
  nextIn: number | null;
  /** Jours ratés qu'un gel garde en ce moment. */
  guarding: number;
  /** Jours qu'un gel a sauvés (« 2026-12-15 »). */
  days: string[];
}

export interface FreezeEvent {
  used: number;
  earned: boolean;
}

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

/** Sous le compteur : comment gagner le prochain gel. */
export function freezeHint(f: Freezes): string {
  if (f.nextIn === null) return "Ta réserve de gels est pleine.";
  return `Encore ${plural(f.nextIn, "jour", "jours")} de révision pour gagner un gel.`;
}

/** À l'accueil, quand un gel garde la série. Null sinon. */
export function guardText(f: Freezes | undefined): string | null {
  if (!f || f.guarding <= 0) return null;
  const when = f.guarding === 1 ? "Hier, ton gel a gardé ta série." : `Tes gels ont gardé ta série pendant ${f.guarding} jours.`;
  return `${when} Révise aujourd'hui pour la continuer !`;
}

/** Après une séance : un gel a servi, ou un gel est gagné. Null s'il ne s'est rien passé. */
export function freezeEventText(e: FreezeEvent | undefined): string | null {
  if (!e) return null;
  const parts: string[] = [];
  if (e.used === 1) parts.push("Ton gel a gardé ta série.");
  else if (e.used > 1) parts.push(`Tes ${e.used} gels ont gardé ta série.`);
  if (e.earned) parts.push("Tu as gagné un gel ! Il garde ta série si tu rates un jour.");
  return parts.length ? parts.join(" ") : null;
}

/** Pour l'espace parent. */
export function freezeParentText(f: Freezes | undefined): string {
  if (!f) return "";
  return plural(f.count, "gel", "gels");
}
