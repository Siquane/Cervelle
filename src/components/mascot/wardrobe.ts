// The shop's new items (server catalogue: Passerelle, server/src/lib/cervelle/shop.ts,
// same ids). Same coordinates as geometry.ts (viewBox -10 -24 220 214): the
// brain spans x 18–189, y 35–167, eyes at y 104.
//
// layer « behind »: drawn before the brain (capes, wings, rubber ring).
// layer « face »: under the eyes. Default: on top of everything.

import type { Shape } from "./geometry";
import { CAP_BAND, CROWN, EYE_UP, GLASSES_FIT, HAT_BAND } from "./geometry";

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
      { kind: "path", d: "M 32 86 C 70 52 140 52 179 86 L 176 100 C 138 68 70 68 35 100 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 35 93 C 72 60 138 60 177 93", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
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
      { kind: "path", d: "M 30 96 C 32 66 66 52 104 52 C 142 52 176 66 178 96 C 178 99 172 99 172 96 C 170 70 140 59 104 59 C 68 59 38 70 36 96 C 36 99 30 99 30 96 Z", fill: "#3A3170", ...st },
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
      { kind: "path", d: "M 30 92 C 32 60 66 46 104 46 C 142 46 178 60 180 92 C 180 95 174 95 174 92 C 172 64 140 53 104 53 C 68 53 38 64 36 92 C 36 95 30 95 30 92 Z", fill: "#FFFFFF", ...st },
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
    fit: GLASSES_FIT,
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
    fit: EYE_UP,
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
    fit: EYE_UP,
    layer: "face",
    // Masque chauve-souris : des ailes festonnées avec leurs nervures, deux petites oreilles.
    shapes: [
      { kind: "path", d: "M 92 90 L 96 80 L 100 89 Z M 112 90 L 108 80 L 104 89 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 102 92 C 90 84 70 82 50 92 C 58 96 60 104 56 112 C 70 108 80 116 84 122 C 92 114 98 112 102 114 C 106 112 112 114 120 122 C 124 116 134 108 148 112 C 144 104 146 96 154 92 C 134 82 114 84 102 92 Z", fill: "#3D3A66", ...st },
      { kind: "path", d: "M 70 92 C 64 98 60 104 58 110 M 84 92 C 82 102 82 112 84 120 M 136 92 C 142 98 146 104 148 110 M 122 92 C 124 102 124 112 120 120", fill: "none", stroke: "#2B2560", strokeWidth: 1.6 },
    ],
  },

  tuba: {
    fit: EYE_UP,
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
      { kind: "path", d: "M 30 96 C 32 66 66 52 104 52 C 142 52 176 66 178 96 C 178 99 172 99 172 96 C 170 70 140 59 104 59 C 68 59 38 70 36 96 C 36 99 30 99 30 96 Z", fill: "#7A4A1E", ...st },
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
    fit: "translate(105.75 0) scale(1.07 1) translate(-103 0)",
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

  // ── Séries à collectionner ──
  // Sport
  casque_velo: {
    // Casque de vélo vu de face : coque blanche en éventail de nervures, aérations
    // sombres, bord bas creusé, deux sangles de chaque côté qui se rejoignent
    // en V sous l'oreille et se ferment sous le menton.
    fit: "translate(105.75 -6) scale(0.985 1) translate(-103 0)",
    shapes: [
      { kind: "path", d: "M 33.0 90 L 40.0 124 M 48.0 84 L 40.0 124 M 40.0 124 C 48.0 152 74.0 166 94.0 166 M 173.0 90 L 166.0 124 M 158.0 84 L 166.0 124 M 166.0 124 C 158.0 152 132.0 166 112.0 166", fill: "none", stroke: "#1F1A3D", strokeWidth: 4.6 },
      { kind: "path", d: "M 33.0 90 L 40.0 124 M 48.0 84 L 40.0 124 M 40.0 124 C 48.0 152 74.0 166 94.0 166 M 173.0 90 L 166.0 124 M 158.0 84 L 166.0 124 M 166.0 124 C 158.0 152 132.0 166 112.0 166", fill: "none", stroke: "#3C4258", strokeWidth: 2.8 },
      { kind: "rect", x: 36.0, y: 120, width: 8, height: 7, rx: 2, fill: "#C9CEDB", ...st },
      { kind: "rect", x: 162.0, y: 120, width: 8, height: 7, rx: 2, fill: "#C9CEDB", ...st },
      { kind: "rect", x: 92, y: 161, width: 22, height: 10, rx: 3.5, fill: "#2A2E45", ...st },
      { kind: "rect", x: 97, y: 164, width: 12, height: 4, rx: 1.5, fill: "#5A6078" },
      { kind: "path", d: "M 29 90 C 24 40 60 8 103 8 C 146 8 182 40 177 90 C 170 82 160 78 150 78 C 132 72 74 72 56 78 C 46 78 36 82 29 90 Z", fill: "#DED8CC", ...st },
      { kind: "path", d: "M 108.3 70.3 Q 111.1 73.7 114.9 71.5 L 117.0 59.7 Q 114.3 56.0 110.4 58.5 Z M 110.0 54.4 Q 113.9 58.0 118.8 56.0 L 126.6 19.8 Q 121.6 15.7 115.5 17.8 Z M 91.1 71.5 Q 94.9 73.7 97.7 70.3 L 95.6 58.5 Q 91.7 56.0 89.0 59.7 Z M 87.2 56.0 Q 92.1 58.0 96.0 54.4 L 90.5 17.8 Q 84.4 15.7 79.4 19.8 Z M 124.7 75.2 Q 126.1 79.4 130.5 78.7 L 136.7 68.3 Q 135.4 64.0 130.9 64.9 Z M 132.0 60.9 Q 134.4 65.7 139.7 65.5 L 155.6 40.5 Q 152.7 35.1 146.6 35.1 Z M 75.5 78.7 Q 79.9 79.4 81.3 75.2 L 75.1 64.9 Q 70.6 64.0 69.3 68.3 Z M 66.3 65.5 Q 71.6 65.7 74.0 60.9 L 59.4 35.1 Q 53.3 35.1 50.4 40.5 Z M 137.3 87.3 Q 136.7 91.3 140.7 91.6 L 169.5 70.2 Q 169.5 65.2 164.7 64.1 Z M 65.3 91.6 Q 69.3 91.3 68.7 87.3 L 41.3 64.1 Q 36.5 65.2 36.5 70.2 Z", fill: "#2E2A33" },
      { kind: "path", d: "M 98.0 76.3 L 92.7 15.0 Q 103.0 9.5 113.3 15.0 L 108.0 76.3 Z M 113.8 77.4 L 130.2 22.2 Q 139.9 20.1 145.8 28.0 L 121.7 80.4 Z M 84.3 80.4 L 60.2 28.0 Q 66.1 20.1 75.8 22.2 L 92.2 77.4 Z M 128.1 84.3 L 157.4 46.8 Q 165.4 46.9 166.5 54.7 L 133.2 88.8 Z M 72.8 88.8 L 39.5 54.7 Q 40.6 46.9 48.6 46.8 L 77.9 84.3 Z M 138.8 96.0 L 169.0 78.3 Q 175.3 79.3 172.7 85.2 L 141.2 100.5 Z M 64.8 100.5 L 33.3 85.2 Q 30.7 79.3 37.0 78.3 L 67.2 96.0 Z", fill: "#FBFAF7" },
      { kind: "path", d: "M 30 88 C 36 74 52 66 70 64 C 90 60 116 60 136 64 C 154 66 170 74 176 88 C 168 80 158 78 150 78 C 132 72 74 72 56 78 C 46 78 38 80 30 88 Z", fill: "#FBFAF7" },
      { kind: "path", d: "M 29 90 C 36 82 46 78 56 78 C 74 72 132 72 150 78 C 160 78 170 82 177 90 C 178 96 174 100 170 98 C 160 90 150 86 140 86 C 120 82 86 82 66 86 C 56 86 46 90 36 98 C 32 100 28 96 29 90 Z", fill: "#D3CCBE", ...st },
    ],
  },
  lunettes_piscine: {
    fit: GLASSES_FIT,
    // Lunettes de piscine : deux verres ovales teintés, un pont et une sangle.
    shapes: [
      { kind: "path", d: "M 44 100 C 50 98 56 98 62 100 M 142 100 C 148 98 154 98 160 100", fill: "none", stroke: "#10B5A5", strokeWidth: 5 },
      { kind: "ellipse", cx: 82, cy: 104, rx: 19, ry: 17, fill: "#8EC5FF", fillOpacity: 0.4, stroke: "#10B5A5", strokeWidth: 5 },
      { kind: "ellipse", cx: 122, cy: 104, rx: 19, ry: 17, fill: "#8EC5FF", fillOpacity: 0.4, stroke: "#10B5A5", strokeWidth: 5 },
      { kind: "ellipse", cx: 82, cy: 104, rx: 19, ry: 17, fill: "none", stroke: "#0B8A7E", strokeWidth: 1.4 },
      { kind: "ellipse", cx: 122, cy: 104, rx: 19, ry: 17, fill: "none", stroke: "#0B8A7E", strokeWidth: 1.4 },
      { kind: "path", d: "M 100 102 C 101 99 103 99 104 102", fill: "none", stroke: "#10B5A5", strokeWidth: 4 },
      { kind: "path", d: "M 45 98 C 51 96 56 96 61 98 M 143 98 C 149 96 154 96 159 98", fill: "none", stroke: "#0B8A7E", strokeWidth: 1.2 },
      { kind: "ellipse", cx: 82, cy: 104, rx: 15, ry: 13, fill: "none", stroke: "#5AA2FF", strokeWidth: 1.2 },
      { kind: "ellipse", cx: 122, cy: 104, rx: 15, ry: 13, fill: "none", stroke: "#5AA2FF", strokeWidth: 1.2 },
      { kind: "rect", x: 99, y: 97.5, width: 6, height: 4, rx: 1.5, fill: "#0B8A7E" },
    ],
  },
  sifflet: {
    // Sifflet d'arbitre au bout d'un cordon.
    shapes: [
      { kind: "path", d: "M 70 150 C 80 164 92 170 100 172 M 136 150 C 126 162 116 168 110 170", fill: "none", stroke: "#E5484D", strokeWidth: 3 },
      { kind: "path", d: "M 96 168 L 118 168 C 124 168 128 172 128 177 C 128 183 123 187 117 187 C 112 187 108 184 107 180 L 96 180 Z", fill: "#C9CCE0", ...st },
      { kind: "rect", x: 100, y: 170, width: 6, height: 4, rx: 1, fill: "#4A4778" },
      { kind: "circle", cx: 117, cy: 177, r: 4, fill: "none", stroke: "#8A8FB0", strokeWidth: 1.5 },
      { kind: "circle", cx: 104, cy: 168, r: 2.5, fill: "none", stroke: "#8A8FB0", strokeWidth: 1.5 },
    ],
  },
  dossard: {
    // Dossard de course épinglé sur le ventre, avec son numéro.
    shapes: [
      { kind: "path", d: "M 78 144 L 128 144 L 126 172 L 80 172 Z", fill: "#FFFFFF", ...st },
      { kind: "rect", x: 80, y: 146, width: 46, height: 6, rx: 1, fill: "#3D8BFD" },
      { kind: "path", d: "M 92 157 L 96 155 L 96 168 M 104 158 C 104 154 112 154 112 158 C 112 162 104 164 104 168 L 113 168", fill: "none", stroke: "#1F1A3D", strokeWidth: 2.5 },
      { kind: "circle", cx: 83, cy: 148.5, r: 1.6, fill: "#8A8FB0" },
      { kind: "circle", cx: 123, cy: 148.5, r: 1.6, fill: "#8A8FB0" },
      { kind: "path", d: "M 82 166 C 96 168 110 168 124 166", fill: "none", stroke: "#D5D8E8", strokeWidth: 1.4 },
      { kind: "path", d: "M 81 160 C 88 158 94 162 100 160 M 106 166 C 112 164 118 166 124 164", fill: "none", stroke: "#E1E5EE", strokeWidth: 1.2 },
      { kind: "ellipse", cx: 83, cy: 168, rx: 2.6, ry: 1.4, fill: "none", stroke: "#8A8FB0", strokeWidth: 1.2 },
      { kind: "ellipse", cx: 123, cy: 168, rx: 2.6, ry: 1.4, fill: "none", stroke: "#8A8FB0", strokeWidth: 1.2 },
      { kind: "path", d: "M 117 157 L 121 157 L 121 161 L 117 161 Z", fill: "#FFC23D" },
    ],
  },
  raquette: {
    // Raquette de squash : un tamis en goutte dans l'axe du manche, un cordage
    // serré, un grip enroulé, et la petite balle noire à points jaunes.
    fit: "translate(180 122) rotate(18)",
    shapes: [
      { kind: "path", d: "M 0 4 L 0 30", fill: "none", stroke: INK, strokeWidth: 6 },
      { kind: "path", d: "M 0 4 L 0 30", fill: "none", stroke: "#3D8BFD", strokeWidth: 3 },
      { kind: "path", d: "M 0 -52 C 14 -52 18 -38 17 -26 C 16 -14 8 -4 3 4 L -3 4 C -8 -4 -16 -14 -17 -26 C -18 -38 -14 -52 0 -52 Z", fill: "#FFFFFF", fillOpacity: 0.3 },
      { kind: "path", d: "M -10 -39.4 L -10 -12.6 M -6 -44.6 L -6 -7.4 M -2 -46.7 L -2 -5.3 M 2 -46.7 L 2 -5.3 M 6 -44.6 L 6 -7.4 M 10 -39.4 L 10 -12.6 M -6.7 -44 L 6.7 -44 M -10.2 -39 L 10.2 -39 M -12 -34 L 12 -34 M -12.9 -29 L 12.9 -29 M -12.9 -24 L 12.9 -24 M -12.3 -19 L 12.3 -19 M -10.7 -14 L 10.7 -14 M -7.6 -9 L 7.6 -9", fill: "none", stroke: "#C9CCE0", strokeWidth: 1 },
      { kind: "path", d: "M 0 -52 C 14 -52 18 -38 17 -26 C 16 -14 8 -4 3 4 L -3 4 C -8 -4 -16 -14 -17 -26 C -18 -38 -14 -52 0 -52 Z", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 0 -52 C 14 -52 18 -38 17 -26 C 16 -14 8 -4 3 4 L -3 4 C -8 -4 -16 -14 -17 -26 C -18 -38 -14 -52 0 -52 Z", fill: "none", stroke: "#3D8BFD", strokeWidth: 3.5 },
      { kind: "rect", x: -4, y: 28, width: 8, height: 26, rx: 3, fill: "#2A2150", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M -4 34 L 4 31 M -4 40 L 4 37 M -4 46 L 4 43 M -4 52 L 4 49", fill: "none", stroke: "#4A4778", strokeWidth: 1.4 },
      { kind: "circle", cx: -26, cy: 40, r: 5.5, fill: "#2A2150", stroke: INK, strokeWidth: 1.5 },
      { kind: "circle", cx: -28, cy: 39, r: 1.2, fill: "#FFC23D" },
      { kind: "circle", cx: -24.5, cy: 41.5, r: 1.2, fill: "#FFC23D" },
    ],
  },
  ballon_foot: {
    // Ballon de foot : pentagones noirs et coutures.
    shapes: [
      { kind: "circle", cx: 182, cy: 156, r: 20, fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 182 148 L 189.6 153.5 L 186.7 162.5 L 177.3 162.5 L 174.4 153.5 Z", fill: "#2A2150" },
      { kind: "path", d: "M 182 148 L 182 137 M 189.6 153.5 L 200 150 M 186.7 162.5 L 193 171 M 177.3 162.5 L 171 171 M 174.4 153.5 L 164 150", fill: "none", stroke: "#8A8FB0", strokeWidth: 1.4 },
      { kind: "path", d: "M 176 137 L 182 136.5 L 188 137 L 186 141 L 178 141 Z M 199 146 L 201.5 152 L 201 160 L 197 157 Z M 165 146 L 162.5 152 L 163 160 L 167 157 Z M 188 174 L 194 171 L 197 167 L 192 166 Z M 176 174 L 170 171 L 167 167 L 172 166 Z", fill: "#2A2150" },
    ],
  },

  // Sciences
  lampe_frontale: {
    fit: "translate(105.75 64) scale(1.102 1.22) translate(-103.8 -64)",
    // Lampe frontale : une sangle élastique qui cache les bosses, un boîtier et son verre.
    shapes: [
      { kind: "path", d: "M 38 72 C 68 46 138 44 168 68 L 168 80 C 138 56 68 58 38 84 Z", fill: "#3A3170", ...st },
      { kind: "path", d: "M 40 78 C 70 54 136 52 166 74", fill: "none", stroke: "#4A4778", strokeWidth: 1.4 },
      { kind: "rect", x: 90, y: 42, width: 26, height: 20, rx: 6, fill: "#FF8A3D", ...st },
      { kind: "circle", cx: 103, cy: 52, r: 7, fill: "#FFF1B8", stroke: "#C98F0E", strokeWidth: 2 },
      { kind: "circle", cx: 103, cy: 52, r: 3, fill: "#FFE58A" },
      { kind: "path", d: "M 52 66 l 2 8 M 64 60 l 2 8 M 140 58 l -2 8 M 152 64 l -2 8", fill: "none", stroke: "#2A2150", strokeWidth: 1.4 },
      { kind: "rect", x: 110, y: 44, width: 4, height: 3, rx: 1, fill: "#E5484D" },
      { kind: "circle", cx: 103, cy: 52, r: 5, fill: "none", stroke: "#E0A21E", strokeWidth: 1 },
      { kind: "path", d: "M 92 58 L 114 58", fill: "none", stroke: "#D9622B", strokeWidth: 1.4 },
    ],
  },
  lunettes_labo: {
    fit: GLASSES_FIT,
    // Lunettes de protection : un masque transparent d'un seul tenant, une sangle.
    shapes: [
      { kind: "path", d: "M 46 102 L 58 100 M 148 100 L 160 102", fill: "none", stroke: "#3A3170", strokeWidth: 5 },
      { kind: "path", d: "M 58 92 C 80 86 126 86 148 92 C 152 102 150 114 144 118 C 128 122 114 118 104 112 C 94 118 80 122 62 118 C 56 114 54 102 58 92 Z", fill: "#C9E6FF", fillOpacity: 0.35, stroke: "#5AA2FF", strokeWidth: 4 },
      { kind: "path", d: "M 60 96 C 82 90 124 90 146 96", fill: "none", stroke: "#2C6FD0", strokeWidth: 1.4 },
      ...[[66, 92], [140, 92]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.8, fill: "#2C6FD0" })),
    ],
  },
  blouse: {
    // Blouse blanche de savant, plus grande : un col à revers, une chemise bleue
    // dans l'encolure, des boutons et deux poches (dont une avec deux stylos).
    shapes: [
      { kind: "path", d: "M 30 138 C 52 150 78 156 103 156 C 128 156 154 150 176 138 C 180 156 176 172 166 182 C 130 190 76 190 40 182 C 30 172 26 156 30 138 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 84 155 L 103 178 L 122 155 C 116 156 90 156 84 155 Z", fill: "#8EC5FF" },
      { kind: "path", d: "M 58 146 L 74 150 L 86 156 L 101 180 Z", fill: "#EEF1F8", stroke: "#B9BED6", strokeWidth: 2 },
      { kind: "path", d: "M 148 146 L 132 150 L 120 156 L 105 180 Z", fill: "#EEF1F8", stroke: "#B9BED6", strokeWidth: 2 },
      { kind: "circle", cx: 103, cy: 184, r: 1.8, fill: "#8A8FB0" },
      { kind: "rect", x: 128, y: 162, width: 18, height: 12, rx: 2, fill: "#F3F6FB", stroke: "#C9CCE0", strokeWidth: 1.4 },
      { kind: "path", d: "M 133 163 L 133 155", fill: "none", stroke: "#3D8BFD", strokeWidth: 2 },
      { kind: "path", d: "M 139 163 L 140 156", fill: "none", stroke: "#E5484D", strokeWidth: 2 },
      { kind: "rect", x: 52, y: 168, width: 20, height: 12, rx: 2, fill: "#F3F6FB", stroke: "#C9CCE0", strokeWidth: 1.4 },
      { kind: "path", d: "M 40 150 C 38 160 40 172 44 180 M 166 150 C 168 160 166 172 162 180", fill: "none", stroke: "#D5D8E8", strokeWidth: 1.6 },
    ],
  },
  fiole: {
    // Fiole de chimiste : un ballon de verre, un liquide vert qui fait des bulles, un bouchon.
    shapes: [
      { kind: "path", d: "M 176 104 L 176 124 C 164 130 158 142 160 154 C 162 168 174 176 184 176 C 194 176 206 168 208 154 C 210 142 204 130 192 124 L 192 104 Z", fill: "#DDF3FF", fillOpacity: 0.45, ...st },
      { kind: "path", d: "M 161 148 C 172 144 196 152 207 148 C 208 162 198 174 184 174 C 170 174 160 162 161 148 Z", fill: "#3DD486" },
      { kind: "path", d: "M 164 154 C 176 152 192 158 204 154", fill: "none", stroke: "#1F9E57", strokeWidth: 1.4 },
      { kind: "circle", cx: 180, cy: 140, r: 2.5, fill: "#8FE3A8" },
      { kind: "circle", cx: 188, cy: 132, r: 1.8, fill: "#8FE3A8" },
      { kind: "circle", cx: 184, cy: 122, r: 1.4, fill: "#8FE3A8" },
      { kind: "rect", x: 173, y: 96, width: 22, height: 10, rx: 3, fill: "#B8865A", ...st },
      { kind: "path", d: "M 176 110 l 5 0 M 176 116 l 4 0 M 176 122 l 5 0", fill: "none", stroke: "#8EA0BF", strokeWidth: 1.2 },
      { kind: "ellipse", cx: 184, cy: 148, rx: 23, ry: 3, fill: "#8FE3A8", fillOpacity: 0.7 },
      { kind: "rect", x: 174, y: 158, width: 20, height: 9, rx: 2, fill: "#FFF8E6", stroke: "#C9CCE0", strokeWidth: 1 },
      { kind: "path", d: "M 178 162.5 L 190 162.5", fill: "none", stroke: "#8EA0BF", strokeWidth: 1.2 },
      { kind: "path", d: "M 175 100 L 193 100", fill: "none", stroke: "#8B5A2B", strokeWidth: 1.2 },
    ],
  },
  microscope: {
    // Microscope : un tube, une molette, une platine et un pied lourd.
    shapes: [
      { kind: "path", d: "M 186 120 C 202 124 206 144 196 160", fill: "none", stroke: INK, strokeWidth: 9 },
      { kind: "path", d: "M 186 120 C 202 124 206 144 196 160", fill: "none", stroke: "#8A8FB0", strokeWidth: 5 },
      { kind: "path", d: "M 170 98 L 184 92 L 196 124 L 182 130 Z", fill: "#3D8BFD", ...st },
      { kind: "rect", x: 166, y: 90, width: 14, height: 8, rx: 2, fill: "#2A2150", ...st },
      { kind: "path", d: "M 184 128 L 188 140", fill: "none", stroke: "#2A2150", strokeWidth: 4 },
      { kind: "rect", x: 172, y: 142, width: 30, height: 5, rx: 2, fill: "#C9CCE0", ...st },
      { kind: "circle", cx: 198, cy: 132, r: 4, fill: "#C9CCE0", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M 168 176 C 168 168 176 164 190 164 C 204 164 210 168 210 176 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 168 93 L 178 93 M 174 102 L 186 97", fill: "none", stroke: "#4A4778", strokeWidth: 1.2 },
      { kind: "path", d: "M 176 142 l 0 -3 l 6 0 M 198 142 l 0 -3 l -6 0", fill: "none", stroke: "#8A8FB0", strokeWidth: 1.4 },
      { kind: "path", d: "M 196 130 l 4 4 M 195 133 l 4 -1", fill: "none", stroke: "#8A8FB0", strokeWidth: 1 },
      { kind: "path", d: "M 172 172 C 182 169 198 169 206 172", fill: "none", stroke: "#1F66D1", strokeWidth: 1.4 },
    ],
  },

  // École
  cartable: {
    layer: "behind",
    // Cartable sur le dos : on voit le rabat, la boucle et les bretelles.
    shapes: [
      { kind: "rect", x: 150, y: 96, width: 52, height: 60, rx: 10, fill: "#E5484D", ...st },
      { kind: "path", d: "M 150 108 C 168 102 186 102 202 108 L 202 128 C 186 124 168 124 150 128 Z", fill: "#C93A40", ...st },
      { kind: "rect", x: 186, y: 122, width: 8, height: 12, rx: 2, fill: "#FFC23D", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M 156 140 L 196 140", fill: "none", stroke: "#B8323A", strokeWidth: 1.6 },
      { kind: "path", d: "M 168 96 C 168 86 186 86 186 96", fill: "none", stroke: "#B8323A", strokeWidth: 4 },
      { kind: "path", d: "M 154 112 C 168 107 186 107 198 112 M 154 150 L 198 150", fill: "none", stroke: "#B8323A", strokeWidth: 1.2 },
      { kind: "rect", x: 160, y: 122, width: 8, height: 12, rx: 2, fill: "#FFC23D", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M 164 134 L 164 140 M 190 134 L 190 140", fill: "none", stroke: "#B8323A", strokeWidth: 2.5 },
    ],
  },
  equerre: {
    // Équerre en plastique : un triangle évidé avec ses graduations.
    shapes: [
      { kind: "path", d: "M 164 96 L 164 176 L 210 176 Z M 172 118 L 172 168 L 192 168 Z", fill: "#3DD486", fillOpacity: 0.75, stroke: INK, strokeWidth: 3 },
      { kind: "path", d: "M 164 104 l 4 0 M 164 112 l 6 0 M 164 120 l 4 0 M 164 128 l 6 0 M 164 136 l 4 0 M 164 144 l 6 0 M 164 152 l 4 0 M 164 160 l 6 0 M 172 176 l 0 -4 M 180 176 l 0 -6 M 188 176 l 0 -4 M 196 176 l 0 -6 M 204 176 l 0 -4", fill: "none", stroke: "#17803F", strokeWidth: 1.4 },
      { kind: "circle", cx: 168, cy: 172, r: 2, fill: "#17803F" },
      { kind: "path", d: "M 167 100 L 167 172 L 205 172", fill: "none", stroke: "#8FE3A8", strokeWidth: 1 },
    ],
  },
  compas: {
    // Compas : deux branches, une pointe et une mine, une molette.
    shapes: [
      { kind: "path", d: "M 184 102 L 168 172 M 184 102 L 200 172", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 184 102 L 168 172 M 184 102 L 200 172", fill: "none", stroke: "#C9CCE0", strokeWidth: 4 },
      { kind: "path", d: "M 168 172 L 166 180 M 200 172 L 202 180", fill: "none", stroke: "#2A2150", strokeWidth: 2.5 },
      { kind: "path", d: "M 178 140 L 191 140", fill: "none", stroke: "#8A8FB0", strokeWidth: 2.5 },
      { kind: "circle", cx: 184, cy: 102, r: 6, fill: "#3D8BFD", ...st },
      { kind: "rect", x: 181, y: 86, width: 6, height: 12, rx: 2, fill: "#3D8BFD", ...st },
      { kind: "circle", cx: 184, cy: 102, r: 2, fill: "#1F66D1" },
      { kind: "path", d: "M 199 166 L 201 172", fill: "none", stroke: "#FFC23D", strokeWidth: 3 },
      { kind: "path", d: "M 182 92 L 186 92 M 182 95 L 186 95", fill: "none", stroke: "#1F66D1", strokeWidth: 1 },
    ],
  },
  calculatrice: {
    // Calculatrice : un écran avec un nombre, des touches en rangées.
    shapes: [
      { kind: "rect", x: 160, y: 110, width: 44, height: 64, rx: 8, fill: "#3A3170", ...st },
      { kind: "rect", x: 166, y: 116, width: 32, height: 14, rx: 3, fill: "#B9E8C8" },
      { kind: "path", d: "M 184 120 L 186 119 L 186 127 M 190 120 C 190 118 195 118 195 120 C 195 123 190 125 190 127 L 195 127", fill: "none", stroke: "#1F6E2A", strokeWidth: 1.4 },
      ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ kind: "rect" as const, x: 166 + c * 11, y: 136 + r * 11, width: 8, height: 8, rx: 2, fill: "#C9CCE0" }))),
      { kind: "rect", x: 166, y: 160, width: 19, height: 8, rx: 2, fill: "#C9CCE0" },
      { kind: "rect", x: 188, y: 158, width: 8, height: 10, rx: 2, fill: "#FF8A3D" },
      { kind: "rect", x: 186, y: 111.5, width: 12, height: 3, rx: 1, fill: "#2A2150" },
      { kind: "path", d: "M 168.5 140 l 3 0 M 179.5 140 l 3 0 M 181 138.5 l 0 3 M 190.5 140 l 3 0 M 192 138.5 l 0 3", fill: "none", stroke: "#4A4778", strokeWidth: 1 },
    ],
  },
  plume: {
    // Plume d'oie dans un encrier.
    shapes: [
      { kind: "path", d: "M 176 150 C 172 126 180 98 200 80 C 204 96 198 122 184 146 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 180 148 C 184 124 192 100 200 84 M 186 128 L 196 120 M 188 116 L 198 106 M 182 136 L 178 130 M 186 118 L 182 112", fill: "none", stroke: "#C9CCE0", strokeWidth: 1.4 },
      { kind: "path", d: "M 164 156 L 164 174 C 164 178 168 180 172 180 L 198 180 C 202 180 206 178 206 174 L 206 156 C 196 152 174 152 164 156 Z", fill: "#3A3170", ...st },
      { kind: "rect", x: 174, y: 148, width: 22, height: 8, rx: 3, fill: "#2A2150", ...st },
      { kind: "path", d: "M 168 164 L 202 164", fill: "none", stroke: "#4A4778", strokeWidth: 1.4 },
      { kind: "rect", x: 170, y: 166, width: 30, height: 9, rx: 2, fill: "#FFF1D0", stroke: "#C98F4E", strokeWidth: 1 },
      { kind: "path", d: "M 174 170.5 L 194 170.5", fill: "none", stroke: "#B8865A", strokeWidth: 1 },
      { kind: "path", d: "M 190 92 l -5 4 M 194 98 l -6 4 M 196 108 l -6 3 M 182 128 l -5 2", fill: "none", stroke: "#D5D8E8", strokeWidth: 1 },
    ],
  },

  // Musique
  collier_notes: {
    // Un cordon avec des notes de musique en pendentif.
    shapes: [
      { kind: "path", d: "M 50 148 C 80 170 126 170 156 148", fill: "none", stroke: "#8A8FB0", strokeWidth: 2.5 },
      { kind: "path", d: "M 86 162 L 86 176 M 120 162 L 120 176", fill: "none", stroke: "#2A2150", strokeWidth: 2.5 },
      { kind: "ellipse", cx: 82, cy: 177, rx: 5, ry: 4, fill: "#6D3FD9", ...st },
      { kind: "ellipse", cx: 116, cy: 177, rx: 5, ry: 4, fill: "#6D3FD9", ...st },
      { kind: "path", d: "M 86 162 C 92 162 96 166 96 170", fill: "none", stroke: "#2A2150", strokeWidth: 2.5 },
      { kind: "path", d: "M 104 166 L 104 180 M 104 166 L 120 162", fill: "none", stroke: "#2A2150", strokeWidth: 2.5 },
      { kind: "ellipse", cx: 100, cy: 181, rx: 5, ry: 4, fill: "#FF5C8A", ...st },
      ...[[62, 156], [74, 162], [132, 162], [144, 156]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 2.6, fill: "#FFC23D", stroke: INK, strokeWidth: 1 })),
    ],
  },
  tambour: {
    // Tambour porté devant : une peau tendue, des cordes en zigzag, deux baguettes.
    shapes: [
      { kind: "path", d: "M 70 152 L 70 176 C 70 186 136 186 136 176 L 136 152 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 70 158 L 80 176 L 92 158 L 103 178 L 114 158 L 126 176 L 136 158", fill: "none", stroke: "#FFC23D", strokeWidth: 2 },
      { kind: "path", d: "M 70 174 C 70 182 136 182 136 174", fill: "none", stroke: "#B8323A", strokeWidth: 3 },
      { kind: "ellipse", cx: 103, cy: 152, rx: 33, ry: 8, fill: "#FFF4D6", ...st },
      { kind: "ellipse", cx: 103, cy: 152, rx: 28, ry: 6, fill: "none", stroke: "#E3D7B8", strokeWidth: 1.4 },
      { kind: "path", d: "M 150 120 L 116 148 M 160 132 L 122 152", fill: "none", stroke: "#B8865A", strokeWidth: 4 },
      { kind: "circle", cx: 151, cy: 119, r: 3.5, fill: "#FFFFFF", ...st },
      { kind: "circle", cx: 161, cy: 131, r: 3.5, fill: "#FFFFFF", ...st },
    ],
  },
  flute: {
    // Flûte à bec en bois : un bec arrondi avec sa fenêtre, deux bagues,
    // sept trous et un pavillon évasé. Dessinée debout puis penchée.
    fit: "translate(184 130) rotate(16) scale(0.88)",
    shapes: [
      { kind: "path", d: "M -5 -26 L 5 -26 L 4.5 30 L -4.5 30 Z", fill: "#E8B26A", ...st },
      { kind: "path", d: "M -5.5 31 L 5.5 31 L 8 49 C 8 53 -8 53 -8 49 Z", fill: "#E8B26A", ...st },
      { kind: "path", d: "M -4.5 -58 C -4.5 -61 4.5 -61 4.5 -58 L 6.5 -30 L -6.5 -30 Z", fill: "#E8B26A", ...st },
      { kind: "path", d: "M -4.5 -58 C -2 -56 2 -56 4.5 -58 L 4 -52 L -4 -52 Z", fill: "#D49A4E" },
      { kind: "rect", x: -3, y: -44, width: 6, height: 4, rx: 1, fill: "#5A3A22" },
      { kind: "rect", x: -7.5, y: -31, width: 15, height: 5, rx: 2, fill: "#C98F4E", stroke: INK, strokeWidth: 1.6 },
      { kind: "rect", x: -7, y: 28, width: 14, height: 5, rx: 2, fill: "#C98F4E", stroke: INK, strokeWidth: 1.6 },
      ...[-18, -10, -2, 6, 14, 22].map((y) => ({ kind: "circle" as const, cx: 0, cy: y, r: 2, fill: "#5A3A22" })),
      { kind: "circle", cx: -1.3, cy: 26, r: 1, fill: "#5A3A22" },
      { kind: "circle", cx: 1.3, cy: 26, r: 1, fill: "#5A3A22" },
      { kind: "path", d: "M -2.5 -24 L -2.3 26 M -3 -56 L -4 -32", fill: "none", stroke: "#C98F4E", strokeWidth: 0.9 },
    ],
  },
  micro: {
    // Micro de chanteur : une boule grillagée bien ronde, une bague rose,
    // un manche qui s'affine, un bouton et son fil.
    fit: "translate(184 126) rotate(12)",
    shapes: [
      { kind: "path", d: "M 0 41 C 0 50 -6 54 -12 58", fill: "none", stroke: "#2A2150", strokeWidth: 2.5 },
      { kind: "path", d: "M -9 -12 L 9 -12 L 5 40 C 5 43 -5 43 -5 40 Z", fill: "#3A3170", ...st },
      { kind: "rect", x: -2.5, y: 4, width: 5, height: 9, rx: 2, fill: "#3D8BFD", stroke: INK, strokeWidth: 1.2 },
      { kind: "path", d: "M -11 -17 L 11 -17 L 10 -10 L -10 -10 Z", fill: "#FF5C8A", ...st, strokeWidth: 3 },
      { kind: "circle", cx: 0, cy: -31, r: 15, fill: "#C9CCE0", ...st },
      { kind: "path", d: "M -10 -42 C -4 -40 4 -40 10 -42 M -14 -36 C -6 -33 6 -33 14 -36 M -15 -30 C -6 -27 6 -27 15 -30 M -14 -24 C -6 -21 6 -21 14 -24 M -10 -19 C -4 -17 4 -17 10 -19 M 0 -46 L 0 -16 M -7 -44.5 C -10.5 -37 -10.5 -25 -7 -17.5 M 7 -44.5 C 10.5 -37 10.5 -25 7 -17.5 M -12.5 -39 C -15 -33 -15 -28 -12.5 -22 M 12.5 -39 C 15 -33 15 -28 12.5 -22", fill: "none", stroke: "#8A8FB0", strokeWidth: 1.1 },
    ],
  },
  guitare: {
    // Guitare sèche : une caisse en huit bien symétrique, une rosace, un chevalet,
    // un manche avec ses frettes et une tête à mécaniques. Dessinée debout puis penchée.
    fit: "translate(178 128) rotate(16) scale(0.92)",
    shapes: [
      { kind: "path", d: "M 0 -15 C 9 -15 15 -9 15 0 C 15 6 11 9 11 12 C 11 15 20 18 20 30 C 20 42 11 48 0 48 C -11 48 -20 42 -20 30 C -20 18 -11 15 -11 12 C -11 9 -15 6 -15 0 C -15 -9 -9 -15 0 -15 Z", fill: "#E8963D", ...st },
      { kind: "path", d: "M 0 -11 C 7 -11 11 -6 11 0 C 11 6 7 10 7 12 C 7 16 16 19 16 30 C 16 39 9 44 0 44 C -9 44 -16 39 -16 30 C -16 19 -7 16 -7 12 C -7 10 -11 6 -11 0 C -11 -6 -7 -11 0 -11 Z", fill: "none", stroke: "#C9752A", strokeWidth: 1.2 },
      { kind: "circle", cx: 0, cy: 10, r: 8.5, fill: "none", stroke: "#8A4B1E", strokeWidth: 2 },
      { kind: "circle", cx: 0, cy: 10, r: 6, fill: "#3A2412" },
      { kind: "rect", x: -9, y: 32, width: 18, height: 4.5, rx: 2, fill: "#5A3A22", stroke: INK, strokeWidth: 1.4 },
      { kind: "rect", x: -3.8, y: -50, width: 7.6, height: 40, rx: 1.5, fill: "#6B4423", stroke: INK, strokeWidth: 2.5 },
      { kind: "path", d: "M -3.8 -42 L 3.8 -42 M -3.8 -35 L 3.8 -35 M -3.8 -28.5 L 3.8 -28.5 M -3.8 -22.5 L 3.8 -22.5 M -3.8 -17 L 3.8 -17", fill: "none", stroke: "#C9CCE0", strokeWidth: 1 },
      { kind: "path", d: "M -6.5 -66 L 6.5 -66 L 5 -49 L -5 -49 Z", fill: "#4A2E14", ...st },
      ...[[-9, -61], [-9, -54], [9, -61], [9, -54]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 2.2, fill: "#C9CCE0", stroke: INK, strokeWidth: 1 })),
      { kind: "path", d: "M -2 -49 L -2 34 M 0 -49 L 0 34 M 2 -49 L 2 34", fill: "none", stroke: "#F1E6D2", strokeWidth: 0.6 },
    ],
  },
  oreilles_chat: {
    fit: "translate(105.6 0) scale(1.055 1) translate(-103 0)",
    // Oreilles de chat sur un bonnet doux en fourrure tigrée, bord festonné :
    // des oreilles arrondies tournées vers l'extérieur, l'intérieur rose et duveteux.
    shapes: [
      { kind: "path", d: "M 44 54 C 36 36 32 16 38 0 C 56 6 74 16 90 30 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 162 54 C 170 36 174 16 168 0 C 150 6 132 16 116 30 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 51 44 C 46 31 44 18 47 9 C 59 15 70 22 80 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 155 44 C 160 31 162 18 159 9 C 147 15 136 22 126 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 54 40 l -3 -9 M 60 36 l -2 -10 M 66 34 l 0 -9 M 152 40 l 3 -9 M 146 36 l 2 -10 M 140 34 l 0 -9", fill: "none", stroke: "#FFE6EE", strokeWidth: 1.6 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 96 26 C 98 34 99 40 103 46 C 107 40 108 34 110 26 C 107 30 105 36 103 40 C 101 36 99 30 96 26 Z M 82 30 C 84 36 86 42 90 46 C 88 40 87 34 87 28 Z M 124 30 C 122 36 120 42 116 46 C 118 40 119 34 119 28 Z", fill: "#D9622B" },
      { kind: "path", d: "M 48 60 C 54 56 60 54 66 54 C 60 58 54 60 48 62 Z M 158 60 C 152 56 146 54 140 54 C 146 58 152 60 158 62 Z", fill: "#D9622B" },
    ],
  },
  oreilles_chat_noir: {
    fit: "translate(105.6 0) scale(1.055 1) translate(-103 0)",
    // Oreilles de chat noir : bonnet de fourrure noire festonné, oreilles arrondies, intérieur rose.
    // des oreilles arrondies tournées vers l'extérieur, l'intérieur rose et duveteux.
    shapes: [
      { kind: "path", d: "M 44 54 C 36 36 32 16 38 0 C 56 6 74 16 90 30 Z", fill: "#34303F", ...st },
      { kind: "path", d: "M 162 54 C 170 36 174 16 168 0 C 150 6 132 16 116 30 Z", fill: "#34303F", ...st },
      { kind: "path", d: "M 51 44 C 46 31 44 18 47 9 C 59 15 70 22 80 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 155 44 C 160 31 162 18 159 9 C 147 15 136 22 126 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 54 40 l -3 -9 M 60 36 l -2 -10 M 66 34 l 0 -9 M 152 40 l 3 -9 M 146 36 l 2 -10 M 140 34 l 0 -9", fill: "none", stroke: "#FFD3E0", strokeWidth: 1.6 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#34303F", ...st },
      { kind: "path", d: "M 96 26 C 98 34 99 40 103 46 C 107 40 108 34 110 26 C 107 30 105 36 103 40 C 101 36 99 30 96 26 Z M 82 30 C 84 36 86 42 90 46 C 88 40 87 34 87 28 Z M 124 30 C 122 36 120 42 116 46 C 118 40 119 34 119 28 Z", fill: "#26222F" },
      { kind: "path", d: "M 48 60 C 54 56 60 54 66 54 C 60 58 54 60 48 62 Z M 158 60 C 152 56 146 54 140 54 C 146 58 152 60 158 62 Z", fill: "#26222F" },
    ],
  },
  oreilles_chien_blanc: {
    // Oreilles de chien blanc : bonnet de fourrure blanche festonné, grandes oreilles tombantes douces.
    shapes: [
      { kind: "path", d: "M 33.0 80 C 28.7 44 64.6 22 105.8 22 C 146.9 22 182.8 44 178.5 80 Q 172.1 81.2 169.3 75.4 Q 162.5 77.2 158.4 71.7 Q 151.4 74.0 146.3 68.8 Q 139.2 71.5 133.3 66.7 Q 126.1 69.9 119.7 65.4 Q 112.6 69.1 105.8 65.0 Q 98.9 69.1 91.8 65.4 Q 85.4 69.9 78.2 66.7 Q 72.3 71.5 65.2 68.8 Q 60.1 74.0 53.1 71.7 Q 49.0 77.2 42.2 75.4 Q 39.4 81.2 33.0 80.0 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 86 30 Q 90 38 88 46 M 104 26 Q 106 36 104 44 M 122 30 Q 120 38 122 46", fill: "none", stroke: "#E6DDD0", strokeWidth: 1.6 },
      { kind: "path", d: "M 64.6 36 C 52 32 38 46 33.8 72 C 29.6 98 35.2 116 45 116 C 54.8 116 59 100 60.4 84 C 61.8 66 66 50 70.2 42 Z M 146.9 36 C 159.5 32 173.5 46 177.7 72 C 181.9 98 176.3 116 166.5 116 C 156.7 116 152.5 100 151.1 84 C 149.7 66 145.5 50 141.3 42 Z", fill: "#FFFDF8", ...st },
      { kind: "path", d: "M 60.4 46 C 52 46 43.6 58 40.8 78 C 38 96 40.8 106 46.4 106 C 52 106 54.8 94 56.2 80 C 57.6 66 59 56 61.8 50 Z M 151.1 46 C 159.5 46 167.9 58 170.7 78 C 173.5 96 170.7 106 165.1 106 C 159.5 106 156.7 94 155.3 80 C 153.9 66 152.5 56 149.7 50 Z", fill: "#F1E7DA" },
    ],
  },
  oreilles_chat_blanc: {
    fit: "translate(105.6 0) scale(1.055 1) translate(-103 0)",
    // Oreilles de chat blanc : bonnet de fourrure blanche festonné, oreilles arrondies, intérieur rose.
    // des oreilles arrondies tournées vers l'extérieur, l'intérieur rose et duveteux.
    shapes: [
      { kind: "path", d: "M 44 54 C 36 36 32 16 38 0 C 56 6 74 16 90 30 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 162 54 C 170 36 174 16 168 0 C 150 6 132 16 116 30 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 51 44 C 46 31 44 18 47 9 C 59 15 70 22 80 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 155 44 C 160 31 162 18 159 9 C 147 15 136 22 126 31 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 54 40 l -3 -9 M 60 36 l -2 -10 M 66 34 l 0 -9 M 152 40 l 3 -9 M 146 36 l 2 -10 M 140 34 l 0 -9", fill: "none", stroke: "#FFFFFF", strokeWidth: 1.6 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 96 26 C 98 34 99 40 103 46 C 107 40 108 34 110 26 C 107 30 105 36 103 40 C 101 36 99 30 96 26 Z M 82 30 C 84 36 86 42 90 46 C 88 40 87 34 87 28 Z M 124 30 C 122 36 120 42 116 46 C 118 40 119 34 119 28 Z", fill: "#ECE5DA" },
      { kind: "path", d: "M 48 60 C 54 56 60 54 66 54 C 60 58 54 60 48 62 Z M 158 60 C 152 56 146 54 140 54 C 146 58 152 60 158 62 Z", fill: "#ECE5DA" },
    ],
  },
  oreilles_ours: {
    // Grandes oreilles d'ourson rondes sur un bonnet doux.
    shapes: [
      { kind: "circle", cx: 46, cy: 34, r: 25, fill: "#A0652E", ...st },
      { kind: "circle", cx: 165.5, cy: 34, r: 25, fill: "#A0652E", ...st },
      { kind: "circle", cx: 46, cy: 37, r: 13.5, fill: "#E8B98A" },
      { kind: "circle", cx: 165.5, cy: 37, r: 13.5, fill: "#E8B98A" },
      { kind: "path", d: "M 33 80 C 31 38 66 18 105.75 18 C 145 18 180 38 178.5 80 C 144 56 68 56 33 80 Z", fill: "#A0652E", ...st },
      { kind: "path", d: "M 33 80 C 68 56 144 56 178.5 80 L 178.5 88 C 144 64 68 64 33 88 Z", fill: "#8B5428", ...st },
      { kind: "path", d: "M 70 30 C 86 23 104 21 120 24", fill: "none", stroke: "#7A4A1E", strokeWidth: 1.6 },
      { kind: "path", d: "M 38 32 q 4 -4 8 0 M 40 40 q 4 -4 8 0 M 160 32 q 4 -4 8 0 M 162 40 q 4 -4 8 0", fill: "none", stroke: "#D49A6A", strokeWidth: 1.2 },
      { kind: "path", d: "M 105.75 20 C 103.75 34 103.75 48 105.75 60", fill: "none", stroke: "#8B5428", strokeWidth: 1.6 },
    ],
  },
  moustaches_chat: {
    // Museau de chat qui cache la bouche : deux joues rebondies, une truffe rose
    // et de longues moustaches.
    shapes: [
      { kind: "path", d: "M 87.6 126.7 Q 63 122.9 40 113 Q 63.2 122 88.4 123.3 Z M 88 131.8 Q 62 134 36 130 Q 62 133.1 88 128.2 Z M 88.6 136.7 Q 66.2 146.3 42 150 Q 66 145.4 87.4 133.3 Z M 118.4 126.7 Q 143 122.9 166 113 Q 142.8 122 117.6 123.3 Z M 118 131.8 Q 144 134 170 130 Q 144 133.1 118 128.2 Z M 117.4 136.7 Q 139.8 146.3 164 150 Q 140 145.4 118.6 133.3 Z", fill: "#6E3558" },
      { kind: "ellipse", cx: 94, cy: 136, rx: 13, ry: 12, fill: "#FFE6EE", stroke: "#B98AA0", strokeWidth: 2 },
      { kind: "ellipse", cx: 112, cy: 136, rx: 13, ry: 12, fill: "#FFE6EE", stroke: "#B98AA0", strokeWidth: 2 },
      { kind: "ellipse", cx: 103, cy: 144, rx: 7, ry: 5, fill: "#FFD1DF" },
      { kind: "path", d: "M 97 123 L 109 123 C 109 127 105 130 103 130 C 101 130 97 127 97 123 Z", fill: "#FF8FB1", ...st, strokeWidth: 2.5 },
      ...[[89, 131], [94, 137], [87, 137], [117, 131], [112, 137], [119, 137]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.2, fill: "#C98AA0" })),
      { kind: "path", d: "M 103 130 L 103 134", fill: "none", stroke: "#2A2150", strokeWidth: 1.6 },
    ],
  },
  moustaches_chat_blanc: {
    // Museau de chat blanc qui cache la bouche, et de grands yeux bleus de chat.
    shapes: [
      { kind: "ellipse", cx: 82, cy: 101, rx: 11.5, ry: 14.5, fill: "#2F8FE8", stroke: "#1F1A3D", strokeWidth: 2 },
      { kind: "ellipse", cx: 82, cy: 104, rx: 7.5, ry: 8.5, fill: "#7CC8FF" },
      { kind: "circle", cx: 77.6, cy: 104.8, r: 1.8, fill: "#FFFFFF" },
      { kind: "ellipse", cx: 122, cy: 101, rx: 11.5, ry: 14.5, fill: "#2F8FE8", stroke: "#1F1A3D", strokeWidth: 2 },
      { kind: "ellipse", cx: 122, cy: 104, rx: 7.5, ry: 8.5, fill: "#7CC8FF" },
      { kind: "circle", cx: 117.6, cy: 104.8, r: 1.8, fill: "#FFFFFF" },
      { kind: "path", d: "M 87.6 126.7 Q 63 122.9 40 113 Q 63.2 122 88.4 123.3 Z M 88 131.8 Q 62 134 36 130 Q 62 133.1 88 128.2 Z M 88.6 136.7 Q 66.2 146.3 42 150 Q 66 145.4 87.4 133.3 Z M 118.4 126.7 Q 143 122.9 166 113 Q 142.8 122 117.6 123.3 Z M 118 131.8 Q 144 134 170 130 Q 144 133.1 118 128.2 Z M 117.4 136.7 Q 139.8 146.3 164 150 Q 140 145.4 118.6 133.3 Z", fill: "#6E3558" },
      { kind: "ellipse", cx: 94, cy: 136, rx: 13, ry: 12, fill: "#FFFDFB", stroke: "#B98AA0", strokeWidth: 2 },
      { kind: "ellipse", cx: 112, cy: 136, rx: 13, ry: 12, fill: "#FFFDFB", stroke: "#B98AA0", strokeWidth: 2 },
      { kind: "ellipse", cx: 103, cy: 144, rx: 7, ry: 5, fill: "#F4EEE8" },
      { kind: "path", d: "M 97 123 L 109 123 C 109 127 105 130 103 130 C 101 130 97 127 97 123 Z", fill: "#FF8FB1", ...st, strokeWidth: 2.5 },
      ...[[89, 131], [94, 137], [87, 137], [117, 131], [112, 137], [119, 137]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.2, fill: "#C98AA0" })),
      { kind: "path", d: "M 103 130 L 103 134", fill: "none", stroke: "#2A2150", strokeWidth: 1.6 },
    ],
  },
  museau_chien: {
    // Museau de chiot : une truffe brune et une petite langue.
    shapes: [
      { kind: "ellipse", cx: 102, cy: 131, rx: 20, ry: 17, fill: "#F5E2C8", ...st },
      { kind: "path", d: "M 102 124 L 102 132 M 102 132 C 98 136 94 136 92 133 M 102 132 C 106 136 110 136 112 133", fill: "none", stroke: "#5A3A22", strokeWidth: 2 },
      { kind: "ellipse", cx: 102, cy: 120, rx: 8, ry: 5.5, fill: "#3E2716", ...st },
      { kind: "path", d: "M 98 135 C 98 142 106 142 106 135 Z", fill: "#FF5C8A", stroke: "#D63D6C", strokeWidth: 1.4 },
      ...[[90, 126], [88, 131], [114, 126], [116, 131]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1, fill: "#B8865A" })),
      { kind: "path", d: "M 98 118 C 100 117 103 117 105 118", fill: "none", stroke: "#6B4A33", strokeWidth: 1.2 },
      { kind: "path", d: "M 102 136 L 102 140", fill: "none", stroke: "#D63D6C", strokeWidth: 1 },
    ],
  },
  moustaches_chat_noir: {
    // Museau de chat noir qui cache la bouche : joues noires, truffe rose, moustaches blanches.
    shapes: [
      { kind: "path", d: "M 87.6 126.7 Q 63 122.9 40 113 Q 63.2 122 88.4 123.3 Z M 88 131.8 Q 62 134 36 130 Q 62 133.1 88 128.2 Z M 88.6 136.7 Q 66.2 146.3 42 150 Q 66 145.4 87.4 133.3 Z M 118.4 126.7 Q 143 122.9 166 113 Q 142.8 122 117.6 123.3 Z M 118 131.8 Q 144 134 170 130 Q 144 133.1 118 128.2 Z M 117.4 136.7 Q 139.8 146.3 164 150 Q 140 145.4 118.6 133.3 Z", fill: "#FFFFFF" },
      { kind: "ellipse", cx: 94, cy: 136, rx: 13, ry: 12, fill: "#34303F", stroke: "#4A4458", strokeWidth: 2 },
      { kind: "ellipse", cx: 112, cy: 136, rx: 13, ry: 12, fill: "#34303F", stroke: "#4A4458", strokeWidth: 2 },
      { kind: "ellipse", cx: 103, cy: 144, rx: 7, ry: 5, fill: "#26222F" },
      { kind: "path", d: "M 97 123 L 109 123 C 109 127 105 130 103 130 C 101 130 97 127 97 123 Z", fill: "#FF8FB1", ...st, strokeWidth: 2.5 },
      ...[[89, 131], [94, 137], [87, 137], [117, 131], [112, 137], [119, 137]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.2, fill: "#5A5468" })),
      { kind: "path", d: "M 103 130 L 103 134", fill: "none", stroke: "#2A2150", strokeWidth: 1.6 },
    ],
  },
  museau_chien_blanc: {
    // Museau de chien blanc : une truffe noire et une petite langue.
    shapes: [
      { kind: "ellipse", cx: 102, cy: 131, rx: 20, ry: 17, fill: "#FFFDF8", ...st },
      { kind: "path", d: "M 102 124 L 102 132 M 102 132 C 98 136 94 136 92 133 M 102 132 C 106 136 110 136 112 133", fill: "none", stroke: "#4A3F48", strokeWidth: 2 },
      { kind: "ellipse", cx: 102, cy: 120, rx: 8, ry: 5.5, fill: "#2A2430", ...st },
      { kind: "path", d: "M 98 135 C 98 142 106 142 106 135 Z", fill: "#FF5C8A", stroke: "#D63D6C", strokeWidth: 1.4 },
      ...[[90, 126], [88, 131], [114, 126], [116, 131]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1, fill: "#C9BDAE" })),
      { kind: "path", d: "M 98 118 C 100 117 103 117 105 118", fill: "none", stroke: "#4A4452", strokeWidth: 1.2 },
      { kind: "path", d: "M 102 136 L 102 140", fill: "none", stroke: "#D63D6C", strokeWidth: 1 },
    ],
  },
  queue_renard: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-3 0)",
    // Queue de renard touffue : large, mèches de poils, bout blanc ; la base est cachée derrière Cervelle.
    shapes: [
      { kind: "path", d: "M 117.2 120.0 L 117.5 122.0 L 117.8 124.0 L 118.2 126.1 L 118.6 128.1 L 119.1 130.1 L 119.6 132.2 L 120.2 134.2 Q 120.2 134.2 117.7 134.7 L 120.8 136.2 L 121.5 138.2 L 122.2 140.2 L 123.0 142.2 L 123.9 144.1 L 124.8 146.1 L 125.8 148.1 L 126.8 150.0 Q 126.8 150.0 124.6 151.1 L 127.9 151.9 L 129.0 153.8 L 130.2 155.7 L 131.5 157.6 L 132.9 159.4 L 134.3 161.2 L 135.7 163.1 L 137.2 164.8 Q 137.2 164.8 135.4 166.4 L 138.8 166.6 L 140.5 168.3 L 142.2 170.0 L 144.0 171.7 L 145.8 173.3 L 147.7 174.9 L 150.1 176.8 L 153.5 178.7 Q 153.5 178.7 153.5 181.3 L 156.8 180.4 L 160.2 181.8 L 163.6 182.9 L 167.0 183.8 L 170.5 184.4 L 174.0 184.6 L 177.5 184.6 L 181.0 184.2 Q 181.0 184.2 182.4 186.2 L 184.4 183.4 L 187.7 182.3 L 190.8 180.9 L 193.7 179.2 L 196.4 177.2 L 198.9 175.0 L 201.2 172.7 L 203.2 170.1 Q 203.2 170.1 205.5 170.9 L 205.0 167.5 L 206.6 164.7 L 208.0 161.8 L 209.2 158.8 L 210.2 155.8 L 211.1 152.7 L 211.8 149.5 L 212.4 146.2 Q 212.4 146.2 214.7 145.7 L 212.8 142.9 L 213.0 139.5 L 213.2 136.1 L 213.1 132.6 L 213.0 129.3 L 212.9 126.9 L 212.7 124.5 L 212.5 122.1 Q 212.5 122.1 214.7 122.2 L 212.2 119.8 L 211.9 117.5 L 211.5 115.3 L 211.1 113.2 L 210.6 111.1 L 210.1 109.0 L 209.6 107.0 L 209.0 105.0 Q 209.0 105.0 210.9 105.4 L 208.4 103.1 L 207.8 101.2 L 207.1 99.3 L 206.4 97.4 L 205.7 95.6 L 205.0 93.7 L 204.3 91.9 L 203.6 90.0 Q 203.6 90.0 205.2 90.7 L 202.9 88.1 L 202.2 86.2 L 201.5 84.3 L 200.8 82.3 L 200.2 80.2 L 199.5 78.1 L 198.9 75.9 L 198.2 73.6 L 197.6 71.2 L 196.9 68.7 L 196.0 66.0 L 196.0 66.0 L 193.9 68.1 L 192.3 70.2 L 190.9 72.5 L 189.6 74.7 L 188.5 77.0 L 187.5 79.3 L 186.5 81.6 Q 186.5 81.6 183.5 86.6 L 185.7 84.0 L 185.0 86.3 L 184.3 88.6 L 183.8 90.9 L 183.3 93.2 L 182.9 95.5 L 182.6 97.8 L 182.3 100.1 Q 182.3 100.1 180.3 105.2 L 182.1 102.3 L 182.0 104.5 L 181.9 106.7 L 181.8 108.8 L 181.8 110.9 L 181.9 113.0 L 181.9 115.1 L 182.0 117.1 Q 182.0 117.1 180.3 122.0 L 182.1 119.1 L 182.3 121.0 L 182.4 123.0 L 182.6 124.9 L 182.8 126.8 L 182.9 128.8 L 183.0 130.7 L 183.1 133.4 Q 183.1 133.4 180.9 138.3 L 183.2 135.7 L 183.1 137.9 L 182.9 139.9 L 182.7 141.9 L 182.4 143.7 L 182.0 145.4 L 181.6 147.0 L 181.1 148.4 Q 181.1 148.4 177.5 151.1 L 180.6 149.6 L 180.1 150.7 L 179.5 151.6 L 179.0 152.4 L 178.5 153.0 L 178.1 153.5 L 177.7 153.8 L 177.3 154.1 Q 177.3 154.1 173.6 153.5 L 177.0 154.3 L 176.7 154.4 L 176.4 154.5 L 176.0 154.6 L 175.5 154.6 L 174.9 154.7 L 174.1 154.6 L 173.2 154.4 Q 173.2 154.4 170.2 151.3 L 172.1 154.2 L 170.8 153.7 L 169.3 153.1 L 167.7 152.3 L 165.9 151.2 L 164.8 150.6 L 163.2 149.8 L 161.7 148.9 Q 161.7 148.9 159.6 144.6 L 160.3 148.0 L 158.8 147.0 L 157.5 146.1 L 156.1 145.1 L 154.8 144.1 L 153.6 143.1 L 152.3 142.1 L 151.1 141.0 Q 151.1 141.0 150.0 136.5 L 150.0 139.9 L 148.9 138.8 L 147.8 137.7 L 146.7 136.5 L 145.7 135.3 L 144.7 134.1 L 143.7 132.9 L 142.8 131.6 Q 142.8 131.6 142.7 127.0 L 141.9 130.3 L 141.1 129.0 L 140.2 127.7 L 139.4 126.3 L 138.7 124.9 L 138.0 123.5 L 137.3 122.1 L 136.6 120.6 Q 136.6 120.6 137.4 116.0 L 136.0 119.1 L 135.4 117.6 L 134.8 116.0 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 209.6 107.0 L 209.0 105.0 L 208.4 103.1 L 207.8 101.2 L 207.1 99.3 L 206.4 97.4 L 205.7 95.6 L 205.0 93.7 L 204.3 91.9 L 203.6 90.0 L 202.9 88.1 L 202.2 86.2 L 201.5 84.3 L 200.8 82.3 L 200.2 80.2 L 199.5 78.1 L 198.9 75.9 L 198.2 73.6 L 197.6 71.2 L 196.9 68.7 L 196.0 66.0 L 193.9 68.1 L 192.3 70.2 L 190.9 72.5 L 189.6 74.7 L 188.5 77.0 L 187.5 79.3 L 186.5 81.6 L 185.7 84.0 L 185.0 86.3 L 184.3 88.6 L 183.8 90.9 L 183.3 93.2 L 182.9 95.5 L 182.6 97.8 L 182.3 100.1 L 182.1 102.3 L 182.0 104.5 L 181.9 106.7 L 181.8 108.8 L 181.8 110.9 L 187.1 103.8 L 192.9 109.4 L 197.4 102.5 L 204.0 107.8 L 207.8 101.2 Z", fill: "#FFF4EA", ...st },
      { kind: "path", d: "M 177.0 176.3 Q 199.7 164.2 202.2 132.9 M 184.9 160.5 Q 191.1 140.7 193.5 115.5 M 170.4 159.9 Q 179.1 156.8 190.8 149.8 M 196.4 156.6 Q 201.1 132.9 197.6 112.9", fill: "none", stroke: "#EE7A30", strokeWidth: 1.8 },
    ],
  },
  queue_chat: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-6 0)",
    // Queue de chat tigrée : épaisse à la base (bien cachée derrière Cervelle), plus fine vers le bout foncé.
    shapes: [
      { kind: "path", d: "M 110.1 111.5 L 110.4 113.3 L 110.7 115.1 L 111.1 116.9 L 111.4 118.7 L 111.9 120.5 L 112.4 122.2 L 112.9 124.0 L 113.5 125.8 L 114.1 127.5 L 114.7 129.2 L 115.5 131.0 L 116.3 132.7 L 117.1 134.3 L 118.0 136.0 L 119.0 137.6 L 120.0 139.2 L 121.1 140.8 L 122.3 142.3 L 123.5 143.8 L 124.9 145.3 L 126.2 146.7 L 127.7 148.1 L 129.2 149.4 L 130.8 150.6 L 132.5 151.8 L 134.2 152.9 L 136.0 154.0 L 137.8 155.0 L 139.7 155.9 L 141.1 156.5 L 145.9 158.8 L 150.6 160.7 L 155.2 162.4 L 159.7 163.7 L 164.1 164.6 L 168.4 165.2 L 172.6 165.5 L 176.6 165.5 L 180.5 165.1 L 184.2 164.5 L 187.8 163.5 L 191.2 162.2 L 194.4 160.6 L 197.4 158.8 L 200.1 156.6 L 202.6 154.2 L 204.7 151.7 L 206.6 148.9 L 208.2 145.9 L 209.4 142.9 L 210.3 139.7 L 211.0 136.5 L 211.3 133.2 L 211.3 129.8 L 211.0 126.5 L 210.4 123.1 L 209.5 119.8 L 208.3 116.6 L 206.8 113.3 L 205.1 110.3 L 204.2 108.8 L 203.4 107.3 L 202.7 105.8 L 202.1 104.4 L 201.6 103.0 L 201.2 101.6 L 200.8 100.3 L 200.5 99.0 L 200.3 97.7 L 200.2 96.5 L 200.2 95.4 L 200.2 94.3 L 200.2 93.2 L 200.3 92.3 L 200.5 91.3 L 200.7 90.5 L 201.0 89.7 L 201.3 88.9 L 201.6 88.2 L 201.9 87.6 L 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 L 188.1 77.9 L 187.0 79.6 L 186.0 81.3 L 185.1 83.1 L 184.4 85.0 L 183.7 86.9 L 183.2 88.9 L 182.9 90.9 L 182.6 93.0 L 182.5 95.1 L 182.5 97.2 L 182.6 99.4 L 182.8 101.6 L 183.1 103.8 L 183.6 106.1 L 184.2 108.3 L 184.9 110.6 L 185.7 112.9 L 186.6 115.1 L 187.7 117.4 L 188.9 119.7 L 190.0 121.7 L 190.8 123.5 L 191.3 125.4 L 191.8 127.1 L 192.0 128.8 L 192.1 130.4 L 192.0 132.0 L 191.8 133.5 L 191.5 134.9 L 191.0 136.2 L 190.5 137.4 L 189.8 138.5 L 189.0 139.5 L 188.2 140.5 L 187.2 141.4 L 186.0 142.2 L 184.8 142.9 L 183.3 143.5 L 181.8 144.1 L 180.0 144.5 L 178.0 144.8 L 175.8 144.9 L 173.5 144.8 L 170.9 144.6 L 168.1 144.1 L 165.0 143.4 L 161.8 142.4 L 158.4 141.1 L 154.8 139.5 L 150.9 137.5 L 149.1 136.6 L 148.0 136.0 L 147.0 135.4 L 146.0 134.8 L 145.1 134.1 L 144.3 133.4 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.4 130.4 L 140.7 129.6 L 140.1 128.8 L 139.6 127.9 L 139.0 127.0 L 138.5 126.1 L 138.0 125.2 L 137.6 124.2 L 137.1 123.2 L 136.7 122.1 L 136.4 121.1 L 136.0 119.9 L 135.7 118.8 L 135.4 117.6 L 135.1 116.4 L 134.8 115.2 L 134.6 113.9 L 134.4 112.6 L 134.2 111.3 L 134.0 109.9 L 133.9 108.5 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 176.5 164.0 Q 184.8 153.8 175.9 146.4 M 199.1 155.5 Q 198.2 143.7 188.1 142.5 M 209.5 136.2 Q 201.5 127.6 193.3 133.7 M 207.0 117.1 Q 196.0 113.1 192.1 123.0 M 200.8 104.9 Q 192.0 102.1 186.2 110.1 M 198.8 95.4 Q 191.8 90.6 183.8 95.1 M 199.8 89.2 Q 195.0 82.8 186.3 83.6 M 201.3 86.2 Q 198.6 79.0 190.3 77.2", fill: "none", stroke: "#D9622B", strokeWidth: 4.5 },
      { kind: "path", d: "M 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 Z", fill: "#C4572A", ...st },
    ],
  },
  queue_chat_noir: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-6 0)",
    // Queue de chat noir : épaisse à la base (cachée derrière Cervelle), toute noire.
    shapes: [
      { kind: "path", d: "M 110.1 111.5 L 110.4 113.3 L 110.7 115.1 L 111.1 116.9 L 111.4 118.7 L 111.9 120.5 L 112.4 122.2 L 112.9 124.0 L 113.5 125.8 L 114.1 127.5 L 114.7 129.2 L 115.5 131.0 L 116.3 132.7 L 117.1 134.3 L 118.0 136.0 L 119.0 137.6 L 120.0 139.2 L 121.1 140.8 L 122.3 142.3 L 123.5 143.8 L 124.9 145.3 L 126.2 146.7 L 127.7 148.1 L 129.2 149.4 L 130.8 150.6 L 132.5 151.8 L 134.2 152.9 L 136.0 154.0 L 137.8 155.0 L 139.7 155.9 L 141.1 156.5 L 145.9 158.8 L 150.6 160.7 L 155.2 162.4 L 159.7 163.7 L 164.1 164.6 L 168.4 165.2 L 172.6 165.5 L 176.6 165.5 L 180.5 165.1 L 184.2 164.5 L 187.8 163.5 L 191.2 162.2 L 194.4 160.6 L 197.4 158.8 L 200.1 156.6 L 202.6 154.2 L 204.7 151.7 L 206.6 148.9 L 208.2 145.9 L 209.4 142.9 L 210.3 139.7 L 211.0 136.5 L 211.3 133.2 L 211.3 129.8 L 211.0 126.5 L 210.4 123.1 L 209.5 119.8 L 208.3 116.6 L 206.8 113.3 L 205.1 110.3 L 204.2 108.8 L 203.4 107.3 L 202.7 105.8 L 202.1 104.4 L 201.6 103.0 L 201.2 101.6 L 200.8 100.3 L 200.5 99.0 L 200.3 97.7 L 200.2 96.5 L 200.2 95.4 L 200.2 94.3 L 200.2 93.2 L 200.3 92.3 L 200.5 91.3 L 200.7 90.5 L 201.0 89.7 L 201.3 88.9 L 201.6 88.2 L 201.9 87.6 L 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 L 188.1 77.9 L 187.0 79.6 L 186.0 81.3 L 185.1 83.1 L 184.4 85.0 L 183.7 86.9 L 183.2 88.9 L 182.9 90.9 L 182.6 93.0 L 182.5 95.1 L 182.5 97.2 L 182.6 99.4 L 182.8 101.6 L 183.1 103.8 L 183.6 106.1 L 184.2 108.3 L 184.9 110.6 L 185.7 112.9 L 186.6 115.1 L 187.7 117.4 L 188.9 119.7 L 190.0 121.7 L 190.8 123.5 L 191.3 125.4 L 191.8 127.1 L 192.0 128.8 L 192.1 130.4 L 192.0 132.0 L 191.8 133.5 L 191.5 134.9 L 191.0 136.2 L 190.5 137.4 L 189.8 138.5 L 189.0 139.5 L 188.2 140.5 L 187.2 141.4 L 186.0 142.2 L 184.8 142.9 L 183.3 143.5 L 181.8 144.1 L 180.0 144.5 L 178.0 144.8 L 175.8 144.9 L 173.5 144.8 L 170.9 144.6 L 168.1 144.1 L 165.0 143.4 L 161.8 142.4 L 158.4 141.1 L 154.8 139.5 L 150.9 137.5 L 149.1 136.6 L 148.0 136.0 L 147.0 135.4 L 146.0 134.8 L 145.1 134.1 L 144.3 133.4 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.4 130.4 L 140.7 129.6 L 140.1 128.8 L 139.6 127.9 L 139.0 127.0 L 138.5 126.1 L 138.0 125.2 L 137.6 124.2 L 137.1 123.2 L 136.7 122.1 L 136.4 121.1 L 136.0 119.9 L 135.7 118.8 L 135.4 117.6 L 135.1 116.4 L 134.8 115.2 L 134.6 113.9 L 134.4 112.6 L 134.2 111.3 L 134.0 109.9 L 133.9 108.5 Z", fill: "#34303F", ...st },
      { kind: "path", d: "M 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 Z", fill: "#1E1B27", ...st },
    ],
  },
  queue_chien_blanc: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-6 0)",
    // Queue de chien blanc : touffue, bien cachée derrière Cervelle à la base.
    shapes: [
      { kind: "path", d: "M 110.1 111.5 L 110.4 113.3 L 110.7 115.1 L 111.1 116.9 L 111.4 118.7 L 111.9 120.5 L 112.4 122.2 L 112.9 124.0 L 113.5 125.8 L 114.1 127.5 L 114.7 129.2 L 115.5 131.0 L 116.3 132.7 L 117.1 134.3 L 118.0 136.0 L 119.0 137.6 L 120.0 139.2 L 121.1 140.8 L 122.3 142.3 L 123.5 143.8 L 124.9 145.3 L 126.2 146.7 L 127.7 148.1 L 129.2 149.4 L 130.8 150.6 L 132.5 151.8 L 134.2 152.9 L 136.0 154.0 L 137.8 155.0 L 139.7 155.9 L 141.1 156.5 L 145.9 158.8 L 150.6 160.7 L 155.2 162.4 L 159.7 163.7 L 164.1 164.6 L 168.4 165.2 L 172.6 165.5 L 176.6 165.5 L 180.5 165.1 L 184.2 164.5 L 187.8 163.5 L 191.2 162.2 L 194.4 160.6 L 197.4 158.8 L 200.1 156.6 L 202.6 154.2 L 204.7 151.7 L 206.6 148.9 L 208.2 145.9 L 209.4 142.9 L 210.3 139.7 L 211.0 136.5 L 211.3 133.2 L 211.3 129.8 L 211.0 126.5 L 210.4 123.1 L 209.5 119.8 L 208.3 116.6 L 206.8 113.3 L 205.1 110.3 L 204.2 108.8 L 203.4 107.3 L 202.7 105.8 L 202.1 104.4 L 201.6 103.0 L 201.2 101.6 L 200.8 100.3 L 200.5 99.0 L 200.3 97.7 L 200.2 96.5 L 200.2 95.4 L 200.2 94.3 L 200.2 93.2 L 200.3 92.3 L 200.5 91.3 L 200.7 90.5 L 201.0 89.7 L 201.3 88.9 L 201.6 88.2 L 201.9 87.6 L 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 L 188.1 77.9 L 187.0 79.6 L 186.0 81.3 L 185.1 83.1 L 184.4 85.0 L 183.7 86.9 L 183.2 88.9 L 182.9 90.9 L 182.6 93.0 L 182.5 95.1 L 182.5 97.2 L 182.6 99.4 L 182.8 101.6 L 183.1 103.8 L 183.6 106.1 L 184.2 108.3 L 184.9 110.6 L 185.7 112.9 L 186.6 115.1 L 187.7 117.4 L 188.9 119.7 L 190.0 121.7 L 190.8 123.5 L 191.3 125.4 L 191.8 127.1 L 192.0 128.8 L 192.1 130.4 L 192.0 132.0 L 191.8 133.5 L 191.5 134.9 L 191.0 136.2 L 190.5 137.4 L 189.8 138.5 L 189.0 139.5 L 188.2 140.5 L 187.2 141.4 L 186.0 142.2 L 184.8 142.9 L 183.3 143.5 L 181.8 144.1 L 180.0 144.5 L 178.0 144.8 L 175.8 144.9 L 173.5 144.8 L 170.9 144.6 L 168.1 144.1 L 165.0 143.4 L 161.8 142.4 L 158.4 141.1 L 154.8 139.5 L 150.9 137.5 L 149.1 136.6 L 148.0 136.0 L 147.0 135.4 L 146.0 134.8 L 145.1 134.1 L 144.3 133.4 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.4 130.4 L 140.7 129.6 L 140.1 128.8 L 139.6 127.9 L 139.0 127.0 L 138.5 126.1 L 138.0 125.2 L 137.6 124.2 L 137.1 123.2 L 136.7 122.1 L 136.4 121.1 L 136.0 119.9 L 135.7 118.8 L 135.4 117.6 L 135.1 116.4 L 134.8 115.2 L 134.6 113.9 L 134.4 112.6 L 134.2 111.3 L 134.0 109.9 L 133.9 108.5 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 Z", fill: "#EFE7DC", ...st },
    ],
  },
  queue_chat_blanc: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-6 0)",
    // Queue de chat blanc : épaisse à la base (cachée derrière Cervelle), toute blanche.
    shapes: [
      { kind: "path", d: "M 110.1 111.5 L 110.4 113.3 L 110.7 115.1 L 111.1 116.9 L 111.4 118.7 L 111.9 120.5 L 112.4 122.2 L 112.9 124.0 L 113.5 125.8 L 114.1 127.5 L 114.7 129.2 L 115.5 131.0 L 116.3 132.7 L 117.1 134.3 L 118.0 136.0 L 119.0 137.6 L 120.0 139.2 L 121.1 140.8 L 122.3 142.3 L 123.5 143.8 L 124.9 145.3 L 126.2 146.7 L 127.7 148.1 L 129.2 149.4 L 130.8 150.6 L 132.5 151.8 L 134.2 152.9 L 136.0 154.0 L 137.8 155.0 L 139.7 155.9 L 141.1 156.5 L 145.9 158.8 L 150.6 160.7 L 155.2 162.4 L 159.7 163.7 L 164.1 164.6 L 168.4 165.2 L 172.6 165.5 L 176.6 165.5 L 180.5 165.1 L 184.2 164.5 L 187.8 163.5 L 191.2 162.2 L 194.4 160.6 L 197.4 158.8 L 200.1 156.6 L 202.6 154.2 L 204.7 151.7 L 206.6 148.9 L 208.2 145.9 L 209.4 142.9 L 210.3 139.7 L 211.0 136.5 L 211.3 133.2 L 211.3 129.8 L 211.0 126.5 L 210.4 123.1 L 209.5 119.8 L 208.3 116.6 L 206.8 113.3 L 205.1 110.3 L 204.2 108.8 L 203.4 107.3 L 202.7 105.8 L 202.1 104.4 L 201.6 103.0 L 201.2 101.6 L 200.8 100.3 L 200.5 99.0 L 200.3 97.7 L 200.2 96.5 L 200.2 95.4 L 200.2 94.3 L 200.2 93.2 L 200.3 92.3 L 200.5 91.3 L 200.7 90.5 L 201.0 89.7 L 201.3 88.9 L 201.6 88.2 L 201.9 87.6 L 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 L 188.1 77.9 L 187.0 79.6 L 186.0 81.3 L 185.1 83.1 L 184.4 85.0 L 183.7 86.9 L 183.2 88.9 L 182.9 90.9 L 182.6 93.0 L 182.5 95.1 L 182.5 97.2 L 182.6 99.4 L 182.8 101.6 L 183.1 103.8 L 183.6 106.1 L 184.2 108.3 L 184.9 110.6 L 185.7 112.9 L 186.6 115.1 L 187.7 117.4 L 188.9 119.7 L 190.0 121.7 L 190.8 123.5 L 191.3 125.4 L 191.8 127.1 L 192.0 128.8 L 192.1 130.4 L 192.0 132.0 L 191.8 133.5 L 191.5 134.9 L 191.0 136.2 L 190.5 137.4 L 189.8 138.5 L 189.0 139.5 L 188.2 140.5 L 187.2 141.4 L 186.0 142.2 L 184.8 142.9 L 183.3 143.5 L 181.8 144.1 L 180.0 144.5 L 178.0 144.8 L 175.8 144.9 L 173.5 144.8 L 170.9 144.6 L 168.1 144.1 L 165.0 143.4 L 161.8 142.4 L 158.4 141.1 L 154.8 139.5 L 150.9 137.5 L 149.1 136.6 L 148.0 136.0 L 147.0 135.4 L 146.0 134.8 L 145.1 134.1 L 144.3 133.4 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.4 130.4 L 140.7 129.6 L 140.1 128.8 L 139.6 127.9 L 139.0 127.0 L 138.5 126.1 L 138.0 125.2 L 137.6 124.2 L 137.1 123.2 L 136.7 122.1 L 136.4 121.1 L 136.0 119.9 L 135.7 118.8 L 135.4 117.6 L 135.1 116.4 L 134.8 115.2 L 134.6 113.9 L 134.4 112.6 L 134.2 111.3 L 134.0 109.9 L 133.9 108.5 Z", fill: "#FBF8F3", ...st },
      { kind: "path", d: "M 202.3 87.0 L 202.7 86.5 L 203.1 86.0 L 203.6 85.6 L 204.1 85.2 L 204.6 84.9 L 205.1 84.6 L 205.7 84.3 L 206.4 84.1 L 207.1 83.9 A 8.0 8.0 0 0 0 204.9 68.1 L 202.8 68.4 L 200.9 68.9 L 199.0 69.5 L 197.1 70.3 L 195.4 71.3 L 193.7 72.4 L 192.1 73.6 L 190.7 74.9 L 189.3 76.4 Z", fill: "#F2ECE3", ...st },
    ],
  },
  collier_etoile: {
    // Une chaîne fine et une étoile filante en pendentif.
    shapes: [
      { kind: "path", d: "M 52 150 C 80 170 126 170 154 150", fill: "none", stroke: "#C98F0E", strokeWidth: 2 },
      { kind: "path", d: "M 90 172 C 80 170 72 168 64 172 M 92 176 C 82 176 74 178 68 182", fill: "none", stroke: "#FFC23D", strokeWidth: 2.5 },
      { kind: "path", d: "M 103 162 L 106.5 169.5 L 114.5 170.4 L 108.5 175.8 L 110.2 183.8 L 103 179.7 L 95.8 183.8 L 97.5 175.8 L 91.5 170.4 L 99.5 169.5 Z", fill: "#FFC23D", ...st },
      ...[60, 70, 80, 90, 116, 126, 136, 146].map((x) => ({ kind: "circle" as const, cx: x, cy: 150 + Math.round(Math.sin(((x - 52) / 102) * Math.PI) * 14), r: 1.3, fill: "none", stroke: "#C98F0E", strokeWidth: 1 })),
      { kind: "path", d: "M 103 166 L 103 179 M 96 172 L 110 172", fill: "none", stroke: "#E0A21E", strokeWidth: 1 },
    ],
  },
  jetpack: {
    layer: "behind",
    // Réacteur dorsal : deux réservoirs argentés et des flammes.
    shapes: [
      { kind: "path", d: "M 10 140 C 4 154 10 168 18 176 C 18 166 22 158 26 152 Z M 196 140 C 202 154 196 168 188 176 C 188 166 184 158 180 152 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 14 146 C 12 156 14 164 18 170 M 192 146 C 194 156 192 164 188 170", fill: "none", stroke: "#FFC23D", strokeWidth: 3 },
      { kind: "rect", x: 6, y: 82, width: 26, height: 60, rx: 12, fill: "#C9CCE0", ...st },
      { kind: "rect", x: 174, y: 82, width: 26, height: 60, rx: 12, fill: "#C9CCE0", ...st },
      { kind: "path", d: "M 6 100 L 32 100 M 174 100 L 200 100", fill: "none", stroke: "#E5484D", strokeWidth: 4 },
      { kind: "path", d: "M 12 140 L 26 140 L 24 148 L 14 148 Z M 180 140 L 194 140 L 192 148 L 182 148 Z", fill: "#4A4778", ...st },
      ...[[10, 88], [28, 88], [178, 88], [196, 88], [10, 132], [28, 132], [178, 132], [196, 132]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.5, fill: "#8A8FB0" })),
      { kind: "path", d: "M 12 110 L 12 128 M 180 110 L 180 128", fill: "none", stroke: "#A7ACC9", strokeWidth: 2 },
      { kind: "circle", cx: 19, cy: 116, r: 4, fill: "#FFFFFF", stroke: INK, strokeWidth: 1.4 },
      { kind: "path", d: "M 19 116 L 21 114", fill: "none", stroke: "#E5484D", strokeWidth: 1.2 },
    ],
  },
  planete: {
    // Une planète à anneau : l'anneau penché passe derrière puis devant la planète.
    shapes: [
      { kind: "path", d: "M 154.6 143.2 A 27 10 -20 0 1 205.4 124.8", fill: "none", stroke: INK, strokeWidth: 8 },
      { kind: "path", d: "M 154.6 143.2 A 27 10 -20 0 1 205.4 124.8", fill: "none", stroke: "#C98F0E", strokeWidth: 4.5 },
      { kind: "circle", cx: 180, cy: 134, r: 18, fill: "#FF8A6B", ...st },
      { kind: "path", d: "M 164 128 C 172 126 184 122 193 119 M 166 143 C 176 140 188 136 196 132", fill: "none", stroke: "#D9622B", strokeWidth: 2 },
      { kind: "circle", cx: 175, cy: 146, r: 2.5, fill: "#E5704E" },
      { kind: "circle", cx: 188, cy: 122, r: 2, fill: "#E5704E" },
      { kind: "path", d: "M 205.4 124.8 A 27 10 -20 0 1 154.6 143.2", fill: "none", stroke: INK, strokeWidth: 8 },
      { kind: "path", d: "M 205.4 124.8 A 27 10 -20 0 1 154.6 143.2", fill: "none", stroke: "#E0A21E", strokeWidth: 4.5 },
      { kind: "path", d: "M 205.4 124.8 A 27 10 -20 0 1 154.6 143.2", fill: "none", stroke: "#B07A00", strokeWidth: 1 },
    ],
  },
  fusee: {
    // Fusée : un corps blanc, un hublot, des ailerons rouges et une flamme.
    shapes: [
      { kind: "path", d: "M 178 168 C 176 176 180 182 184 186 C 188 182 192 176 190 168 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 170 150 L 160 166 L 172 164 Z M 198 150 L 208 166 L 196 164 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 184 84 C 196 96 200 114 198 140 L 196 166 L 172 166 L 170 140 C 168 114 172 96 184 84 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 184 84 C 190 90 194 96 196 104 L 172 104 C 174 96 178 90 184 84 Z", fill: "#E5484D", ...st },
      { kind: "circle", cx: 184, cy: 124, r: 8, fill: "#8EC5FF", stroke: "#8A8FB0", strokeWidth: 3 },
      { kind: "path", d: "M 184 160 L 184 166", fill: "none", stroke: "#E5484D", strokeWidth: 3 },
      { kind: "path", d: "M 191 110 C 193 124 193 142 192 160", fill: "none", stroke: "#D5D8E8", strokeWidth: 1.6 },
      { kind: "circle", cx: 184, cy: 124, r: 10, fill: "none", stroke: "#6E7396", strokeWidth: 1.2 },
      { kind: "path", d: "M 171 140 L 197 140 M 170.5 146 L 197.5 146", fill: "none", stroke: "#3D8BFD", strokeWidth: 2.5 },
      ...[[176, 112], [192, 112], [176, 156], [192, 156]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.2, fill: "#A7ACC9" })),
    ],
  },

  // Histoire et géo
  casque_romain: {
    fit: "translate(105.75 0) scale(1.058 1) translate(-102.75 0)",
    // Casque de centurion : un grand panache rouge en éventail, une calotte de métal,
    // un bandeau de bronze riveté et deux couvre-joues.
    shapes: [
      { kind: "path", d: "M 56 34 C 54 -10 152 -10 150 34 C 136 16 70 16 56 34 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 59.8 30.4 L 57.0 25.2 M 64.9 27.4 L 60.7 17.8 M 71.1 24.9 L 66.5 11.8 M 78.3 23.0 L 74.1 7.1 M 86.2 21.6 L 83.0 3.7 M 94.5 20.8 L 92.8 1.7 M 103.0 20.5 L 103.0 1.0 M 111.5 20.8 L 113.2 1.7 M 119.8 21.6 L 123.0 3.7 M 127.7 23.0 L 131.9 7.1 M 134.9 24.9 L 139.5 11.8 M 141.1 27.4 L 145.3 17.8 M 146.2 30.4 L 149.0 25.2", fill: "none", stroke: "#B8323A", strokeWidth: 1.6 },
      { kind: "path", d: "M 36 82 C 32 44 62 18 103 18 C 144 18 174 44 170 82 C 138 62 68 62 36 82 Z", fill: "#C9CCE0", ...st },
      { kind: "path", d: "M 103 20 L 103 64", fill: "none", stroke: "#A7ACC9", strokeWidth: 4 },
      { kind: "path", d: "M 58 50 C 70 36 86 28 100 26 M 148 50 C 136 36 120 28 106 26", fill: "none", stroke: "#A7ACC9", strokeWidth: 1.4 },
      { kind: "path", d: "M 34 78 C 66 58 140 58 172 78 L 174 88 C 140 68 66 68 32 88 Z", fill: "#E0A21E", ...st },
      ...[[46, 78], [66, 70], [86, 66], [120, 66], [140, 70], [160, 78]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 2.2, fill: "#B07A00" })),
      { kind: "path", d: "M 36 86 C 32 96 34 108 42 116 C 48 112 52 104 52 92 Z M 170 86 C 174 96 172 108 164 116 C 158 112 154 104 154 92 Z", fill: "#C9CCE0", ...st },
      { kind: "circle", cx: 44, cy: 98, r: 2, fill: "#8A8FB0" },
      { kind: "circle", cx: 162, cy: 98, r: 2, fill: "#8A8FB0" },
    ],
  },
  bicorne: {
    // Bicorne d'empereur : un chapeau en feutre posé de travers, une cocarde.
    shapes: [
      { kind: "path", d: "M 22 76 C 30 40 60 14 103 10 C 146 14 176 40 184 76 C 150 58 56 58 22 76 Z", fill: "#2A2440", ...st },
      { kind: "path", d: "M 30 70 C 64 54 142 54 176 70", fill: "none", stroke: "#C98F0E", strokeWidth: 3 },
      { kind: "path", d: "M 60 34 C 78 22 92 18 103 18", fill: "none", stroke: "#3A3358", strokeWidth: 1.6 },
      { kind: "circle", cx: 134, cy: 44, r: 10, fill: "#3D8BFD", ...st },
      { kind: "circle", cx: 134, cy: 44, r: 6.5, fill: "#FFFFFF" },
      { kind: "circle", cx: 134, cy: 44, r: 3.2, fill: "#E5484D" },
    ],
  },
  parchemin: {
    // Un parchemin roulé à moitié, avec des lignes écrites et un sceau rouge.
    shapes: [
      { kind: "path", d: "M 164 108 L 202 108 L 202 168 L 164 168 Z", fill: "#FFF1D0", ...st },
      { kind: "path", d: "M 170 118 L 196 118 M 170 126 L 194 126 M 170 134 L 196 134 M 170 142 L 188 142", fill: "none", stroke: "#B8865A", strokeWidth: 1.6 },
      { kind: "rect", x: 160, y: 100, width: 46, height: 10, rx: 5, fill: "#F2D9A6", ...st },
      { kind: "rect", x: 160, y: 166, width: 46, height: 10, rx: 5, fill: "#F2D9A6", ...st },
      { kind: "circle", cx: 192, cy: 156, r: 6, fill: "#E5484D", ...st },
      { kind: "path", d: "M 189 156 L 195 156 M 192 153 L 192 159", fill: "none", stroke: "#B8323A", strokeWidth: 1.4 },
      { kind: "circle", cx: 160, cy: 105, r: 3, fill: "#8B5A2B", stroke: INK, strokeWidth: 1.2 },
      { kind: "circle", cx: 206, cy: 105, r: 3, fill: "#8B5A2B", stroke: INK, strokeWidth: 1.2 },
      { kind: "circle", cx: 160, cy: 171, r: 3, fill: "#8B5A2B", stroke: INK, strokeWidth: 1.2 },
      { kind: "circle", cx: 206, cy: 171, r: 3, fill: "#8B5A2B", stroke: INK, strokeWidth: 1.2 },
      { kind: "path", d: "M 165 112 L 201 112 M 165 164 L 201 164", fill: "none", stroke: "#E3C98E", strokeWidth: 1.4 },
    ],
  },
  longue_vue: {
    // Longue-vue de marin en laiton, en trois tubes.
    shapes: [
      { kind: "path", d: "M 160 172 L 172 160", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 168 164 L 182 150 L 192 160 L 178 174 Z", fill: "#6B4423", ...st },
      { kind: "path", d: "M 180 152 L 194 138 L 202 146 L 188 160 Z", fill: "#E0A21E", ...st },
      { kind: "path", d: "M 192 140 L 204 128 L 210 134 L 198 146 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 182 152 L 190 160 M 194 140 L 200 146", fill: "none", stroke: "#B07A00", strokeWidth: 2 },
      { kind: "path", d: "M 204 128 L 210 134", fill: "none", stroke: "#1F2A6B", strokeWidth: 3 },
      { kind: "path", d: "M 171 167 L 181 157 M 175 171 L 185 161", fill: "none", stroke: "#5A3A22", strokeWidth: 1.2 },
      { kind: "path", d: "M 186 150 L 196 140", fill: "none", stroke: "#C98F0E", strokeWidth: 1.2 },
    ],
  },
  globe: {
    // Un globe terrestre : des continents verts sur l'océan, un méridien doré
    // debout qui le tient en haut et en bas, et un pied en bois.
    shapes: [
      { kind: "path", d: "M 164 174 L 192 174 L 186 166 L 170 166 Z", fill: "#6B4423", ...st },
      { kind: "path", d: "M 178 166 L 178 156", fill: "none", stroke: "#6B4423", strokeWidth: 4 },
      { kind: "circle", cx: 178, cy: 128, r: 22, fill: "#5AA2FF", ...st },
      { kind: "path", d: "M 164 116 C 170 110 178 112 180 118 C 182 124 174 128 172 134 C 168 138 162 132 162 126 Z M 184 126 C 190 122 196 128 194 136 C 192 144 184 146 182 140 C 180 134 182 130 184 126 Z M 174 144 C 178 144 180 148 176 150 Z", fill: "#3DD486" },
      { kind: "path", d: "M 156 128 C 164 134 192 134 200 128", fill: "none", stroke: "#2C6FD0", strokeWidth: 1.2 },
      { kind: "path", d: "M 178 106 C 172 116 172 140 178 150 M 178 106 C 184 116 184 140 178 150", fill: "none", stroke: "#2C6FD0", strokeWidth: 1 },
      { kind: "path", d: "M 178 102 A 26 26 0 0 1 178 154", fill: "none", stroke: INK, strokeWidth: 6 },
      { kind: "path", d: "M 178 102 A 26 26 0 0 1 178 154", fill: "none", stroke: "#E0A21E", strokeWidth: 3 },
      { kind: "circle", cx: 178, cy: 103, r: 2.5, fill: "#E0A21E", stroke: INK, strokeWidth: 1.2 },
      { kind: "circle", cx: 178, cy: 153, r: 2.5, fill: "#E0A21E", stroke: INK, strokeWidth: 1.2 },
      { kind: "path", d: "M 168 172 L 188 172", fill: "none", stroke: "#4A2E14", strokeWidth: 1.2 },
    ],
  },
  casque_pompier: {
    fit: "translate(103 86) scale(1.12) translate(-103 -84)",
    // Casque de pompier : rouge, une crête, un écusson doré et une visière.
    shapes: [
      { kind: "path", d: "M 30 80 C 30 40 64 16 103 16 C 142 16 176 40 176 80 C 140 62 66 62 30 80 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 103 16 C 94 30 92 46 96 58 L 110 58 C 114 46 112 30 103 16 Z", fill: "#C93A40", ...st },
      { kind: "path", d: "M 96 40 L 110 40 L 110 52 C 110 58 103 60 103 60 C 103 60 96 58 96 52 Z", fill: "#FFC23D", stroke: INK, strokeWidth: 2 },
      { kind: "path", d: "M 24 78 C 64 58 142 58 182 78 L 184 86 C 142 66 64 66 22 86 Z", fill: "#C93A40", ...st },
      { kind: "path", d: "M 50 46 C 60 34 72 28 86 24", fill: "none", stroke: "#C93A40", strokeWidth: 1.6 },
      { kind: "path", d: "M 60 72 C 64 50 74 34 90 24 M 146 72 C 142 50 132 34 116 24", fill: "none", stroke: "#C93A40", strokeWidth: 2 },
      ...[[40, 80], [70, 72], [136, 72], [166, 80]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 1.8, fill: "#FFC23D" })),
      { kind: "path", d: "M 100 46 L 103 43 L 106 46 L 103 54 Z", fill: "#E5484D" },
    ],
  },
  casque_chantier: {
    fit: "translate(103 86) scale(1.12) translate(-103 -84)",
    // Casque de chantier jaune : des nervures, une visière et un bord.
    shapes: [
      { kind: "path", d: "M 38 74 C 36 38 66 18 103 18 C 140 18 170 38 168 74 C 136 58 70 58 38 74 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 86 22 C 82 36 82 52 84 62 M 120 22 C 124 36 124 52 122 62", fill: "none", stroke: "#E0A21E", strokeWidth: 4 },
      { kind: "path", d: "M 30 72 C 66 56 140 56 176 72 L 180 80 C 140 64 66 64 26 80 Z", fill: "#E0A21E", ...st },
      { kind: "path", d: "M 94 40 L 112 40 L 112 50 L 94 50 Z", fill: "#FFFFFF", stroke: "#E0A21E", strokeWidth: 1.4 },
      { kind: "path", d: "M 64 64 C 64 44 74 30 88 24 M 142 64 C 142 44 132 30 118 24", fill: "none", stroke: "#E0A21E", strokeWidth: 1.4 },
      { kind: "path", d: "M 97 45 L 109 45", fill: "none", stroke: "#3D8BFD", strokeWidth: 2 },
      { kind: "path", d: "M 32 76 C 66 61 140 61 174 76", fill: "none", stroke: "#C98F0E", strokeWidth: 1.4 },
    ],
  },
  stethoscope: {
    // Stéthoscope de docteur : deux tubes qui descendent autour du cou, se rejoignent
    // et finissent par un grand pavillon rond.
    shapes: [
      { kind: "path", d: "M 50 132 C 52 154 80 166 103 166 C 126 166 154 154 156 132 M 103 166 C 104 176 110 178 118 176", fill: "none", stroke: INK, strokeWidth: 7 },
      { kind: "path", d: "M 50 132 C 52 154 80 166 103 166 C 126 166 154 154 156 132 M 103 166 C 104 176 110 178 118 176", fill: "none", stroke: "#3A3170", strokeWidth: 3.5 },
      { kind: "path", d: "M 50 132 L 48 122 M 156 132 L 158 122", fill: "none", stroke: INK, strokeWidth: 5 },
      { kind: "path", d: "M 50 132 L 48 122 M 156 132 L 158 122", fill: "none", stroke: "#A7ACC9", strokeWidth: 2.5 },
      { kind: "circle", cx: 48, cy: 120, r: 3.5, fill: "#8A8FB0", stroke: INK, strokeWidth: 1.5 },
      { kind: "circle", cx: 158, cy: 120, r: 3.5, fill: "#8A8FB0", stroke: INK, strokeWidth: 1.5 },
      { kind: "circle", cx: 103, cy: 172, r: 3, fill: "#A7ACC9", stroke: INK, strokeWidth: 1.4 },
      { kind: "circle", cx: 126, cy: 174, r: 10, fill: "#C9CCE0", ...st },
      { kind: "circle", cx: 126, cy: 174, r: 6.5, fill: "#8A8FB0" },
      { kind: "circle", cx: 126, cy: 174, r: 8, fill: "none", stroke: "#6E7396", strokeWidth: 1 },
    ],
  },
  cle: {
    // Clé à molette en acier.
    shapes: [
      { kind: "path", d: "M 176 176 L 186 120", fill: "none", stroke: INK, strokeWidth: 11 },
      { kind: "path", d: "M 176 176 L 186 120", fill: "none", stroke: "#A7ACC9", strokeWidth: 7 },
      { kind: "path", d: "M 178 158 L 183 130", fill: "none", stroke: "#8A8FB0", strokeWidth: 1.6 },
      { kind: "path", d: "M 176 122 C 172 108 178 96 190 94 L 188 106 L 196 110 L 204 102 C 208 114 200 126 188 126 Z", fill: "#A7ACC9", ...st },
      { kind: "circle", cx: 184, cy: 116, r: 2.5, fill: "#6E7396" },
      { kind: "path", d: "M 180 124 L 192 124 M 181 121 L 191 121", fill: "none", stroke: "#6E7396", strokeWidth: 1 },
      { kind: "ellipse", cx: 176.5, cy: 172, rx: 2, ry: 3, fill: "#6E7396" },
    ],
  },
  palette: {
    // Palette de peintre avec des taches de couleur et un pinceau.
    shapes: [
      { kind: "path", d: "M 186 106 C 206 108 214 126 208 144 C 202 162 182 170 166 164 C 152 158 152 146 162 142 C 170 140 172 134 166 130 C 158 124 164 106 186 106 Z", fill: "#E8B26A", ...st },
      { kind: "ellipse", cx: 168, cy: 152, rx: 5, ry: 4, fill: "#F3F6FB", stroke: "#C98F4E", strokeWidth: 1.4 },
      { kind: "circle", cx: 182, cy: 118, r: 5, fill: "#E5484D" },
      { kind: "circle", cx: 196, cy: 122, r: 5, fill: "#FFC23D" },
      { kind: "circle", cx: 200, cy: 138, r: 5, fill: "#3D8BFD" },
      { kind: "circle", cx: 190, cy: 152, r: 5, fill: "#3DD486" },
      { kind: "path", d: "M 160 176 L 192 128", fill: "none", stroke: "#B8865A", strokeWidth: 4 },
      { kind: "path", d: "M 190 131 L 196 122 L 199 124 L 194 133 Z", fill: "#3D8BFD", stroke: INK, strokeWidth: 1.5 },
      { kind: "path", d: "M 166 126 C 160 120 166 110 184 110 C 200 112 206 124 204 138", fill: "none", stroke: "#C98F4E", strokeWidth: 1.2 },
      { kind: "circle", cx: 178, cy: 136, r: 3.5, fill: "#A98BFF" },
      { kind: "path", d: "M 170 161 L 176 152", fill: "none", stroke: "#8B5A2B", strokeWidth: 1.2 },
      { kind: "path", d: "M 192 128 L 194 126", fill: "none", stroke: "#C9CCE0", strokeWidth: 3 },
    ],
  },
  bonnet_bain: {
    // Bonnet de bain bien moulé : il couvre tout le haut de la tête, avec deux
    // rayures et des petits plis au bord.
    shapes: [
      { kind: "path", d: "M 32 86 C 28 40 64 10 105.6 10 C 147 10 183 40 179 86 C 146 66 66 66 32 86 Z", fill: "#10B5A5", ...st },
      { kind: "path", d: "M 40 62 C 70 40 142 40 172 62 M 50 44 C 76 26 136 26 162 44", fill: "none", stroke: "#0B8A7E", strokeWidth: 3 },
      { kind: "path", d: "M 48 75 l 2 -6 M 66 69 l 1 -6 M 146 69 l -1 -6 M 164 75 l -2 -6", fill: "none", stroke: "#0B8A7E", strokeWidth: 1.4 },
    ],
  },
  masque_ski: {
    fit: EYE_UP,
    // Masque de ski : un grand écran orangé devant les deux yeux, une mousse
    // tout autour et une large sangle.
    shapes: [
      { kind: "path", d: "M 20 104 L 56 104", fill: "none", stroke: INK, strokeWidth: 12 },
      { kind: "path", d: "M 20 104 L 56 104", fill: "none", stroke: "#E5484D", strokeWidth: 8 },
      { kind: "path", d: "M 150 104 L 186 104", fill: "none", stroke: INK, strokeWidth: 12 },
      { kind: "path", d: "M 150 104 L 186 104", fill: "none", stroke: "#E5484D", strokeWidth: 8 },
      { kind: "path", d: "M 62 84 L 144 84 C 154 84 156 92 156 104 C 156 116 152 124 142 124 L 116 124 C 110 124 108 118 103 118 C 98 118 96 124 90 124 L 64 124 C 54 124 50 116 50 104 C 50 92 52 84 62 84 Z", fill: "#FF8A3D", fillOpacity: 0.5, stroke: INK, strokeWidth: 4 },
      { kind: "path", d: "M 62 84 L 144 84 C 154 84 156 92 156 104 C 156 116 152 124 142 124 L 116 124 C 110 124 108 118 103 118 C 98 118 96 124 90 124 L 64 124 C 54 124 50 116 50 104 C 50 92 52 84 62 84 Z", fill: "none", stroke: "#2A2150", strokeWidth: 3 },
      { kind: "path", d: "M 64 89 L 142 89 C 149 89 151 95 151 104 C 151 113 148 119 141 119 L 117 119 C 112 119 109 113 103 113 C 97 113 94 119 89 119 L 65 119 C 58 119 55 113 55 104 C 55 95 57 89 64 89 Z", fill: "none", stroke: "#D9622B", strokeWidth: 1.2 },
    ],
  },
  echarpe_supporter: {
    // Écharpe de supporter : des bandes bleues et jaunes autour du cou,
    // un pan qui pend et des franges.
    shapes: [
      { kind: "path", d: "M 120 150 L 136 150 L 138 180 L 122 180 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 121 160 L 137 160 L 137.6 169 L 121.6 169 Z", fill: "#FFC23D" },
      { kind: "path", d: "M 123 180 l 0 6 M 127 180 l 0 6 M 131 180 l 0 6 M 135 180 l 0 6", fill: "none", stroke: "#2C6FD0", strokeWidth: 2 },
      { kind: "path", d: "M 34 140 C 66 154 140 154 172 140 L 174 154 C 140 170 66 170 32 154 Z", fill: "#3D8BFD", ...st },
      { kind: "path", d: "M 48 146 L 62 150 L 61 164 L 47 159 Z M 80 152 L 94 153 L 94 167 L 79 166 Z M 112 153 L 126 152 L 127 166 L 112 167 Z M 144 150 L 158 146 L 159 159 L 145 164 Z", fill: "#FFC23D" },
      { kind: "path", d: "M 36 147 C 66 160 140 160 170 147", fill: "none", stroke: "#2C6FD0", strokeWidth: 1.2 },
    ],
  },
  maillot_foot: {
    // Maillot de foot rouge : un col en V blanc et le numéro 10.
    shapes: [
      { kind: "path", d: "M 32 140 C 54 150 78 155 103 155 C 128 155 152 150 174 140 C 178 156 176 170 168 182 C 130 190 76 190 38 182 C 30 170 28 156 32 140 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 88 154 L 103 168 L 118 154", fill: "none", stroke: "#FFFFFF", strokeWidth: 4 },
      { kind: "path", d: "M 92 172 L 96 170 L 96 184 M 104 177 C 104 168 114 168 114 177 C 114 186 104 186 104 177 Z", fill: "none", stroke: "#FFFFFF", strokeWidth: 2.8 },
      { kind: "path", d: "M 60 156 C 62 166 62 176 60 184 M 146 156 C 144 166 144 176 146 184", fill: "none", stroke: "#B8323A", strokeWidth: 1.4 },
    ],
  },
  ballon_basket: {
    // Ballon de basket orange avec ses coutures noires.
    shapes: [
      { kind: "circle", cx: 178, cy: 146, r: 21, fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 178 125 L 178 167 M 157 146 L 199 146 M 163 131 C 170 138 170 154 163 161 M 193 131 C 186 138 186 154 193 161", fill: "none", stroke: "#2A2150", strokeWidth: 2 },
      ...[[172, 140], [188, 142], [176, 158], [190, 156], [168, 152]].map(([cx, cy]) => ({ kind: "circle" as const, cx, cy, r: 0.9, fill: "#D9622B" })),
    ],
  },
  gants_boxe: {
    // Gant de boxe rouge : un poing rembourré, le pouce, un poignet blanc lacé.
    shapes: [
      { kind: "rect", x: 168, y: 150, width: 24, height: 20, rx: 4, fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 175 154 L 185 160 M 185 154 L 175 160 M 175 160 L 185 166 M 185 160 L 175 166", fill: "none", stroke: "#8A8FB0", strokeWidth: 1.4 },
      { kind: "path", d: "M 166 120 C 166 106 178 100 190 102 C 204 104 208 118 206 132 C 204 144 198 150 190 152 L 170 152 C 164 146 162 134 166 120 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 167 128 C 158 126 156 140 164 144 L 172 144 C 174 138 172 130 167 128 Z", fill: "#E5484D", ...st },
      { kind: "path", d: "M 172 116 C 180 112 192 112 200 116 M 174 124 C 182 121 192 121 198 124", fill: "none", stroke: "#B8323A", strokeWidth: 1.6 },
    ],
  },
  queue_serpent: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-4 0)",
    // Queue de serpent : longue et ondulée, losanges foncés, bout pointu.
    shapes: [
      { kind: "path", d: "M 116.2 119.8 L 116.7 122.3 L 117.3 124.9 L 118.0 127.3 L 118.8 129.8 L 119.6 132.2 L 120.6 134.5 L 121.6 136.9 L 122.7 139.1 L 123.9 141.4 L 125.1 143.6 L 126.4 145.7 L 127.8 147.8 L 129.3 149.8 L 130.8 151.8 L 132.4 153.7 L 134.0 155.6 L 135.7 157.4 L 137.5 159.2 L 139.3 160.9 L 141.1 162.5 L 143.1 164.1 L 145.0 165.6 L 147.0 167.0 L 149.1 168.4 L 151.2 169.7 L 153.3 171.0 L 155.5 172.2 L 157.7 173.3 L 160.0 174.3 L 162.3 175.3 L 164.7 176.2 L 167.0 177.0 L 169.4 177.7 L 171.8 178.2 L 174.2 178.7 L 176.5 179.5 L 178.9 179.7 L 181.2 179.7 L 183.5 179.7 L 185.8 179.5 L 188.1 179.1 L 190.3 178.7 L 192.5 178.1 L 194.6 177.3 L 196.7 176.4 L 198.7 175.3 L 200.6 174.0 L 202.4 172.6 L 204.1 170.9 L 205.6 169.1 L 206.9 167.1 L 208.0 165.0 L 208.8 162.7 L 209.4 160.4 L 209.7 157.9 L 209.8 155.5 L 209.7 153.0 L 209.4 150.6 L 208.8 148.1 L 208.0 145.3 L 207.1 143.3 L 206.3 141.4 L 205.4 139.5 L 204.4 137.8 L 203.5 136.2 L 202.5 134.6 L 201.6 133.2 L 200.7 131.8 L 199.8 130.4 L 198.9 129.2 L 198.1 128.0 L 197.3 126.9 L 196.6 125.8 L 195.9 124.7 L 195.3 123.7 L 194.7 122.8 L 194.2 121.9 L 193.8 120.9 L 193.5 120.1 L 193.2 119.2 L 192.9 118.2 L 192.7 117.3 L 192.6 116.3 L 192.6 115.2 L 192.7 114.0 L 192.8 112.7 L 193.1 111.3 L 193.5 109.8 L 194.1 108.2 L 194.8 106.4 L 195.2 105.4 L 195.6 104.4 L 196.1 103.4 L 196.6 102.5 L 197.1 101.6 L 197.6 100.7 L 198.1 99.9 L 198.7 99.0 L 199.2 98.2 L 199.8 97.4 L 200.4 96.6 L 201.0 95.8 L 201.5 94.9 L 202.1 94.1 L 202.7 93.3 L 203.2 92.4 L 203.7 91.5 L 204.2 90.6 L 204.6 89.7 L 205.0 88.8 L 205.3 87.8 L 205.6 86.8 L 205.8 85.7 L 205.9 84.7 L 205.9 83.6 L 205.9 82.5 L 205.7 81.4 L 205.5 80.2 L 205.1 79.1 L 204.5 77.9 L 203.5 78.1 L 203.2 79.3 L 203.0 80.3 L 202.8 81.3 L 202.5 82.2 L 202.2 82.9 L 201.9 83.7 L 201.5 84.3 L 201.1 84.9 L 200.7 85.5 L 200.2 86.1 L 199.7 86.6 L 199.2 87.1 L 198.6 87.7 L 198.0 88.2 L 197.3 88.7 L 196.7 89.3 L 196.0 89.9 L 195.2 90.5 L 194.5 91.1 L 193.7 91.8 L 192.8 92.5 L 192.0 93.3 L 191.2 94.1 L 190.3 94.9 L 189.4 95.9 L 188.6 96.9 L 187.7 97.9 L 186.8 99.1 L 186.0 100.3 L 185.2 101.6 L 184.1 103.7 L 183.1 105.8 L 182.3 107.9 L 181.6 109.9 L 181.0 111.9 L 180.6 113.9 L 180.4 115.8 L 180.3 117.7 L 180.3 119.6 L 180.5 121.4 L 180.7 123.2 L 181.1 124.9 L 181.6 126.6 L 182.1 128.2 L 182.7 129.8 L 183.4 131.3 L 184.0 132.7 L 184.7 134.1 L 185.4 135.5 L 186.1 136.9 L 186.8 138.2 L 187.5 139.6 L 188.2 140.9 L 188.8 142.2 L 189.5 143.6 L 190.1 144.9 L 190.6 146.3 L 191.1 147.7 L 191.6 149.2 L 192.0 150.7 L 192.2 151.8 L 192.4 153.1 L 192.4 154.1 L 192.3 155.0 L 192.2 155.7 L 192.0 156.3 L 191.8 156.7 L 191.5 157.1 L 191.3 157.3 L 191.0 157.6 L 190.7 157.8 L 190.3 158.0 L 189.9 158.2 L 189.4 158.4 L 188.8 158.6 L 188.1 158.8 L 187.3 159.0 L 186.4 159.1 L 185.3 159.2 L 184.2 159.2 L 183.1 159.2 L 181.8 159.1 L 180.5 158.9 L 179.1 158.7 L 177.6 159.0 L 176.1 158.7 L 174.5 158.3 L 172.9 157.9 L 171.3 157.3 L 169.7 156.7 L 168.0 156.0 L 166.4 155.2 L 164.7 154.4 L 163.1 153.6 L 161.5 152.6 L 160.0 151.7 L 158.5 150.6 L 157.0 149.6 L 155.5 148.4 L 154.1 147.3 L 152.7 146.1 L 151.4 144.8 L 150.1 143.5 L 148.8 142.2 L 147.6 140.8 L 146.5 139.4 L 145.3 137.9 L 144.3 136.4 L 143.3 134.9 L 142.3 133.3 L 141.4 131.7 L 140.5 130.1 L 139.7 128.5 L 139.0 126.8 L 138.3 125.1 L 137.7 123.4 L 137.1 121.6 L 136.6 119.8 L 136.2 118.0 L 135.8 116.2 Z", fill: "#4CC26A", ...st },
      { kind: "path", d: "M 189.9 168.5 L 196.4 171.1 L 197.4 164.4 L 191.7 162.6 Z M 201.0 156.8 L 205.1 151.2 L 199.4 146.2 L 196.6 152.4 Z M 194.9 137.0 L 195.7 131.1 L 190.3 129.2 L 189.3 135.0 Z M 187.1 121.6 L 189.6 117.4 L 186.9 113.0 L 183.4 117.6 Z M 190.6 102.8 L 194.6 101.1 L 194.7 97.0 L 190.6 98.3 Z", fill: "#2E8F4F" },
      { kind: "path", d: "M 191.8 175.7 L 197.5 173.2 M 207.5 157.7 L 207.2 150.9 M 199.9 134.1 L 197.3 130.1 M 191.9 120.4 L 191.2 117.3 M 194.1 104.7 L 195.6 101.8", fill: "none", stroke: "#B7E87A", strokeWidth: 2 },
    ],
  },
  queue_dragon: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-8 -2)",
    // Queue de dragon : écailles violettes, ventre clair rayé, grandes plaques dorées et bout en flèche.
    shapes: [
      { kind: "path", d: "M 160.2 162.0 Q 167.6 169.1 174.8 172.2 Q 181.0 166.9 187.2 161.6 Z M 193.4 158.8 Q 202.5 159.2 208.4 157.0 Q 207.8 149.6 207.3 142.1 Z M 208.6 136.1 Q 214.2 129.6 215.9 124.0 Q 210.2 119.3 204.4 114.5 Z M 201.7 109.9 Q 205.4 105.4 205.5 102.5 Q 200.8 100.8 196.2 99.0 Z M 195.2 96.3 Q 199.7 94.3 200.1 92.8 Q 196.9 90.5 193.6 88.3 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 111.1 111.4 L 111.3 113.2 L 111.6 114.9 L 111.9 116.7 L 112.3 118.5 L 112.6 120.3 L 113.1 122.0 L 113.5 123.8 L 114.1 125.6 L 114.6 127.3 L 115.3 129.0 L 115.9 130.8 L 116.7 132.5 L 117.5 134.1 L 118.3 135.8 L 119.3 137.5 L 120.3 139.1 L 121.3 140.7 L 122.5 142.2 L 123.7 143.7 L 124.9 145.2 L 126.3 146.6 L 127.7 148.0 L 129.2 149.4 L 130.8 150.7 L 132.4 151.9 L 134.1 153.0 L 135.9 154.2 L 137.8 155.1 L 139.7 156.0 L 141.0 156.5 L 145.9 158.8 L 150.6 160.7 L 155.3 162.3 L 159.8 163.5 L 164.2 164.4 L 168.4 165.0 L 172.6 165.2 L 176.6 165.1 L 180.4 164.7 L 184.1 164.0 L 187.7 163.0 L 191.0 161.7 L 194.1 160.1 L 197.0 158.2 L 199.6 156.1 L 202.0 153.7 L 204.1 151.2 L 205.9 148.4 L 207.3 145.5 L 208.5 142.5 L 209.4 139.5 L 209.9 136.3 L 210.2 133.1 L 210.1 129.9 L 209.8 126.6 L 209.1 123.4 L 208.2 120.2 L 207.0 117.1 L 205.5 114.0 L 203.8 111.1 L 202.7 109.4 L 201.7 107.7 L 200.8 106.1 L 200.0 104.5 L 199.2 103.0 L 198.5 101.5 L 197.8 100.1 L 197.2 98.7 L 196.7 97.3 L 196.2 96.0 L 195.8 94.8 L 195.5 93.6 L 195.2 92.4 L 195.0 91.3 L 194.8 90.3 L 194.7 89.3 L 194.6 88.3 L 194.5 87.4 L 194.6 86.6 L 194.6 85.8 L 194.7 85.0 L 194.8 84.4 L 195.0 83.7 L 195.1 83.1 L 195.4 82.5 L 195.6 82.0 L 195.9 81.4 L 196.2 80.9 L 196.6 80.5 L 197.0 80.0 A 5.0 5.0 0 0 0 191.0 72.0 L 189.9 72.8 L 188.8 73.7 L 187.8 74.6 L 186.9 75.7 L 186.0 76.8 L 185.2 78.0 L 184.5 79.2 L 183.9 80.5 L 183.4 81.9 L 183.0 83.3 L 182.6 84.8 L 182.3 86.3 L 182.1 87.8 L 182.0 89.4 L 182.0 91.0 L 182.0 92.6 L 182.1 94.3 L 182.3 96.0 L 182.5 97.7 L 182.9 99.5 L 183.3 101.3 L 183.8 103.2 L 184.3 105.0 L 184.9 106.9 L 185.6 108.8 L 186.4 110.8 L 187.2 112.8 L 188.1 114.8 L 189.1 116.9 L 190.2 118.9 L 191.3 121.1 L 192.0 123.0 L 192.6 125.0 L 193.0 126.8 L 193.2 128.7 L 193.3 130.4 L 193.1 132.1 L 192.9 133.6 L 192.5 135.1 L 191.9 136.5 L 191.3 137.8 L 190.5 139.0 L 189.7 140.0 L 188.7 141.0 L 187.6 141.9 L 186.4 142.7 L 185.1 143.4 L 183.6 144.1 L 181.9 144.6 L 180.1 144.9 L 178.1 145.2 L 175.9 145.2 L 173.5 145.1 L 170.8 144.8 L 168.0 144.3 L 165.0 143.5 L 161.8 142.5 L 158.4 141.1 L 154.8 139.5 L 151.0 137.5 L 149.2 136.6 L 148.1 135.9 L 147.1 135.2 L 146.1 134.6 L 145.2 134.0 L 144.3 133.3 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.3 130.5 L 140.6 129.7 L 140.0 128.9 L 139.4 128.1 L 138.8 127.2 L 138.2 126.3 L 137.7 125.4 L 137.2 124.4 L 136.7 123.4 L 136.3 122.3 L 135.8 121.3 L 135.4 120.1 L 135.1 119.0 L 134.7 117.8 L 134.4 116.6 L 134.1 115.3 L 133.8 114.1 L 133.5 112.7 L 133.3 111.4 L 133.1 110.0 L 132.9 108.6 Z", fill: "#8A6CFF", ...st },
      { kind: "path", d: "M 142.6 142.8 L 142.6 142.8 L 144.0 143.6 L 145.4 144.3 L 147.0 145.1 L 151.2 147.2 L 155.3 149.0 L 159.2 150.4 L 162.9 151.5 L 166.5 152.3 L 169.9 152.9 L 173.1 153.2 L 176.1 153.2 L 179.0 153.0 L 181.7 152.6 L 184.2 151.9 L 186.5 151.1 L 188.7 150.1 L 190.6 148.9 L 192.4 147.6 L 194.0 146.1 L 195.4 144.5 L 196.7 142.7 L 197.7 140.9 L 198.6 138.9 L 199.2 136.9 L 199.7 134.7 L 199.9 132.5 L 200.0 130.2 L 199.8 127.9 L 199.5 125.5 L 198.8 123.1 L 198.0 120.6 L 197.0 118.2 L 195.6 115.8 L 194.6 113.9 L 193.6 112.0 L 192.7 110.1 L 191.8 108.3 L 191.0 106.5 L 190.3 104.8 L 189.7 103.0 L 189.1 101.4 L 188.6 99.7 L 188.2 98.1 L 187.9 96.6 L 187.6 95.0 L 187.3 93.5 L 187.2 92.1 L 187.1 90.7 L 187.1 89.3 L 187.1 88.0 L 187.2 86.7 L 187.4 85.5 L 187.6 84.3 L 187.9 83.2 L 188.3 82.1 L 188.7 81.0 L 189.2 80.0 L 189.7 79.1 L 190.4 78.2 L 186.9 75.7 L 186.0 76.8 L 185.2 78.0 L 184.5 79.2 L 183.9 80.5 L 183.4 81.9 L 183.0 83.3 L 182.6 84.8 L 182.3 86.3 L 182.1 87.8 L 182.0 89.4 L 182.0 91.0 L 182.0 92.6 L 182.1 94.3 L 182.3 96.0 L 182.5 97.7 L 182.9 99.5 L 183.3 101.3 L 183.8 103.2 L 184.3 105.0 L 184.9 106.9 L 185.6 108.8 L 186.4 110.8 L 187.2 112.8 L 188.1 114.8 L 189.1 116.9 L 190.2 118.9 L 191.3 121.1 L 192.0 123.0 L 192.6 125.0 L 193.0 126.8 L 193.2 128.7 L 193.3 130.4 L 193.1 132.1 L 192.9 133.6 L 192.5 135.1 L 191.9 136.5 L 191.3 137.8 L 190.5 139.0 L 189.7 140.0 L 188.7 141.0 L 187.6 141.9 L 186.4 142.7 L 185.1 143.4 L 183.6 144.1 L 181.9 144.6 L 180.1 144.9 L 178.1 145.2 L 175.9 145.2 L 173.5 145.1 L 170.8 144.8 L 168.0 144.3 L 165.0 143.5 L 161.8 142.5 L 158.4 141.1 L 154.8 139.5 L 151.0 137.5 L 149.2 136.6 L 148.1 135.9 L 147.1 135.2 Z", fill: "#C9B8FF" },
      { kind: "path", d: "M 155.5 148.5 L 158.2 141.6 M 181.6 152.1 L 180.2 145.4 M 195.1 144.2 L 190.0 140.3 M 199.6 130.2 L 193.7 130.4 M 194.2 114.1 L 189.5 116.7 M 188.8 101.5 L 184.1 103.0 M 186.7 89.3 L 182.3 89.4", fill: "none", stroke: "#9E86FF", strokeWidth: 1.4 },
      { kind: "path", d: "M 195.0 78.7 C 201.4 79.4 208.1 78.3 208.4 76.5 C 207.9 73.2 205.4 68.4 204.3 61.7 C 197.6 62.8 192.3 62.0 188.9 62.5 C 187.3 63.3 188.4 70.0 191.1 75.9 Z", fill: "#7A5CF0", ...st },
      { kind: "path", d: "M 194.5 75.4 L 201.5 65.6 M 199.4 74.0 L 205.8 74.6 M 194.2 70.2 L 191.5 64.4", fill: "none", stroke: "#B7A4FF", strokeWidth: 1.4 },
    ],
  },
  queue_lion: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-8 0)",
    // Queue de lion : dorée, avec une grosse touffe brune en flamme au bout.
    shapes: [
      { kind: "path", d: "M 116.0 110.7 L 116.3 112.4 L 116.5 114.1 L 116.8 115.8 L 117.2 117.5 L 117.5 119.2 L 117.9 120.8 L 118.4 122.4 L 118.8 124.1 L 119.4 125.7 L 119.9 127.3 L 120.6 128.8 L 121.2 130.4 L 122.0 131.9 L 122.7 133.4 L 123.6 134.9 L 124.5 136.4 L 125.4 137.8 L 126.4 139.2 L 127.5 140.5 L 128.7 141.9 L 129.9 143.1 L 131.1 144.4 L 132.5 145.6 L 133.8 146.7 L 135.3 147.8 L 136.8 148.9 L 138.4 149.9 L 140.1 150.8 L 141.8 151.7 L 143.2 152.3 L 147.8 154.6 L 152.3 156.5 L 156.6 158.1 L 160.9 159.3 L 165.0 160.2 L 168.9 160.9 L 172.8 161.1 L 176.4 161.1 L 180.0 160.8 L 183.3 160.2 L 186.5 159.3 L 189.5 158.2 L 192.3 156.8 L 194.9 155.2 L 197.3 153.3 L 199.4 151.3 L 201.3 149.0 L 202.9 146.6 L 204.3 144.1 L 205.4 141.4 L 206.2 138.6 L 206.7 135.8 L 207.0 132.9 L 207.0 130.0 L 206.7 127.0 L 206.2 124.0 L 205.4 121.1 L 204.3 118.1 L 203.0 115.2 L 201.4 112.4 L 200.4 110.7 L 199.4 108.9 L 198.5 107.2 L 197.7 105.6 L 196.9 104.0 L 196.2 102.4 L 195.6 100.9 L 195.1 99.4 L 194.6 98.0 L 194.1 96.6 L 193.8 95.2 L 193.5 93.9 L 193.2 92.7 L 193.1 91.5 L 192.9 90.4 L 192.8 89.3 L 192.8 88.2 L 192.9 87.3 L 192.9 86.3 L 193.1 85.5 L 193.2 84.6 L 193.4 83.9 L 193.7 83.1 L 193.9 82.5 L 194.3 81.8 L 194.6 81.2 L 195.0 80.7 L 195.4 80.2 L 195.9 79.7 L 196.4 79.2 A 4.0 4.0 0 0 0 191.6 72.8 L 190.6 73.6 L 189.6 74.5 L 188.7 75.4 L 187.9 76.4 L 187.1 77.5 L 186.4 78.6 L 185.8 79.8 L 185.3 81.0 L 184.9 82.3 L 184.5 83.6 L 184.2 85.0 L 184.0 86.4 L 183.9 87.9 L 183.8 89.4 L 183.8 90.9 L 183.9 92.4 L 184.1 94.0 L 184.3 95.6 L 184.6 97.3 L 185.0 99.0 L 185.4 100.7 L 185.9 102.4 L 186.5 104.2 L 187.2 106.0 L 187.9 107.9 L 188.7 109.8 L 189.5 111.7 L 190.5 113.6 L 191.5 115.6 L 192.6 117.6 L 193.8 119.8 L 194.7 122.0 L 195.4 124.1 L 195.9 126.2 L 196.2 128.3 L 196.3 130.3 L 196.3 132.3 L 196.0 134.1 L 195.6 135.9 L 195.1 137.6 L 194.4 139.3 L 193.5 140.8 L 192.5 142.2 L 191.3 143.5 L 190.0 144.7 L 188.5 145.8 L 186.8 146.7 L 185.0 147.5 L 183.1 148.2 L 180.9 148.8 L 178.5 149.1 L 176.0 149.3 L 173.3 149.2 L 170.3 148.9 L 167.2 148.5 L 163.9 147.7 L 160.4 146.7 L 156.7 145.3 L 152.8 143.7 L 148.8 141.7 L 147.1 140.9 L 145.8 140.2 L 144.6 139.5 L 143.4 138.8 L 142.3 138.1 L 141.3 137.3 L 140.3 136.5 L 139.3 135.6 L 138.4 134.7 L 137.6 133.8 L 136.8 132.9 L 136.0 131.9 L 135.3 130.9 L 134.6 129.9 L 133.9 128.8 L 133.3 127.7 L 132.7 126.6 L 132.2 125.4 L 131.7 124.3 L 131.2 123.0 L 130.7 121.8 L 130.3 120.5 L 129.9 119.2 L 129.5 117.8 L 129.2 116.5 L 128.9 115.1 L 128.6 113.6 L 128.4 112.2 L 128.2 110.7 L 128.0 109.3 Z", fill: "#F0BE62", ...st },
      { kind: "path", d: "M 195.8 151.6 Q 196.9 145.6 191.4 146.4 M 204.1 124.5 Q 199.5 120.0 198.0 125.8 M 193.8 101.6 Q 190.0 99.3 188.3 103.6", fill: "none", stroke: "#D99A3A", strokeWidth: 1.4 },
      { kind: "path", d: "M 195.8 82.5 C 203.0 85.1 210.0 77.1 209.6 70.4 L 213.8 68.2 L 210.1 64.3 L 212.4 59.5 L 207.1 59.6 L 207.6 53.5 L 202.2 57.3 L 199.2 52.6 L 196.4 58.3 L 191.7 57.6 C 186.6 62.9 183.4 71.0 187.3 76.3 Z", fill: "#A0582A", ...st },
      { kind: "path", d: "M 198.6 76.7 Q 204.6 72.0 208.3 66.9 M 194.4 73.7 Q 200.1 67.5 205.0 60.7 M 191.0 71.2 Q 193.5 64.0 195.8 59.2", fill: "none", stroke: "#6E3A18", strokeWidth: 1.6 },
    ],
  },
  queue_sirene: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-8 0)",
    // Queue de sirène : longue, écailles turquoise en vagues, grande nageoire en éventail.
    shapes: [
      { kind: "path", d: "M 111.1 111.4 L 111.3 113.2 L 111.6 114.9 L 111.9 116.7 L 112.3 118.5 L 112.6 120.3 L 113.1 122.0 L 113.5 123.8 L 114.1 125.6 L 114.6 127.3 L 115.3 129.0 L 115.9 130.8 L 116.7 132.5 L 117.5 134.1 L 118.3 135.8 L 119.3 137.5 L 120.3 139.1 L 121.3 140.7 L 122.5 142.2 L 123.7 143.7 L 124.9 145.2 L 126.3 146.6 L 127.7 148.0 L 129.2 149.4 L 130.8 150.7 L 132.4 151.9 L 134.1 153.0 L 135.9 154.2 L 137.7 155.2 L 139.6 156.2 L 140.9 156.7 L 145.7 159.1 L 150.5 161.1 L 155.1 162.7 L 159.7 163.9 L 164.1 164.8 L 168.4 165.4 L 172.6 165.6 L 176.6 165.5 L 180.5 165.1 L 184.2 164.4 L 187.8 163.4 L 191.1 162.0 L 194.3 160.4 L 197.2 158.5 L 199.8 156.3 L 202.2 153.9 L 204.3 151.4 L 206.1 148.6 L 207.6 145.7 L 208.8 142.6 L 209.6 139.5 L 210.2 136.3 L 210.4 133.1 L 210.4 129.9 L 210.0 126.6 L 209.4 123.4 L 208.4 120.1 L 207.2 117.0 L 205.7 113.9 L 204.0 111.0 L 202.9 109.3 L 201.9 107.6 L 201.0 106.0 L 200.1 104.5 L 199.4 102.9 L 198.6 101.5 L 198.0 100.0 L 197.4 98.6 L 196.8 97.3 L 196.4 96.0 L 196.0 94.7 L 195.6 93.5 L 195.3 92.4 L 195.1 91.3 L 194.9 90.3 L 194.8 89.3 L 194.7 88.3 L 194.6 87.4 L 194.6 86.6 L 194.7 85.8 L 194.7 85.1 L 194.9 84.4 L 195.0 83.7 L 195.2 83.1 L 195.4 82.5 L 195.6 82.0 L 195.9 81.5 L 196.2 81.0 L 196.6 80.5 L 197.0 80.0 A 5.0 5.0 0 0 0 191.0 72.0 L 189.9 72.8 L 188.8 73.7 L 187.8 74.6 L 186.8 75.7 L 186.0 76.8 L 185.2 78.0 L 184.5 79.2 L 183.9 80.5 L 183.3 81.9 L 182.9 83.3 L 182.5 84.8 L 182.2 86.3 L 182.0 87.8 L 181.9 89.4 L 181.8 91.0 L 181.9 92.6 L 182.0 94.3 L 182.2 96.0 L 182.4 97.8 L 182.7 99.6 L 183.1 101.4 L 183.6 103.2 L 184.1 105.1 L 184.8 107.0 L 185.5 108.9 L 186.2 110.9 L 187.1 112.9 L 188.0 114.9 L 189.0 117.0 L 190.0 119.0 L 191.1 121.2 L 191.8 123.1 L 192.4 125.0 L 192.8 126.9 L 193.0 128.7 L 193.0 130.4 L 192.9 132.1 L 192.6 133.6 L 192.2 135.0 L 191.7 136.4 L 191.0 137.6 L 190.3 138.8 L 189.4 139.8 L 188.5 140.8 L 187.4 141.7 L 186.2 142.5 L 184.9 143.1 L 183.4 143.7 L 181.8 144.2 L 180.0 144.6 L 178.0 144.8 L 175.8 144.9 L 173.5 144.8 L 170.9 144.4 L 168.1 143.9 L 165.1 143.1 L 161.9 142.1 L 158.5 140.7 L 154.9 139.1 L 151.1 137.3 L 149.2 136.4 L 148.1 135.8 L 147.1 135.2 L 146.1 134.6 L 145.2 134.0 L 144.3 133.3 L 143.5 132.7 L 142.7 132.0 L 142.0 131.2 L 141.3 130.5 L 140.6 129.7 L 140.0 128.9 L 139.4 128.1 L 138.8 127.2 L 138.2 126.3 L 137.7 125.4 L 137.2 124.4 L 136.7 123.4 L 136.3 122.3 L 135.8 121.3 L 135.4 120.1 L 135.1 119.0 L 134.7 117.8 L 134.4 116.6 L 134.1 115.3 L 133.8 114.1 L 133.5 112.7 L 133.3 111.4 L 133.1 110.0 L 132.9 108.6 Z", fill: "#2EC4B6", ...st },
      { kind: "path", d: "M 170.9 144.5 Q 178.4 148.3 170.1 151.5 M 170.1 151.5 Q 179.3 155.0 169.2 158.4 M 169.2 158.4 Q 180.1 161.7 168.4 165.3 M 183.5 143.8 Q 189.5 144.2 186.0 149.9 M 186.0 149.9 Q 193.6 149.0 188.6 155.9 M 188.6 155.9 Q 197.7 153.8 191.1 161.9 M 191.1 137.7 Q 195.6 134.1 196.6 140.3 M 196.6 140.3 Q 201.4 135.0 202.0 143.0 M 202.0 143.0 Q 207.2 135.9 207.5 145.6 M 193.0 128.7 Q 194.4 122.1 198.7 128.0 M 198.7 128.0 Q 199.5 120.0 204.3 127.3 M 204.3 127.3 Q 204.6 118.0 209.9 126.6 M 189.0 116.9 Q 188.6 109.8 193.6 114.4 M 193.6 114.4 Q 193.2 107.7 198.2 111.8 M 198.2 111.8 Q 197.8 105.6 202.9 109.3 M 183.7 103.2 Q 184.7 97.3 188.2 101.7 M 188.2 101.7 Q 189.2 96.3 192.8 100.2 M 192.8 100.2 Q 193.7 95.3 197.3 98.7 M 181.9 92.6 Q 184.2 87.9 186.3 92.2 M 186.3 92.2 Q 188.4 88.1 190.7 91.8 M 190.7 91.8 Q 192.5 88.2 195.0 91.3 M 182.6 84.8 Q 185.7 81.2 186.6 85.4 M 186.6 85.4 Q 189.4 82.4 190.6 86.0 M 190.6 86.0 Q 193.0 83.7 194.6 86.6", fill: "none", stroke: "#14958A", strokeWidth: 1.4 },
      { kind: "path", d: "M 196.5 79.0 C 203.9 78.5 212.7 77.7 218.2 70.0 C 212.5 68.2 207.5 67.0 201.2 66.0 C 198.2 60.3 195.5 56.0 192.0 51.1 C 186.4 58.9 188.5 67.4 190.4 74.6 Z", fill: "#8FD8FF", ...st },
      { kind: "path", d: "M 196.7 75.6 Q 207.3 73.8 214.2 70.6 M 193.6 73.3 Q 191.8 62.7 192.6 55.1 M 199.5 76.5 Q 209.2 77.6 212.2 75.1 M 191.8 70.9 Q 187.6 62.1 189.1 58.4", fill: "none", stroke: "#3D8BFD", strokeWidth: 1.3 },
      { kind: "path", d: "M 195.2 83.1 L 185.2 78.0", fill: "none", stroke: "#FFC23D", strokeWidth: 3 },
    ],
  },
  queue_licorne: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-4 0)",
    // Queue de licorne : mèches ondulées aux couleurs de l'arc-en-ciel.
    shapes: [
      { kind: "path", d: "M 114.4 121.2 L 115.2 123.8 L 116.1 126.4 L 117.0 128.9 L 118.0 131.3 L 119.2 133.8 L 120.4 136.1 L 121.7 138.4 L 123.0 140.7 L 124.5 142.8 L 126.0 145.0 L 127.5 147.0 L 129.2 149.0 L 130.8 150.9 L 132.6 152.8 L 134.4 154.6 L 136.3 156.4 L 138.2 158.0 L 140.1 159.6 L 142.1 161.2 L 144.2 162.7 L 146.3 164.1 L 148.4 165.4 L 150.6 166.7 L 152.8 167.9 L 155.0 169.0 L 157.2 170.0 L 159.5 171.0 L 161.9 171.9 L 164.2 172.7 L 166.5 173.5 L 169.7 174.4 L 172.9 175.0 L 176.1 175.5 L 179.2 175.8 L 182.3 175.8 L 185.3 175.6 L 188.2 175.0 L 191.1 174.3 L 193.8 173.3 L 196.4 172.1 L 198.9 170.6 L 201.2 169.0 L 203.3 167.2 L 205.2 165.2 L 206.9 163.0 L 208.4 160.7 L 209.7 158.3 L 210.7 155.8 L 211.5 153.2 L 212.1 150.5 L 212.4 147.9 L 212.5 145.1 L 212.4 142.4 L 212.1 139.7 L 211.6 137.0 L 210.9 134.2 L 210.0 131.5 L 208.9 128.8 L 207.7 126.2 L 206.3 123.8 L 205.7 122.7 L 205.1 121.5 L 204.5 120.4 L 204.1 119.2 L 203.7 118.0 L 203.3 116.9 L 203.0 115.7 L 202.8 114.6 L 202.6 113.4 L 202.4 112.2 L 202.4 111.0 L 202.3 109.9 L 202.3 108.7 L 202.4 107.5 L 202.5 106.3 L 202.7 105.1 L 202.9 103.9 L 203.1 102.8 L 203.4 101.6 L 203.7 100.4 L 204.1 99.3 L 204.5 98.1 L 204.9 97.0 L 205.4 95.9 L 205.9 94.8 L 206.4 93.7 L 206.9 92.7 L 207.5 91.7 L 208.1 90.7 L 208.7 89.7 A 6.0 6.0 0 0 0 199.3 82.3 L 198.3 83.3 L 197.4 84.5 L 196.4 85.6 L 195.5 86.9 L 194.6 88.1 L 193.7 89.4 L 192.9 90.8 L 192.0 92.2 L 191.3 93.6 L 190.5 95.1 L 189.8 96.7 L 189.2 98.2 L 188.5 99.9 L 188.0 101.5 L 187.5 103.2 L 187.1 104.9 L 186.7 106.7 L 186.4 108.5 L 186.2 110.3 L 186.0 112.2 L 185.9 114.1 L 185.9 116.1 L 186.1 118.0 L 186.3 120.0 L 186.6 122.0 L 187.0 124.0 L 187.5 126.1 L 188.1 128.1 L 188.8 130.1 L 189.7 132.2 L 190.6 134.2 L 191.2 135.9 L 191.6 137.5 L 192.0 139.0 L 192.2 140.5 L 192.2 141.8 L 192.2 143.1 L 192.1 144.2 L 191.9 145.3 L 191.6 146.2 L 191.3 147.0 L 190.9 147.8 L 190.5 148.4 L 190.1 149.0 L 189.6 149.5 L 189.1 149.9 L 188.5 150.3 L 187.9 150.6 L 187.3 150.9 L 186.5 151.2 L 185.7 151.4 L 184.9 151.6 L 183.9 151.7 L 182.8 151.7 L 181.6 151.8 L 180.3 151.8 L 178.8 151.7 L 177.2 151.4 L 175.4 151.1 L 173.5 150.5 L 171.8 150.0 L 170.2 149.4 L 168.6 148.8 L 167.0 148.1 L 165.4 147.4 L 163.9 146.6 L 162.3 145.8 L 160.8 144.9 L 159.4 143.9 L 157.9 143.0 L 156.5 141.9 L 155.1 140.9 L 153.7 139.7 L 152.4 138.6 L 151.1 137.4 L 149.8 136.1 L 148.6 134.8 L 147.5 133.5 L 146.4 132.2 L 145.3 130.8 L 144.3 129.3 L 143.3 127.8 L 142.4 126.3 L 141.5 124.8 L 140.7 123.2 L 140.0 121.6 L 139.3 120.0 L 138.7 118.3 L 138.1 116.6 L 137.6 114.8 Z", fill: "#FFE6F0", ...st },
      { kind: "path", d: "M 134.7 115.6 L 135.1 117.5 L 135.5 119.4 L 136.0 121.3 L 136.6 123.1 L 137.3 124.9 L 138.0 126.7 L 138.8 128.4 L 139.7 130.1 L 140.6 131.8 L 141.7 133.4 L 142.8 135.0 L 143.9 136.5 L 145.1 138.0 L 146.4 139.4 L 147.8 140.8 L 149.2 142.1 L 150.6 143.4 L 152.1 144.6 L 153.7 145.7 L 155.2 146.8 L 156.9 147.8 L 158.5 148.7 L 160.2 149.5 L 161.9 150.3 L 163.7 151.1 L 165.4 151.7 L 167.2 152.3 L 169.0 152.8 L 170.7 153.2 L 172.6 153.6 L 174.7 154.0 L 176.6 154.3 L 178.5 154.4 L 180.1 154.3 L 181.7 154.2 L 183.0 153.9 L 184.3 153.7 L 185.4 153.4 L 186.3 153.0 L 187.2 152.6 L 188.0 152.2 L 188.7 151.7 L 189.3 151.3 L 189.9 150.7 L 190.5 150.2 L 191.0 149.6 L 191.5 148.9 L 191.9 148.2 L 192.3 147.4 L 192.7 146.4 L 193.0 145.4 L 193.3 144.3 L 193.5 143.0 L 193.6 141.7 L 193.6 140.2 L 193.4 138.7 L 193.2 137.0 L 192.8 135.3 L 192.2 133.4 L 191.4 131.3 L 190.7 129.3 L 190.1 127.3 L 189.6 125.3 L 189.3 123.4 L 189.0 121.4 L 188.8 119.5 L 188.7 117.7 L 188.7 115.8 L 188.7 114.0 L 188.9 112.2 L 189.1 110.5 L 189.3 108.8 L 189.6 107.1 L 190.0 105.4 L 190.4 103.8 L 190.9 102.2 L 191.4 100.7 L 191.9 99.1 L 192.5 97.6 L 193.1 96.2 L 193.8 94.8 L 194.5 93.4 L 195.2 92.0 L 195.9 90.7 L 196.7 89.4 L 197.4 88.1 L 198.3 86.9 L 199.1 85.7 L 199.9 84.5 L 200.8 83.4", fill: "none", stroke: "#FF8FB8", strokeWidth: 5 },
      { kind: "path", d: "M 127.4 117.6 L 128.0 119.8 L 128.6 121.9 L 129.3 123.9 L 130.1 126.0 L 131.0 128.0 L 132.0 129.9 L 133.1 131.8 L 134.2 133.6 L 135.4 135.3 L 136.7 137.0 L 138.1 138.7 L 139.5 140.3 L 141.0 141.8 L 142.5 143.2 L 144.1 144.6 L 145.7 145.9 L 147.4 147.2 L 149.1 148.4 L 150.8 149.5 L 152.6 150.6 L 154.4 151.6 L 156.2 152.5 L 158.1 153.4 L 159.9 154.2 L 161.8 154.9 L 163.7 155.6 L 165.6 156.2 L 167.5 156.8 L 169.4 157.3 L 171.3 157.8 L 173.6 158.4 L 175.8 158.7 L 177.9 159.0 L 179.9 159.1 L 181.8 159.0 L 183.5 158.9 L 185.2 158.7 L 186.7 158.4 L 188.2 158.0 L 189.5 157.5 L 190.8 157.0 L 192.0 156.3 L 193.1 155.6 L 194.2 154.8 L 195.2 153.8 L 196.1 152.8 L 196.9 151.7 L 197.7 150.5 L 198.3 149.2 L 198.9 147.7 L 199.3 146.2 L 199.6 144.6 L 199.8 142.8 L 199.9 141.0 L 199.8 139.1 L 199.5 137.1 L 199.1 135.1 L 198.5 133.0 L 197.7 130.8 L 196.7 128.6 L 196.1 126.9 L 195.5 125.2 L 195.0 123.6 L 194.5 121.9 L 194.2 120.2 L 193.9 118.6 L 193.7 117.0 L 193.5 115.4 L 193.4 113.8 L 193.4 112.2 L 193.4 110.7 L 193.5 109.1 L 193.6 107.6 L 193.8 106.1 L 194.0 104.5 L 194.3 103.1 L 194.6 101.6 L 195.0 100.1 L 195.4 98.7 L 195.9 97.3 L 196.4 95.9 L 196.9 94.5 L 197.5 93.2 L 198.1 91.9 L 198.7 90.6 L 199.4 89.4 L 200.1 88.1 L 200.9 87.0 L 201.7 85.8 L 202.4 84.8", fill: "none", stroke: "#C69CFF", strokeWidth: 5 },
      { kind: "path", d: "M 121.5 119.2 L 122.3 121.5 L 123.2 123.8 L 124.1 126.0 L 125.2 128.2 L 126.3 130.3 L 127.5 132.3 L 128.8 134.3 L 130.1 136.2 L 131.5 138.0 L 133.0 139.8 L 134.5 141.5 L 136.1 143.1 L 137.7 144.7 L 139.4 146.2 L 141.1 147.7 L 142.8 149.1 L 144.6 150.5 L 146.4 151.7 L 148.2 153.0 L 150.1 154.2 L 152.0 155.3 L 153.9 156.4 L 155.8 157.4 L 157.7 158.4 L 159.7 159.3 L 161.6 160.2 L 163.6 161.0 L 165.6 161.8 L 167.6 162.5 L 169.6 163.2 L 172.2 164.0 L 174.8 164.6 L 177.3 165.1 L 179.7 165.4 L 182.0 165.5 L 184.2 165.5 L 186.4 165.3 L 188.5 165.0 L 190.6 164.5 L 192.5 163.8 L 194.4 163.0 L 196.1 162.0 L 197.8 160.9 L 199.3 159.6 L 200.7 158.2 L 202.0 156.6 L 203.1 154.9 L 204.0 153.1 L 204.8 151.1 L 205.4 149.1 L 205.8 147.0 L 206.1 144.9 L 206.1 142.6 L 206.0 140.3 L 205.7 138.0 L 205.2 135.7 L 204.5 133.3 L 203.6 131.0 L 202.5 128.6 L 201.3 126.3 L 200.6 124.9 L 199.9 123.5 L 199.3 122.1 L 198.8 120.7 L 198.3 119.3 L 197.9 117.9 L 197.5 116.5 L 197.2 115.1 L 197.0 113.6 L 196.8 112.2 L 196.7 110.8 L 196.6 109.4 L 196.6 108.0 L 196.7 106.5 L 196.8 105.1 L 197.0 103.7 L 197.2 102.3 L 197.5 100.9 L 197.8 99.6 L 198.2 98.2 L 198.7 96.9 L 199.2 95.6 L 199.7 94.3 L 200.3 93.1 L 200.9 91.9 L 201.5 90.7 L 202.2 89.6 L 203.0 88.4 L 203.7 87.4 L 204.5 86.4", fill: "none", stroke: "#7FC8FF", strokeWidth: 5 },
      { kind: "path", d: "M 117.1 120.4 L 118.0 122.9 L 119.0 125.3 L 120.1 127.7 L 121.2 129.9 L 122.4 132.2 L 123.7 134.3 L 125.1 136.4 L 126.5 138.5 L 128.0 140.4 L 129.5 142.4 L 131.0 144.2 L 132.6 146.1 L 134.3 147.8 L 136.0 149.5 L 137.7 151.2 L 139.5 152.8 L 141.3 154.4 L 143.1 155.9 L 145.0 157.4 L 146.9 158.8 L 148.8 160.2 L 150.8 161.5 L 152.8 162.8 L 154.8 164.0 L 156.8 165.1 L 158.9 166.3 L 161.0 167.3 L 163.2 168.3 L 165.4 169.3 L 167.5 170.1 L 170.5 171.1 L 173.5 171.9 L 176.4 172.6 L 179.3 173.0 L 182.2 173.2 L 185.0 173.2 L 187.8 172.8 L 190.5 172.3 L 193.2 171.5 L 195.7 170.5 L 198.1 169.3 L 200.3 167.8 L 202.4 166.1 L 204.3 164.3 L 206.0 162.3 L 207.5 160.1 L 208.7 157.8 L 209.7 155.4 L 210.5 152.9 L 211.0 150.3 L 211.3 147.7 L 211.4 145.1 L 211.3 142.5 L 210.9 139.8 L 210.4 137.2 L 209.6 134.6 L 208.6 132.0 L 207.5 129.4 L 206.2 126.9 L 204.8 124.6 L 204.0 123.4 L 203.2 122.2 L 202.6 121.0 L 202.0 119.8 L 201.4 118.6 L 201.0 117.3 L 200.5 116.1 L 200.2 114.8 L 199.9 113.5 L 199.7 112.2 L 199.6 110.9 L 199.5 109.6 L 199.5 108.3 L 199.5 107.0 L 199.6 105.7 L 199.8 104.4 L 200.0 103.1 L 200.3 101.9 L 200.7 100.6 L 201.1 99.4 L 201.5 98.1 L 202.0 97.0 L 202.5 95.8 L 203.1 94.6 L 203.7 93.5 L 204.3 92.5 L 205.0 91.4 L 205.7 90.4 L 206.4 89.4 L 207.1 88.5", fill: "none", stroke: "#8FE3B0", strokeWidth: 5 },
    ],
  },
  queue_dino: {
    layer: "behind",
    fit: "translate(206 0) scale(0.85 1) translate(-206 0) translate(-4 -6)",
    // Queue de dinosaure : épaisse et verte, plaques orange sur le dos, taches.
    shapes: [
      { kind: "path", d: "M 169.8 172.1 Q 176.5 181.9 180.5 181.3 Q 184.5 180.7 187.2 168.4 Z M 191.9 164.2 Q 202.3 164.7 204.1 161.2 Q 205.9 157.6 198.5 149.2 Z M 199.0 142.8 Q 206.0 137.0 205.6 133.0 Q 205.2 129.0 196.3 126.1 Z M 195.4 123.5 Q 200.4 120.9 199.3 117.1 Q 198.2 113.2 191.7 114.5 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 113.9 121.3 L 114.7 123.9 L 115.6 126.5 L 116.5 129.0 L 117.6 131.5 L 118.7 133.9 L 119.9 136.3 L 121.2 138.6 L 122.5 140.9 L 123.9 143.0 L 125.4 145.2 L 127.0 147.2 L 128.6 149.2 L 130.2 151.2 L 131.9 153.0 L 133.7 154.8 L 135.5 156.6 L 137.3 158.3 L 139.2 159.9 L 141.1 161.4 L 143.1 162.9 L 145.0 164.3 L 147.1 165.6 L 149.1 166.9 L 151.2 168.1 L 153.3 169.3 L 155.4 170.3 L 157.5 171.3 L 159.8 172.1 L 162.0 172.8 L 164.2 173.4 L 166.8 173.9 L 169.4 174.3 L 171.9 174.5 L 174.5 174.5 L 177.0 174.3 L 179.4 173.9 L 181.8 173.3 L 184.0 172.4 L 186.2 171.4 L 188.2 170.1 L 190.1 168.7 L 191.8 167.2 L 193.3 165.5 L 194.7 163.8 L 195.9 161.9 L 196.9 160.0 L 197.8 158.0 L 198.6 156.0 L 199.2 153.9 L 199.7 151.8 L 200.1 149.6 L 200.3 147.4 L 200.5 145.2 L 200.5 142.9 L 200.5 140.6 L 200.3 138.3 L 200.0 136.0 L 199.7 133.6 L 199.2 131.2 L 198.6 128.6 L 198.1 127.2 L 197.6 125.8 L 197.1 124.4 L 196.6 123.1 L 196.0 121.9 L 195.5 120.7 L 195.0 119.5 L 194.5 118.4 L 194.0 117.3 L 193.5 116.3 L 193.1 115.3 L 192.6 114.3 L 192.2 113.3 L 191.8 112.3 L 191.4 111.4 L 191.0 110.5 L 190.7 109.5 L 190.4 108.6 L 190.1 107.7 L 189.8 106.8 L 189.6 105.9 L 189.4 104.9 L 189.3 104.0 L 189.1 103.0 L 189.1 102.0 L 189.0 101.0 L 189.0 99.9 L 189.1 98.8 L 189.2 97.7 L 189.4 96.5 A 1.5 1.5 0 0 0 186.6 95.5 L 186.0 96.7 L 185.5 97.9 L 185.1 99.1 L 184.7 100.3 L 184.3 101.4 L 184.1 102.6 L 183.8 103.8 L 183.6 104.9 L 183.5 106.1 L 183.4 107.3 L 183.3 108.4 L 183.3 109.6 L 183.3 110.8 L 183.3 111.9 L 183.3 113.1 L 183.4 114.3 L 183.5 115.4 L 183.7 116.6 L 183.8 117.8 L 183.9 119.0 L 184.1 120.2 L 184.2 121.4 L 184.4 122.6 L 184.6 123.8 L 184.7 125.0 L 184.9 126.2 L 185.0 127.5 L 185.2 128.8 L 185.3 130.1 L 185.4 131.4 L 185.5 133.2 L 185.6 135.0 L 185.5 136.8 L 185.4 138.6 L 185.3 140.2 L 185.0 141.8 L 184.7 143.3 L 184.3 144.6 L 183.9 145.9 L 183.4 147.1 L 182.9 148.1 L 182.3 149.0 L 181.8 149.8 L 181.2 150.5 L 180.6 151.1 L 180.0 151.5 L 179.5 151.9 L 179.0 152.1 L 178.5 152.3 L 178.0 152.4 L 177.6 152.4 L 177.1 152.4 L 176.7 152.4 L 176.2 152.3 L 175.7 152.2 L 175.1 152.0 L 174.4 151.8 L 173.6 151.5 L 172.7 151.1 L 171.8 150.6 L 170.4 150.0 L 169.1 149.3 L 167.7 148.5 L 166.3 147.8 L 164.8 147.1 L 163.4 146.3 L 162.0 145.5 L 160.6 144.6 L 159.2 143.7 L 157.8 142.7 L 156.5 141.7 L 155.2 140.6 L 153.9 139.5 L 152.6 138.4 L 151.3 137.2 L 150.1 135.9 L 149.0 134.6 L 147.8 133.3 L 146.7 131.9 L 145.7 130.5 L 144.7 129.1 L 143.7 127.6 L 142.8 126.1 L 142.0 124.6 L 141.2 123.0 L 140.4 121.4 L 139.8 119.8 L 139.1 118.1 L 138.6 116.4 L 138.1 114.7 Z", fill: "#7BCB4F", ...st },
      { kind: "path", d: "M 179.5 159.4 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M 189.8 157.6 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M 189.7 142.1 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0 M 192.7 128.4 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0", fill: "#4E9A2E" },
    ],
  },
  oreilles_renard: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Oreilles de renard : bonnet roux festonné, grandes oreilles pointues au bout noir, intérieur blanc duveteux.
    shapes: [
      { kind: "path", d: "M 40 58 C 34 36 30 14 34 -8 C 56 4 76 20 90 32 Z M 166 58 C 172 36 176 14 172 -8 C 150 4 130 20 116 32 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 34 -8 C 42 -3 50 2 57 8 C 50 10 42 10 36 8 C 34 3 34 -3 34 -8 Z M 172 -8 C 164 -3 156 2 149 8 C 156 10 164 10 170 8 C 172 3 172 -3 172 -8 Z", fill: "#3A2E2A" },
      { kind: "path", d: "M 48 48 C 44 32 42 18 44 6 C 58 14 70 23 80 32 Z M 158 48 C 162 32 164 18 162 6 C 148 14 136 23 126 32 Z", fill: "#FFF4EA" },
      { kind: "path", d: "M 52 40 l -3 -9 M 58 36 l -2 -10 M 64 34 l 0 -9 M 154 40 l 3 -9 M 148 36 l 2 -10 M 142 34 l -0 -9", fill: "none", stroke: "#E3D6CC", strokeWidth: 1.4 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#FF8A3D", ...st },
      { kind: "path", d: "M 90 26 C 96 40 100 50 103 58 C 106 50 110 40 116 26 C 110 30 106 34 103 38 C 100 34 96 30 90 26 Z", fill: "#FFF4EA" },
    ],
  },
  criniere_lion: {
    // Crinière de lion : grande crinière brune en mèches pointues sur plusieurs rangs, touffe sur le front, oreilles rondes qui sortent de la crinière.
    shapes: [
      { kind: "path", d: "M 103.0 15.0 Q 112.7 -3.4 142.8 -1.6 Q 136.4 9.2 131.7 18.8 L 131.7 18.8 Q 147.0 11.6 179.2 30.3 Q 168.6 31.8 161.0 34.4 L 161.0 34.4 Q 178.2 34.6 200.8 67.9 Q 186.5 63.2 177.8 61.0 L 177.8 61.0 Q 194.0 65.6 204.6 100.9 Q 194.5 89.9 186.2 84.1 L 186.2 84.1 Q 200.0 93.4 196.0 129.6 Q 194.6 116.7 188.6 108.3 L 188.6 108.3 Q 197.0 120.7 187.5 156.3 Q 187.0 142.0 184.7 132.8 L 184.7 132.8 Q 190.8 148.7 165.2 177.7 Q 163.7 161.1 162.7 152.0 L 162.7 152.0 Q 162.0 163.4 140.0 180.9 Q 143.2 171.5 144.9 165.7 L 144.9 165.7 Q 141.2 176.9 114.1 181.5 Q 115.9 169.6 117.3 164.9 L 117.3 164.9 Q 115.5 172.1 105.4 178.4 Q 98.4 174.9 94.3 170.7 L 94.3 170.7 Q 95.9 174.1 98.8 177.7 Q 70.5 176.2 64.9 166.8 L 64.9 166.8 Q 66.8 172.6 67.8 188.1 Q 37.7 166.5 35.7 152.7 L 35.7 152.7 Q 35.9 161.0 37.6 174.3 Q 15.5 146.3 19.3 132.4 L 19.3 132.4 Q 14.9 142.7 12.7 158.6 Q 5.8 117.6 18.8 104.4 L 18.8 104.4 Q 11.9 112.4 10.9 124.8 Q 11.4 88.3 26.5 80.3 L 26.5 80.3 Q 18.4 84.9 3.6 93.5 Q 15.9 53.3 33.0 48.8 L 33.0 48.8 Q 25.1 49.6 13.2 52.3 Q 40.1 25.0 55.9 26.7 L 55.9 26.7 Q 48.7 21.3 38.6 16.2 Q 66.9 6.0 80.0 17.4 L 80.0 17.4 Q 75.9 6.4 70.3 -6.4 Q 95.1 -5.6 103.0 15.0 Z M 103.0 25.0 L 98.9 25.0 L 94.7 25.3 L 90.6 25.7 L 86.5 26.3 L 82.4 27.2 L 78.3 28.0 L 74.3 29.3 L 70.4 30.7 L 66.5 32.4 L 62.7 34.2 L 59.1 36.4 L 55.6 38.8 L 52.3 41.4 L 49.1 44.2 L 46.3 47.3 L 43.6 50.5 L 41.2 53.9 L 39.4 57.8 L 37.6 61.6 L 36.9 65.9 L 35.9 69.8 L 35.2 73.8 L 36.2 78.4 L 36.3 82.3 L 35.4 85.9 L 35.0 89.6 L 35.3 93.3 L 35.7 96.9 L 31.8 100.3 L 29.1 104.0 L 27.2 108.0 L 26.2 112.1 L 25.8 116.2 L 26.3 120.3 L 27.2 124.3 L 28.4 128.2 L 30.1 132.0 L 32.7 135.3 L 35.8 138.2 L 39.9 140.4 L 42.1 143.5 L 43.8 147.0 L 46.1 150.0 L 48.6 153.0 L 51.5 155.5 L 55.0 157.3 L 58.9 158.5 L 63.2 158.8 L 67.4 158.7 L 72.0 157.7 L 76.7 155.6 L 80.5 154.5 L 82.8 156.5 L 85.4 158.1 L 88.2 159.2 L 91.1 160.0 L 94.0 160.5 L 97.0 160.9 L 100.0 161.0 L 103.0 160.6 L 105.9 159.9 L 108.8 159.1 L 111.5 157.7 L 114.0 155.9 L 116.4 153.9 L 119.5 154.8 L 123.3 156.9 L 126.8 157.6 L 130.6 158.1 L 134.3 158.2 L 137.8 157.6 L 141.3 156.7 L 144.5 155.2 L 147.5 153.4 L 150.1 151.1 L 152.5 148.6 L 154.8 145.9 L 156.7 143.0 L 159.3 140.6 L 164.3 139.4 L 168.3 137.3 L 171.7 134.6 L 174.2 131.3 L 176.1 127.8 L 177.4 123.9 L 178.4 120.0 L 179.1 116.1 L 179.2 112.0 L 178.6 108.0 L 177.4 104.0 L 175.2 100.2 L 174.4 96.5 L 176.0 92.4 L 176.5 88.4 L 176.3 84.4 L 175.3 80.5 L 174.0 76.7 L 172.4 73.1 L 170.3 69.7 L 169.1 65.9 L 168.4 61.6 L 166.6 57.8 L 164.8 53.9 L 162.4 50.5 L 159.7 47.3 L 156.9 44.2 L 153.7 41.4 L 150.4 38.8 L 146.9 36.4 L 143.3 34.2 L 139.5 32.4 L 135.6 30.7 L 131.7 29.3 L 127.7 28.0 L 123.6 27.2 L 119.5 26.3 L 115.4 25.7 L 111.3 25.3 L 107.1 25.0 L 103.0 25.0 Z", fill: "#5E2A12", ...st },
      { kind: "path", d: "M 40 44 C 26 30 30 8 50 6 C 64 6 72 18 70 28 Z M 166 44 C 180 30 176 8 156 6 C 142 6 134 18 136 28 Z", fill: "#E5A23E", ...st },
      { kind: "path", d: "M 45 38 C 36 28 39 14 51 13 C 60 13 64 21 63 27 Z M 161 38 C 170 28 167 14 155 13 C 146 13 142 21 143 27 Z", fill: "#7A3B1C" },
      { kind: "path", d: "M 103.0 18.0 Q 111.1 3.8 135.9 5.0 Q 131.3 13.5 127.9 20.9 L 127.9 20.9 Q 141.0 14.0 169.7 28.2 Q 161.1 30.5 154.8 33.4 L 154.8 33.4 Q 168.8 32.3 190.2 56.4 Q 179.0 53.8 171.6 52.9 L 171.6 52.9 Q 184.8 56.0 195.9 85.0 Q 187.1 77.3 180.2 73.4 L 180.2 73.4 Q 193.5 80.9 197.6 116.2 Q 187.8 105.0 181.8 98.8 L 181.8 98.8 Q 190.2 108.1 189.4 139.3 Q 188.6 127.5 185.6 119.7 L 185.6 119.7 Q 192.7 131.6 180.5 160.7 Q 178.6 147.0 176.7 138.8 L 176.7 138.8 Q 176.8 150.5 151.4 168.0 Q 155.2 160.5 156.5 154.7 L 156.5 154.7 Q 154.4 165.5 130.3 179.7 Q 131.8 169.0 133.2 164.3 L 133.2 164.3 Q 129.4 171.6 109.1 170.6 Q 111.2 167.7 112.3 164.6 L 112.3 164.6 Q 110.8 169.5 104.0 173.1 Q 99.0 170.7 96.0 167.9 L 96.0 167.9 Q 97.1 170.5 99.0 173.6 Q 81.9 167.5 78.2 161.4 L 78.2 161.4 Q 79.6 164.8 80.2 176.3 Q 58.3 172.1 55.1 164.1 L 55.1 164.1 Q 56.7 169.5 58.7 179.6 Q 39.8 162.7 39.2 152.6 L 39.2 152.6 Q 39.0 160.2 40.8 171.4 Q 19.4 147.1 23.3 134.0 L 23.3 134.0 Q 21.0 142.4 20.4 155.3 Q 12.0 121.0 20.0 109.1 L 20.0 109.1 Q 15.2 116.5 17.6 126.8 Q 16.9 94.4 28.3 86.1 L 28.3 86.1 Q 22.6 90.9 12.8 99.5 Q 18.9 67.7 31.0 62.1 L 31.0 62.1 Q 23.0 63.7 9.3 67.2 Q 30.7 36.6 46.9 36.7 L 46.9 36.7 Q 40.0 34.3 30.4 32.8 Q 58.4 16.3 72.2 22.6 L 72.2 22.6 Q 68.1 16.6 62.7 10.3 Q 86.8 6.8 95.7 18.2 L 95.7 18.2 Q 96.2 10.8 97.3 1.9 Q 101.6 5.0 103.0 18.0 Z M 103.0 25.0 L 98.9 25.0 L 94.7 25.3 L 90.6 25.7 L 86.5 26.3 L 82.4 27.2 L 78.3 28.0 L 74.3 29.3 L 70.4 30.7 L 66.5 32.4 L 62.7 34.2 L 59.1 36.4 L 55.6 38.8 L 52.3 41.4 L 49.1 44.2 L 46.3 47.3 L 43.6 50.5 L 41.2 53.9 L 39.4 57.8 L 37.6 61.6 L 36.9 65.9 L 35.9 69.8 L 35.2 73.8 L 36.2 78.4 L 36.3 82.3 L 35.4 85.9 L 35.0 89.6 L 35.3 93.3 L 35.7 96.9 L 31.8 100.3 L 29.1 104.0 L 27.2 108.0 L 26.2 112.1 L 25.8 116.2 L 26.3 120.3 L 27.2 124.3 L 28.4 128.2 L 30.1 132.0 L 32.7 135.3 L 35.8 138.2 L 39.9 140.4 L 42.1 143.5 L 43.8 147.0 L 46.1 150.0 L 48.6 153.0 L 51.5 155.5 L 55.0 157.3 L 58.9 158.5 L 63.2 158.8 L 67.4 158.7 L 72.0 157.7 L 76.7 155.6 L 80.5 154.5 L 82.8 156.5 L 85.4 158.1 L 88.2 159.2 L 91.1 160.0 L 94.0 160.5 L 97.0 160.9 L 100.0 161.0 L 103.0 160.6 L 105.9 159.9 L 108.8 159.1 L 111.5 157.7 L 114.0 155.9 L 116.4 153.9 L 119.5 154.8 L 123.3 156.9 L 126.8 157.6 L 130.6 158.1 L 134.3 158.2 L 137.8 157.6 L 141.3 156.7 L 144.5 155.2 L 147.5 153.4 L 150.1 151.1 L 152.5 148.6 L 154.8 145.9 L 156.7 143.0 L 159.3 140.6 L 164.3 139.4 L 168.3 137.3 L 171.7 134.6 L 174.2 131.3 L 176.1 127.8 L 177.4 123.9 L 178.4 120.0 L 179.1 116.1 L 179.2 112.0 L 178.6 108.0 L 177.4 104.0 L 175.2 100.2 L 174.4 96.5 L 176.0 92.4 L 176.5 88.4 L 176.3 84.4 L 175.3 80.5 L 174.0 76.7 L 172.4 73.1 L 170.3 69.7 L 169.1 65.9 L 168.4 61.6 L 166.6 57.8 L 164.8 53.9 L 162.4 50.5 L 159.7 47.3 L 156.9 44.2 L 153.7 41.4 L 150.4 38.8 L 146.9 36.4 L 143.3 34.2 L 139.5 32.4 L 135.6 30.7 L 131.7 29.3 L 127.7 28.0 L 123.6 27.2 L 119.5 26.3 L 115.4 25.7 L 111.3 25.3 L 107.1 25.0 L 103.0 25.0 Z", fill: "#7E3A1A", ...st },
      { kind: "path", d: "M 115.1 20.5 Q 119.5 12.6 119.6 9.0 M 145.0 29.4 Q 154.6 25.5 158.8 24.3 M 167.3 48.9 Q 179.6 50.2 185.9 52.5 M 178.6 74.6 Q 190.3 81.0 196.0 86.6 M 178.7 97.6 Q 187.9 107.1 191.5 114.3 M 184.1 117.4 Q 189.9 129.2 190.8 137.2 M 172.8 139.8 Q 176.1 152.2 175.9 159.6 M 150.3 157.7 Q 149.7 167.3 148.0 171.3 M 129.9 162.6 Q 128.8 170.7 128.1 173.3 M 107.2 164.8 Q 105.8 171.0 106.8 172.2 M 80.7 161.2 Q 79.5 167.4 82.7 169.8 M 50.9 160.8 Q 49.0 168.8 53.5 175.2 M 30.1 139.5 Q 25.8 148.5 28.7 158.5 M 20.9 117.9 Q 12.8 126.7 11.7 138.9 M 30.3 92.5 Q 20.3 97.5 15.7 107.5 M 31.0 68.3 Q 20.4 70.0 13.3 78.2 M 46.9 39.4 Q 38.2 36.0 30.1 39.5 M 71.6 24.8 Q 67.0 17.4 60.5 16.3 M 92.2 20.4 Q 91.8 11.4 88.1 7.7", fill: "none", stroke: "#43200C", strokeWidth: 1.2 },
      { kind: "path", d: "M 103.0 21.0 Q 110.3 11.3 132.8 13.0 Q 129.5 18.7 127.0 23.8 L 127.0 23.8 Q 136.3 20.7 158.7 31.2 Q 153.2 31.8 149.2 33.1 L 149.2 33.1 Q 159.6 32.9 178.5 50.7 Q 170.7 48.6 165.4 47.9 L 165.4 47.9 Q 175.0 51.4 186.7 75.5 Q 178.3 70.6 173.6 67.6 L 173.6 67.6 Q 182.6 72.4 190.5 96.8 Q 184.9 88.8 180.3 84.2 L 180.3 84.2 Q 188.1 91.3 186.8 117.2 Q 184.0 108.0 180.5 102.3 L 180.5 102.3 Q 185.3 110.3 183.8 135.3 Q 184.1 125.7 182.6 119.3 L 182.6 119.3 Q 185.9 129.7 174.0 156.0 Q 172.8 144.8 172.5 138.6 L 172.5 138.6 Q 173.4 148.4 153.0 162.7 Q 155.7 155.7 156.3 150.4 L 156.3 150.4 Q 154.2 157.3 138.3 169.6 Q 140.9 163.6 142.6 160.2 L 142.6 160.2 Q 139.2 166.7 120.5 171.4 Q 121.2 162.1 122.4 159.6 L 122.4 159.6 Q 119.1 164.3 105.1 165.8 Q 106.4 165.8 107.2 163.7 L 107.2 163.7 Q 104.2 165.8 99.4 169.3 Q 91.3 167.6 89.4 163.7 L 89.4 163.7 Q 90.5 165.8 92.7 167.6 Q 75.9 165.6 72.3 160.2 L 72.3 160.2 Q 73.7 163.5 73.4 175.3 Q 53.2 167.1 50.5 159.4 L 50.5 159.4 Q 52.3 163.7 55.4 170.5 Q 40.0 153.7 38.7 145.6 L 38.7 145.6 Q 38.8 151.8 37.8 163.1 Q 22.4 140.7 24.9 130.2 L 24.9 130.2 Q 23.7 137.0 24.0 147.2 Q 18.0 118.8 23.0 109.0 L 23.0 109.0 Q 20.6 115.2 24.2 123.5 Q 24.6 96.8 31.2 89.2 L 31.2 89.2 Q 27.1 93.7 21.6 101.4 Q 23.5 76.9 31.9 71.6 L 31.9 71.6 Q 27.2 74.8 17.6 79.8 Q 29.6 53.7 39.5 49.6 L 39.5 49.6 Q 34.6 51.0 27.2 53.8 Q 43.2 37.0 52.3 36.3 L 52.3 36.3 Q 47.6 35.5 41.1 35.5 Q 59.2 24.9 67.9 27.5 L 67.9 27.5 Q 64.1 23.7 58.9 20.0 Q 80.3 14.6 88.9 21.9 L 88.9 21.9 Q 90.2 17.0 92.8 11.1 Q 100.5 12.7 103.0 21.0 Z M 103.0 25.0 L 98.9 25.0 L 94.7 25.3 L 90.6 25.7 L 86.5 26.3 L 82.4 27.2 L 78.3 28.0 L 74.3 29.3 L 70.4 30.7 L 66.5 32.4 L 62.7 34.2 L 59.1 36.4 L 55.6 38.8 L 52.3 41.4 L 49.1 44.2 L 46.3 47.3 L 43.6 50.5 L 41.2 53.9 L 39.4 57.8 L 37.6 61.6 L 36.9 65.9 L 35.9 69.8 L 35.2 73.8 L 36.2 78.4 L 36.3 82.3 L 35.4 85.9 L 35.0 89.6 L 35.3 93.3 L 35.7 96.9 L 31.8 100.3 L 29.1 104.0 L 27.2 108.0 L 26.2 112.1 L 25.8 116.2 L 26.3 120.3 L 27.2 124.3 L 28.4 128.2 L 30.1 132.0 L 32.7 135.3 L 35.8 138.2 L 39.9 140.4 L 42.1 143.5 L 43.8 147.0 L 46.1 150.0 L 48.6 153.0 L 51.5 155.5 L 55.0 157.3 L 58.9 158.5 L 63.2 158.8 L 67.4 158.7 L 72.0 157.7 L 76.7 155.6 L 80.5 154.5 L 82.8 156.5 L 85.4 158.1 L 88.2 159.2 L 91.1 160.0 L 94.0 160.5 L 97.0 160.9 L 100.0 161.0 L 103.0 160.6 L 105.9 159.9 L 108.8 159.1 L 111.5 157.7 L 114.0 155.9 L 116.4 153.9 L 119.5 154.8 L 123.3 156.9 L 126.8 157.6 L 130.6 158.1 L 134.3 158.2 L 137.8 157.6 L 141.3 156.7 L 144.5 155.2 L 147.5 153.4 L 150.1 151.1 L 152.5 148.6 L 154.8 145.9 L 156.7 143.0 L 159.3 140.6 L 164.3 139.4 L 168.3 137.3 L 171.7 134.6 L 174.2 131.3 L 176.1 127.8 L 177.4 123.9 L 178.4 120.0 L 179.1 116.1 L 179.2 112.0 L 178.6 108.0 L 177.4 104.0 L 175.2 100.2 L 174.4 96.5 L 176.0 92.4 L 176.5 88.4 L 176.3 84.4 L 175.3 80.5 L 174.0 76.7 L 172.4 73.1 L 170.3 69.7 L 169.1 65.9 L 168.4 61.6 L 166.6 57.8 L 164.8 53.9 L 162.4 50.5 L 159.7 47.3 L 156.9 44.2 L 153.7 41.4 L 150.4 38.8 L 146.9 36.4 L 143.3 34.2 L 139.5 32.4 L 135.6 30.7 L 131.7 29.3 L 127.7 28.0 L 123.6 27.2 L 119.5 26.3 L 115.4 25.7 L 111.3 25.3 L 107.1 25.0 L 103.0 25.0 Z", fill: "#9E4E24", ...st },
      { kind: "path", d: "M 113.6 21.3 Q 117.2 16.0 117.0 13.0 M 138.5 27.4 Q 145.9 24.8 149.0 23.3 M 162.2 43.5 Q 171.7 45.3 176.9 47.0 M 173.1 62.7 Q 182.3 68.0 187.2 72.3 M 180.4 84.1 Q 188.2 92.4 192.1 98.8 M 182.9 108.3 Q 187.2 118.8 188.3 126.1 M 179.1 131.3 Q 180.7 142.3 180.2 149.5 M 160.3 145.0 Q 159.3 153.6 157.4 158.2 M 143.2 160.3 Q 141.1 167.2 139.5 170.3 M 121.9 159.5 Q 120.0 164.2 119.6 165.5 M 104.2 164.6 Q 102.8 168.1 104.0 168.8 M 88.2 163.6 Q 87.6 167.2 90.3 168.6 M 70.5 161.1 Q 70.3 165.6 74.2 168.8 M 49.7 159.1 Q 49.4 165.2 54.1 171.2 M 36.7 142.4 Q 34.9 149.8 38.0 158.6 M 21.8 118.9 Q 17.6 126.7 18.1 137.7 M 31.6 96.1 Q 25.3 101.6 22.5 111.2 M 32.0 73.8 Q 24.9 77.2 19.9 85.5 M 39.9 48.4 Q 32.0 48.0 24.1 53.1 M 58.7 31.7 Q 53.2 28.3 45.9 29.6 M 83.3 22.6 Q 81.8 17.5 77.3 16.0 M 100.2 20.8 Q 101.5 15.7 99.3 13.4", fill: "none", stroke: "#5E2A12", strokeWidth: 1.1 },
      { kind: "path", d: "M 115.6 22.4 Q 119.1 20.0 119.1 17.8 M 139.4 28.7 Q 145.2 29.3 147.7 29.1 M 158.8 41.5 Q 165.8 44.9 169.8 46.7 M 171.2 59.9 Q 177.4 66.3 181.0 70.5 M 177.6 77.0 Q 182.6 85.1 185.5 90.8 M 177.7 96.0 Q 180.5 105.0 182.0 111.3 M 181.9 108.1 Q 182.9 117.8 182.9 124.5 M 179.0 129.5 Q 177.6 139.0 176.2 145.2 M 159.6 144.4 Q 156.9 151.4 155.0 155.7 M 149.2 156.2 Q 145.5 161.3 143.3 163.9 M 130.4 161.1 Q 127.3 164.2 126.2 165.5 M 115.7 158.4 Q 113.7 160.2 113.6 160.8 M 98.5 164.3 Q 97.6 165.4 99.3 166.1 M 82.8 160.3 Q 83.1 161.9 86.1 163.5 M 60.8 161.6 Q 62.1 164.7 66.5 168.6 M 43.9 152.5 Q 45.5 157.0 50.3 163.1 M 33.9 140.3 Q 34.5 146.2 38.1 154.4 M 23.1 121.3 Q 22.4 128.1 24.2 138.1 M 28.5 99.9 Q 26.2 105.9 25.5 115.3 M 32.5 78.7 Q 28.6 83.4 25.1 91.7 M 35.4 59.0 Q 30.7 62.3 25.4 69.3 M 44.4 44.3 Q 39.9 45.9 33.8 50.9 M 61.7 31.1 Q 58.4 30.4 52.5 32.4 M 76.4 25.2 Q 74.5 22.9 69.6 22.5 M 96.7 21.9 Q 97.5 19.4 95.0 17.9", fill: "none", stroke: "#C06A35", strokeWidth: 1.0 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#E9A84A", ...st },
      { kind: "path", d: "M 66 30 C 78 14 128 14 140 30 C 132 36 124 34 118 44 C 112 36 108 36 103 48 C 98 36 94 36 88 44 C 82 34 74 36 66 30 Z", fill: "#7E3A1A", ...st },
      { kind: "path", d: "M 82 26 Q 86 34 88 42 M 96 22 Q 100 34 102 46 M 112 22 Q 108 32 106 42 M 124 26 Q 120 34 118 42", fill: "none", stroke: "#5E2A12", strokeWidth: 1.1 },
      { kind: "path", d: "M 103 64 L 103 54 M 72 62 Q 76 54 74 48 M 134 62 Q 130 54 132 48", fill: "none", stroke: "#C98A3A", strokeWidth: 1.2 },
    ],
  },
  capuche_serpent: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Capuche de serpent : bonnet vert à écailles, une tête de serpent sur le dessus avec sa langue fourchue.
    shapes: [
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#4CC26A", ...st },
      { kind: "path", d: "M 52.5 58.2 Q 60.3 55.7 60.3 48.8 M 60.3 48.8 Q 68.8 48.1 70.6 41.3 M 135.4 41.3 Q 137.2 48.1 145.7 48.8 M 145.7 48.8 Q 145.7 55.7 153.5 58.2 M 62.9 64.1 Q 71.0 61.9 71.2 55.3 M 134.8 55.3 Q 135.0 61.9 143.1 64.1 M 82.4 62.0 Q 91.6 63.5 95.7 57.6 M 95.7 57.6 Q 103.0 62.1 110.3 57.6 M 110.3 57.6 Q 114.4 63.5 123.6 62.0", fill: "none", stroke: "#2E8F4F", strokeWidth: 1.4 },
      { kind: "path", d: "M 76 30 C 76 6 130 6 130 30 C 130 42 116 48 103 48 C 90 48 76 42 76 30 Z", fill: "#5AD07A", ...st },
      { kind: "circle", cx: 90, cy: 26, r: 5.5, fill: "#FFFFFF" },
      { kind: "circle", cx: 116, cy: 26, r: 5.5, fill: "#FFFFFF" },
      { kind: "circle", cx: 91, cy: 27, r: 3, fill: "#1F1A3D" },
      { kind: "circle", cx: 117, cy: 27, r: 3, fill: "#1F1A3D" },
      { kind: "path", d: "M 92 40 Q 103 44 114 40", fill: "none", stroke: "#2E8F4F", strokeWidth: 1.6 },
      { kind: "path", d: "M 98.5 42.5 Q 103 45.5 107.5 42.5 Q 107 46 103 46.5 Q 99 46 98.5 42.5 Z", fill: "#7A1F3A" },
      { kind: "path", d: "M 100.3 45.7 L 101.0 46.7 L 101.5 47.6 L 101.9 48.4 L 102.2 49.1 L 102.3 49.6 L 102.3 50.2 L 102.1 50.9 L 101.8 51.8 L 101.4 52.8 L 100.8 53.9 L 100.1 55.1 L 99.4 56.4 L 98.9 57.8 L 98.5 59.3 L 98.4 60.9 L 98.6 62.4 L 97.1 65.4 L 93.4 72.5 L 100.9 65.5 L 108.4 72.5 L 104.7 64.6 L 103.2 61.6 L 103.2 60.9 L 103.3 60.2 L 103.5 59.5 L 104.0 58.6 L 104.5 57.7 L 105.2 56.6 L 106.0 55.5 L 106.8 54.2 L 107.4 52.8 L 107.9 51.3 L 108.1 49.6 L 108.0 47.9 L 107.6 46.3 L 107.1 44.9 L 106.4 43.5 L 105.7 42.3 Z", fill: "#FF3D63" },
      { kind: "path", d: "M 103.9 45.5 L 104.6 47.0 L 105.1 48.5 L 105.2 50.0 L 104.9 51.5 L 104.3 53.0 L 103.5 54.5 L 102.5 56.0 L 101.7 57.5 L 101.1 59.0 L 100.8 60.5", fill: "none", stroke: "#D02A50", strokeWidth: 0.9 },
    ],
  },
  crete_dino: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Crête de dinosaure : bonnet vert tacheté avec une rangée de plaques orange sur le dessus.
    shapes: [
      { kind: "path", d: "M 39.6 56.6 Q 27.7 45.5 30.4 41.3 Q 33.1 37.1 48.2 43.1 Z M 58.7 35.6 Q 50.6 17.1 54.8 14.5 Q 59.0 11.8 72.2 27.1 Z M 84.1 24.0 Q 83.5 0.8 88.5 0.0 Q 93.4 -0.8 100.0 21.5 Z M 106.0 21.5 Q 112.6 -0.8 117.5 0.0 Q 122.5 0.8 121.9 24.0 Z M 133.8 27.1 Q 147.0 11.8 151.2 14.5 Q 155.4 17.1 147.3 35.6 Z M 157.8 43.1 Q 172.9 37.1 175.6 41.3 Q 178.3 45.5 166.4 56.6 Z", fill: "#FF9F5A", ...st },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#7BCB4F", ...st },
      { kind: "path", d: "M 60 56 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 84 44 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 120 46 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 146 56 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 102 56 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 70 66 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0 M 136 66 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0", fill: "#4E9A2E" },
    ],
  },
  cornes_dragon: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Cornes de dragon : bonnet violet à écailles, deux cornes dorées recourbées et des oreilles en aile.
    shapes: [
      { kind: "path", d: "M 36 66 C 22 58 14 46 12 34 C 22 38 30 40 40 48 C 34 40 30 32 30 24 C 40 32 46 40 48 54 Z M 170 66 C 184 58 192 46 194 34 C 184 38 176 40 166 48 C 172 40 176 32 176 24 C 166 32 160 40 158 54 Z", fill: "#7A5CF0", ...st },
      { kind: "path", d: "M 66 34 C 58 18 50 4 36 -6 C 52 -4 66 6 80 26 Z M 140 34 C 148 18 156 4 170 -6 C 154 -4 140 6 126 26 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 62 26 l 7 -4 M 55 16 l 6 -4 M 47 7 l 5 -4 M 144 26 l -7 -4 M 151 16 l -6 -4 M 159 7 l -5 -4", fill: "none", stroke: "#C98A12", strokeWidth: 1.6 },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#8A6CFF", ...st },
      { kind: "path", d: "M 53.6 56.5 Q 62.0 54.0 62.7 46.8 M 62.7 46.8 Q 71.7 46.3 74.5 39.3 M 74.5 39.3 Q 83.4 41.0 88.2 34.6 M 88.2 34.6 Q 96.3 38.2 103.0 33.0 M 103.0 33.0 Q 109.7 38.2 117.8 34.6 M 117.8 34.6 Q 122.6 41.0 131.5 39.3 M 131.5 39.3 Q 134.3 46.3 143.3 46.8 M 143.3 46.8 Q 144.0 54.0 152.4 56.5 M 64.0 62.5 Q 72.8 60.3 74.1 53.2 M 74.1 53.2 Q 83.5 53.8 87.6 47.1 M 87.6 47.1 Q 96.3 50.4 103.0 45.0 M 103.0 45.0 Q 109.7 50.4 118.4 47.1 M 118.4 47.1 Q 122.5 53.8 131.9 53.2 M 131.9 53.2 Q 133.2 60.3 142.0 62.5 M 86.5 60.1 Q 96.4 62.7 103.0 57.0 M 103.0 57.0 Q 109.6 62.7 119.5 60.1", fill: "none", stroke: "#B7A4FF", strokeWidth: 1.4 },
    ],
  },
  couronne_sirene: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Couronne de sirène : bonnet d'écailles turquoise, un grand coquillage rose et une rangée de perles.
    shapes: [
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#2EC4B6", ...st },
      { kind: "path", d: "M 52.5 58.2 Q 60.3 55.7 60.3 48.8 M 60.3 48.8 Q 68.8 48.1 70.6 41.3 M 135.4 41.3 Q 137.2 48.1 145.7 48.8 M 145.7 48.8 Q 145.7 55.7 153.5 58.2 M 62.9 64.1 Q 71.0 61.9 71.2 55.3 M 134.8 55.3 Q 135.0 61.9 143.1 64.1", fill: "none", stroke: "#14958A", strokeWidth: 1.4 },
      { kind: "path", d: "M 103 22 C 88 22 82 36 86 46 L 103 54 L 120 46 C 124 36 118 22 103 22 Z", fill: "#FFB3C9", ...st },
      { kind: "path", d: "M 103 26 L 103 50 M 95 27 L 98 49 M 111 27 L 108 49 M 89 33 L 93 47 M 117 33 L 113 47", fill: "none", stroke: "#E07A98", strokeWidth: 1.4 },
      { kind: "path", d: "M 96 52 L 110 52 L 108 58 L 98 58 Z", fill: "#FF8FB0", ...st },
      { kind: "circle", cx: 39.1, cy: 71.1, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 45.6, cy: 58.4, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 56.0, cy: 47.5, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 69.8, cy: 39.1, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 136.2, cy: 39.1, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 150.0, cy: 47.5, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 160.4, cy: 58.4, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 166.9, cy: 71.1, r: 3.6, fill: "#FFFDF6", ...st },
      { kind: "circle", cx: 60, cy: 60, r: 4, fill: "#FFC23D" },
      { kind: "circle", cx: 146, cy: 60, r: 4, fill: "#FFC23D" },
    ],
  },
  corne_licorne: {
    fit: "translate(34 0) scale(1.045 1) translate(-34 0)",
    // Corne de licorne : corne dorée en spirale, crinière aux couleurs de l'arc-en-ciel et oreilles blanches.
    shapes: [
      { kind: "path", d: "M 52 40 C 46 26 46 14 50 4 C 60 12 68 22 72 32 Z M 154 40 C 160 26 160 14 156 4 C 146 12 138 22 134 32 Z", fill: "#FFFFFF", ...st },
      { kind: "path", d: "M 56 34 C 53 24 53 16 55 10 C 61 16 65 22 67 30 Z M 150 34 C 153 24 153 16 151 10 C 145 16 141 22 139 30 Z", fill: "#FFB3C9" },
      { kind: "path", d: "M 34 80 C 30 44 64 22 103 22 C 142 22 176 44 172 80 Q 165.9 81.2 163.2 75.4 Q 156.8 77.2 152.9 71.7 Q 146.3 74.0 141.4 68.8 Q 134.7 71.5 129.1 66.7 Q 122.3 69.9 116.2 65.4 Q 109.5 69.1 103.0 65.0 Q 96.5 69.1 89.8 65.4 Q 83.7 69.9 76.9 66.7 Q 71.3 71.5 64.6 68.8 Q 59.7 74.0 53.1 71.7 Q 49.2 77.2 42.8 75.4 Q 40.1 81.2 34.0 80.0 Z", fill: "#FFF4FA", ...st },
      { kind: "path", d: "M 40 80 C 36 50 54 30 80 26 C 66 40 60 58 62 74 Z", fill: "#FF8FB8", ...st },
      { kind: "path", d: "M 60 74 C 58 52 70 34 96 26 C 84 40 80 56 82 70 Z", fill: "#C69CFF", ...st },
      { kind: "path", d: "M 166 80 C 170 50 152 30 126 26 C 140 40 146 58 144 74 Z", fill: "#7FC8FF", ...st },
      { kind: "path", d: "M 146 74 C 148 52 136 34 110 26 C 122 40 126 56 124 70 Z", fill: "#8FE3B0", ...st },
      { kind: "path", d: "M 96 36 L 103 -16 L 110 36 Z", fill: "#FFC23D", ...st },
      { kind: "path", d: "M 97 30 L 109 26 M 98 20 L 108 16 M 99 10 L 107 6 M 100 1 L 106 -2", fill: "none", stroke: "#C98A12", strokeWidth: 1.8 },
    ],
  },
};

/** Brain colours: fill (or a gradient, top to bottom), folds, cheeks. */
export interface BrainColor {
  /** Peau sombre : yeux bleu clair pour bien les voir. */
  lightEyes?: boolean;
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
  galaxie: { lightEyes: true, fill: "#3B2F86", gradient: ["#6D3FD9", "#3B2F86", "#1F2A6B"], folds: "#A98BFF", cheeks: "#FF5C8A", stars: true },
};

export const DECORS = ["classe", "bibliotheque", "plage", "foret", "espace", "neige", "aurore", "ile_tresor", "fond_marin", "montagne", "jungle", "chateau", "stade", "laboratoire", "concert", "ferme", "musee", "caserne", "fete_foraine", "desert", "ville_nuit", "champ_fleurs", "cabane", "volcan"] as const;
export type DecorId = (typeof DECORS)[number];
