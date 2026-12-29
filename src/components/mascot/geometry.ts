// Shapes of Cervelle, the mascot: a round pink brain with big kawaii eyes.
// One source for the app (react-native-svg) and for the icon/splash
// generator (scripts/make-assets.ts). viewBox: -10 -24 220 214.

export const VIEWBOX = "-10 -24 220 214";

export const BRAIN =
  "M 40 140 C 20 136 18 108 35 98 C 26 77 46 57 66 62 C 70 41 96 35 108 50 C 122 35 151 41 152 62 C 173 59 186 82 174 98 C 189 112 181 139 160 140 C 156 159 132 165 118 154 C 108 167 86 167 78 154 C 62 165 40 159 40 140 Z";

/** Le pli du milieu : enlevé de Cervelle (il gênait entre les yeux), gardé pour la petite pièce. */
export const MID_FOLD = "M 104 53 C 98 66 110 76 103 90";

export const FOLDS = [
  "M 48 102 C 56 93 66 96 63 106",
  "M 156 98 C 148 90 138 94 141 104",
  "M 70 70 C 78 64 86 70 81 78",
  "M 134 68 C 127 63 119 69 124 77",
  "M 52 132 C 58 138 64 136 66 142",
  "M 152 130 C 146 137 140 135 138 141",
];

/** Eye items (glasses, masks) are drawn around y 104: this lifts them to the eyes. */
export const EYE_UP = "translate(0 -4)";
/** Les lunettes : remontées comme les yeux et un peu agrandies (verres autour des yeux). */
export const GLASSES_FIT = "translate(102 100) scale(1.1) translate(-102 -104)";

export const EYES = [
  { cx: 82, cy: 100 },
  { cx: 122, cy: 100 },
];

/** Objets portés sur les yeux : Cervelle a alors des yeux bleu clair (Anaïs), pour bien les voir. */
export const LIGHT_EYES_ITEMS = ["masque", "masque_ski"];
/** Couleurs des yeux clairs : iris, bas plus clair, pupille de chat. */
export type EyePalette = { iris: string; low: string; pupil: string };
export const EYE_PALETTES = {
  bleu: { iris: "#5FBDFA", low: "#A9DFFF", pupil: "#2F6DC0" },
  vert: { iris: "#7ED36A", low: "#C4F0B5", pupil: "#3E8A3A" },
  or: { iris: "#F5C232", low: "#FFE79A", pupil: "#B07A12" },
} satisfies Record<string, EyePalette>;
/** Museaux de chat : yeux de chat avec une pupille en amande (seulement les chats). */
export const CAT_EYES_ITEMS: Record<string, EyePalette> = {
  moustaches_chat_blanc: EYE_PALETTES.bleu,
  moustaches_chat: EYE_PALETTES.vert,
  moustaches_chat_noir: EYE_PALETTES.or,
};

/**
 * One kawaii eye: a single dark oval, a violet glint at the bottom and three
 * white sparkles. `big` (mood « wow ») scales it up a little. Shared by the
 * app and the icon generator.
 */
export function eyeShapes(e: { cx: number; cy: number }, big = false, light = false, cat?: EyePalette): Shape[] {
  const k = big ? 1.15 : 1;
  const x = (d: number) => e.cx + d * k;
  const y = (d: number) => e.cy + d * k;
  // Yeux bleu clair (peau galaxie, masques, chat blanc) ; pupille en amande pour les chats seulement.
  if (cat) return lightEyeShapes(x(0), y(0), k, cat, true);
  if (light) return lightEyeShapes(x(0), y(0), k);
  return [
    { kind: "ellipse", cx: x(0), cy: y(1), rx: 11 * k, ry: 14 * k, fill: INK },
    { kind: "ellipse", cx: x(0), cy: y(7.5), rx: 7 * k, ry: 4.5 * k, fill: "#5B4FD6" },
    { kind: "ellipse", cx: x(2.8), cy: y(-4.5), rx: 4.8 * k, ry: 5.3 * k, fill: "#FFFFFF" },
    { kind: "circle", cx: x(-4.4), cy: y(3.8), r: 2 * k, fill: "#FFFFFF" },
    { kind: "circle", cx: x(4.4), cy: y(6.4), r: 1.2 * k, fill: "#FFFFFF" },
  ];
}

/** Les yeux de chat choisis par Anaïs : ovale bleu ciel cerclé d'encre, bas plus
 * clair, petite étoile ; pour les chats, pupille en amande verticale bleue (« comme quand ils chassent »). */
