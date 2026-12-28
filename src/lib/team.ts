import type { BoardRow } from "../api/types";

// But commun de la semaine (à la place du podium) : les minutes de tout le
// monde s'additionnent. Pas de rang : moi d'abord, puis les prénoms par ordre
// alphabétique.

/** Minutes par personne et par semaine : à deux, le but est d'une heure. */
export const TEAM_MINUTES = 30;

export function teamGoal(board: BoardRow[]) {
  const minutes = board.reduce((n, r) => n + r.weekMinutes, 0);
  const goal = Math.max(1, board.length) * TEAM_MINUTES;
  const rows = [...board].sort((a, b) => Number(b.me) - Number(a.me) || a.name.localeCompare(b.name, "fr"));
  return { people: board.length, minutes, goal, reached: minutes >= goal, rows };
}
