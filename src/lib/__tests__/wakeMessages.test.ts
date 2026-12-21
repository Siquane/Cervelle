import { WAKE_MESSAGES } from "../wakeMessages";

describe("messages pendant le réveil du serveur", () => {
  it("dit autre chose au bout de 30 secondes", () => {
    expect(WAKE_MESSAGES.map((m) => m.afterMs)).toEqual([4_000, 30_000]);
    expect(WAKE_MESSAGES[1].text).not.toBe(WAKE_MESSAGES[0].text);
  });
});