export function lightEyeShapes(cx: number, cy: number, k = 1, c: EyePalette = EYE_PALETTES.bleu, cat = false): Shape[] {
  const X = (d: number) => (cx + d * k).toFixed(2);
  const Y = (d: number) => (cy + d * k).toFixed(2);
  const star = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const r = (i % 2 ? 1.3 : 3.6) * k;
    return `${(cx + 5.2 * k + r * Math.cos(a)).toFixed(2)} ${(cy - 5 * k + r * Math.sin(a)).toFixed(2)}`;
  });
  return [
    { kind: "ellipse", cx, cy: cy + k, rx: 11.5 * k, ry: 14.5 * k, fill: c.iris, stroke: INK, strokeWidth: 2.4 },
    { kind: "ellipse", cx, cy: cy + 8 * k, rx: 8 * k, ry: 4.8 * k, fill: c.low },
    ...(cat ? [{ kind: "path" as const, d: `M ${X(0)} ${Y(-11)} Q ${X(7.5)} ${Y(1)} ${X(0)} ${Y(13)} Q ${X(-7.5)} ${Y(1)} ${X(0)} ${Y(-11)} Z`, fill: c.pupil }] : []),
    { kind: "path", d: `M ${star.join(" L ")} Z`, fill: "#FFFFFF" },
  ];
}

// Bas des chapeaux et des couronnes : une bande de 14 qui suit la tête, d'un
// bord à l'autre (x 48 → 158). Haut de la bande : TOP, bas : BOTTOM.
export const HAT_TOP = "M 45.4 53 C 73 34 133 30.4 160.6 48";
export const HAT_BAND = `${HAT_TOP} L 160.6 62 C 133 44.4 73 48 45.4 67 Z`;
/** Une couronne : la bande, et 5 pointes qui montent (la plus haute au milieu). */
export const CROWN = "M 45.4 67 C 73 48 133 44.4 160.6 62 L 162.1 47.9 L 156.3 4.2 L 143.1 28.9 L 130 -4.4 L 116.2 20.3 L 103 -19 L 89.8 21 L 76 -3 L 62.9 31 L 49.7 7 L 43.9 53 Z";

// Bas des bonnets et des chapeaux souples : une bande de 16 posée plus bas que
// HAT_BAND, qui couvre les bosses du haut de la tête (y 42 → 62) au lieu d'être
// posée dessus comme un couvercle.
export const CAP_TOP = "M 40 66 C 70 42 136 40 166 64";
export const CAP_BAND = `${CAP_TOP} L 168 80 C 138 56 68 58 38 82 Z`;

/** Accessory drawings, keyed by shop item id. `behindFace` ones go under the eyes. */
type Paint = { fill: string; stroke?: string; strokeWidth?: number; /** Fill seen through (glass). */ fillOpacity?: number };
export type Shape =
  | ({ kind: "path"; d: string } & Paint)
  | ({ kind: "circle"; cx: number; cy: number; r: number } & Paint)
  | ({ kind: "ellipse"; cx: number; cy: number; rx: number; ry: number } & Paint)
  | ({ kind: "rect"; x: number; y: number; width: number; height: number; rx: number } & Paint);

const INK = "#1F1A3D";

