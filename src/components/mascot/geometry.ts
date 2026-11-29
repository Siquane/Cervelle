// Shapes of Cervelle, the mascot: a round pink brain with big kawaii eyes.
// One source for the app (react-native-svg) and for the icon/splash
// generator (scripts/make-assets.ts). viewBox: -10 -24 220 214.

export const VIEWBOX = "-10 -24 220 214";

export const BRAIN =
  "M 40 140 C 20 136 18 108 35 98 C 26 77 46 57 66 62 C 70 41 96 35 108 50 C 122 35 151 41 152 62 C 173 59 186 82 174 98 C 189 112 181 139 160 140 C 156 159 132 165 118 154 C 108 167 86 167 78 154 C 62 165 40 159 40 140 Z";

export const FOLDS = [
  "M 104 53 C 98 66 110 76 103 90",
  "M 48 102 C 56 93 66 96 63 106",
  "M 156 98 C 148 90 138 94 141 104",
  "M 70 70 C 78 64 86 70 81 78",
  "M 134 68 C 127 63 119 69 124 77",
  "M 52 132 C 58 138 64 136 66 142",
  "M 152 130 C 146 137 140 135 138 141",
];

export const EYES = [
  { cx: 82, cy: 104 },
  { cx: 122, cy: 104 },
];

/**
 * One kawaii eye: a single dark oval, a violet glint at the bottom and three
 * white sparkles. `big` (mood « wow ») scales it up a little. Shared by the
 * app and the icon generator.
 */
export function eyeShapes(e: { cx: number; cy: number }, big = false): Shape[] {
  const k = big ? 1.15 : 1;
  const x = (d: number) => e.cx + d * k;
  const y = (d: number) => e.cy + d * k;
  return [
    { kind: "ellipse", cx: x(0), cy: y(1), rx: 11 * k, ry: 14 * k, fill: INK },
    { kind: "ellipse", cx: x(0), cy: y(7.5), rx: 7 * k, ry: 4.5 * k, fill: "#5B4FD6" },
    { kind: "ellipse", cx: x(2.8), cy: y(-4.5), rx: 4.8 * k, ry: 5.3 * k, fill: "#FFFFFF" },
    { kind: "circle", cx: x(-4.4), cy: y(3.8), r: 2 * k, fill: "#FFFFFF" },
    { kind: "circle", cx: x(4.4), cy: y(6.4), r: 1.2 * k, fill: "#FFFFFF" },
  ];
}

// Bas des chapeaux et des couronnes : une bande de 14 qui suit la tête, d'un
// bord à l'autre (x 46 → 160). Haut de la bande : TOP, bas : BOTTOM.
export const HAT_TOP = "M 43 55 C 71.8 36 134.2 32.4 163 50";
export const HAT_BAND = `${HAT_TOP} L 163 64 C 134.2 46.4 71.8 50 43 69 Z`;
/** Une couronne : la bande, et 5 pointes qui montent (la plus haute au milieu). */
export const CROWN = "M 43 69 C 71.8 50 134.2 46.4 163 64 L 164.6 49.9 L 158.5 6.2 L 144.8 30.9 L 131.1 -2.4 L 116.7 22.3 L 103 -17 L 89.3 23 L 74.9 -1 L 61.2 33 L 47.5 9 L 41.4 55 Z";

/** Accessory drawings, keyed by shop item id. `behindFace` ones go under the eyes. */
export type Shape =
  | { kind: "path"; d: string; fill: string; stroke?: string; strokeWidth?: number }
  | { kind: "circle"; cx: number; cy: number; r: number; fill: string; stroke?: string; strokeWidth?: number }
  | { kind: "ellipse"; cx: number; cy: number; rx: number; ry: number; fill: string; stroke?: string; strokeWidth?: number }
  | { kind: "rect"; x: number; y: number; width: number; height: number; rx: number; fill: string; stroke?: string; strokeWidth?: number };

const INK = "#1F1A3D";

