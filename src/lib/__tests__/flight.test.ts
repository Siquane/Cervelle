import { touches, advance, flap, flightOpen, gapAt, newFlight, speedAt, worldAt, GROUND, RADIUS, STAGE, type Flight } from "../flight";

const missions = (done: number, total: number, chestOpened = false) => ({ list: [], done, total, chestOpened, chestCoins: 20 });
/** Un hasard qui se répète à l'identique. */
const seeded = (seed: number) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;

/** Joue tout seul : saute quand Cervelle passe sous le milieu du prochain passage. */
function autopilot(f: Flight, seconds: number, fps = 60) {
  for (let i = 0; i < seconds * fps && f.mode === "fly"; i++) {
    const next = f.gates.find((g) => g.x - f.scroll + 74 > f.x - RADIUS);
    if (f.v > -50 && f.y > (next ? next.mid : 260) + 28) flap(f);
    advance(f, 1 / fps);
  }
}

describe("le vol de Cervelle", () => {
  it("s'ouvre quand les missions du jour sont finies", () => {
    expect(flightOpen(missions(0, 3))).toBe(false);
    expect(flightOpen(missions(2, 3))).toBe(false);
    expect(flightOpen(missions(3, 3))).toBe(true);
    // Le coffre ouvert prouve que les missions étaient finies, même si la liste change ensuite.
    expect(flightOpen(missions(2, 3, true))).toBe(true);
    expect(flightOpen(missions(0, 0))).toBe(false);
  });

  it("tombe sur le bureau si on ne touche pas l'écran", () => {
    const f = newFlight(360, seeded(7));
    for (let i = 0; i < 180; i++) advance(f, 1 / 60);
    expect(f.mode).toBe("hit");
    expect(f.score).toBe(0);
    expect(f.y).toBeLessThanOrEqual(GROUND - RADIUS);
  });

  it("chaque passage reste faisable, sur un petit téléphone comme sur une tablette", () => {
    for (const width of [290, 360, 480, 1000]) {
      for (let seed = 1; seed <= 10; seed++) {
        const f = newFlight(width, seeded(seed * 991));
        autopilot(f, 60);
        expect(f.score).toBeGreaterThan(20);
      }
    }
  });

  it("ne cogne que ce qui est dessiné", () => {
    const g = { id: 1, x: 0, mid: 300, gap: 200, look: 0, passed: false };
    // Au milieu du passage : libre. Contre la mine, dans le corps du crayon, dans les livres : choc.
    expect(touches(g, 37, 300)).toBe(false);
    expect(touches(g, 37, 212)).toBe(true);
    expect(touches(g, 37, 60)).toBe(true);
    expect(touches(g, 37, 390)).toBe(true);
    // À côté de la pointe taillée, il n'y a que du ciel.
    expect(touches(g, 0, 200)).toBe(false);
    expect(touches(g, 74, 200)).toBe(false);
    // Avant et après l'obstacle, à toutes les hauteurs.
    for (let y = 30; y < 550; y += 10) {
      expect(touches(g, -22, y)).toBe(false);
      expect(touches(g, 96, y)).toBe(false);
    }
  });

  it("une nouvelle partie a de nouveaux obstacles, même s'ils reprennent les mêmes numéros", () => {
    const [a, b] = [newFlight(360, seeded(1_000_003)), newFlight(360, seeded(2_000_029))];
    expect(b.gates[0].id).toBe(a.gates[0].id);
    expect(b.gates[0]).not.toBe(a.gates[0]);
    expect(b.gates[0].mid).not.toBe(a.gates[0].mid);
  });

  it("ne garde que les obstacles utiles", () => {
    const f = newFlight(360, seeded(3));
    autopilot(f, 40);
    expect(f.gates.length).toBeLessThanOrEqual(5);
    expect(new Set(f.gates.map((g) => g.id)).size).toBe(f.gates.length);
  });

  it("devient plus difficile à chacun des 10 niveaux, puis reste stable", () => {
    for (let level = 1; level <= 10; level++) {
      const [from, to] = [(level - 1) * STAGE, level * STAGE];
      expect(speedAt(to)).toBeGreaterThan(speedAt(from));
      expect(gapAt(to)).toBeLessThan(gapAt(from));
    }
    expect(speedAt(500)).toBe(speedAt(80));
    expect(gapAt(500)).toBe(gapAt(80));
  });

  it("change de décor à chaque niveau", () => {
    expect([0, 7, 8, 16, 24, 32].map(worldAt)).toEqual([0, 0, 1, 2, 3, 0]);
  });
});
