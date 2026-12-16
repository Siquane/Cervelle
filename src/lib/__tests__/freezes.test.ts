import { freezeEventText, freezeHint, guardText } from "../freezes";

const f = { count: 1, max: 2, nextIn: 3, guarding: 0, days: [] };

test("comment gagner le prochain gel", () => {
  expect(freezeHint(f)).toBe("Encore 3 jours de révision pour gagner un gel.");
  expect(freezeHint({ ...f, nextIn: 1 })).toBe("Encore 1 jour de révision pour gagner un gel.");
  expect(freezeHint({ ...f, count: 2, nextIn: null })).toBe("Ta réserve de gels est pleine.");
});

test("message quand un gel garde la série", () => {
  expect(guardText(f)).toBeNull();
  expect(guardText(undefined)).toBeNull();
  expect(guardText({ ...f, guarding: 1 })).toBe("Hier, ton gel a gardé ta série. Révise aujourd'hui pour la continuer !");
  expect(guardText({ ...f, guarding: 2 })).toContain("pendant 2 jours");
});

test("après une séance", () => {
  expect(freezeEventText({ used: 0, earned: false })).toBeNull();
  expect(freezeEventText({ used: 1, earned: false })).toBe("Ton gel a gardé ta série.");
  expect(freezeEventText({ used: 0, earned: true })).toBe("Tu as gagné un gel ! Il garde ta série si tu rates un jour.");
});