export const ACCESSORIES: Record<string, { behindFace?: boolean; shapes: Shape[] }> = {
  casquette: {
    shapes: [
      { kind: "path", d: "M 50 62 C 46 10 160 6 158 62 C 126 54 82 54 50 62 Z", fill: "#10B5A5", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 104 18 C 100 30 100 44 102 56", fill: "none", stroke: "#0B8A7E", strokeWidth: 3 },
      { kind: "path", d: "M 146 50 C 170 40 200 50 204 68 C 186 78 158 68 140 57 Z", fill: "#0B8A7E", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 152 56 C 170 54 188 59 196 66", fill: "none", stroke: "#08665C", strokeWidth: 3 },
      { kind: "circle", cx: 104, cy: 12, r: 6, fill: "#FFC23D", stroke: INK, strokeWidth: 3 },
    ],
  },

  couronne: {
    // D'un bord à l'autre de la tête, le bas arrondi comme la tête.
    shapes: [
      { kind: "path", d: CROWN, fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: HAT_BAND, fill: "#E0A21E", stroke: INK, strokeWidth: 4 },
    ],
  },
  toque: {
    // Toque de chef : un haut gonflé en nuage avec des plis, posé derrière un
    // bandeau arrondi.
    shapes: [
      { kind: "path", d: "M 78 56 L 78 46 C 66 42 56 32 62 20 C 64 8 76 2 86 8 C 90 -6 116 -6 120 6 C 132 0 148 10 144 22 C 150 34 140 42 128 46 L 128 56 Z", fill: "#FFFFFF", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 84 24 C 82 32 83 40 86 47 M 103 18 L 103 49 M 122 24 C 124 32 123 40 120 47", fill: "none", stroke: INK, strokeWidth: 3 },
      { kind: "path", d: "M 74 44 C 92 52 114 52 132 44 L 132 62 C 114 72 92 72 74 62 Z", fill: "#FFFFFF", stroke: INK, strokeWidth: 4 },
    ],
  },
  sorcier: {
    shapes: [
      // Bord du chapeau d'abord (l'arrière passe derrière le cône), puis le cône,
      // puis la moitié avant du bord par-dessus le pied du cône.
      { kind: "ellipse", cx: 103, cy: 56, rx: 54, ry: 9, fill: "#6D3FD9", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 66 56 L 116 -18 L 140 56 Z", fill: "#8B5CF6", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 49 56 A 54 9 0 0 0 157 56 Z", fill: "#6D3FD9" },
      { kind: "path", d: "M 49 56 A 54 9 0 0 0 157 56", fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "circle", cx: 112, cy: 22, r: 4, fill: "#FFC23D" },
      { kind: "circle", cx: 98, cy: 40, r: 3, fill: "#FFC23D" },
    ],
  },
  casque: {
    shapes: [
      { kind: "path", d: "M 30 106 C 26 22 180 22 176 106", fill: "none", stroke: INK, strokeWidth: 8 },
      { kind: "rect", x: 16, y: 92, width: 22, height: 38, rx: 9, fill: "#3D8BFD", stroke: INK, strokeWidth: 4 },
      { kind: "rect", x: 168, y: 92, width: 22, height: 38, rx: 9, fill: "#3D8BFD", stroke: INK, strokeWidth: 4 },
    ],
  },
  lunettes: {
    shapes: [
      { kind: "circle", cx: 82, cy: 104, r: 19, fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 101 102 C 102 99 102 99 103 102", fill: "none", stroke: INK, strokeWidth: 4 },
    ],
  },
  masque: {
    behindFace: true,
    shapes: [{ kind: "path", d: "M 50 94 C 72 84 134 84 156 94 L 152 120 C 132 112 74 112 54 120 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 }],
  },
  noeud: {
    shapes: [
      { kind: "path", d: "M 103 163 L 80 150 L 80 176 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 103 163 L 126 150 L 126 176 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 },
      { kind: "circle", cx: 103, cy: 163, r: 6, fill: "#B42A55", stroke: INK, strokeWidth: 3 },
    ],
  },
  echarpe: {
    shapes: [
      { kind: "path", d: "M 46 148 C 80 166 126 166 160 148 L 162 162 C 126 180 80 180 44 162 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
      { kind: "rect", x: 128, y: 162, width: 16, height: 26, rx: 4, fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
    ],
  },
};

export const INK_COLOR = INK;
