import { DEFAULT_PREFS, planReminders, type RemindersData } from "../reminders";
import { dayLabel, nextDay, postcardLines, shelterText, soonText } from "../holidays";

// Lundi 21 décembre 2026, 10 h : vacances de Noël du 19 décembre au 3 janvier.
const NOW = new Date(2026, 11, 21, 10, 0);
const noel = { name: "Vacances de Noël", start: "2026-12-19", end: "2027-01-03" };
const data: RemindersData = { exams: [], reviewNow: 3, reviewDue: [], holidays: [noel] };

describe("mode vacances : rappels", () => {
  it("se tait pendant les vacances, sauf un mot 2 jours avant la rentrée", () => {
    const plan = planReminders(data, DEFAULT_PREFS, NOW);
    expect(plan.map((r) => r.id)).toEqual(["rentree:2027-01-03"]);
    expect(plan[0].at).toEqual(new Date(2027, 0, 2, 17, 30));
    expect(plan[0].body).toBe("Lundi, c'est la rentrée ! On se remet en route avec 5 minutes ?");
  });

  it("garde le rappel d'une interro prévue juste après la rentrée", () => {
    const exam = { revisionId: "r", title: "Les fractions", subject: "Maths", examDate: "2027-01-05" };
    const ids = planReminders({ ...data, exams: [exam] }, DEFAULT_PREFS, new Date(2026, 11, 31, 10, 0)).map((r) => r.id);
    expect(ids).toContain("j3:r");
    expect(ids).toContain("rentree:2027-01-03");
    expect(ids.filter((id) => id.startsWith("revoir:")).every((id) => id >= "revoir:2027-01-04")).toBe(true);
  });

  it("annonce les vacances le premier jour, en fin de matinée", () => {
    const hiver = { name: "Vacances d'hiver", start: "2027-02-06", end: "2027-02-21" };
    const plan = planReminders({ ...data, reviewNow: 0, holidays: [hiver] }, { ...DEFAULT_PREFS, daily: false }, new Date(2027, 1, 1, 10, 0));
    expect(plan.map((r) => [r.id, r.at])).toEqual([
      ["vacances:2027-02-06", new Date(2027, 1, 6, 10, 0)],
      ["rentree:2027-02-21", new Date(2027, 1, 20, 17, 30)],
    ]);
    expect(plan[0]).toMatchObject({ title: "C'est les vacances !", body: "Viens réviser un peu ou t'amuser avec Cervelle, quand tu veux. Ta série est à l'abri." });
  });

  it("pas de mot de rentrée pour un pont", () => {
    const pont = { name: "Pont de l'Ascension", start: "2027-05-06", end: "2027-05-09" };
    const ids = planReminders({ ...data, holidays: [pont] }, DEFAULT_PREFS, new Date(2027, 4, 1, 10, 0)).map((r) => r.id);
    expect(ids.some((id) => id.startsWith("rentree:"))).toBe(false);
  });
});

describe("mode vacances : textes", () => {
  it("dit les jours simplement", () => {
    expect(dayLabel("2027-01-03")).toBe("dimanche 3 janvier");
    expect(dayLabel("2027-01-01")).toBe("vendredi 1er janvier");
    expect(nextDay("2026-12-31")).toBe("2027-01-01");
  });

  it("parle de la série à l'abri et des vacances qui arrivent", () => {
    expect(shelterText(12)).toBe("Ta série de 12 jours est à l'abri. Si tu travailles, elle grandit quand même.");
    expect(soonText({ name: "Vacances d'hiver", start: "2027-02-06", end: "2027-02-21", inDays: 1 })).toBe("Les vacances commencent demain ! Ta série sera à l'abri.");
  });

  it("la carte postale compte le travail, jamais une note", () => {
    const p = { name: "Vacances de Noël", start: noel.start, end: noel.end, workedDays: 2, learned: 1 };
    expect(postcardLines(p, 12)).toEqual([
      { n: 2, label: "jours où tu as travaillé" },
      { n: 1, label: "notion que tu as apprise" },
      { n: 12, label: "jours de série, toujours là" },
    ]);
    expect(postcardLines({ ...p, workedDays: 0, learned: 0 }, 0)).toEqual([]);
  });
});
