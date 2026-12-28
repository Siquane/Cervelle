import { de, duration, notionsLabel, shortDate, untilLabel, hourLabel } from "../format";

it("writes hours the short way", () => {
  expect(hourLabel("08:00")).toBe("8h");
  expect(hourLabel("16:30")).toBe("16h30");
});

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

describe("notionsLabel", () => {
  it("parle des notions, jamais d'un pourcentage", () => {
    expect(notionsLabel({ mastered: 0, review: 1, new: 2 })).toBe("3 notions à apprendre");
    expect(notionsLabel({ mastered: 0, review: 0, new: 1 })).toBe("1 notion à apprendre");
    expect(notionsLabel({ mastered: 1, review: 1, new: 1 })).toBe("1 notion apprise\u00a0sur\u00a03");
    expect(notionsLabel({ mastered: 2, review: 1, new: 0 })).toBe("2 notions apprises\u00a0sur\u00a03");
    expect(notionsLabel({ mastered: 4, review: 0, new: 0 })).toBe("Tout est appris\u00a0!");
  });
});
