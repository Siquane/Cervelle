import { applyScheme, color } from "../tokens";

// Contraste WCAG 2.2 : texte 4,5:1, icônes 3:1 (règle du projet).
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

describe.each(["light", "dark"] as const)("couleurs de l'accueil, thème %s", (scheme) => {
  beforeAll(() => applyScheme(scheme));

  it("la coche blanche d'une étape faite se voit", () => {
    expect(ratio(color.white, color.greenFill)).toBeGreaterThanOrEqual(3);
  });
  it("la flamme et l'étoile des compteurs se voient sur leur pastille", () => {
    expect(ratio(color.flame, color.card)).toBeGreaterThanOrEqual(3);
    expect(ratio(color.star, color.card)).toBeGreaterThanOrEqual(3);
  });
  it("le texte gris reste lisible sur les fonds pâles", () => {
    for (const bg of [color.bg, color.card, color.skySoft, color.violetSoft, color.sunSoft, color.brandSoft, color.tealSoft, color.chip]) {
      expect(ratio(color.muted, bg)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("les teintes de texte se lisent sur la carte, le fond et leur fond pâle", () => {
    for (const [fg, soft] of [
      [color.brandDark, color.brandSoft],
      [color.tealDark, color.tealSoft],
      [color.skyDark, color.skySoft],
      [color.redDark, color.redSoft],
    ])
      for (const bg of [color.card, color.bg, soft]) expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
  it("le bord d'un champ à remplir se voit", () => {
    expect(ratio(color.trackEdge, color.card)).toBeGreaterThanOrEqual(3);
    expect(ratio(color.trackEdge, color.bg)).toBeGreaterThanOrEqual(3);
  });
  it("les pastilles de l'Avent se lisent", () => {
    expect(ratio(color.white, color.adventNight)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(color.adventText, color.adventNight)).toBeGreaterThanOrEqual(4.5);
  });
  it("la carte « Interro corrigée ? » porte du texte blanc lisible", () => {
    expect(ratio(color.white, color.skyFill)).toBeGreaterThanOrEqual(4.5);
  });
});
