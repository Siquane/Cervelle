import type { Missions } from "../api/types";

// « Le vol de Cervelle » : les règles du mini-jeu, sans dessin (testées). Le
// monde fait 640 unités de haut, quelle que soit la taille de l'écran.

export const WORLD_H = 640;
/** Le dessus du bureau. */
export const GROUND = 572;
export const GATE_W = 74;
/** Rayon de Cervelle pour les chocs : plus petit que le dessin, pour être gentil. */
export const RADIUS = 21;
/** On change de décor tous les 8 passages. */
export const STAGE = 8;
export const WORLD_NAMES = ["Le grand jour", "Le soleil se couche", "La nuit étoilée", "Dans l'espace"];

const GRAVITY = 1250;
const JUMP = -400;
const SPACING = 265;
const STEP = 1 / 120;

export type Gate = {
  id: number;
  /** Position depuis le début de la partie (le décor avance de `scroll`). */
  x: number;
  mid: number;
  gap: number;
  /** Couleur du crayon et premier livre de la pile. */
  look: number;
  passed: boolean;
};

export type Flight = {
  mode: "fly" | "hit";
  y: number;
  v: number;
  /** Où est Cervelle, depuis le bord gauche. */
  x: number;
  width: number;
  scroll: number;
  score: number;
  gates: Gate[];
  /** Temps qui reste à simuler (moins d'un pas). */
  rest: number;
  /** Secondes depuis le choc. */
  sinceHit: number;
  random: () => number;
};

// La difficulté monte à chaque passage pendant 10 niveaux (un niveau : un décor
// de 8 passages), puis reste la même : toujours faisable.
const HARDEST = 10 * STAGE;
export const speedAt = (score: number) => 163 + Math.min(score, HARDEST) * 1.1;
export const gapAt = (score: number) => 205 - Math.min(score, HARDEST) * 0.7;
export const worldAt = (score: number) => Math.floor(score / STAGE) % WORLD_NAMES.length;

function addGate(f: Flight, x: number) {
  const last = f.gates[f.gates.length - 1];
  const gap = gapAt(f.score);
  const wanted = (last?.mid ?? 270) + (f.random() * 2 - 1) * 150;
  const mid = Math.max(70 + gap / 2, Math.min(GROUND - 70 - gap / 2, wanted));
  f.gates.push({ id: (last?.id ?? 0) + 1, x, mid, gap, look: Math.floor(f.random() * 5), passed: false });
}

export function newFlight(width: number, random: () => number = Math.random): Flight {
  const f: Flight = { mode: "fly", y: 260, v: JUMP * 0.8, x: Math.min(width * 0.3, 300), width, scroll: 0, score: 0, gates: [], rest: 0, sinceHit: 0, random };
  addGate(f, f.x + 380);
  while (f.gates[f.gates.length - 1].x < width + SPACING) addGate(f, f.gates[f.gates.length - 1].x + SPACING);
  return f;
}

export function flap(f: Flight) {
  if (f.mode === "fly") f.v = JUMP;
}

/** Le crayon, comme sur le dessin : un corps droit, puis la pointe taillée. */
const PENCIL = { left: 4, right: 70, cone: 74, tipLeft: 33, tipRight: 41 };

/** Distance d'un point à un segment. */
function distance(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const [dx, dy] = [bx - ax, by - ay];
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

/**
 * Cervelle touche-t-elle l'obstacle ? On suit les formes dessinées : à côté de
 * la pointe du crayon, il n'y a rien, donc on passe.
 */
export function touches(g: Gate, x: number, y: number): boolean {
  const px = x - g.x;
  // Les livres : une pile droite.
  const top = g.mid + g.gap / 2;
  const nx = Math.max(0, Math.min(GATE_W, px));
  if (Math.hypot(nx - px, Math.max(top + 2, y) - y) < RADIUS) return true;
  // Le crayon.
  const { left, right, cone, tipLeft, tipRight } = PENCIL;
  const tip = g.mid - g.gap / 2 - 4;
  const shoulder = tip - cone;
  if (y <= shoulder) return px > left - RADIUS && px < right + RADIUS;
  if (y < tip) {
    const k = (y - shoulder) / cone;
    if (px > left + (tipLeft - left) * k && px < right - (right - tipRight) * k) return true;
  }
  return Math.min(distance(px, y, left, shoulder, tipLeft, tip), distance(px, y, right, shoulder, tipRight, tip), distance(px, y, tipLeft, tip, tipRight, tip)) < RADIUS;
}

function step(f: Flight, dt: number) {
  f.v += GRAVITY * dt;
  f.y += f.v * dt;
  if (f.mode === "hit") {
    f.sinceHit += dt;
    f.y = Math.min(GROUND - RADIUS, f.y);
    return;
  }
  f.scroll += speedAt(f.score) * dt;
  if (f.y < RADIUS) {
    f.y = RADIUS;
    f.v = 0;
  }
  const crash = f.y + RADIUS > GROUND || f.gates.some((g) => touches(g, f.x + f.scroll, f.y));
  if (crash) {
    f.mode = "hit";
    f.v = -260;
    return;
  }
  for (const g of f.gates) {
    if (!g.passed && g.x - f.scroll + GATE_W < f.x - RADIUS) {
      g.passed = true;
      f.score++;
    }
  }
  if (f.gates[0].x - f.scroll < -GATE_W - 20) f.gates.shift();
  const last = f.gates[f.gates.length - 1];
  if (last.x - f.scroll < f.width + SPACING) addGate(f, last.x + SPACING);
}

/** Avance de `seconds` (0,1 s au plus : un téléphone qui rame ne fait pas traverser un crayon). */
export function advance(f: Flight, seconds: number) {
  f.rest += Math.min(0.1, Math.max(0, seconds));
  while (f.rest >= STEP) {
    step(f, STEP);
    f.rest -= STEP;
  }
}

/** Le jeu s'ouvre quand toutes les missions du jour sont faites (les petits défis pendant les vacances). */
export const flightOpen = (m: Missions) => m.chestOpened || (m.total > 0 && m.done >= m.total);

export const passages = (n: number) => `${n} passage${n > 1 ? "s" : ""}`;
