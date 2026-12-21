// The shop's new items (server catalogue: Passerelle, server/src/lib/cervelle/shop.ts,
// same ids). Same coordinates as geometry.ts (viewBox -10 -24 220 214): the
// brain spans x 18–189, y 35–167, eyes at y 104.
//
// layer « behind »: drawn before the brain (capes, wings, rubber ring).
// layer « face »: under the eyes. Default: on top of everything.

import type { Shape } from "./geometry";
import { CROWN, HAT_BAND } from "./geometry";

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
    // Bandeau de sport en éponge : côtes du tissu, une bande blanche au milieu.
    shapes: [
      { kind: "path", d: "M 44 74 C 80 52 128 52 164 74 L 160 88 C 126 68 82 68 48 88 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 48 80 C 82 60 126 60 160 80", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
      { kind: "rect", x: 92, y: 58, width: 22, height: 16, rx: 4, fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 97 66 C 100 62 104 70 109 64", fill: "none", stroke: "#E5484D", strokeWidth: 2.5 },
    ],
  },
  beret: {
    // Un béret en feutre, penché vers la droite, qui couvre tout le haut de la
    // tête : un bord roulé, des plis souples et une petite queue sur le dessus.
    shapes: [
      { kind: "path", d: "M 38 74 C 24 44 62 14 112 14 C 164 14 192 40 176 66 C 168 76 156 72 150 66 C 120 56 70 60 38 74 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 60 34 C 80 26 96 26 110 32 M 136 24 C 156 30 170 42 172 56", fill: "none", stroke: "#2E2B55", strokeWidth: 2 },
      { kind: "path", d: "M 42 72 C 74 58 124 54 154 66", fill: "none", stroke: "#2B2560", strokeWidth: 6 },
      { kind: "path", d: "M 44 68 C 74 55 122 51 152 62", fill: "none", stroke: "#4A4778", strokeWidth: 1.6 },
      { kind: "path", d: "M 110 16 C 110 10 112 6 116 3", fill: "none", stroke: INK, strokeWidth: 4 },
    ],
  },
  paille: {
    // Chapeau de paille tressée : rangs de tresse sur la calotte et le bord,
    // un ruban rouge noué sur le côté.
    shapes: [
      { kind: "ellipse", cx: 103, cy: 66, rx: 90, ry: 15, fill: "#F2CF7A", ...st },
      { kind: "ellipse", cx: 103, cy: 66, rx: 78, ry: 11, fill: "none", stroke: "#D9B25A", strokeWidth: 1.4 },
      { kind: "ellipse", cx: 103, cy: 66, rx: 64, ry: 8, fill: "none", stroke: "#D9B25A", strokeWidth: 1.4 },
      { kind: "path", d: "M 50 64 C 50 18 156 18 156 64 Z", fill: "#F7DC94", ...st },
      { kind: "path", d: "M 58 46 C 86 38 120 38 148 46 M 70 36 C 92 31 114 31 136 36", fill: "none", stroke: "#DDB868", strokeWidth: 1.4 },
      { kind: "path", d: "M 50 53 C 84 61 122 61 156 53 L 156 64 C 122 72 84 72 50 64 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 134 62 L 128 78 L 134 76 L 137 80 L 140 63 Z", fill: "#D23C42", ...st },
      { kind: "ellipse", cx: 138, cy: 60, rx: 5, ry: 5.5, fill: "#D23C42", ...st },
    ],
  },
  antennes: {
    // Antennes à ressort : une petite base sur la tête, des boules qui brillent doucement.
    shapes: [
      { kind: "path", d: "M 84 48 C 80 30 72 18 64 8", fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 122 48 C 126 30 134 18 142 8", fill: "none", stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 80 36 l 6 -2 M 76 28 l 6 -3 M 126 34 l 6 2 M 130 25 l 6 3", fill: "none", stroke: "#2A2150", strokeWidth: 2 },
      { kind: "ellipse", cx: 85, cy: 50, rx: 7, ry: 4, fill: "#3DD486", ...st },
      { kind: "ellipse", cx: 121, cy: 50, rx: 7, ry: 4, fill: "#3DD486", ...st },
      { kind: "circle", cx: 63, cy: 6, r: 12, fill: "#3DD486", fillOpacity: 0.25 },
      { kind: "circle", cx: 143, cy: 6, r: 12, fill: "#3DD486", fillOpacity: 0.25 },
      { kind: "circle", cx: 63, cy: 6, r: 9, fill: "#3DD486", ...st },
      { kind: "circle", cx: 143, cy: 6, r: 9, fill: "#3DD486", ...st },
      { kind: "circle", cx: 63, cy: 6, r: 4, fill: "#8FE3A8" },
      { kind: "circle", cx: 143, cy: 6, r: 4, fill: "#8FE3A8" },
    ],
  },
  viking: {
    // Casque de viking en métal : des rivets, une arête au milieu, une bande en
    // bronze et deux cornes striées.
    shapes: [
      { kind: "path", d: "M 58 60 C 30 52 24 26 30 10 C 40 30 52 38 66 42 Z", fill: "#FFF4D6", ...st },
      { kind: "path", d: "M 148 60 C 176 52 182 26 176 10 C 166 30 154 38 140 42 Z", fill: "#FFF4D6", ...st },
      { kind: "path", d: "M 36 34 C 42 38 48 38 52 36 M 42 46 C 48 48 54 48 58 46 M 170 34 C 164 38 158 38 154 36 M 164 46 C 158 48 152 48 148 46", fill: "none", stroke: "#D9C79E", strokeWidth: 1.8 },
      { kind: "path", d: "M 56 66 C 56 18 150 18 150 66 Z", fill: "#A7ACC9", ...st },
      { kind: "path", d: "M 103 24 L 103 60", fill: "none", stroke: "#8A8FB0", strokeWidth: 5 },
      { kind: "path", d: "M 70 36 C 76 30 84 27 92 26", fill: "none", stroke: "#C4C8DE", strokeWidth: 1.4 },
      ...[[96, 34], [96, 46], [110, 34], [110, 46]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.8, fill: "#6E7396" })),
      { kind: "rect", x: 52, y: 58, width: 102, height: 14, rx: 6, fill: "#C98F0E", ...st },
      ...[62, 78, 94, 112, 128, 144].map((cx) => ({ kind: "circle" as const, cx, cy: 65, r: 2.4, fill: "#8A5F06" })),
    ],
  },
  diplome: {
    // Droit, agrandi et décalé pour cacher les deux bosses du haut de la tête.
    // Feutre : un bouton au milieu, un pompon à franges au bout du cordon.
    fit: "translate(106 70) scale(1.5 1.2) translate(-103 -64)",
    shapes: [
      { kind: "path", d: "M 74 50 L 74 66 C 92 74 114 74 132 66 L 132 50 Z", fill: "#2B2560", ...st },
      { kind: "path", d: "M 76 62 C 92 69 114 69 130 62", fill: "none", stroke: "#3D3A66", strokeWidth: 1.4 },
      { kind: "path", d: "M 103 22 L 168 44 L 103 64 L 38 44 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 46 44 L 103 25.5 L 160 44", fill: "none", stroke: "#4A4778", strokeWidth: 1.2 },
      { kind: "path", d: "M 103 44 L 150 54 L 150 80", fill: "none", stroke: "#FFC23D", strokeWidth: 3 },
      { kind: "ellipse", cx: 103, cy: 44, rx: 5, ry: 3, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 146 80 L 154 80 L 156 92 L 144 92 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 147 83 L 146.5 91 M 150 83 L 150 91 M 153 83 L 153.5 91", fill: "none", stroke: "#C98F0E", strokeWidth: 1 },
      { kind: "rect", x: 145, y: 78, width: 10, height: 4, rx: 1.5, fill: "#E0A21E" },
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
      { kind: "path", d: "M 68 22 C 64 38 63 52 64 66 M 103 10 C 103 30 103 48 103 62 M 138 22 C 142 38 143 52 142 66", fill: "none", stroke: "#F2782A", strokeWidth: 1.6 },
      { kind: "path", d: "M 30 80 C 66 60 140 60 178.5 82 L 178.3 88 C 140 68 66 68 32 88 Z", fill: "#FFD08A", ...st },
      ...[[50, 78], [70, 72], [92, 69], [116, 69], [138, 72], [160, 78]].map(([cx, cy]) => ({ kind: "ellipse" as const, cx, cy, rx: 2, ry: 1.2, fill: "#F2B25C" })),
      { kind: "path", d: "M 97 12 C 96 2 98 -6 104 -12 L 112 -8 C 106 -2 105 4 107 12 Z", fill: "#6B8E23", ...st },
      { kind: "path", d: "M 101 10 C 100 2 102 -4 106 -9", fill: "none", stroke: "#557219", strokeWidth: 1.4 },
      { kind: "path", d: "M 110 -2 C 120 -8 128 0 124 6 C 121 10 116 8 118 4", fill: "none", stroke: "#2E7D32", strokeWidth: 3 },
      { kind: "path", d: "M 98 2 C 86 -8 72 -4 70 6 C 80 12 92 10 98 2 Z", fill: "#3DD486", ...st },
      { kind: "path", d: "M 96 3 C 88 2 80 4 74 6 M 88 3 L 84 -2 M 82 4 L 78 0", fill: "none", stroke: "#1F9E57", strokeWidth: 1.6 },
    ],
  },
  lapin: {
    // Oreilles de lapin en peluche : l'intérieur rose dégradé, un pli sur une
    // oreille, posées sur un serre-tête blanc.
    shapes: [
      { kind: "path", d: "M 72 54 C 54 20 56 -16 74 -18 C 92 -16 94 22 90 52 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 116 52 C 112 22 114 -16 132 -18 C 146 -17 150 4 146 20 L 136 16 C 138 30 138 42 134 54 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 74 44 C 66 22 68 -4 74 -8 C 80 -4 84 20 82 42 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 124 42 C 122 20 126 -4 132 -8 C 137 -5 139 6 138 14 L 133 16 C 134 26 134 36 132 44 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 136 16 L 146 20", fill: "none", stroke: "#D5D8E8", strokeWidth: 2 },
      { kind: "path", d: "M 75 38 C 72 24 72 8 74 0 M 127 36 C 126 22 127 8 130 0", fill: "none", stroke: "#F290AE", strokeWidth: 1.4 },
      { kind: "path", d: "M 60 22 C 58 10 62 -6 68 -12 M 96 18 C 94 6 98 -6 104 -10", fill: "none", stroke: "#E6E8F2", strokeWidth: 1.4 },
      { kind: "path", d: "M 44 70 C 74 46 132 44 164 66 L 162 72 C 132 51 74 53 46 76 Z", fill: "#FFFFFF", ...st },
    ],
  },
  couronne_diamant: {
    // Couronne d'argent sertie : une rainure sur chaque pointe, des diamants
    // taillés à facettes, trois pierres dans la bande.
    shapes: [
      { kind: "path", d: CROWN, fill: "#DDEBFF", ...st },
      { kind: "path", d: "M 52 50 L 50.5 14 M 64 42 L 76 7 M 116 37 L 130 5 M 142 40 L 155.5 12 M 157 52 L 156 14", fill: "none", stroke: "#B9D2F5", strokeWidth: 2 },
      { kind: "path", d: HAT_BAND, fill: "#B9D2F5", ...st },
      { kind: "path", d: "M 47 58 C 74 40 132 36 159 53 M 47 63 C 74 45 132 41 159 58", fill: "none", stroke: "#8FAFD9", strokeWidth: 1.4 },
      { kind: "path", d: "M 98.6 7 L 103 -5 L 107.4 6.8 L 103 17 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 98.6 7 L 107.4 6.8 M 103 -5 L 103 17", fill: "none", stroke: "#2C6FD0", strokeWidth: 1 },
      { kind: "path", d: "M 73 39 L 78 44 L 73 49 L 68 44 Z", fill: "#FF5C8A", ...st },
      { kind: "path", d: "M 103 33 L 108 38 L 103 43 L 98 38 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 133 36.4 L 138 41.4 L 133 46.4 L 128 41.4 Z", fill: "#3DD486", ...st },
      ...[[49.7, 7], [76, -3], [130, -4.4], [156.3, 4.2]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 3.5, fill: "#FFFFFF", stroke: "#B9D2F5", strokeWidth: 1.5 })),
    ],
  },

  couronne_or: {
    // Couronne d'or : rainures ciselées, perles au bout des pointes, rubis et saphirs.
    shapes: [
      { kind: "path", d: CROWN, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 52 50 L 50.5 14 M 64 42 L 76 7 M 90 38 L 103 -9 M 116 37 L 130 5 M 142 40 L 155.5 12 M 157 52 L 156 14", fill: "none", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "path", d: HAT_BAND, fill: "#E0A21E", ...st },
      { kind: "path", d: "M 47 58 C 74 40 132 36 159 53 M 47 63 C 74 45 132 41 159 58", fill: "none", stroke: "#B07A00", strokeWidth: 1.4 },
      ...[[49.7, 7], [76, -3], [103, -19], [130, -4.4], [156.3, 4.2]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 6, fill: "#FFE58A", ...st })),
      { kind: "path", d: "M 103 32 L 108.5 38 L 103 44 L 97.5 38 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 73 40 L 76.5 44 L 73 48 L 69.5 44 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 133 37.4 L 136.5 41.4 L 133 45.4 L 129.5 41.4 Z", fill: "#3D8BFD", ...st },
    ],
  },

  explorateur: {
    // Chapeau d'explorateur en toile : une pince sur le dessus, des coutures
    // sur le bord, un ruban de cuir avec une plume.
    shapes: [
      { kind: "ellipse", cx: 103, cy: 66, rx: 88, ry: 14, fill: "#B8865A", ...st },
      { kind: "ellipse", cx: 103, cy: 66, rx: 80, ry: 11, fill: "none", stroke: "#9A6C42", strokeWidth: 1.4 },
      { kind: "path", d: "M 50 64 C 48 16 158 16 156 64 Z", fill: "#D4A373", ...st },
      { kind: "path", d: "M 84 32 C 94 38 112 38 122 32", fill: "none", stroke: "#B8865A", strokeWidth: 3 },
      { kind: "path", d: "M 50 53 C 84 61 122 61 156 53 L 156 64 C 122 72 84 72 50 64 Z", fill: "#6B4423", ...st },
      { kind: "path", d: "M 136 58 C 144 40 156 30 168 26 C 164 38 152 52 140 60 Z", fill: "#3D8BFD", stroke: INK, strokeWidth: 2.5 },
      { kind: "path", d: "M 138 59 C 148 46 158 36 166 28", fill: "none", stroke: "#1F66D1", strokeWidth: 1.4 },
    ],
  },

  // Chemin d'étoiles (cadeaux du 50e palier)
  casque_astronaute: {
    // Une bulle de verre autour de toute la tête (on voit Cervelle à travers),
    // un anneau de métal à vis, un col rembourré et une antenne.
    shapes: [
      { kind: "ellipse", cx: 103.5, cy: 98, rx: 96, ry: 86, fill: "#CFEFFF", fillOpacity: 0.14, stroke: "#8FB3E0", strokeWidth: 5 },
      { kind: "ellipse", cx: 103.5, cy: 98, rx: 91, ry: 81, fill: "none", stroke: "#BFD6F2", strokeWidth: 1.4 },
      { kind: "path", d: "M 30 152 C 64 174 142 174 176 152 L 178 166 C 142 190 64 190 28 166 Z", fill: "#E3E6EF", ...st },
      { kind: "path", d: "M 30 158 C 64 180 142 180 176 158", fill: "none", stroke: "#B9BED3", strokeWidth: 1.6 },
      ...[[46, 168], [76, 176], [103, 178], [130, 176], [160, 168]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 2, fill: "#8A8FB0" })),
      { kind: "rect", x: 118, y: 168, width: 18, height: 10, rx: 2, fill: "#3D8BFD", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M 148 18 L 160 -8", fill: "none", ...st },
      { kind: "ellipse", cx: 147, cy: 20, rx: 6, ry: 3.5, fill: "#B9BED3", stroke: INK, strokeWidth: 2 },
      { kind: "circle", cx: 161, cy: -11, r: 7, fill: "#FF5C8A", ...st },
    ],
  },
  couronne_feuilles: {
    // Couronne de laurier : des feuilles nervurées sur une branche, une fleur au milieu.
    shapes: [
      { kind: "path", d: "M 50 60 C 70 36 136 36 156 60", fill: "none", stroke: "#6B4423", strokeWidth: 3 },
      ...[60, 76, 92, 114, 130, 146].map((x, i) => ({ kind: "ellipse" as const, cx: x, cy: 50 - Math.round(Math.sin(((i + 0.5) / 6) * Math.PI) * 12), rx: 11, ry: 7, fill: i % 2 ? "#3DD486" : "#22A85A", stroke: INK, strokeWidth: 3 })),
      ...[60, 76, 92, 114, 130, 146].map((x, i) => {
        const y = 50 - Math.round(Math.sin(((i + 0.5) / 6) * Math.PI) * 12);
        return { kind: "path" as const, d: `M ${x - 8} ${y} L ${x + 8} ${y} M ${x - 2} ${y} l -3 -3 M ${x + 3} ${y} l -3 -3 M ${x - 2} ${y} l -3 3 M ${x + 3} ${y} l -3 3`, fill: "none", stroke: i % 2 ? "#1F9E57" : "#17803F", strokeWidth: 1.2 };
      }),
      ...[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return { kind: "circle" as const, cx: +(103 + Math.sin(r) * 6).toFixed(1), cy: +(34 - Math.cos(r) * 6).toFixed(1), r: 4.5, fill: "#FF8FB1", stroke: INK, strokeWidth: 2 };
      }),
      { kind: "circle", cx: 103, cy: 34, r: 3.5, fill: "#FFC23D" },
    ],
  },

  // ── Visage ──
  paillettes: {
    layer: "face",
    // Des étoiles dorées à quatre branches et des points violets sur les joues.
    shapes: [
      { kind: "path", d: "M 58 122 C 59 128 61 130 67 131 C 61 132 59 134 58 140 C 57 134 55 132 49 131 C 55 130 57 128 58 122 Z", fill: "#FFC23D", ...{ stroke: INK, strokeWidth: 2 } },
      { kind: "path", d: "M 146 122 C 147 128 149 130 155 131 C 149 132 147 134 146 140 C 145 134 143 132 137 131 C 143 130 145 128 146 122 Z", fill: "#FFC23D", ...{ stroke: INK, strokeWidth: 2 } },
      { kind: "path", d: "M 70 124 C 70.5 126.5 71.5 127.5 74 128 C 71.5 128.5 70.5 129.5 70 132 C 69.5 129.5 68.5 128.5 66 128 C 68.5 127.5 69.5 126.5 70 124 Z", fill: "#FFD866" },
      { kind: "path", d: "M 134 124 C 134.5 126.5 135.5 127.5 138 128 C 135.5 128.5 134.5 129.5 134 132 C 133.5 129.5 132.5 128.5 130 128 C 132.5 127.5 133.5 126.5 134 124 Z", fill: "#FFD866" },
      { kind: "circle", cx: 70, cy: 140, r: 3, fill: "#A98BFF" },
      { kind: "circle", cx: 134, cy: 140, r: 3, fill: "#A98BFF" },
      { kind: "circle", cx: 52, cy: 141, r: 2, fill: "#FF8FB1" },
      { kind: "circle", cx: 152, cy: 141, r: 2, fill: "#FF8FB1" },
    ],
  },
  moustache: {
    // Une moustache en guidon : des mèches de poils et les pointes recourbées.
    shapes: [
      { kind: "path", d: "M 102 124 C 92 116 78 116 72 124 C 68 128 64 128 62 124 C 62 132 72 134 80 130 C 88 132 96 130 102 128 C 108 130 116 132 124 130 C 132 134 142 132 142 124 C 140 128 136 128 132 124 C 126 116 112 116 102 124 Z", fill: "#5A3A22", ...st },
      { kind: "path", d: "M 98 124 C 92 121 86 121 80 124 M 96 127 C 90 125 84 126 78 128 M 106 124 C 112 121 118 121 124 124 M 108 127 C 114 125 120 126 126 128", fill: "none", stroke: "#3E2716", strokeWidth: 1.4 },
    ],
  },
  soleil: {
    // Lunettes de soleil : des verres fumés en dégradé, une monture et des branches.
    shapes: [
      { kind: "path", d: "M 60 94 L 44 90 M 146 94 L 162 90", fill: "none", stroke: "#1F1A3D", strokeWidth: 3 },
      { kind: "path", d: "M 60 92 L 100 92 L 98 112 C 96 122 66 122 64 112 Z", fill: "#2A2150", ...st },
      { kind: "path", d: "M 106 92 L 146 92 L 142 112 C 140 122 110 122 108 112 Z", fill: "#2A2150", ...st },
      { kind: "path", d: "M 63 104 L 98 104 L 97 112 C 95 120 67 120 65 112 Z", fill: "#5B4FD6", fillOpacity: 0.45 },
      { kind: "path", d: "M 108 104 L 143 104 L 141 112 C 139 120 111 120 109 112 Z", fill: "#5B4FD6", fillOpacity: 0.45 },
      { kind: "path", d: "M 58 92 L 102 92 M 104 92 L 148 92", fill: "none", stroke: "#1F1A3D", strokeWidth: 4 },
      { kind: "path", d: "M 100 96 C 102 94 104 94 106 96", fill: "none", stroke: "#1F1A3D", strokeWidth: 4 },
    ],
  },
  monocle: {
    // Monocle cerclé d'or : une monture ciselée, un verre léger, une chaînette à maillons.
    shapes: [
      { kind: "circle", cx: 122, cy: 104, r: 17, fill: "#DDF3FF", fillOpacity: 0.22 },
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: "#C98F0E", strokeWidth: 5 },
      { kind: "circle", cx: 122, cy: 104, r: 19, fill: "none", stroke: "#FFD866", strokeWidth: 1.4 },
      { kind: "circle", cx: 135.5, cy: 117.5, r: 2.5, fill: "#E0A21E", stroke: INK, strokeWidth: 1.5 },
      ...[[139, 123], [142, 130], [144.5, 137], [146, 144], [146.5, 151], [146, 158]].map(([cx, cy]) => ({ kind: "ellipse" as const, cx, cy, rx: 1.8, ry: 2.6, fill: "none", stroke: "#C98F0E", strokeWidth: 1.4 })),
    ],
  },
  chauve_souris: {
    layer: "face",
    // Masque chauve-souris : des ailes festonnées avec leurs nervures, deux petites oreilles.
    shapes: [
      { kind: "path", d: "M 92 90 L 96 80 L 100 89 Z M 112 90 L 108 80 L 104 89 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 102 92 C 90 84 70 82 50 92 C 58 96 60 104 56 112 C 70 108 80 116 84 122 C 92 114 98 112 102 114 C 106 112 112 114 120 122 C 124 116 134 108 148 112 C 144 104 146 96 154 92 C 134 82 114 84 102 92 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 70 92 C 64 98 60 104 58 110 M 84 92 C 82 102 82 112 84 120 M 136 92 C 142 98 146 104 148 110 M 122 92 C 124 102 124 112 120 120", fill: "none", stroke: "#2B2560", strokeWidth: 1.6 },
    ],
  },

  tuba: {
    // Masque de plongée : une sangle, une jupe en silicone autour d'une vitre,
    // un tuba avec ses anneaux et un embout orange.
    shapes: [
      { kind: "path", d: "M 40 102 C 60 92 146 92 166 102", fill: "none", stroke: "#FF8A3D", strokeWidth: 8 },
      { kind: "path", d: "M 40 102 C 60 92 146 92 166 102", fill: "none", stroke: "#D9622B", strokeWidth: 1.4 },
      { kind: "rect", x: 56, y: 84, width: 94, height: 40, rx: 18, fill: "#8EC5FF", ...st },
      { kind: "rect", x: 64, y: 90, width: 78, height: 28, rx: 13, fill: "#C9E6FF", fillOpacity: 0.55, stroke: "#3D8BFD", strokeWidth: 3 },
      // The snorkel: a thick ink line, then the yellow inside it, with an orange tip.
      { kind: "path", d: "M 150 128 C 168 132 176 124 176 108 L 176 46", fill: "none", stroke: INK, strokeWidth: 14 },
      { kind: "path", d: "M 150 128 C 168 132 176 124 176 108 L 176 46", fill: "none", stroke: "#FFC23D", strokeWidth: 7 },
      { kind: "path", d: "M 172.5 60 L 179.5 60 M 172.5 72 L 179.5 72 M 172.5 84 L 179.5 84 M 172.5 96 L 179.5 96", fill: "none", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "rect", x: 168, y: 32, width: 16, height: 16, rx: 5, fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 171 38 L 181 38", fill: "none", stroke: "#D9622B", strokeWidth: 1.6 },
    ],
  },

  // ── Cou ──
  foulard: {
    // Foulard en coton noué : un motif de petits points, deux pointes qui pendent.
    shapes: [
      { kind: "path", d: "M 52 150 C 84 166 122 166 154 150 L 150 164 C 120 176 86 176 56 164 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 58 156 C 86 168 120 168 148 156", fill: "none", stroke: "#2C6FD0", strokeWidth: 1.4 },
      { kind: "path", d: "M 94 168 L 100 188 L 104 174 Z", fill: "#2C6FD0", ...st },
      { kind: "path", d: "M 112 168 L 108 190 L 102 174 Z", fill: "#3D8BFD", ...st },
      { kind: "ellipse", cx: 103, cy: 170, rx: 7, ry: 5, fill: "#3D8BFD", ...st },
      ...[[66, 162], [80, 167], [126, 167], [140, 162], [72, 156], [134, 156], [108, 181]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.6, fill: "#FFFFFF" })),
    ],
  },
  cravate: {
    // Cravate en soie à rayures en biais, nœud plus foncé, un pli au milieu.
    shapes: [
      { kind: "path", d: "M 95 156 L 111 156 L 108 166 L 98 166 Z", fill: "#6D3FD9", ...st },
      { kind: "path", d: "M 98 166 L 108 166 L 112 179 L 103 187 L 94 179 Z", fill: "#8B5CF6", ...st },
      { kind: "path", d: "M 96 172 L 109.5 168.5 L 110.4 171.5 L 95 175.6 Z M 94.8 178 L 111.3 173.8 L 112 177 L 96.5 181 Z", fill: "#6D3FD9" },
      { kind: "path", d: "M 103 167 L 103 185", fill: "none", stroke: "#7A4BE6", strokeWidth: 1.2 },
      { kind: "path", d: "M 98 160 L 108 160", fill: "none", stroke: "#5530B8", strokeWidth: 1.4 },
    ],
  },
  collier: {
    // Collier de fleurs : des fleurs à cinq pétales avec un cœur doré.
    shapes: [
      { kind: "path", d: "M 52 152 C 76 176 130 176 154 152", fill: "none", stroke: "#1F9E57", strokeWidth: 3 },
      ...[56, 72, 88, 103, 118, 134, 150].flatMap((x, i) => {
        const y = 158 + Math.round(Math.sin((i / 6) * Math.PI) * 10);
        const c = ["#FF5C8A", "#FFC23D", "#A98BFF", "#FF8A6B", "#3DD486", "#FFC23D", "#FF5C8A"][i];
        return [
          ...[0, 72, 144, 216, 288].map((a) => {
            const r = ((a + i * 20) * Math.PI) / 180;
            return { kind: "circle" as const, cx: +(x + Math.sin(r) * 5).toFixed(1), cy: +(y - Math.cos(r) * 5).toFixed(1), r: 4.6, fill: c, stroke: INK, strokeWidth: 2 };
          }),
          { kind: "circle" as const, cx: x, cy: y, r: 3, fill: i === 1 || i === 5 ? "#FF8A3D" : "#FFD866" },
        ];
      }),
    ],
  },
  medaille: {
    // Médaille d'or : un ruban rayé, un anneau, une bordure crantée et une étoile en relief.
    shapes: [
      { kind: "path", d: "M 82 150 L 91 150 L 101 168 L 96 172 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 124 150 L 115 150 L 105 168 L 110 172 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 86.5 150 L 98.5 170 M 119.5 150 L 107.5 170", fill: "none", stroke: "#FFFFFF", strokeWidth: 2 },
      { kind: "circle", cx: 103, cy: 166, r: 3, fill: "none", stroke: "#C98F0E", strokeWidth: 2 },
      { kind: "circle", cx: 103, cy: 177, r: 12, fill: "#FFC23D", ...st },
      { kind: "circle", cx: 103, cy: 177, r: 8.5, fill: "none", stroke: "#E0A21E", strokeWidth: 1.6 },
      { kind: "path", d: "M 103 171 L 105 175 L 109 175 L 106 178 L 107 183 L 103 180 L 99 183 L 100 178 L 97 175 L 101 175 Z", fill: "#E0A21E" },
    ],
  },
  guirlande: {
    // Guirlande de sapin : des aiguilles sur une branche, des boules avec leur attache.
    shapes: [
      { kind: "path", d: "M 40 146 C 76 170 130 170 166 146", fill: "none", stroke: "#2E7D32", strokeWidth: 9 },
      { kind: "path", d: "M 46 150 l -4 6 M 54 155 l -2 7 M 64 159 l -2 7 M 74 162 l -1 7 M 86 164 l 0 7 M 120 164 l 0 7 M 132 162 l 1 7 M 142 159 l 2 7 M 152 155 l 2 7 M 160 150 l 4 6 M 50 148 l -5 -4 M 60 153 l -4 -5 M 72 157 l -3 -5 M 96 160 l -1 -6 M 110 160 l 1 -6 M 134 157 l 3 -5 M 146 153 l 4 -5 M 156 148 l 5 -4", fill: "none", stroke: "#1F6E2A", strokeWidth: 2 },
      ...[52, 76, 103, 130, 154].flatMap((x, i) => {
        const y = [154, 163, 166, 163, 154][i];
        return [
          { kind: "rect" as const, x: x - 2.5, y: y - 9, width: 5, height: 4, rx: 1, fill: "#C9CCE0" },
          { kind: "circle" as const, cx: x, cy: y, r: 6, fill: ["#E5484D", "#FFC23D", "#3D8BFD", "#E5484D", "#FFC23D"][i], stroke: INK, strokeWidth: 2.5 },
        ];
      }),
    ],
  },

  // ── Tenue (derrière Cervelle) ──
  cape: {
    fit: "translate(103 112) scale(0.97 0.965) translate(-103 -112)",
    layer: "behind",
    // Cape de héros en tissu : des plis qui tombent, un ourlet, une doublure plus foncée sur les côtés.
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 44 112 C 30 132 18 156 8 178 C 20 182 28 176 36 178 C 34 156 38 134 44 112 Z M 162 112 C 176 132 188 156 198 178 C 186 182 178 176 170 178 C 172 156 168 134 162 112 Z", fill: "#B42A2F" },
      { kind: "path", d: "M 30 160 C 46 170 60 170 70 178 M 176 160 C 160 170 146 170 136 178", fill: "none", stroke: "#B42A2F", strokeWidth: 3 },
      { kind: "path", d: "M 50 140 C 48 156 48 172 50 186 M 156 140 C 158 156 158 172 156 186", fill: "none", stroke: "#C93A40", strokeWidth: 2 },
      { kind: "path", d: "M 0 180 C 18 187 34 176 50 183 C 70 191 86 179 103 185 C 120 179 136 191 156 183 C 172 176 188 187 206 180", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
    ],
  },
  cape_etoiles: {
    fit: "translate(103 112) scale(0.97 0.965) translate(-103 -112)",
    layer: "behind",
    // Cape de nuit en velours : des plis, des étoiles dorées à cinq branches et de petits points.
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#2B2560", ...st },
      { kind: "path", d: "M 44 112 C 30 132 18 156 8 178 C 20 182 28 176 36 178 C 34 156 38 134 44 112 Z M 162 112 C 176 132 188 156 198 178 C 186 182 178 176 170 178 C 172 156 168 134 162 112 Z", fill: "#1F1A4A" },
      { kind: "path", d: "M 50 140 C 48 156 48 172 50 186 M 156 140 C 158 156 158 172 156 186", fill: "none", stroke: "#3A3378", strokeWidth: 2 },
      ...[[24, 168, 4.5], [62, 176, 3.5], [120, 180, 3.5], [168, 172, 4.5], [196, 178, 3], [92, 166, 3]].map(([x, y, r]) => ({
        kind: "path" as const,
        d: `M ${x} ${y - r} L ${(x + r * 0.29).toFixed(1)} ${(y - r * 0.4).toFixed(1)} L ${(x + r * 0.95).toFixed(1)} ${(y - r * 0.31).toFixed(1)} L ${(x + r * 0.47).toFixed(1)} ${(y + r * 0.15).toFixed(1)} L ${(x + r * 0.59).toFixed(1)} ${(y + r * 0.81).toFixed(1)} L ${x} ${(y + r * 0.5).toFixed(1)} L ${(x - r * 0.59).toFixed(1)} ${(y + r * 0.81).toFixed(1)} L ${(x - r * 0.47).toFixed(1)} ${(y + r * 0.15).toFixed(1)} L ${(x - r * 0.95).toFixed(1)} ${(y - r * 0.31).toFixed(1)} L ${(x - r * 0.29).toFixed(1)} ${(y - r * 0.4).toFixed(1)} Z`,
        fill: "#FFC23D",
      })),
      ...[[40, 176], [80, 182], [140, 184], [182, 182], [14, 182], [108, 172]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.3, fill: "#FFE58A" })),
    ],
  },
  ailes_papillon: {
    fit: "translate(103 100) scale(0.95) translate(-103 -100)",
    layer: "behind",
    // Ailes de papillon : un bord plus foncé, des nervures et des taches rondes cerclées.
    shapes: [
      { kind: "path", d: "M 40 96 C 0 40 -14 80 -4 112 C -14 140 10 168 40 130 Z", fill: "#A98BFF", ...st },
      { kind: "path", d: "M 166 96 C 206 40 220 80 210 112 C 220 140 196 168 166 130 Z", fill: "#A98BFF", ...st },
      { kind: "path", d: "M 36 92 C 6 50 -6 78 0 110 C -8 136 12 158 36 128", fill: "none", stroke: "#6D3FD9", strokeWidth: 3 },
      { kind: "path", d: "M 170 92 C 200 50 212 78 206 110 C 214 136 194 158 170 128", fill: "none", stroke: "#6D3FD9", strokeWidth: 3 },
      { kind: "path", d: "M 40 110 L 6 78 M 40 112 L -2 112 M 40 116 L 8 146 M 166 110 L 200 78 M 166 112 L 208 112 M 166 116 L 198 146", fill: "none", stroke: "#8B6BE6", strokeWidth: 1.4 },
      { kind: "circle", cx: 10, cy: 92, r: 8, fill: "#FFC23D", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "circle", cx: 196, cy: 92, r: 8, fill: "#FFC23D", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "circle", cx: 10, cy: 92, r: 3, fill: "#FF8A3D" },
      { kind: "circle", cx: 196, cy: 92, r: 3, fill: "#FF8A3D" },
      { kind: "circle", cx: 14, cy: 132, r: 6, fill: "#FF5C8A", stroke: "#D63D6C", strokeWidth: 1.6 },
      { kind: "circle", cx: 192, cy: 132, r: 6, fill: "#FF5C8A", stroke: "#D63D6C", strokeWidth: 1.6 },
    ],
  },
  ailes_ange: {
    fit: "translate(103 100) scale(0.94) translate(-103 -100)",
    layer: "behind",
    // Ailes d'ange en plumes : des rangées de plumes, une auréole dorée.
    shapes: [
      { kind: "path", d: "M 40 100 C 10 70 -10 60 -8 40 C 2 56 10 58 18 58 C 4 70 6 82 14 88 C 6 98 10 108 20 112 C 14 122 22 132 40 128 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 166 100 C 196 70 216 60 214 40 C 204 56 196 58 188 58 C 202 70 200 82 192 88 C 200 98 196 108 186 112 C 192 122 184 132 166 128 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 38 96 C 26 84 14 74 6 62 M 38 106 C 28 98 20 92 16 86 M 38 118 C 30 114 24 112 20 110 M 168 96 C 180 84 192 74 200 62 M 168 106 C 178 98 186 92 190 86 M 168 118 C 176 114 182 112 186 110", fill: "none", stroke: "#D5D8E8", strokeWidth: 1.8 },
      { kind: "ellipse", cx: 103, cy: 20, rx: 36, ry: 8, fill: "none", stroke: "#E0A21E", strokeWidth: 7 },
      { kind: "ellipse", cx: 103, cy: 20, rx: 36, ry: 8, fill: "none", stroke: "#FFC23D", strokeWidth: 4 },
    ],
  },
  bouee: {
    layer: "behind",
    // Bouée canard : un anneau gonflé à quartiers roses, une valve, et un canard
    // avec son aile et son bec.
    shapes: [
      // A thick ring: outer edge, then the darker inner side just under the brain.
      { kind: "ellipse", cx: 103, cy: 156, rx: 100, ry: 32, fill: "#FFC23D", ...st },
      { kind: "ellipse", cx: 103, cy: 150, rx: 64, ry: 12, fill: "#E0A21E", ...st },
      { kind: "path", d: "M 27.1 166.3 A 86 22 0 0 1 17.8 159.1", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "path", d: "M 117.9 177.7 A 86 22 0 0 1 88.1 177.7", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "path", d: "M 188.2 159.1 A 86 22 0 0 1 178.9 166.3", fill: "none", stroke: "#FF5C8A", strokeWidth: 20 },
      { kind: "path", d: "M 12 168 C 40 186 166 186 194 168", fill: "none", stroke: "#E0A21E", strokeWidth: 2 },
      { kind: "circle", cx: 182, cy: 124, r: 15, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 170 130 C 174 138 184 140 190 134 C 184 134 178 132 174 126", fill: "#E0A21E" },
      { kind: "circle", cx: 186, cy: 119, r: 2.8, fill: INK },
      { kind: "path", d: "M 194 122 C 200 122 205 124 205 127 C 205 130 200 131 194 131 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 195 127 L 204 127", fill: "none", stroke: "#D9622B", strokeWidth: 1.2 },
      { kind: "path", d: "M 180 110 C 180 106 184 105 186 108", fill: "none", stroke: "#E0A21E", strokeWidth: 2 },
    ],
  },

  // ── Carte au trésor ──
  chapeau_pirate: {
    // Tricorne enfoncé sur la tête : le bas suit le haut de la tête et
    // déborde un peu de chaque côté. Feutre noir, galon doré, tête de mort.
    shapes: [
      { kind: "path", d: "M 24 80 C 26 50 50 32 74 36 C 84 10 122 10 132 36 C 156 32 180 50 182 78 C 146 60 60 62 24 80 Z", fill: "#2A2440", ...st },
      { kind: "path", d: "M 74 36 C 78 46 80 56 80 64 M 132 36 C 128 46 126 56 126 64", fill: "none", stroke: "#1A1530", strokeWidth: 2.5 },
      { kind: "path", d: "M 30 72 C 66 56 140 54 176 70 L 177 75 C 140 59 66 61 29 77 Z", fill: "#FFC23D" },
      { kind: "path", d: "M 82 22 C 94 16 112 16 124 22", fill: "none", stroke: "#3A3358", strokeWidth: 1.6 },
      { kind: "path", d: "M 95 34 C 95 27 99 26 103 26 C 107 26 111 27 111 34 C 111 38 109 40 107 41 L 107 44 L 99 44 L 99 41 C 97 40 95 38 95 34 Z", fill: "#FFFFFF", stroke: INK, strokeWidth: 2 },
      { kind: "circle", cx: 99.6, cy: 34, r: 2.2, fill: INK },
      { kind: "circle", cx: 106.4, cy: 34, r: 2.2, fill: INK },
      { kind: "path", d: "M 101 44 L 101 42 M 103 44 L 103 42 M 105 44 L 105 42", fill: "none", stroke: INK, strokeWidth: 1 },
      { kind: "path", d: "M 90 50 L 116 43 M 90 43 L 116 50", fill: "none", stroke: "#FFFFFF", strokeWidth: 3 },
    ],
  },
  // ── Calendrier de l'Avent (cases 4, 8, 12, 16, 20, 24) ──
  bois_renne: {
    // Bois de renne en velours : des branches qui s'affinent, des stries plus foncées.
    shapes: [
      { kind: "path", d: "M 78 52 C 72 34 62 20 48 8 M 66 32 C 56 32 46 28 38 20 M 58 20 C 56 12 58 4 62 -4", fill: "none", stroke: INK, strokeWidth: 13 },
      { kind: "path", d: "M 128 52 C 134 34 144 20 158 8 M 140 32 C 150 32 160 28 168 20 M 148 20 C 150 12 148 4 144 -4", fill: "none", stroke: INK, strokeWidth: 13 },
      { kind: "path", d: "M 78 52 C 72 34 62 20 48 8 M 66 32 C 56 32 46 28 38 20 M 58 20 C 56 12 58 4 62 -4", fill: "none", stroke: "#A0652E", strokeWidth: 7 },
      { kind: "path", d: "M 128 52 C 134 34 144 20 158 8 M 140 32 C 150 32 160 28 168 20 M 148 20 C 150 12 148 4 144 -4", fill: "none", stroke: "#A0652E", strokeWidth: 7 },
      { kind: "path", d: "M 76 48 C 71 34 63 23 52 13 M 130 48 C 135 34 143 23 154 13", fill: "none", stroke: "#7A4A1E", strokeWidth: 2 },
      { kind: "path", d: "M 74 42 l 4 -2 M 70 34 l 4 -2 M 65 27 l 4 -3 M 132 42 l -4 -2 M 136 34 l -4 -2 M 141 27 l -4 -3", fill: "none", stroke: "#C98A4E", strokeWidth: 1.4 },
      { kind: "ellipse", cx: 80, cy: 54, rx: 8, ry: 4, fill: "#7A4A1E", ...st },
      { kind: "ellipse", cx: 126, cy: 54, rx: 8, ry: 4, fill: "#7A4A1E", ...st },
    ],
  },
  bonnet_lutin: {
    // Bonnet de lutin en feutre : la pointe qui se plie, une bordure rouge
    // découpée en pointes avec des grelots, un grelot doré au bout.
    shapes: [
      { kind: "path", d: "M 42 66 C 44 30 78 6 118 2 C 152 -2 180 10 196 30 C 176 26 160 30 152 40 C 158 48 162 56 164 64 C 136 42 70 44 42 66 Z", fill: "#1F9E57", ...st },
      { kind: "path", d: "M 152 40 C 146 30 134 22 120 18 M 70 30 C 82 18 98 12 114 10", fill: "none", stroke: "#17803F", strokeWidth: 2 },
      { kind: "path", d: "M 160 18 C 172 20 184 24 192 30", fill: "none", stroke: "#17803F", strokeWidth: 1.6 },
      { kind: "path", d: "M 40 66 C 70 42 136 40 166 64 L 168 80 L 158 74 L 150 84 L 140 70 L 128 80 L 118 68 L 104 78 L 92 68 L 80 80 L 68 72 L 56 84 L 50 76 L 38 82 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 42 70 C 72 48 134 46 164 68", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
      ...[[56, 84], [80, 80], [104, 78], [128, 80], [150, 84]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy: cy + 2, r: 3.2, fill: "#FFC23D", stroke: INK, strokeWidth: 1.5 })),
      { kind: "circle", cx: 197, cy: 34, r: 10, fill: "#FFC23D", ...st },
      { kind: "path", d: "M 188 32 C 192 34 202 34 206 32", fill: "none", stroke: "#E0A21E", strokeWidth: 1.6 },
      { kind: "path", d: "M 197 38 L 197 43", fill: "none", stroke: INK, strokeWidth: 2.5 },
      { kind: "circle", cx: 197, cy: 37, r: 2, fill: INK },
    ],
  },
  nez_renne: {
    // Un nez rouge tout rond, avec une ombre dessous.
    shapes: [
      { kind: "ellipse", cx: 102, cy: 128, rx: 7, ry: 2, fill: "#B42A55", fillOpacity: 0.35 },
      { kind: "circle", cx: 102, cy: 120, r: 8, fill: "#E5484D", ...st },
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
    // Cape du Père Noël en velours : des plis, une bordure de fourrure festonnée
    // et des flocons blancs.
    shapes: [
      { kind: "path", d: "M 44 112 C 22 138 6 166 -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184 C 200 166 184 138 162 112 Z", fill: "#D62F35", ...st },
      { kind: "path", d: "M 44 112 C 30 132 18 156 8 178 C 20 182 28 176 36 178 C 34 156 38 134 44 112 Z M 162 112 C 176 132 188 156 198 178 C 186 182 178 176 170 178 C 172 156 168 134 162 112 Z", fill: "#A8242A" },
      { kind: "path", d: "M 50 140 C 48 156 48 172 50 184 M 156 140 C 158 156 158 172 156 184", fill: "none", stroke: "#B8282E", strokeWidth: 2 },
      { kind: "path", d: "M -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184", fill: "none", stroke: INK, strokeWidth: 16 },
      { kind: "path", d: "M -4 184 C 18 192 34 180 50 188 C 70 196 86 184 103 190 C 120 184 136 196 156 188 C 172 180 188 192 210 184", fill: "none", stroke: "#FFFFFF", strokeWidth: 10 },
      { kind: "path", d: "M 4 185 q 4 -4 8 0 M 24 186 q 4 -4 8 0 M 44 187 q 4 -4 8 0 M 66 190 q 4 -4 8 0 M 88 189 q 4 -4 8 0 M 110 189 q 4 -4 8 0 M 132 190 q 4 -4 8 0 M 154 187 q 4 -4 8 0 M 174 186 q 4 -4 8 0 M 194 185 q 4 -4 8 0", fill: "none", stroke: "#E1E5EE", strokeWidth: 1.6 },
      ...[[30, 150], [180, 152], [16, 172], [194, 172]].map(([x, y]) => ({ kind: "path" as const, d: `M ${x - 4} ${y} L ${x + 4} ${y} M ${x} ${y - 4} L ${x} ${y + 4} M ${x - 3} ${y - 3} L ${x + 3} ${y + 3} M ${x - 3} ${y + 3} L ${x + 3} ${y - 3}`, fill: "none", stroke: "#FFFFFF", strokeWidth: 1.6 })),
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
    // Crayon à papier : un corps à six pans (trois faces), une gomme dans sa
    // virole en métal, le bois taillé et la mine.
    shapes: [
      { kind: "rect", x: 178, y: 96, width: 14, height: 62, rx: 2, fill: "#FFC23D", ...st },
      { kind: "rect", x: 182.5, y: 97, width: 5, height: 60, rx: 0, fill: "#FFD866" },
      { kind: "rect", x: 187.5, y: 97, width: 3.5, height: 60, rx: 0, fill: "#E0A21E" },
      { kind: "path", d: "M 178 158 L 185 176 L 192 158 Z", fill: "#F2C994", ...st },
      { kind: "path", d: "M 181 158 q 1.5 2 3 0 q 1.5 2 3 0 q 1.5 2 3 0", fill: "none", stroke: "#D9A766", strokeWidth: 1.2 },
      { kind: "path", d: "M 182.6 170 L 185 176 L 187.4 170 Z", fill: INK },
      { kind: "rect", x: 178, y: 82, width: 14, height: 9, rx: 3, fill: "#FF8FB1", ...st },
      { kind: "rect", x: 177.5, y: 89, width: 15, height: 8, rx: 1, fill: "#C9CCE0", ...st },
      { kind: "path", d: "M 178 92 L 192 92 M 178 94.5 L 192 94.5", fill: "none", stroke: "#8A8FB0", strokeWidth: 1 },
    ],
  },
  livre: {
    // Un livre relié : la tranche des pages, une couverture avec son dos
    // arrondi, une étiquette, une étoile dorée et un marque-page.
    shapes: [
      { kind: "path", d: "M 166 124 L 206 120 L 206 174 L 166 178 Z", fill: "#FFF8E6", ...st },
      { kind: "path", d: "M 200 125 L 200 172 M 203 124 L 203 172", fill: "none", stroke: "#E3D7B8", strokeWidth: 1.4 },
      { kind: "path", d: "M 158 122 C 158 119 160 117 163 117 L 198 117 C 200 117 201 118 201 120 L 201 170 C 201 172 200 173 198 173 L 163 176 C 160 176 158 174 158 171 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 166 118 L 166 175", fill: "none", stroke: "#1F66D1", strokeWidth: 3 },
      { kind: "path", d: "M 159 126 L 166 126 M 159 166 L 166 166", fill: "none", stroke: "#1F66D1", strokeWidth: 1.6 },
      { kind: "rect", x: 172, y: 128, width: 23, height: 13, rx: 3, fill: "#FFFFFF" },
      { kind: "path", d: "M 176 133 L 191 133 M 176 137 L 187 137", fill: "none", stroke: "#8EA0BF", strokeWidth: 1.6 },
      { kind: "path", d: "M 183.5 148 L 186 153.5 L 192 154 L 187.5 158 L 189 164 L 183.5 161 L 178 164 L 179.5 158 L 175 154 L 181 153.5 Z", fill: "#FFC23D" },
      { kind: "path", d: "M 190 173 L 190 184 L 193.5 181 L 197 184 L 197 172 Z", fill: "#E5484D", stroke: "#B8323A", strokeWidth: 1.5 },
    ],
  },
  ballon: {
    // Un ballon de baudruche : une forme de goutte, un petit nœud, un pli
    // près du nœud, et une ficelle qui ondule.
    shapes: [
      { kind: "path", d: "M 182 125 C 176 136 186 144 178 156 C 172 166 182 172 176 182", fill: "none", stroke: "#6E7396", strokeWidth: 1.8 },
      { kind: "path", d: "M 182 74 C 196 74 204 86 202 98 C 200 110 190 118 182 120 C 174 118 164 110 162 98 C 160 86 168 74 182 74 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 176 114 C 179 117 185 117 188 114", fill: "none", stroke: "#B8323A", strokeWidth: 1.6 },
      { kind: "path", d: "M 178 120 L 186 120 L 184 125 L 180 125 Z", fill: "#D23C42", stroke: INK, strokeWidth: 2.5 },
    ],
  },
  loupe: {
    // Une loupe : un manche en bois veiné avec une bague dorée, un cercle de
    // métal autour d'un verre légèrement bleuté.
    shapes: [
      { kind: "path", d: "M 186 140 L 200 176", fill: "none", stroke: INK, strokeWidth: 12 },
      { kind: "path", d: "M 186 140 L 200 176", fill: "none", stroke: "#8B5A2B", strokeWidth: 8 },
      { kind: "path", d: "M 190 152 L 196 168", fill: "none", stroke: "#6B4423", strokeWidth: 1.4 },
      { kind: "path", d: "M 184 138 L 192 135 L 195 143 L 187 146 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 2 },
      { kind: "circle", cx: 178, cy: 124, r: 18, fill: "#DDF3FF", fillOpacity: 0.55 },
      { kind: "circle", cx: 178, cy: 124, r: 20, fill: "none", stroke: "#8A8FB0", strokeWidth: 6 },
      { kind: "circle", cx: 178, cy: 124, r: 20, fill: "none", stroke: "#C9CCE0", strokeWidth: 2 },
    ],
  },
  baguette: {
    fit: "translate(-3 0)",
    // Baguette magique : un bâton noir à pointe blanche, une étoile dorée et des étincelles.
    shapes: [
      { kind: "path", d: "M 170 176 L 196 110", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 191 122.5 L 196 110", fill: "none", stroke: "#E8EAF5", strokeWidth: 5 },
      { kind: "path", d: "M 196 92 L 200 102 L 210 104 L 202 110 L 204 120 L 196 114 L 188 120 L 190 110 L 182 104 L 192 102 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 196 98 L 198.5 104 L 204 105 L 200 108.5 L 201 114 L 196 111 L 191 114 L 192 108.5 L 188 105 L 193.5 104 Z", fill: "#FFD866" },
      { kind: "path", d: "M 180 90 L 182 94 L 186 96 L 182 98 L 180 102 L 178 98 L 174 96 L 178 94 Z", fill: "#FFE58A" },
      { kind: "circle", cx: 211, cy: 92, r: 2, fill: "#FFE58A" },
      { kind: "circle", cx: 184, cy: 124, r: 1.6, fill: "#FFE58A" },
    ],
  },
  glace: {
    // Glace en cornet : un cornet gaufré, deux boules qui coulent un peu, une cerise.
    shapes: [
      { kind: "path", d: "M 174 118 L 186 176 L 198 118 Z", fill: "#E8B26A", ...st },
      { kind: "path", d: "M 177 128 L 193 144 M 179 138 L 191 150 M 182 150 L 189 157 M 195 128 L 179 144 M 193 138 L 181 150 M 190 150 L 183 157", fill: "none", stroke: "#C98F4E", strokeWidth: 1.4 },
      { kind: "path", d: "M 171 108 C 171 98 178 91 186 91 C 194 91 201 98 201 108 C 201 114 199 118 196 120 C 194 124 191 124 190 120 C 186 122 182 122 178 120 C 176 124 172 122 173 118 C 171 115 171 112 171 108 Z", fill: "#FF8FB1", ...st },
      { kind: "circle", cx: 186, cy: 86, r: 12, fill: "#8FE3A8", ...st },
      { kind: "path", d: "M 176 90 C 180 94 192 94 196 90", fill: "none", stroke: "#5BC47E", strokeWidth: 1.4 },
      { kind: "path", d: "M 188 74 C 188 70 191 66 195 64", fill: "none", stroke: "#3E7D32", strokeWidth: 2 },
      { kind: "circle", cx: 188, cy: 74, r: 4.5, fill: "#E5484D", ...st },
    ],
  },
  trophee: {
    fit: "translate(-6 0)",
    // Trophée en or : une coupe avec un rebord, des anses, une étoile gravée et un socle à plaque.
    shapes: [
      { kind: "path", d: "M 168 116 C 156 116 158 132 170 132 M 204 116 C 216 116 214 132 202 132", fill: "none", stroke: INK, strokeWidth: 6 },
      { kind: "path", d: "M 168 116 C 156 116 158 132 170 132 M 204 116 C 216 116 214 132 202 132", fill: "none", stroke: "#E0A21E", strokeWidth: 3 },
      { kind: "path", d: "M 168 110 L 204 110 C 204 136 194 146 186 146 C 178 146 168 136 168 110 Z", fill: "#FFC23D", ...st },
      { kind: "rect", x: 166, y: 107, width: 40, height: 6, rx: 2, fill: "#E0A21E", ...st },
      { kind: "path", d: "M 186 118 L 188 123 L 193 123.5 L 189 127 L 190.5 132 L 186 129 L 181.5 132 L 183 127 L 179 123.5 L 184 123 Z", fill: "#E0A21E" },
      { kind: "rect", x: 181, y: 146, width: 10, height: 14, rx: 2, fill: "#C98F0E", ...st },
      { kind: "rect", x: 170, y: 160, width: 32, height: 12, rx: 3, fill: "#6B4423", ...st },
      { kind: "rect", x: 178, y: 163, width: 16, height: 6, rx: 1, fill: "#FFC23D" },
    ],
  },
  appareil: {
    // Appareil photo : un boîtier avec une poignée gainée, un objectif en
    // plusieurs anneaux, un flash et un déclencheur.
    shapes: [
      { kind: "rect", x: 166, y: 120, width: 16, height: 10, rx: 3, fill: "#3D3A66", ...st },
      { kind: "rect", x: 192, y: 123, width: 8, height: 6, rx: 2, fill: "#E5484D", stroke: INK, strokeWidth: 2 },
      { kind: "rect", x: 156, y: 128, width: 52, height: 36, rx: 6, fill: "#3D3A66", ...st },
      { kind: "rect", x: 156, y: 136, width: 52, height: 20, rx: 0, fill: "#2B2750" },
      { kind: "path", d: "M 158 140 l 4 0 M 158 146 l 4 0 M 158 152 l 4 0 M 202 140 l 4 0 M 202 146 l 4 0 M 202 152 l 4 0", fill: "none", stroke: "#4A4778", strokeWidth: 1.2 },
      { kind: "circle", cx: 182, cy: 146, r: 13, fill: "#C9CCE0", stroke: INK, strokeWidth: 2.5 },
      { kind: "circle", cx: 182, cy: 146, r: 9.5, fill: "#1F2A6B" },
      { kind: "circle", cx: 182, cy: 146, r: 6, fill: "#3D8BFD" },
      { kind: "circle", cx: 182, cy: 146, r: 2.5, fill: "#1F2A6B" },
      { kind: "rect", x: 194, y: 131, width: 9, height: 4, rx: 1, fill: "#FFF1B8" },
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