export const ACCESSORIES: Record<string, { behindFace?: boolean; fit?: string; shapes: Shape[] }> = {
  casquette: {
    // Casquette en toile : six pans cousus, un bouton sur le dessus, deux
    // petits trous d'aération, une visière surpiquée.
    shapes: [
      { kind: "path", d: "M 50 62 C 46 10 160 6 158 62 C 126 54 82 54 50 62 Z", fill: "#10B5A5", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 104 14 C 100 30 100 44 102 56 M 104 14 C 82 20 70 38 68 58 M 104 14 C 128 20 140 38 142 57", fill: "none", stroke: "#0B8A7E", strokeWidth: 2.5 },
      { kind: "path", d: "M 106 18 C 102 32 102 44 104 55 M 70 56 C 72 40 82 26 100 18", fill: "none", stroke: "#0E9C8F", strokeWidth: 1.2 },
      { kind: "circle", cx: 84, cy: 32, r: 2.2, fill: "#08665C" },
      { kind: "circle", cx: 124, cy: 31, r: 2.2, fill: "#08665C" },
      { kind: "path", d: "M 52 60 C 84 52 124 52 156 60 L 157 54 C 124 46 84 46 51 54 Z", fill: "#0B8A7E" },
      { kind: "path", d: "M 146 50 C 170 40 200 50 204 68 C 186 78 158 68 140 57 Z", fill: "#0B8A7E", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 150 53 C 170 46 194 53 199 66", fill: "none", stroke: "#08665C", strokeWidth: 1.4 },
      { kind: "path", d: "M 147 57 C 166 52 186 57 194 64", fill: "none", stroke: "#08665C", strokeWidth: 1.4 },
      { kind: "path", d: "M 146 60 C 166 70 186 74 201 69", fill: "none", stroke: "#055248", strokeWidth: 2.5 },
      { kind: "circle", cx: 104, cy: 12, r: 6, fill: "#10B5A5", stroke: INK, strokeWidth: 3 },
    ],
  },

  couronne: {
    // D'un bord à l'autre de la tête, le bas arrondi comme la tête. Or ciselé :
    // une rainure au milieu de chaque pointe, une perle au bout, des pierres
    // serties dans la bande.
    shapes: [
      { kind: "path", d: CROWN, fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 52 50 L 50.5 14 M 64 42 L 76 7 M 90 38 L 103 -9 M 116 37 L 130 5 M 142 40 L 155.5 12 M 157 52 L 156 14", fill: "none", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "path", d: HAT_BAND, fill: "#E0A21E", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 47 58 C 74 40 132 36 159 53 M 47 63 C 74 45 132 41 159 58", fill: "none", stroke: "#B07A00", strokeWidth: 1.4 },
      ...[[49.7, 7], [76, -3], [103, -19], [130, -4.4], [156.3, 4.2]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 4, fill: "#FFD866", stroke: INK, strokeWidth: 2 })),
      { kind: "ellipse", cx: 103, cy: 47, rx: 5, ry: 4.2, fill: "#E5484D", stroke: INK, strokeWidth: 2 },
      { kind: "ellipse", cx: 75, cy: 52, rx: 3.6, ry: 3.2, fill: "#3D8BFD", stroke: INK, strokeWidth: 2 },
      { kind: "ellipse", cx: 131, cy: 50, rx: 3.6, ry: 3.2, fill: "#3D8BFD", stroke: INK, strokeWidth: 2 },
    ],
  },
  toque: {
    // Toque de chef (modèle : vraie toque) : un bandeau haut et droit qui
    // cache les deux bosses de la tête (bord droit calé sur la bosse droite),
    // et par-dessus un gros champignon froncé, plus large que le bandeau.
    // Tissu blanc : l'ombre des plis en gris bleuté, un ourlet en bas.
    shapes: [
      { kind: "path", d: "M 66 28 C 93 36 125 36 153 28 L 153 63 C 125 78.6 93 78.6 66 66.6 Z", fill: "#FFFFFF", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 66 60 C 93 72 125 72 153 57", fill: "none", stroke: "#C9CCE0", strokeWidth: 1.6 },
      { kind: "path", d: "M 150 36 C 170 36 182 24 178 6 C 174 -12 144 -22 110 -22 C 76 -22 46 -12 42 6 C 38 24 50 36 70 36 A 7 5 0 0 0 83.3 36 A 7 5 0 0 0 96.7 36 A 7 5 0 0 0 110 36 A 7 5 0 0 0 123.3 36 A 7 5 0 0 0 136.7 36 A 7 5 0 0 0 150 36 Z", fill: "#FFFFFF", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 136.7 38 C 143.4 26 150.0 14 152.7 2 M 123.3 38 C 126.6 26 129.9 14 131.3 2 M 110.0 38 C 110.0 26 110.0 14 110.0 2 M 96.7 38 C 93.4 26 90.1 14 88.7 2 M 83.3 38 C 76.6 26 69.9 14 67.3 2", fill: "none", stroke: "#B9BCD6", strokeWidth: 2.5 },
      { kind: "path", d: "M 152.7 2 C 160 -6 170 -4 176 4 M 67.3 2 C 60 -6 50 -4 44 4", fill: "none", stroke: "#D5D8E8", strokeWidth: 2 },
    ],
  },
  sorcier: {
    shapes: [
      // Bord du chapeau d'abord (l'arrière passe derrière le cône), puis le cône,
      // puis la moitié avant du bord par-dessus le pied du cône. Le bord est posé
      // bas (y 64) et large, pour que le chapeau entoure la tête. La pointe se
      // plie un peu ; un ruban doré avec une boucle et des étoiles.
      { kind: "ellipse", cx: 103, cy: 64, rx: 70, ry: 11, fill: "#6D3FD9", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 46 64 C 70 40 92 14 112 -6 C 116 -12 122 -18 130 -18 C 126 -14 124 -8 124 0 C 136 22 150 44 160 64 Z", fill: "#8B5CF6", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 112 -6 C 116 -2 120 0 124 0", fill: "none", stroke: "#6D3FD9", strokeWidth: 2 },
      { kind: "path", d: "M 104 6 C 98 26 92 44 88 62 M 128 20 C 134 34 140 48 144 62", fill: "none", stroke: "#7A4BE6", strokeWidth: 1.8 },
      { kind: "path", d: "M 54 55 C 84 60 124 60 155 54 L 159 62 C 124 68 84 68 50 62 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 2.5 },
      { kind: "rect", x: 96, y: 54, width: 14, height: 12, rx: 2, fill: "none", stroke: "#B07A00", strokeWidth: 2.5 },
      { kind: "path", d: "M 33 64 A 70 11 0 0 0 173 64 Z", fill: "#6D3FD9" },
      { kind: "path", d: "M 36 66 A 67 9 0 0 0 170 66", fill: "none", stroke: "#5530B8", strokeWidth: 1.6 },
      { kind: "path", d: "M 33 64 A 70 11 0 0 0 173 64", fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 112 14 L 113.8 18.2 L 118.4 18.6 L 114.9 21.6 L 116 26 L 112 23.6 L 108 26 L 109.1 21.6 L 105.6 18.6 L 110.2 18.2 Z", fill: "#FFC23D" },
      { kind: "path", d: "M 96 34 L 97.4 37.3 L 101 37.6 L 98.2 40 L 99.1 43.5 L 96 41.6 L 92.9 43.5 L 93.8 40 L 91 37.6 L 94.6 37.3 Z", fill: "#FFC23D" },
      { kind: "circle", cx: 132, cy: 40, r: 2.4, fill: "#FFC23D" },
      { kind: "circle", cx: 120, cy: 6, r: 1.8, fill: "#FFC23D" },
    ],
  },
  casque: {
    // Casque audio : arceau rembourré, coussinets en mousse, coques bleues.
    shapes: [
      { kind: "path", d: "M 30 106 C 26 22 180 22 176 106", fill: "none", stroke: INK, strokeWidth: 9 },
      { kind: "path", d: "M 30 106 C 26 22 180 22 176 106", fill: "none", stroke: "#4A4670", strokeWidth: 5 },
      { kind: "path", d: "M 62 46 C 86 32 120 32 144 46", fill: "none", stroke: "#2A2150", strokeWidth: 9 },
      { kind: "path", d: "M 70 42 L 70 50 M 86 37 L 86 45 M 103 35 L 103 43 M 120 37 L 120 45 M 136 42 L 136 50", fill: "none", stroke: "#4A4670", strokeWidth: 1.5 },
      { kind: "rect", x: 32, y: 94, width: 10, height: 34, rx: 5, fill: "#3A3170", stroke: INK, strokeWidth: 2.5 },
      { kind: "rect", x: 164, y: 94, width: 10, height: 34, rx: 5, fill: "#3A3170", stroke: INK, strokeWidth: 2.5 },
      { kind: "rect", x: 14, y: 90, width: 22, height: 42, rx: 10, fill: "#3D8BFD", stroke: INK, strokeWidth: 4 },
      { kind: "rect", x: 170, y: 90, width: 22, height: 42, rx: 10, fill: "#3D8BFD", stroke: INK, strokeWidth: 4 },
      { kind: "ellipse", cx: 25, cy: 111, rx: 5, ry: 10, fill: "none", stroke: "#2C6FD0", strokeWidth: 2 },
      { kind: "ellipse", cx: 181, cy: 111, rx: 5, ry: 10, fill: "none", stroke: "#2C6FD0", strokeWidth: 2 },
    ],
  },
  lunettes: {
    fit: GLASSES_FIT,
    // Monture ronde en écaille : une branche de chaque côté, un pont fin,
    // des verres à peine teintés.
    shapes: [
      { kind: "path", d: "M 63 100 L 46 96 M 141 100 L 158 96", fill: "none", stroke: "#7A4A2A", strokeWidth: 3 },
      { kind: "circle", cx: 82, cy: 104, r: 17, fill: "#DDF3FF", fillOpacity: 0.25 },
      { kind: "circle", cx: 122, cy: 104, r: 17, fill: "#DDF3FF", fillOpacity: 0.25 },
      { kind: "circle", cx: 82, cy: 104, r: 19, fill: "none", stroke: "#7A4A2A", strokeWidth: 4.5 },
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: "#7A4A2A", strokeWidth: 4.5 },
      { kind: "circle", cx: 82, cy: 104, r: 19, fill: "none", stroke: "#B07440", strokeWidth: 1.4 },
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: "#B07440", strokeWidth: 1.4 },
      { kind: "path", d: "M 100 100 C 101.5 96 102.5 96 104 100", fill: "none", stroke: "#7A4A2A", strokeWidth: 3.5 },
    ],
  },
  masque: {
    behindFace: true,
    fit: EYE_UP,
    // Masque de héros en tissu : les deux pointes nouées derrière la tête
    // dépassent, un pli au-dessus du nez.
    shapes: [
      { kind: "path", d: "M 152 102 C 162 98 170 92 174 84 C 176 94 172 102 166 106 C 172 110 176 118 174 126 C 168 118 160 112 152 110 Z", fill: "#C93A40", stroke: INK, strokeWidth: 3 },
      { kind: "path", d: "M 50 94 C 72 84 134 84 156 94 L 152 120 C 132 112 74 112 54 120 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 54 98 C 76 90 130 90 152 98", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
      { kind: "path", d: "M 56 115 C 76 108 130 108 150 115", fill: "none", stroke: "#B8323A", strokeWidth: 1.6 },
    ],
  },
  noeud: {
    // Nœud papillon en tissu à pois : deux ailes froncées et un nœud au milieu.
    shapes: [
      { kind: "path", d: "M 101 162 C 92 152 84 147 78 149 C 72 152 72 174 78 177 C 84 179 92 173 101 166 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 105 162 C 114 152 122 147 128 149 C 134 152 134 174 128 177 C 122 179 114 173 105 166 Z", fill: "#E5484D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 96 160 C 88 157 82 158 79 160 M 96 168 C 88 171 82 171 79 170 M 110 160 C 118 157 124 158 127 160 M 110 168 C 118 171 124 171 127 170", fill: "none", stroke: "#B8323A", strokeWidth: 1.8 },
      { kind: "circle", cx: 86, cy: 164, r: 2.2, fill: "#FFE3E4" },
      { kind: "circle", cx: 120, cy: 164, r: 2.2, fill: "#FFE3E4" },
      { kind: "circle", cx: 82, cy: 155, r: 1.7, fill: "#FFE3E4" },
      { kind: "circle", cx: 124, cy: 173, r: 1.7, fill: "#FFE3E4" },
      { kind: "circle", cx: 90, cy: 172, r: 1.7, fill: "#FFE3E4" },
      { kind: "circle", cx: 116, cy: 156, r: 1.7, fill: "#FFE3E4" },
      { kind: "path", d: "M 97 156 C 100 154 106 154 109 156 C 111 161 111 167 109 172 C 106 174 100 174 97 172 C 95 167 95 161 97 156 Z", fill: "#D23C42", stroke: INK, strokeWidth: 3 },
      { kind: "path", d: "M 100.5 158 C 100 162 100 166 100.5 170 M 105.5 158 C 106 162 106 166 105.5 170", fill: "none", stroke: "#A82A30", strokeWidth: 1.4 },
    ],
  },
  echarpe: {
    // Écharpe jaune en tricot : côtes, un pan qui pend avec des rayures et des franges.
    shapes: [
      { kind: "path", d: "M 46 148 C 80 166 126 166 160 148 L 162 162 C 126 180 80 180 44 162 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 56 154 L 55 167 M 66 158 L 65 171 M 76 161 L 75.5 174 M 86 163 L 86 176 M 96 164 L 96 177 M 106 164 L 106 177 M 116 163 L 116.5 176 M 126 161 L 126.5 174 M 136 159 L 137 172 M 146 156 L 147 169 M 154 152 L 155 165", fill: "none", stroke: "#E0A21E", strokeWidth: 1.6 },
      { kind: "path", d: "M 128 164 L 144 162 L 146 186 L 130 188 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 129 171 L 145 169 L 145.3 173 L 129.3 175 Z M 129.6 178 L 145.6 176 L 145.9 180 L 129.9 182 Z", fill: "#FF8A3D" },
      { kind: "path", d: "M 132 188 l 0 4 M 136 187.5 l 0 4 M 140 187 l 0 4 M 144 186.5 l 0 4", fill: "none", stroke: "#E0A21E", strokeWidth: 2.2 },
    ],
  },
};

export const INK_COLOR = INK;
