import { de, duration, shortDate, untilLabel } from "../format";

describe("format", () => {
  it("writes durations the French way", () => {
    expect(duration(21 * 60)).toBe("21 min");
    expect(duration(65 * 60)).toBe("1 h 05");
  });
  it("writes short dates", () => {
    expect(shortDate("2026-11-12")).toBe("12 nov.");
  });
});

describe("de", () => {
  it("elides before a vowel, accents included", () => {
    expect(de("Léo")).toBe("de Léo");
    expect(de("Anaïs")).toBe("d'Anaïs");
    expect(de("Élise")).toBe("d'Élise");
    expect(de("emma")).toBe("d'emma");
    expect(de("Hugo")).toBe("de Hugo");
  });
});

describe("untilLabel", () => {
  // Built from local times so the test works in any time zone.
  const at = (y: number, mo: number, d: number, h: number, mi = 0) => new Date(y, mo - 1, d, h, mi);
  it("says when an offer ends", () => {
    const end = at(2026, 12, 14, 8).toISOString();
    expect(untilLabel(end, at(2026, 12, 13, 9))).toBe("demain 8 h");
    expect(untilLabel(end, at(2026, 12, 14, 6))).toBe("aujourd'hui 8 h");
    expect(untilLabel(end, at(2026, 12, 12, 9))).toBe("lundi 8 h");
    expect(untilLabel(at(2026, 12, 14, 20, 30).toISOString(), at(2026, 12, 14, 9))).toBe("ce soir 20 h 30");
  });
});
