import { PixelRatio } from "react-native";
import { fitSize } from "../FitLabel";

jest.mock("../ui", () => ({ T: "T" }));
beforeEach(() => jest.spyOn(PixelRatio, "getFontScale").mockReturnValue(1));

describe("fitSize", () => {
  it("keeps the size when the text fits on 2 lines", () => {
    expect(fitSize("Lire un peu", 100, 15)).toBe(15);
  });
  it("shrinks so « Préparer mon cartable » fits on 2 lines, words whole", () => {
    // 15 px : « Préparer » / « mon cartable » (12 lettres) ne tient pas sur 90 px.
    const size = fitSize("Préparer mon cartable", 90, 15);
    expect(size).toBeLessThan(15);
    expect(size).toBeGreaterThanOrEqual(10.5);
    expect(Math.floor(90 / (size * 0.62))).toBeGreaterThanOrEqual(12);
  });
  it("never goes below 70 %", () => {
    expect(fitSize("Anticonstitutionnellement", 60, 15)).toBe(10.5);
  });
});
