import type { Pride, PrideReply } from "../../api/types";
import { EMOJI_IMAGES } from "../emojiImages";
import { PRIDE_EMOJIS, prideToAnswer, repliesFor, toggleEmoji } from "../prideReply";

const reply = (over: Partial<PrideReply> = {}): PrideReply => ({ id: "1", day: "2026-12-21", name: "Anaïs", emoji: "👏", text: "", mine: true, seen: false, ...over });
const page = (over: Partial<Pride> = {}): Pride => ({
  name: "Jules", week: "2026-12-21", to: "2026-12-27", learned: [], proud: [{ day: "2026-12-21", text: "Mon exposé" }], notions: [], activeDays: 3, minutes: 40,
  badges: [], message: "", sent: true, sharePath: "/f/x", seen: false, replies: [], journalReplies: [], ...over,
});

describe("réponses aux fiertés", () => {
  it("a une image pour chaque émoji proposé", () => {
    for (const { emoji } of PRIDE_EMOJIS) expect(EMOJI_IMAGES[emoji]).toBeDefined();
  });

  it("choisit, change et retire un émoji sans toucher au petit mot", () => {
    expect(toggleEmoji({ emoji: "", text: "Bravo" }, "👏")).toEqual({ emoji: "👏", text: "Bravo" });
    expect(toggleEmoji({ emoji: "👏", text: "Bravo" }, "💛")).toEqual({ emoji: "💛", text: "Bravo" });
    expect(toggleEmoji({ emoji: "👏", text: "Bravo" }, "👏")).toEqual({ emoji: "", text: "Bravo" });
  });

  it("sépare ma réponse de celle de l'autre parent, jour par jour", () => {
    const list = [reply(), reply({ id: "2", name: "Paul", mine: false }), reply({ id: "3", day: "2026-12-22" })];
    expect(repliesFor(list, "2026-12-21")).toMatchObject({ mine: { id: "1" }, others: [{ id: "2" }] });
    expect(repliesFor(undefined, "2026-12-21")).toEqual({ mine: null, others: [] });
  });
});

describe("page à montrer sur l'accueil du parent", () => {
  it("montre la dernière page envoyée, même le lundi d'après", () => {
    const now = page({ week: "2026-12-28", sent: false });
    expect(prideToAnswer([now, page()])?.week).toBe("2026-12-21");
    expect(prideToAnswer([{ ...now, sent: true }, page()])?.week).toBe("2026-12-28");
    expect(prideToAnswer([now, page({ sent: false })])).toBeNull();
    expect(prideToAnswer([undefined, undefined])).toBeNull();
  });

  it("part dès que ce parent a répondu, pas quand c'est l'autre parent", () => {
    expect(prideToAnswer([page({ seen: true })])).not.toBeNull();
    expect(prideToAnswer([page({ replies: [reply({ mine: false })] })])).not.toBeNull();
    expect(prideToAnswer([page({ replies: [reply()] })])).toBeNull();
    expect(prideToAnswer([page({ journalReplies: [reply()] })])).toBeNull();
  });

  it("sans phrase à laquelle répondre, part une fois lue", () => {
    expect(prideToAnswer([page({ proud: [] })])).not.toBeNull();
    expect(prideToAnswer([page({ proud: [], seen: true })])).toBeNull();
  });
});
