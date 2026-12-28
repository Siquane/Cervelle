import type { BoardRow } from "../../api/types";
import { teamGoal } from "../team";

const row = (name: string, weekMinutes: number, me = false) => ({ id: name, name, weekMinutes, me }) as BoardRow;

describe("but commun de la semaine", () => {
  it("additionne les minutes, 30 par personne", () => {
    expect(teamGoal([row("Léo", 20, true), row("Maël", 25)])).toMatchObject({ people: 2, minutes: 45, goal: 60, reached: false });
    expect(teamGoal([row("Léo", 50, true), row("Maël", 10)]).reached).toBe(true);
  });
  it("ne classe personne : moi d'abord, puis l'ordre alphabétique", () => {
    expect(teamGoal([row("Zoé", 90), row("Maël", 5), row("Léo", 0, true)]).rows.map((r) => r.name)).toEqual(["Léo", "Maël", "Zoé"]);
  });
});
