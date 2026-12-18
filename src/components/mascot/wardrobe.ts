// The shop's new items (server catalogue: Passerelle, server/src/lib/cervelle/shop.ts,
// same ids). Same coordinates as geometry.ts (viewBox -10 -24 220 214): the
// brain spans x 18–189, y 35–167, eyes at y 104.
//
// layer « behind »: drawn before the brain (capes, wings, rubber ring).
// layer « face »: under the eyes. Default: on top of everything.

import type { Shape } from "./geometry";
import { CAP_BAND, CROWN, HAT_BAND } from "./geometry";

const INK = "#1F1A3D";
const st = { stroke: INK, strokeWidth: 4 };
// Contour du sucre d'orge : un bâton de 11 (x 174,5 → 185,5) et une crosse
// centrée en (190, 104), qui redescend jusqu'à y 118.
const CANE =
  "M 174.5 178 L 174.5 104 A 15.5 15.5 0 0 1 205.5 104 L 205.5 113 A 5.5 5.5 0 0 1 194.5 113 L 194.5 104 A 4.5 4.5 0 0 0 185.5 104 L 185.5 178 A 5.5 5.5 0 0 1 174.5 178 Z";

export type Item = {
  layer?: "behind" | "face";
  shapes: Shape[];
  /** SVG transform that keeps a wide item inside the viewBox (otherwise the edge is cut off). */
  fit?: string;
};

