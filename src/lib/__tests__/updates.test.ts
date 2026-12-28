import { canReload } from "../updates";

describe("mise à jour automatique", () => {
  it("relance l'appli seulement sur un écran calme", () => {
    for (const p of ["/child", "/child/jouer", "/parent"]) expect(canReload(p, true)).toBe(true);
    for (const p of ["/quiz", "/vol", "/boss", "/fierte", "/revision/new", "/child/photo", "/child/minuteur", "/child/amis"]) expect(canReload(p, true)).toBe(false);
  });

  it("attend la fin du minuteur", () => {
    expect(canReload("/child", false)).toBe(false);
  });
});