export const WARDROBE: Record<string, Item> = {
  // ── Tête ──
  bandeau: {
    shapes: [
      { kind: "path", d: "M 44 74 C 80 52 128 52 164 74 L 160 88 C 126 68 82 68 48 88 Z", fill: "#E5484D", ...st },
      { kind: "rect", x: 92, y: 60, width: 22, height: 14, rx: 3, fill: "#FFFFFF", ...st },
    ],
  },
  beret: {
    // Un béret souple, penché vers la droite, qui couvre tout le haut de la tête.
    shapes: [
      { kind: "path", d: "M 38 74 C 24 44 62 14 112 14 C 164 14 192 40 176 66 C 168 76 156 72 150 66 C 120 56 70 60 38 74 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 42 72 C 74 58 124 54 154 66", fill: "none", stroke: "#2B2560", strokeWidth: 5 },
      { kind: "path", d: "M 110 16 L 114 4", fill: "none", ...st },
    ],
  },
  paille: {
    shapes: [
      { kind: "ellipse", cx: 103, cy: 66, rx: 90, ry: 15, fill: "#F2CF7A", ...st },
      { kind: "path", d: "M 50 64 C 50 18 156 18 156 64 Z", fill: "#F7DC94", ...st },
      { kind: "path", d: "M 50 53 C 84 61 122 61 156 53 L 156 64 C 122 72 84 72 50 64 Z", fill: "#E5484D", ...st },
    ],
  },
  antennes: {
    shapes: [
      { kind: "path", d: "M 84 48 C 80 30 72 18 64 8", fill: "none", ...st },
      { kind: "path", d: "M 122 48 C 126 30 134 18 142 8", fill: "none", ...st },
      { kind: "circle", cx: 63, cy: 6, r: 9, fill: "#3DD486", ...st },
      { kind: "circle", cx: 143, cy: 6, r: 9, fill: "#3DD486", ...st },
    ],
  },
  viking: {
    shapes: [
      { kind: "path", d: "M 58 60 C 30 52 24 26 30 10 C 40 30 52 38 66 42 Z", fill: "#FFF4D6", ...st },
      { kind: "path", d: "M 148 60 C 176 52 182 26 176 10 C 166 30 154 38 140 42 Z", fill: "#FFF4D6", ...st },
      { kind: "path", d: "M 56 66 C 56 18 150 18 150 66 Z", fill: "#A7ACC9", ...st },
      { kind: "rect", x: 52, y: 58, width: 102, height: 14, rx: 6, fill: "#C98F0E", ...st },
    ],
  },
  diplome: {
    // Droit, agrandi et décalé pour cacher les deux bosses du haut de la tête.
    fit: "translate(106 70) scale(1.5 1.2) translate(-103 -64)",
    shapes: [
      { kind: "path", d: "M 74 50 L 74 66 C 92 74 114 74 132 66 L 132 50 Z", fill: "#2B2560", ...st },
      { kind: "path", d: "M 103 22 L 168 44 L 103 64 L 38 44 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 103 44 L 150 54 L 150 82", fill: "none", stroke: "#FFC23D", strokeWidth: 4 },
      { kind: "circle", cx: 150, cy: 86, r: 6, fill: "#FFC23D", ...st },
    ],
  },
  bonnet_noel: {
    // Un vrai bonnet de Père Noël : enfoncé sur la tête (il cache les deux
    // bosses), le tissu rouge qui se plie et retombe à droite, une bordure de
    // fourrure toute douce et un pompon duveteux au bout.
    shapes: [
      { kind: "path", d: "M 42 68 C 38 30 70 4 108 2 C 142 0 170 16 184 42 C 192 58 194 72 190 86 C 182 74 176 64 166 58 L 164 62 C 136 40 70 42 42 68 Z", fill: "#E5484D", ...st },
      // Le pli où la pointe retombe, et un reflet sur le dessus.
      { kind: "path", d: "M 146 26 C 162 36 172 48 178 66", fill: "none", stroke: "#B8323A", strokeWidth: 3 },
      { kind: "path", d: "M 168 50 C 174 58 180 68 186 80", fill: "none", stroke: "#B8323A", strokeWidth: 2 },
      { kind: "path", d: "M 66 30 C 78 18 94 12 112 11", fill: "none", stroke: "#F7868A", strokeWidth: 3 },
      { kind: "path", d: "M 38 66 Q 40.5 59.4 47.5 59.5 Q 51.2 53.3 58.4 54.2 Q 63.1 48.4 70.4 50.2 Q 75.9 44.9 83.1 47.3 Q 89.3 42.6 96.3 45.8 Q 102.9 41.7 109.7 45.5 Q 116.6 42.1 122.9 46.6 Q 130 43.8 135.6 48.9 Q 142.8 46.9 147.6 52.6 Q 154.7 51.5 158.5 57.6 Q 165.5 57.5 168 64 Q 177 73 170 82 Q 163.1 82.5 160.4 76.1 Q 153.3 77.5 149.2 71.5 Q 142 73.6 136.9 68.1 Q 129.6 71 123.7 65.9 Q 116.5 69.5 109.9 65 Q 103.1 69.1 96.1 65.3 Q 89.6 70 82.3 66.7 Q 76.5 72 69.1 69.4 Q 64.1 75.1 56.8 73.1 Q 52.8 79.2 45.6 78 Q 42.9 84.4 36 84 Q 27 75 38 66 Z", fill: "#FFFFFF", ...st },
      // Les boucles de la fourrure.
      { kind: "path", d: "M 44.6 70.2 q 4 -5 8 0 M 56.7 64.8 q 4 -5 8 0 M 70.1 60.8 q 4 -5 8 0 M 84.4 58.3 q 4 -5 8 0 M 99 57.2 q 4 -5 8 0 M 113.6 57.7 q 4 -5 8 0 M 127.9 59.7 q 4 -5 8 0 M 141.3 63.2 q 4 -5 8 0 M 153.4 68.3 q 4 -5 8 0", fill: "none", stroke: "#E1E5EE", strokeWidth: 1.8 },
      { kind: "path", d: "M 199 92 Q 199.8 96.4 196.9 98.5 Q 195.9 102.8 191.4 102.5 Q 188 105.5 184.6 102.5 Q 180.1 102.8 179.1 98.5 Q 176.2 96.4 177 92 Q 176.2 87.6 179.1 85.5 Q 180.1 81.2 184.6 81.5 Q 188 78.5 191.4 81.5 Q 195.9 81.2 196.9 85.5 Q 199.8 87.6 199 92 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 183 88 q 3 -4 6 0 M 186 95 q 3 -4 6 0", fill: "none", stroke: "#E1E5EE", strokeWidth: 1.8 },
    ],
  },
  citrouille: {
    // Une demi-citrouille creusée, enfilée comme un casque : le dessus avec ses
    // côtes, le bord coupé (chair claire) qui suit la tête et cache les deux
    // bosses, une tige, une vrille et une feuille.
    shapes: [
      { kind: "path", d: "M 30 80 C 24 52 34 32 52 30 C 58 16 74 10 86 14 C 92 4 114 4 120 14 C 132 10 148 16 154 30 C 173 32 184 54 178.5 82 C 140 60 66 60 30 80 Z", fill: "#FF8A2A", ...st },
      { kind: "path", d: "M 52 30 C 46 48 44 62 46 72 M 86 14 C 80 34 80 50 82 64 M 120 14 C 126 34 126 50 124 64 M 154 30 C 160 48 162 62 160 72", fill: "none", stroke: "#D9622B", strokeWidth: 3.5 },
      { kind: "path", d: "M 30 80 C 66 60 140 60 178.5 82 L 178.3 88 C 140 68 66 68 32 88 Z", fill: "#FFD08A", ...st },
      { kind: "path", d: "M 97 12 C 96 2 98 -6 104 -12 L 112 -8 C 106 -2 105 4 107 12 Z", fill: "#6B8E23", ...st },
      { kind: "path", d: "M 110 -2 C 120 -8 128 0 124 6 C 121 10 116 8 118 4", fill: "none", stroke: "#2E7D32", strokeWidth: 3 },
      { kind: "path", d: "M 98 2 C 86 -8 72 -4 70 6 C 80 12 92 10 98 2 Z", fill: "#3DD486", ...st },
      { kind: "path", d: "M 96 3 C 88 2 80 4 74 6", fill: "none", stroke: "#1F9E57", strokeWidth: 2 },
    ],
  },
  lapin: {
    shapes: [
      { kind: "path", d: "M 72 54 C 54 20 56 -16 74 -18 C 92 -16 94 22 90 52 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 116 52 C 112 22 114 -16 132 -18 C 150 -16 152 20 134 54 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 74 44 C 66 22 68 -4 74 -8 C 80 -4 84 20 82 42 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 124 42 C 122 20 126 -4 132 -8 C 138 -4 140 22 132 44 Z", fill: "#FFB3C9" },
    ],
  },
  couronne_diamant: {
    shapes: [
      { kind: "path", d: CROWN, fill: "#DDEBFF", ...st },
      { kind: "path", d: HAT_BAND, fill: "#B9D2F5", ...st },
      { kind: "path", d: "M 98.6 7 L 103 -5 L 107.4 6.8 L 103 17 Z", fill: "#3D8BFD", ...st },
      { kind: "circle", cx: 73, cy: 44, r: 5, fill: "#FF5C8A", ...st },
      { kind: "circle", cx: 103, cy: 38, r: 5, fill: "#3D8BFD", ...st },
      { kind: "circle", cx: 133, cy: 41.4, r: 5, fill: "#3DD486", ...st },
      { kind: "path", d: "M 103 -19 L 103 -27 M 76 -3 L 76 -10 M 130 -4.4 L 130 -11.4", fill: "none", stroke: "#FFFFFF", strokeWidth: 3 },
    ],
  },

  couronne_or: {
    shapes: [
      { kind: "path", d: CROWN, fill: "#FFC23D", ...st },
      { kind: "path", d: HAT_BAND, fill: "#E0A21E", ...st },
      ...[[49.7, 7], [76, -3], [103, -19], [130, -4.4], [156.3, 4.2]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 6, fill: "#FFE58A", ...st })),
      { kind: "circle", cx: 103, cy: 38, r: 5, fill: "#E5484D", ...st },
      { kind: "circle", cx: 73, cy: 44, r: 3.5, fill: "#3D8BFD", ...st },
      { kind: "circle", cx: 133, cy: 41.4, r: 3.5, fill: "#3D8BFD", ...st },
    ],
  },

  explorateur: {
    shapes: [
      { kind: "ellipse", cx: 103, cy: 66, rx: 88, ry: 14, fill: "#B8865A", ...st },
      { kind: "path", d: "M 50 64 C 48 16 158 16 156 64 Z", fill: "#D4A373", ...st },
      { kind: "path", d: "M 50 53 C 84 61 122 61 156 53 L 156 64 C 122 72 84 72 50 64 Z", fill: "#6B4423", ...st },
    ],
  },

  // Chemin d'étoiles (cadeaux du 50e palier)
  casque_astronaute: {
    // Une bulle de verre autour de toute la tête (on voit Cervelle à travers),
    // un reflet, un col en bas et une antenne.
    shapes: [
      { kind: "ellipse", cx: 103.5, cy: 98, rx: 96, ry: 86, fill: "#CFEFFF", fillOpacity: 0.14, stroke: "#8FB3E0", strokeWidth: 5 },
      { kind: "path", d: "M 30 70 C 40 46 60 28 86 20", fill: "none", stroke: "#FFFFFF", strokeWidth: 8 },
      { kind: "path", d: "M 26 92 L 27 82", fill: "none", stroke: "#FFFFFF", strokeWidth: 8 },
      { kind: "path", d: "M 30 152 C 64 174 142 174 176 152 L 178 166 C 142 190 64 190 28 166 Z", fill: "#E3E6EF", ...st },
      { kind: "path", d: "M 148 18 L 160 -8", fill: "none", ...st },
      { kind: "circle", cx: 161, cy: -11, r: 7, fill: "#FF5C8A", ...st },
    ],
  },
  couronne_feuilles: {
    shapes: [
      ...[60, 76, 92, 114, 130, 146].map((x, i) => ({ kind: "ellipse" as const, cx: x, cy: 50 - Math.round(Math.sin(((i + 0.5) / 6) * Math.PI) * 12), rx: 11, ry: 7, fill: i % 2 ? "#3DD486" : "#22A85A", stroke: INK, strokeWidth: 3 })),
      { kind: "circle", cx: 103, cy: 34, r: 7, fill: "#FF5C8A", ...st },
    ],
  },

  // ── Visage ──
  paillettes: {
    layer: "face",
    shapes: [
      { kind: "path", d: "M 58 122 L 61 128 L 67 131 L 61 134 L 58 140 L 55 134 L 49 131 L 55 128 Z", fill: "#FFC23D", ...{ stroke: INK, strokeWidth: 2 } },
      { kind: "path", d: "M 146 122 L 149 128 L 155 131 L 149 134 L 146 140 L 143 134 L 137 131 L 143 128 Z", fill: "#FFC23D", ...{ stroke: INK, strokeWidth: 2 } },
      { kind: "circle", cx: 70, cy: 140, r: 3, fill: "#A98BFF" },
      { kind: "circle", cx: 134, cy: 140, r: 3, fill: "#A98BFF" },
    ],
  },
  moustache: {
    shapes: [{ kind: "path", d: "M 102 124 C 92 116 76 118 70 128 C 80 126 88 130 102 128 C 116 130 124 126 134 128 C 128 118 112 116 102 124 Z", fill: "#5A3A22", ...st }],
  },
  soleil: {
    shapes: [
      { kind: "path", d: "M 60 92 L 100 92 L 98 112 C 96 122 66 122 64 112 Z", fill: "#1F1A3D", ...st },
      { kind: "path", d: "M 106 92 L 146 92 L 142 112 C 140 122 110 122 108 112 Z", fill: "#1F1A3D", ...st },
      { kind: "path", d: "M 100 96 L 106 96", fill: "none", ...st },
      { kind: "path", d: "M 70 98 L 80 98", fill: "none", stroke: "#FFFFFF", strokeWidth: 3 },
      { kind: "path", d: "M 116 98 L 126 98", fill: "none", stroke: "#FFFFFF", strokeWidth: 3 },
    ],
  },
  monocle: {
    shapes: [
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: "#C98F0E", strokeWidth: 5 },
      { kind: "path", d: "M 136 118 C 146 132 150 146 146 160", fill: "none", stroke: "#C98F0E", strokeWidth: 2.5 },
    ],
  },
  chauve_souris: {
    layer: "face",
    shapes: [{ kind: "path", d: "M 102 92 C 90 84 70 82 50 92 C 58 96 60 104 56 112 C 70 108 80 116 84 122 C 92 114 98 112 102 114 C 106 112 112 114 120 122 C 124 116 134 108 148 112 C 144 104 146 96 154 92 C 134 82 114 84 102 92 Z", fill: "#3D3A66", ...st }],
  },

  tuba: {
    shapes: [
      { kind: "path", d: "M 40 102 C 60 92 146 92 166 102", fill: "none", stroke: "#FF8A3D", strokeWidth: 8 },
      { kind: "rect", x: 56, y: 84, width: 94, height: 40, rx: 18, fill: "#8EC5FF", ...st },
      { kind: "rect", x: 64, y: 90, width: 78, height: 28, rx: 13, fill: "#C9E6FF", stroke: "#3D8BFD", strokeWidth: 3 },
      // The snorkel: a thick ink line, then the yellow inside it, with an orange tip.
      { kind: "path", d: "M 150 128 C 168 132 176 124 176 108 L 176 46", fill: "none", stroke: INK, strokeWidth: 14 },
      { kind: "path", d: "M 150 128 C 168 132 176 124 176 108 L 176 46", fill: "none", stroke: "#FFC23D", strokeWidth: 7 },
      { kind: "rect", x: 168, y: 32, width: 16, height: 16, rx: 5, fill: "#FF8A3D", ...st },
    ],
  },

  // ── Cou ──
  foulard: {
    shapes: [
      { kind: "path", d: "M 52 150 C 84 166 122 166 154 150 L 150 164 C 120 176 86 176 56 164 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 94 168 L 103 186 L 112 168 Z", fill: "#3D8BFD", ...st },
    ],
  },
  cravate: {
    shapes: [
      { kind: "path", d: "M 95 156 L 111 156 L 108 166 L 98 166 Z", fill: "#6D3FD9", ...st },
      { kind: "path", d: "M 98 166 L 108 166 L 112 179 L 103 187 L 94 179 Z", fill: "#8B5CF6", ...st },
    ],
  },
  collier: {
    shapes: [
      ...[56, 72, 88, 103, 118, 134, 150].map((x, i) => ({ kind: "circle" as const, cx: x, cy: 158 + Math.round(Math.sin((i / 6) * Math.PI) * 10), r: 9, fill: ["#FF5C8A", "#FFC23D", "#A98BFF", "#FF8A6B", "#3DD486", "#FFC23D", "#FF5C8A"][i], stroke: INK, strokeWidth: 3 })),
    ],
  },
  medaille: {
    shapes: [
      { kind: "path", d: "M 86 150 L 97 170 M 120 150 L 109 170", fill: "none", stroke: "#3D8BFD", strokeWidth: 7 },
      { kind: "circle", cx: 103, cy: 176, r: 11.5, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 103 170 L 105 174 L 109 174 L 106 177 L 107 182 L 103 179 L 99 182 L 100 177 L 97 174 L 101 174 Z", fill: "#FFF1B8" },
    ],
  },
  guirlande: {
    shapes: [
      { kind: "path", d: "M 40 146 C 76 170 130 170 166 146", fill: "none", stroke: "#2E7D32", strokeWidth: 9 },
      ...[52, 76, 103, 130, 154].map((x, i) => ({ kind: "circle" as const, cx: x, cy: [154, 163, 166, 163, 154][i], r: 6, fill: ["#E5484D", "#FFC23D", "#3D8BFD", "#E5484D", "#FFC23D"][i], stroke: INK, strokeWidth: 2.5 })),
    ],
  },

  // ── Tenue (derrière Cervelle) ──
  cape: {
    fit: "translate(103 112) scale(0.97 0.965) translate(-103 -112)",
    layer: "behind",
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 30 160 C 46 170 60 170 70 178 M 176 160 C 160 170 146 170 136 178", fill: "none", stroke: "#B42A2F", strokeWidth: 4 },
    ],
  },
  cape_etoiles: {
    fit: "translate(103 112) scale(0.97 0.965) translate(-103 -112)",
    layer: "behind",
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#2B2560", ...st },
      ...[[24, 168], [62, 176], [120, 180], [168, 172], [196, 178], [92, 166]].map(([x, y]) => ({ kind: "circle" as const, cx: x, cy: y, r: 3, fill: "#FFC23D" })),
    ],
  },
  ailes_papillon: {
    fit: "translate(103 100) scale(0.95) translate(-103 -100)",
    layer: "behind",
    shapes: [
      { kind: "path", d: "M 40 96 C 0 40 -14 80 -4 112 C -14 140 10 168 40 130 Z", fill: "#A98BFF", ...st },
      { kind: "path", d: "M 166 96 C 206 40 220 80 210 112 C 220 140 196 168 166 130 Z", fill: "#A98BFF", ...st },
      { kind: "circle", cx: 10, cy: 92, r: 8, fill: "#FFC23D" },
      { kind: "circle", cx: 196, cy: 92, r: 8, fill: "#FFC23D" },
      { kind: "circle", cx: 14, cy: 132, r: 6, fill: "#FF5C8A" },
      { kind: "circle", cx: 192, cy: 132, r: 6, fill: "#FF5C8A" },
    ],
  },
  ailes_ange: {
    fit: "translate(103 100) scale(0.94) translate(-103 -100)",
    layer: "behind",
    shapes: [
      { kind: "path", d: "M 40 100 C 10 70 -10 60 -8 40 C 2 56 10 58 18 58 C 4 70 6 82 14 88 C 6 98 10 108 20 112 C 14 122 22 132 40 128 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 166 100 C 196 70 216 60 214 40 C 204 56 196 58 188 58 C 202 70 200 82 192 88 C 200 98 196 108 186 112 C 192 122 184 132 166 128 Z", fill: "#FFFFFF", ...st },
      { kind: "ellipse", cx: 103, cy: 20, rx: 36, ry: 8, fill: "none", stroke: "#FFC23D", strokeWidth: 6 },
    ],
  },
  bouee: {
    layer: "behind",
    shapes: [
      // A thick ring: outer edge, then the darker inner side just under the brain.
      { kind: "ellipse", cx: 103, cy: 156, rx: 100, ry: 32, fill: "#FFC23D", ...st },
      { kind: "ellipse", cx: 103, cy: 150, rx: 64, ry: 12, fill: "#E0A21E", ...st },
      { kind: "path", d: "M 27.1 166.3 A 86 22 0 0 1 17.8 159.1", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "path", d: "M 117.9 177.7 A 86 22 0 0 1 88.1 177.7", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "path", d: "M 188.2 159.1 A 86 22 0 0 1 178.9 166.3", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "circle", cx: 182, cy: 124, r: 15, fill: "#FFC23D", ...st },
      { kind: "circle", cx: 186, cy: 119, r: 2.8, fill: INK },
      { kind: "path", d: "M 194 124 L 205 127 L 194 131 Z", fill: "#FF8A3D", ...st },
    ],
  },

  // ── Carte au trésor ──
  chapeau_pirate: {
    // Tricorne enfoncé sur la tête : le bas suit le haut de la tête et
    // déborde un peu de chaque côté.
    shapes: [
      { kind: "path", d: "M 24 80 C 26 50 50 32 74 36 C 84 10 122 10 132 36 C 156 32 180 50 182 78 C 146 60 60 62 24 80 Z", fill: "#2A2440", ...st },
      { kind: "path", d: "M 32 74 C 66 58 140 56 174 72", fill: "none", stroke: "#FFC23D", strokeWidth: 4 },
      { kind: "circle", cx: 103, cy: 38, r: 10, fill: "#FFFFFF", stroke: INK, strokeWidth: 2.5 },
      { kind: "circle", cx: 99.5, cy: 37, r: 2.2, fill: INK },
      { kind: "circle", cx: 106.5, cy: 37, r: 2.2, fill: INK },
      { kind: "path", d: "M 92 52 L 114 43 M 92 43 L 114 52", fill: "none", stroke: "#FFFFFF", strokeWidth: 3 },
    ],
  },
  // ── Calendrier de l'Avent (cases 4, 8, 12, 16, 20, 24) ──
  bois_renne: {
    shapes: [
      { kind: "path", d: "M 78 52 C 72 34 62 20 48 8 M 66 32 C 56 32 46 28 38 20 M 58 20 C 56 12 58 4 62 -4", fill: "none", stroke: INK, strokeWidth: 13 },
      { kind: "path", d: "M 128 52 C 134 34 144 20 158 8 M 140 32 C 150 32 160 28 168 20 M 148 20 C 150 12 148 4 144 -4", fill: "none", stroke: INK, strokeWidth: 13 },
      { kind: "path", d: "M 78 52 C 72 34 62 20 48 8 M 66 32 C 56 32 46 28 38 20 M 58 20 C 56 12 58 4 62 -4", fill: "none", stroke: "#A0652E", strokeWidth: 7 },
      { kind: "path", d: "M 128 52 C 134 34 144 20 158 8 M 140 32 C 150 32 160 28 168 20 M 148 20 C 150 12 148 4 144 -4", fill: "none", stroke: "#A0652E", strokeWidth: 7 },
    ],
  },
  bonnet_lutin: {
    // Enfoncé sur la tête (bande rouge CAP_BAND) ; la pointe part vers la droite.
    shapes: [
      { kind: "path", d: "M 42 66 C 44 30 78 6 118 2 C 152 -2 180 10 196 30 C 176 26 160 30 152 40 C 158 48 162 56 164 64 C 136 42 70 44 42 66 Z", fill: "#1F9E57", ...st },
      { kind: "path", d: CAP_BAND, fill: "#E5484D", ...st },
      ...[[56, 70], [80, 63], [103, 60], [126, 61], [150, 67]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 3, fill: "#FFC23D" })),
      { kind: "circle", cx: 197, cy: 34, r: 10, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 193 38 L 201 38", fill: "none", stroke: INK, strokeWidth: 3 },
    ],
  },
  nez_renne: {
    shapes: [
      { kind: "circle", cx: 102, cy: 120, r: 8, fill: "#E5484D", ...st },
      { kind: "circle", cx: 99.5, cy: 117.5, r: 2.5, fill: "#FFB3B5" },
    ],
  },
  echarpe_noel: {
    // Une écharpe en tricot enroulée sous la tête, nouée sur le côté : deux pans
    // qui pendent, rayés blanc et vert, avec des franges.
    shapes: [
      { kind: "path", d: "M 140 166 L 156 164 L 162 183 L 147 185 Z", fill: "#D23C42", ...st },
      { kind: "path", d: "M 143.2 174.6 L 158.7 172.6 L 159.7 175.8 L 144.3 177.8 Z M 144.9 179.3 L 160.2 177.3 L 160.7 178.8 L 145.5 180.8 Z", fill: "#FFFFFF" },
      { kind: "path", d: "M 148.9 184.8 l 0 3.5 M 152.6 184.2 l 0 3.5 M 156.4 183.8 l 0 3.5 M 160.1 183.2 l 0 3.5", fill: "none", stroke: "#D23C42", strokeWidth: 2.5 },
      { kind: "path", d: "M 46 147 C 82 165 124 165 160 147 C 163 153 162 160 158 166 C 122 184 84 184 48 166 C 44 160 43 153 46 147 Z", fill: "#E5484D", ...st },
      // Les côtes du tricot.
      { kind: "path", d: "M 55.4 153.2 L 57.3 167.2 M 63 155.9 L 64.8 169.9 M 70.8 158.1 L 72.3 172.1 M 78.7 159.8 L 79.9 173.8 M 86.8 161 L 87.6 175 M 94.9 161.8 L 95.3 175.8 M 103 162 L 103 176 M 111.1 161.8 L 110.7 175.8 M 119.2 161 L 118.4 175 M 127.3 159.8 L 126.1 173.8 M 135.2 158.1 L 133.7 172.1 M 143 155.9 L 141.2 169.9 M 150.6 153.2 L 148.7 167.2", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
      { kind: "path", d: "M 124 166 L 141 168 L 137 184 L 120 182 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 122.2 173.2 L 139.2 175.2 L 138.5 177.9 L 121.5 175.9 Z", fill: "#FFFFFF" },
      { kind: "path", d: "M 121.2 177.2 L 138.2 179.2 L 137.9 180.5 L 120.9 178.5 Z", fill: "#1F9E57" },
      { kind: "path", d: "M 122.1 182.2 l 0 3.5 M 126.4 182.8 l 0 3.5 M 130.6 183.2 l 0 3.5 M 134.9 183.8 l 0 3.5", fill: "none", stroke: "#E5484D", strokeWidth: 2.5 },
      // Le nœud.
      { kind: "ellipse", cx: 138, cy: 165, rx: 10, ry: 8, fill: "#E5484D", ...st },
      { kind: "path", d: "M 132 161 C 136 165 136 168 134 171 M 142 159 C 144 163 144 167 142 171", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
    ],
  },
  cape_noel: {
    fit: "translate(103 112) scale(0.93 0.88) translate(-103 -112)",
    layer: "behind",
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#D62F35", ...st },
      { kind: "path", d: "M -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184", fill: "none", stroke: INK, strokeWidth: 16 },
      { kind: "path", d: "M -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184", fill: "none", stroke: "#FFFFFF", strokeWidth: 10 },
      ...[[30, 150], [180, 152], [16, 172], [194, 172]].map(([x, y]) => ({ kind: "circle" as const, cx: x, cy: y, r: 4, fill: "#FFFFFF" })),
    ],
  },
  sucre_orge: {
    // Un sucre d'orge en volume : un bâton blanc à crosse, des rayures rouges en
    // biais qui suivent la courbe, un reflet et un contour fin.
    shapes: [
      { kind: "path", d: CANE, fill: "#FFFFFF", ...st },
      {
        kind: "path",
        d: "M 174.5 174 L 185.5 167 L 185.5 161 L 174.5 168 Z M 174.5 160 L 185.5 153 L 185.5 147 L 174.5 154 Z M 174.5 146 L 185.5 139 L 185.5 133 L 174.5 140 Z M 174.5 132 L 185.5 125 L 185.5 119 L 174.5 126 Z M 174.5 118 L 185.5 111 L 185.5 105 L 174.5 112 Z M 174.7 101.6 A 15.5 15.5 0 0 1 176.7 96 L 186.3 101.4 A 4.5 4.5 0 0 0 185.6 103 Z M 183.2 90.1 A 15.5 15.5 0 0 1 188.9 88.5 L 190 99.5 A 4.5 4.5 0 0 0 188.3 99.8 Z M 197.5 90.4 A 15.5 15.5 0 0 1 202 94.2 L 193.7 101.4 A 4.5 4.5 0 0 0 192.5 100.2 Z M 194.5 110 L 205.5 104 L 205.5 110 L 194.5 116 Z",
        fill: "#E5484D",
      },
      { kind: "path", d: "M 177.5 172 L 177.5 104 A 12.5 12.5 0 0 1 184 93", fill: "none", stroke: "#FFFFFF", strokeWidth: 2 },
      { kind: "path", d: CANE, fill: "none", stroke: "#B4606C", strokeWidth: 1.8 },
    ],
  },

  // ── Dans la main (à droite) ──
  crayon: {
    shapes: [
      { kind: "rect", x: 178, y: 96, width: 14, height: 62, rx: 3, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 178 158 L 185 176 L 192 158 Z", fill: "#F7DC94", ...st },
      { kind: "path", d: "M 183 170 L 185 176 L 187 170 Z", fill: INK },
      { kind: "rect", x: 178, y: 88, width: 14, height: 10, rx: 3, fill: "#FF8FB1", ...st },
      { kind: "path", d: "M 185 98 L 185 156", fill: "none", stroke: "#E0A21E", strokeWidth: 3 },
    ],
  },
  livre: {
    shapes: [
      { kind: "rect", x: 160, y: 120, width: 44, height: 56, rx: 4, fill: "#3D8BFD", ...st },
      { kind: "rect", x: 166, y: 130, width: 30, height: 8, rx: 2, fill: "#FFFFFF" },
      { kind: "path", d: "M 166 176 L 166 120", fill: "none", stroke: "#1F66D1", strokeWidth: 4 },
    ],
  },
  ballon: {
    shapes: [
      { kind: "path", d: "M 186 112 C 184 136 182 150 172 170", fill: "none", stroke: INK, strokeWidth: 2.5 },
      { kind: "ellipse", cx: 188, cy: 84, rx: 18, ry: 22, fill: "#E5484D", ...st },
      { kind: "path", d: "M 184 106 L 192 106 L 188 112 Z", fill: "#E5484D", ...st },
      { kind: "ellipse", cx: 182, cy: 76, rx: 4, ry: 7, fill: "#FFB3B5" },
    ],
  },
  loupe: {
    shapes: [
      { kind: "path", d: "M 186 140 L 200 176", fill: "none", stroke: "#6B4423", strokeWidth: 9 },
      { kind: "circle", cx: 178, cy: 124, r: 20, fill: "#DDF3FF", stroke: INK, strokeWidth: 5 },
    ],
  },
  baguette: {
    fit: "translate(-3 0)",
    shapes: [
      { kind: "path", d: "M 170 176 L 196 110", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 196 92 L 200 102 L 210 104 L 202 110 L 204 120 L 196 114 L 188 120 L 190 110 L 182 104 L 192 102 Z", fill: "#FFC23D", ...st },
    ],
  },
  glace: {
    shapes: [
      { kind: "path", d: "M 174 118 L 186 176 L 198 118 Z", fill: "#E8B26A", ...st },
      { kind: "circle", cx: 186, cy: 106, r: 15, fill: "#FF8FB1", ...st },
      { kind: "circle", cx: 186, cy: 86, r: 12, fill: "#8FE3A8", ...st },
    ],
  },
  trophee: {
    fit: "translate(-6 0)",
    shapes: [
      { kind: "path", d: "M 168 110 L 204 110 C 204 136 194 146 186 146 C 178 146 168 136 168 110 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 168 116 C 156 116 158 132 170 132 M 204 116 C 216 116 214 132 202 132", fill: "none", ...st },
      { kind: "rect", x: 181, y: 146, width: 10, height: 14, rx: 2, fill: "#C98F0E", ...st },
      { kind: "rect", x: 170, y: 160, width: 32, height: 12, rx: 3, fill: "#C98F0E", ...st },
    ],
  },
  appareil: {
    shapes: [
      { kind: "rect", x: 156, y: 128, width: 52, height: 36, rx: 6, fill: "#3D3A66", ...st },
      { kind: "rect", x: 166, y: 120, width: 16, height: 10, rx: 3, fill: "#3D3A66", ...st },
      { kind: "circle", cx: 182, cy: 146, r: 11, fill: "#5AA2FF", stroke: "#FFFFFF", strokeWidth: 3 },
      { kind: "circle", cx: 199, cy: 136, r: 3, fill: "#FFC23D" },
    ],
  },
};

/** Brain colours: fill (or a gradient, top to bottom), folds, cheeks. */
export interface BrainColor {
  fill: string;
  gradient?: string[];
  folds: string;
  cheeks: string;
  /** A few stars on the brain (galaxy). */
  stars?: boolean;
}

export const BRAIN_COLORS: Record<string, BrainColor> = {
  rose: { fill: "#FF8FB1", folds: "#D63D6C", cheeks: "#FF5C8A" },
  bleu: { fill: "#8EC5FF", folds: "#2C6FD0", cheeks: "#5AA2FF" },
  vert: { fill: "#8FE3A8", folds: "#1F9E57", cheeks: "#3DD486" },
  violet: { fill: "#C3A6FF", folds: "#6D3FD9", cheeks: "#A98BFF" },
  orange: { fill: "#FFB27A", folds: "#D9622B", cheeks: "#FF8A6B" },
  dore: { fill: "#FFD866", gradient: ["#FFF1B8", "#FFD45C", "#F2B425"], folds: "#B07A00", cheeks: "#F5A524" },
  arc_en_ciel: { fill: "#FFD866", gradient: ["#FF8FB1", "#FFD866", "#8FE3A8", "#8EC5FF", "#C3A6FF"], folds: "#6D3FD9", cheeks: "#FF5C8A" },
  galaxie: { fill: "#3B2F86", gradient: ["#6D3FD9", "#3B2F86", "#1F2A6B"], folds: "#A98BFF", cheeks: "#FF5C8A", stars: true },
};

export const DECORS = ["classe", "bibliotheque", "plage", "foret", "espace", "neige", "aurore", "ile_tresor", "fond_marin", "montagne", "jungle", "chateau"] as const;
export type DecorId = (typeof DECORS)[number];
