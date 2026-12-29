import type { ReactNode } from "react";
import { View } from "react-native";
import { useId } from "react";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Polygon, RadialGradient, Rect, Stop } from "react-native-svg";
import { shade } from "./soft";
import { DECORS, type DecorId } from "./wardrobe";

// A scene behind Cervelle (shop item, slot « decor »). Drawn in a 200 × 140
// box and stretched to fill; nothing important sits near the edges.
// Same « 3D douce » style as Cervelle (soft.ts): objects in volume, a sky that
// gets lighter towards the top.

/** A dark sky (space, aurora) stays dark: it only gets a little lighter at the top. */
const night = (hex: string) => parseInt(hex.slice(1, 3), 16) + parseInt(hex.slice(3, 5), 16) + parseInt(hex.slice(5, 7), 16) < 200;

/** Gradients used by a decor, made on the fly, one per colour. */
class Paints {
  used = new Map<string, "ball" | "sky" | "halo">();
  constructor(readonly prefix: string) {}
  ball(hex: string) {
    this.used.set(`b${hex.slice(1)}`, "ball");
    return `url(#${this.prefix}b${hex.slice(1)})`;
  }
  sky(hex: string) {
    this.used.set(`s${hex.slice(1)}`, "sky");
    return `url(#${this.prefix}s${hex.slice(1)})`;
  }
  /** A soft glow (a sun's halo) or shadow that fades out at the edge. */
  halo(hex: string) {
    this.used.set(`h${hex.slice(1)}`, "halo");
    return `url(#${this.prefix}h${hex.slice(1)})`;
  }
  defs() {
    return [...this.used].map(([key, kind]) => {
      const hex = `#${key.slice(1)}`;
      if (kind === "halo")
        return (
          <RadialGradient key={key} id={`${this.prefix}${key}`} cx="0.5" cy="0.5" r="0.5">
            <Stop offset="0" stopColor={hex} stopOpacity={0.55} />
            <Stop offset="1" stopColor={hex} stopOpacity={0} />
          </RadialGradient>
        );
      return kind === "ball" ? (
        <RadialGradient key={key} id={`${this.prefix}${key}`} cx="0.35" cy="0.28" r="0.85">
          <Stop offset="0" stopColor={shade(hex, 0.6)} />
          <Stop offset="0.4" stopColor={hex} />
          <Stop offset="1" stopColor={shade(hex, -0.38)} />
        </RadialGradient>
      ) : (
        <LinearGradient key={key} id={`${this.prefix}${key}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={shade(hex, night(hex) ? 0.12 : 0.45)} />
          <Stop offset="1" stopColor={shade(hex, night(hex) ? -0.4 : -0.2)} />
        </LinearGradient>
      );
    });
  }
}

/** A shape in volume with its soft darker edge (the usual decor style). */
const v = (p: Paints, c: string) => ({ fill: p.ball(c), stroke: shade(c, -0.45), strokeOpacity: 0.6, strokeWidth: 1.5, strokeLinejoin: "round" as const });

const STARS = [
  [14, 18], [40, 10], [66, 26], [150, 14], [178, 30], [190, 8], [24, 54], [172, 62], [120, 22], [92, 8],
] as const;


/** A pine in three soft tiers, on a little trunk, with its shadow on the ground. */
function Pine({ x, base, h, color: c, p }: { x: number; base: number; h: number; color: string; p: Paints }) {
  const tiers = [0, 1, 2].map((k) => {
    const top = base - h + k * h * 0.26;
    const bottom = top + h * 0.42;
    const hw = h * (0.2 + k * 0.08);
    return `M ${x} ${top} C ${x + hw * 0.4} ${top + h * 0.12} ${x + hw * 0.8} ${bottom - h * 0.1} ${x + hw} ${bottom} Q ${x} ${bottom + h * 0.08} ${x - hw} ${bottom} C ${x - hw * 0.8} ${bottom - h * 0.1} ${x - hw * 0.4} ${top + h * 0.12} ${x} ${top} Z`;
  });
  const edge = { stroke: shade(c, -0.45), strokeOpacity: 0.6, strokeWidth: 1.5, strokeLinejoin: "round" as const };
  return (
    <>
      <Ellipse cx={x} cy={base + 2} rx={h * 0.36} ry={3.5} fill={p.halo("#1F5130")} />
      <Rect x={x - 2.5} y={base - h * 0.14} width={5} height={h * 0.16} rx={1.5} fill={p.ball("#8A5A2B")} {...edge} stroke={shade("#8A5A2B", -0.45)} />
      {tiers.map((d, k) => (
        <Path key={k} d={d} fill={p.ball(c)} {...edge} />
      ))}
    </>
  );
}

/** A palm tree: a curved trunk with rings, drooping fronds with notched leaflets, and coconuts. */
function Palm({ x, base, ht, lean, p }: { x: number; base: number; ht: number; lean: number; p: Paints }) {
  const tx = x + lean;
  const ty = base - ht;
  // Trunk: a gentle curve, wider at the foot.
  const cx = x + lean * 0.2 + ht * 0.08 * Math.sign(lean || 1);
  const cy = base - ht * 0.55;
  const at = (t: number) => {
    const u = 1 - t;
    return [u * u * x + 2 * u * t * cx + t * t * tx, u * u * base + 2 * u * t * cy + t * t * ty];
  };
  const wide = (t: number) => ht * (0.055 - 0.025 * t);
  const side = (sgn: number) =>
    Array.from({ length: 9 }, (_, i) => {
      const t = i / 8;
      const [px, py] = at(t);
      const [qx, qy] = at(Math.min(1, t + 0.01));
      const l = Math.hypot(qx - px, qy - py) || 1;
      return [px + (sgn * (qy - py) * wide(t)) / l, py - (sgn * (qx - px) * wide(t)) / l];
    });
  const left = side(1);
  const right = side(-1).reverse();
  const f = (n: number) => n.toFixed(1);
  const trunk = `M ${[...left, ...right].map(([a, b]) => `${f(a)} ${f(b)}`).join(" L ")} Z`;
  const rings = Array.from({ length: 6 }, (_, i) => {
    const t = 0.12 + i * 0.14;
    const [px, py] = at(t);
    const w = wide(t);
    return `M ${f(px - w)} ${f(py - 1)} Q ${f(px)} ${f(py + 2.2)} ${f(px + w)} ${f(py - 1)}`;
  }).join(" ");
  // Fronds: angle from the top (0 = right), length, how much they droop.
  const fronds: [number, number, number][] = [
    [-170, 0.72, 0.38], [-150, 0.66, 0.26], [-128, 0.58, 0.16], [-108, 0.48, 0.1], [-88, 0.42, 0.06], [-68, 0.5, 0.1],
    [-48, 0.6, 0.16], [-26, 0.68, 0.26], [-6, 0.72, 0.38], [160, 0.6, 0.5], [22, 0.6, 0.5], [140, 0.5, 0.62], [40, 0.5, 0.62],
  ];
  const leaf = ([deg, len, droop]: [number, number, number]) => {
    const a = (deg * Math.PI) / 180;
    const L = ht * len;
    const ex = tx + Math.cos(a) * L;
    const ey = ty + Math.sin(a) * L + L * droop;
    const mx = tx + Math.cos(a) * L * 0.55;
    const my = ty + Math.sin(a) * L * 0.55 - L * 0.12;
    const pt = (t: number) => {
      const u = 1 - t;
      return [u * u * tx + 2 * u * t * mx + t * t * ex, u * u * ty + 2 * u * t * my + t * t * ey];
    };
    const W = ht * 0.1;
    const edge = (sgn: number) =>
      Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const [px, py] = pt(t);
        const [qx, qy] = pt(Math.min(1, t + 0.01));
        const l = Math.hypot(qx - px, qy - py) || 1;
        const notch = sgn < 0 && i % 2 === 1 ? 0.45 : 1;
        const w = W * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.1)), 0.7) * notch * (sgn > 0 ? 0.8 : 1);
        return [px + (sgn * (qy - py) * w) / l, py - (sgn * (qx - px) * w) / l];
      });
    const up = edge(1);
    const down = edge(-1).reverse();
    const d = `M ${[...up, ...down].map(([a2, b]) => `${f(a2)} ${f(b)}`).join(" L ")} Z`;
    const rib = `M ${f(tx)} ${f(ty)} Q ${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
    return { d, rib };
  };
  const leaves = fronds.map(leaf);
  return (
    <>
      <Ellipse cx={x} cy={base + 2} rx={ht * 0.3} ry={3} fill={p.halo("#7A5A2B")} />
      <Path d={trunk} fill={p.ball("#A9733C")} stroke={shade("#A9733C", -0.45)} strokeOpacity={0.6} strokeWidth={1.2} strokeLinejoin="round" />
      <Path d={rings} stroke={shade("#A9733C", -0.4)} strokeWidth={1} fill="none" strokeLinecap="round" />
      {leaves.map(({ d }, i) => (
        <Path key={i} d={d} fill={p.ball(i % 2 ? "#2FA65E" : "#3DBA6C")} stroke={shade("#2FA65E", -0.45)} strokeOpacity={0.6} strokeWidth={1} strokeLinejoin="round" />
      ))}
      {leaves.map(({ rib }, i) => (
        <Path key={`r${i}`} d={rib} stroke={shade("#2FA65E", -0.35)} strokeWidth={0.9} fill="none" strokeLinecap="round" />
      ))}
      {[[-2.6, 2.4], [2.4, 2.8], [0, 4.6]].map(([dx, dy], i) => (
        <Circle key={`c${i}`} cx={tx + dx} cy={ty + dy} r={ht * 0.045} fill={p.ball("#7A4A22")} stroke={shade("#7A4A22", -0.45)} strokeOpacity={0.6} strokeWidth={1} />
      ))}
    </>
  );
}

function Art({ id, p }: { id: DecorId; p: Paints }) {
  switch (id) {
    case "classe":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#FFF4DD")} />
          <Rect x={0} y={108} width={200} height={32} fill={p.ball("#D9A26A")} stroke={shade("#D9A26A", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={30} y={18} width={140} height={66} rx={4} fill={p.ball("#2E6B4F")} stroke="#8A5A2B" strokeWidth={6} />
          <Path d="M 44 36 L 70 36 M 44 48 L 90 48 M 120 34 Q 130 24 140 34 Q 150 44 160 34" stroke="#FFFFFF" strokeWidth={2.5} fill="none" strokeLinecap="round" />
          <Rect x={150} y={84} width={14} height={4} rx={2} fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "bibliotheque":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#7A4E2D")} />
          {[22, 62, 102].map((y) => (
            <Rect key={y} x={0} y={y + 30} width={200} height={6} fill={p.ball("#5A3519")} stroke={shade("#5A3519", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          ))}
          {[22, 62, 102].flatMap((y, r) =>
            Array.from({ length: 14 }, (_, i) => {
              const w = 9 + ((i * 7 + r * 3) % 5);
              const x = 4 + i * 14 + ((r * 5) % 7);
              const h = 22 + ((i * 3 + r) % 8);
              const fills = ["#E5484D", "#3D8BFD", "#FFC23D", "#3DD486", "#A98BFF", "#FF8A6B"];
              return <Rect key={`${r}-${i}`} x={x} y={y + 30 - h} width={w} height={h} rx={1.5} fill={p.ball(fills[(i + r * 2) % fills.length])} stroke={shade(fills[(i + r * 2) % fills.length], -0.45)} strokeOpacity={0.6} strokeWidth={1} />;
            }),
          )}
        </>
      );
    case "plage":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#9ED8FF")} />
          <Circle cx={168} cy={28} r={32} fill={p.halo("#FFE89A")} />
          <Circle cx={168} cy={28} r={16} fill={p.ball("#FFD45C")} stroke={shade("#FFD45C", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={0} y={78} width={200} height={26} fill={p.ball("#2C9BE0")} stroke={shade("#2C9BE0", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 0 100 Q 100 90 200 100 L 200 140 L 0 140 Z" fill={p.ball("#F7DC94")} stroke={shade("#F7DC94", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Palm x={32} base={108} ht={64} lean={8} p={p} />
        </>
      );
    case "foret":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#CFEFD9")} />
          <Rect x={0} y={108} width={200} height={32} fill={p.ball("#6CC27E")} stroke={shade("#6CC27E", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          {[
            [44, 100, 58, "#2E9E5B"],
            [16, 106, 70, "#1F7A45"],
            [184, 106, 70, "#1F7A45"],
            [158, 100, 58, "#2E9E5B"],
          ].map(([x, base, h, c]) => (
            <Pine key={x} x={x as number} base={base as number} h={h as number} color={c as string} p={p} />
          ))}
        </>
      );
    case "espace":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#141433")} />
          {STARS.map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.6} fill={p.ball("#FFFFFF")} />
          ))}
          <Path d="M 134 104 A 32 7 0 0 1 198 104" fill="none" stroke="#E0A21E" strokeWidth={3} />
          <Circle cx={166} cy={104} r={20} fill={p.ball("#FF8A6B")} stroke={shade("#FF8A6B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 134 104 A 32 7 0 0 0 198 104" fill="none" stroke="#FFD45C" strokeWidth={3.5} strokeLinecap="round" />
          <Circle cx={30} cy={112} r={10} fill={p.ball("#8EC5FF")} stroke={shade("#8EC5FF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "neige":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#CFE6FA")} />
          <Path d="M 0 100 Q 50 80 100 98 T 200 92 L 200 140 L 0 140 Z" fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          {STARS.map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y + 6} r={2.4} fill={p.ball("#FFFFFF")} />
          ))}
          <Pine x={176} base={98} h={56} color="#2E7D5B" p={p} />
          <Pine x={24} base={104} h={40} color="#3A8F68" p={p} />
        </>
      );
    case "ile_tresor":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#8FD3F5")} />
          <Circle cx={30} cy={26} r={28} fill={p.halo("#FFE89A")} />
          <Circle cx={30} cy={26} r={14} fill={p.ball("#FFD45C")} stroke={shade("#FFD45C", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={0} y={70} width={200} height={70} fill={p.ball("#1E88C7")} stroke={shade("#1E88C7", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={150} cy={104} rx={56} ry={18} fill={p.ball("#F7DC94")} stroke={shade("#F7DC94", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Palm x={150} base={104} ht={58} lean={8} p={p} />
          <Rect x={168} y={94} width={22} height={14} rx={2} fill={p.ball("#A0652E")} stroke="#5A3519" strokeWidth={2} />
          <Rect x={168} y={90} width={22} height={6} rx={2} fill={p.ball("#C98F0E")} stroke="#5A3519" strokeWidth={2} />
          <Path d="M 30 96 L 40 96 L 36 104 L 22 104 Z" fill={p.ball("#8A5A2B")} stroke={shade("#8A5A2B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 32 96 L 32 80 L 42 92 Z" fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 158 110 L 164 116 M 164 110 L 158 116" stroke="#E5484D" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case "fond_marin":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#1F7FD0")} />
          {[[20, 0, 40], [70, 0, 30], [130, 0, 36]].map(([x, , w]) => (
            <Path key={x} d={`M ${x} 0 L ${x + w} 0 L ${x + w + 30} 140 L ${x + 18} 140 Z`} fill="#FFFFFF" opacity={0.08} />
          ))}
          <Path d="M 0 116 Q 50 104 100 114 T 200 110 L 200 140 L 0 140 Z" fill={p.ball("#F2D28A")} stroke={shade("#F2D28A", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 18 132 C 10 118 24 108 16 94 C 10 84 22 76 18 64" fill="none" stroke="#2E9E5B" strokeWidth={6} strokeLinecap="round" />
          <Path d="M 30 134 C 24 122 36 114 30 102" fill="none" stroke="#3DD486" strokeWidth={5} strokeLinecap="round" />
          <Path d="M 186 132 C 194 118 180 108 188 94 C 194 84 182 76 186 66" fill="none" stroke="#2E9E5B" strokeWidth={6} strokeLinecap="round" />
          <Ellipse cx={34} cy={40} rx={12} ry={7} fill={p.ball("#FF8A3D")} stroke={shade("#FF8A3D", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 46 40 L 56 33 L 56 47 Z" fill={p.ball("#FF8A3D")} stroke={shade("#FF8A3D", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Circle cx={29} cy={38} r={1.8} fill="#1F1A3D" />
          <Ellipse cx={164} cy={56} rx={10} ry={6} fill={p.ball("#FFC23D")} stroke={shade("#FFC23D", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 154 56 L 146 50 L 146 62 Z" fill={p.ball("#FFC23D")} stroke={shade("#FFC23D", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Circle cx={169} cy={54} r={1.5} fill="#1F1A3D" />
          {[[150, 30, 3], [156, 20, 2.2], [152, 12, 1.6], [48, 78, 2.5], [44, 68, 1.8]].map(([x, y, r]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" fillOpacity={0.25} stroke="#FFFFFF" strokeOpacity={0.8} strokeWidth={1} />
          ))}
          <Path d="M 168 122 L 172 112 L 176 122 L 186 118 L 178 126 L 182 134 L 172 130 L 162 134 L 166 126 L 158 118 Z" fill={p.ball("#FF6B8A")} stroke={shade("#FF6B8A", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "montagne":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#9ED8FF")} />
          <Path d="M -10 108 L 40 34 L 78 84 L 112 46 L 160 108 Z" fill={p.ball("#7C8FB8")} stroke={shade("#7C8FB8", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 120 108 L 168 28 L 214 108 Z" fill={p.ball("#6A7DA8")} stroke={shade("#6A7DA8", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 40 34 L 30 50 L 38 47 L 44 54 L 50 46 Z" fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 112 46 L 103 58 L 111 56 L 116 62 L 121 56 Z" fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 168 28 L 156 48 L 165 45 L 171 52 L 178 44 Z" fill={p.ball("#FFFFFF")} stroke={shade("#FFFFFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={0} y={104} width={200} height={36} fill={p.ball("#8BD17C")} stroke={shade("#8BD17C", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={36} cy={122} rx={30} ry={8} fill={p.ball("#4FA8E0")} stroke={shade("#4FA8E0", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Pine x={180} base={122} h={34} color="#2E9E5B" p={p} />
          <Pine x={166} base={126} h={26} color="#1F7A45" p={p} />
        </>
      );
    case "jungle":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#FFD9A8")} />
          {[[150, 14, 8], [160, 6, 6], [142, 4, 5]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} fill={p.ball("#C9C3D6")} />
          ))}
          <Path d="M 112 96 L 140 30 L 160 30 L 190 96 Z" fill={p.ball("#8A5A3B")} stroke={shade("#8A5A3B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 140 30 L 160 30 L 156 40 L 150 36 L 144 42 Z" fill={p.ball("#FF6A2B")} stroke={shade("#FF6A2B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={0} y={96} width={200} height={44} fill={p.ball("#5FB36B")} stroke={shade("#5FB36B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={10} cy={60} rx={30} ry={11} transform="rotate(-35 10 60)" fill={p.ball("#2E9E5B")} stroke={shade("#2E9E5B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={18} cy={92} rx={30} ry={10} transform="rotate(-10 18 92)" fill={p.ball("#3DB86A")} stroke={shade("#3DB86A", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={6} cy={30} rx={26} ry={9} transform="rotate(-60 6 30)" fill={p.ball("#1F7A45")} stroke={shade("#1F7A45", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={196} cy={112} rx={24} ry={8} transform="rotate(20 196 112)" fill={p.ball("#2E9E5B")} stroke={shade("#2E9E5B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Ellipse cx={168} cy={126} rx={14} ry={3} fill={p.halo("#1F5130")} />
          <Path d="M 154 116 C 150 104 162 96 174 102 L 182 86 C 184 80 192 80 192 86 L 184 108 C 188 116 182 124 172 124 L 158 124 C 152 124 150 120 154 116 Z" fill={p.ball("#6CC27E")} stroke={shade("#6CC27E", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={158} y={120} width={6} height={8} rx={2} fill={p.ball("#4FA45F")} stroke={shade("#4FA45F", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={172} y={120} width={6} height={8} rx={2} fill={p.ball("#4FA45F")} stroke={shade("#4FA45F", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Circle cx={188} cy={84} r={1.5} fill="#1F1A3D" />
        </>
      );
    case "chateau":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#BFE3FF")} />
          {[[26, 24, 10], [38, 20, 12], [50, 26, 9], [96, 14, 7], [106, 12, 8]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} fill={p.ball("#FFFFFF")} />
          ))}
          <Path d="M -10 112 Q 50 92 110 108 T 210 102 L 210 140 L -10 140 Z" fill={p.ball("#8FD38A")} stroke={shade("#8FD38A", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={136} y={70} width={50} height={44} fill={p.ball("#E8DCF5")} stroke={shade("#E8DCF5", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={128} y={54} width={16} height={60} rx={2} fill={p.ball("#DCCCF0")} stroke={shade("#DCCCF0", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={178} y={54} width={16} height={60} rx={2} fill={p.ball("#DCCCF0")} stroke={shade("#DCCCF0", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 126 54 L 136 34 L 146 54 Z" fill={p.ball("#A98BFF")} stroke={shade("#A98BFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 176 54 L 186 34 L 196 54 Z" fill={p.ball("#A98BFF")} stroke={shade("#A98BFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M 136 34 L 136 24 L 144 27 L 136 30" fill="none" stroke="#E5484D" strokeWidth={2} strokeLinejoin="round" />
          <Path d="M 186 34 L 186 24 L 194 27 L 186 30" fill="none" stroke="#FFC23D" strokeWidth={2} strokeLinejoin="round" />
          <Path d="M 154 114 L 154 98 Q 161 88 168 98 L 168 114 Z" fill={p.ball("#8A5A2B")} stroke={shade("#8A5A2B", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={133} y={66} width={6} height={9} rx={3} fill={p.ball("#5B4FD6")} stroke={shade("#5B4FD6", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Rect x={183} y={66} width={6} height={9} rx={3} fill={p.ball("#5B4FD6")} stroke={shade("#5B4FD6", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "aurore":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#0E1433")} />
          <Path d="M -10 50 C 30 20 60 70 100 40 C 140 10 170 60 210 30 L 210 60 C 170 90 140 40 100 70 C 60 100 30 50 -10 80 Z" fill={p.ball("#3DD486")} opacity={0.55} stroke={shade("#3DD486", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          <Path d="M -10 70 C 40 50 70 90 110 64 C 150 40 180 80 210 58 L 210 76 C 180 98 150 60 110 84 C 70 108 40 70 -10 90 Z" fill={p.ball("#A98BFF")} opacity={0.5} stroke={shade("#A98BFF", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
          {STARS.map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.3} fill={p.ball("#FFFFFF")} />
          ))}
          <Path d="M 0 118 L 40 100 L 80 116 L 130 96 L 200 116 L 200 140 L 0 140 Z" fill={p.ball("#1B2347")} stroke={shade("#1B2347", -0.45)} strokeOpacity={0.6} strokeWidth={1.5} strokeLinejoin="round" />
        </>
      );
    case "stade":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#9ED8FF")} />
          <Path d="M -4 74 L -4 40 Q 100 26 204 40 L 204 74 Z" {...v(p, "#5B6B8F")} />
          {[46, 56, 66].flatMap((y, r) =>
            Array.from({ length: 24 }, (_, i) => {
              const fills = ["#E5484D", "#FFC23D", "#3D8BFD", "#FFFFFF", "#3DD486"];
              return <Circle key={`${r}-${i}`} cx={4 + i * 8.4 + (r % 2) * 4} cy={y - Math.abs(i - 12) * 0.25 + 2} r={2.6} fill={p.ball(fills[(i * 3 + r) % fills.length])} />;
            }),
          )}
          <Path d="M 12 40 L 12 6 M 188 40 L 188 6" stroke="#8A8FB0" strokeWidth={3} />
          <Rect x={4} y={0} width={16} height={9} rx={2} {...v(p, "#FFF1B8")} />
          <Rect x={180} y={0} width={16} height={9} rx={2} {...v(p, "#FFF1B8")} />
          <Rect x={0} y={74} width={200} height={66} {...v(p, "#4FB35F")} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Rect key={i} x={i * 44} y={74} width={22} height={66} fill="#FFFFFF" fillOpacity={0.09} />
          ))}
          <Path d="M 100 74 L 100 140 M 4 84 L 196 84" stroke="#FFFFFF" strokeOpacity={0.85} strokeWidth={1.6} fill="none" />
          <Path d="M 10 120 L 10 86 L 40 86 L 40 120" stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinejoin="round" />
          <Path d="M 14 88 L 14 120 M 20 88 L 20 120 M 26 88 L 26 120 M 32 88 L 32 120 M 12 94 L 38 94 M 12 102 L 38 102 M 12 110 L 38 110" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={0.8} />
          <Circle cx={176} cy={122} r={8} {...v(p, "#FFFFFF")} />
          <Path d="M 173 119 L 179 119 L 181 124 L 176 127 L 171 124 Z" fill="#2A2150" />
        </>
      );
    case "laboratoire":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#DDF1EE")} />
          {[[6, 44], [150, 44]].map(([x, y]) => (
            <Rect key={x} x={x} y={y} width={44} height={4} rx={1} {...v(p, "#8A9BB8")} />
          ))}
          {[[12, "#3DD486"], [26, "#FF8A6B"], [40, "#A98BFF"], [156, "#3D8BFD"], [170, "#FFC23D"], [184, "#FF5C8A"]].map(([x, c]) => (
            <Path key={x as number} d={`M ${(x as number) - 3} 30 L ${(x as number) + 3} 30 L ${(x as number) + 3} 34 C ${(x as number) + 8} 36 ${(x as number) + 8} 44 ${x} 44 C ${(x as number) - 8} 44 ${(x as number) - 8} 36 ${(x as number) - 3} 34 Z`} {...v(p, c as string)} />
          ))}
          <Rect x={0} y={102} width={200} height={38} {...v(p, "#7C8FB8")} />
          <Rect x={0} y={98} width={200} height={7} {...v(p, "#C9CCE0")} />
          <Path d="M 22 66 L 32 66 L 32 76 C 46 80 48 98 27 98 C 6 98 8 80 22 76 Z" fill="#FFFFFF" fillOpacity={0.5} stroke="#8A9BB8" strokeWidth={1.5} />
          <Path d="M 12 86 C 16 88 38 88 42 86 C 44 94 38 97 27 97 C 16 97 10 94 12 86 Z" {...v(p, "#3DD486")} />
          {[[24, 58, 2.5], [30, 50, 2], [26, 42, 1.5]].map(([x, y, r]) => (
            <Circle key={y} cx={x} cy={y} r={r} fill="#3DD486" fillOpacity={0.5} stroke="#2E9E5B" strokeWidth={0.8} />
          ))}
          <Rect x={158} y={84} width={34} height={6} rx={1.5} {...v(p, "#A0652E")} />
          {[[164, "#E5484D"], [172, "#3D8BFD"], [180, "#FFC23D"], [188, "#A98BFF"]].map(([x, c]) => (
            <Rect key={x as number} x={(x as number) - 2.5} y={70} width={5} height={28} rx={2.5} fill={p.ball(c as string)} stroke={shade(c as string, -0.45)} strokeOpacity={0.6} strokeWidth={1.2} />
          ))}
        </>
      );
    case "concert":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#2A1B4D")} />
          {[[40, "#FF5C8A"], [100, "#FFC23D"], [160, "#10B5A5"]].map(([x, c]) => (
            <Path key={x as number} d={`M ${(x as number) - 4} 0 L ${(x as number) + 4} 0 L ${(x as number) + 30} 110 L ${(x as number) - 30} 110 Z`} fill={c as string} opacity={0.16} />
          ))}
          <Path d="M 0 0 L 34 0 C 30 30 36 70 24 112 L 0 112 Z" {...v(p, "#C2334A")} />
          <Path d="M 200 0 L 166 0 C 170 30 164 70 176 112 L 200 112 Z" {...v(p, "#C2334A")} />
          <Path d="M 10 0 C 12 40 8 80 12 112 M 22 0 C 22 40 18 80 20 112 M 190 0 C 188 40 192 80 188 112 M 178 0 C 178 40 182 80 180 112" stroke="#8E1F33" strokeWidth={1.5} fill="none" />
          <Rect x={0} y={108} width={200} height={32} {...v(p, "#8A5A2B")} />
          <Path d="M 0 118 L 200 118 M 0 128 L 200 128" stroke="#6B4423" strokeWidth={1} />
          <Rect x={34} y={80} width={22} height={30} rx={2} {...v(p, "#2A2150")} />
          <Rect x={144} y={80} width={22} height={30} rx={2} {...v(p, "#2A2150")} />
          {[[45, 90, 6], [45, 103, 4], [155, 90, 6], [155, 103, 4]].map(([x, y, r]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} {...v(p, "#4A4778")} />
          ))}
          <Path d="M 52 28 L 52 16 L 60 14 L 60 26 M 140 22 L 140 10" stroke="#FFC23D" strokeWidth={2} fill="none" />
          <Circle cx={50} cy={28} r={2.6} fill={p.ball("#FFC23D")} />
          <Circle cx={58} cy={26} r={2.6} fill={p.ball("#FFC23D")} />
          <Circle cx={138} cy={22} r={2.6} fill={p.ball("#FF5C8A")} />
        </>
      );
    case "ferme":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#A8DCFF")} />
          <Circle cx={30} cy={24} r={26} fill={p.halo("#FFE89A")} />
          <Circle cx={30} cy={24} r={12} {...v(p, "#FFD45C")} />
          <Path d="M -10 104 Q 60 86 120 98 T 210 94 L 210 140 L -10 140 Z" {...v(p, "#8BD17C")} />
          <Path d="M 140 100 L 140 62 L 166 42 L 192 62 L 192 100 Z" {...v(p, "#D64545")} />
          <Path d="M 136 64 L 166 38 L 196 64" stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinejoin="round" />
          <Rect x={154} y={76} width={24} height={24} {...v(p, "#B23535")} />
          <Path d="M 154 76 L 178 100 M 178 76 L 154 100" stroke="#FFFFFF" strokeWidth={2.5} />
          <Rect x={160} y={54} width={12} height={10} {...v(p, "#FFF1B8")} />
          {[6, 22, 38].map((x) => (
            <Rect key={x} x={x} y={92} width={4} height={20} rx={1} {...v(p, "#C98F4E")} />
          ))}
          <Path d="M 4 98 L 46 98 M 4 106 L 46 106" stroke="#C98F4E" strokeWidth={3} />
          <Ellipse cx={30} cy={126} rx={12} ry={9} {...v(p, "#F2C94C")} />
          <Path d="M 20 122 Q 30 118 40 122 M 20 128 Q 30 124 40 128" stroke="#C98F0E" strokeWidth={1} fill="none" />
        </>
      );
    case "musee":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#F2E6D0")} />
          <Rect x={0} y={108} width={200} height={32} {...v(p, "#B98A5E")} />
          {[0, 25, 50, 75, 100, 125, 150, 175].map((x) => (
            <Path key={x} d={`M ${x} 108 L ${x - 10} 140`} stroke="#9C6F45" strokeWidth={1} />
          ))}
          <Rect x={4} y={10} width={14} height={98} {...v(p, "#EDE3D3")} />
          <Rect x={182} y={10} width={14} height={98} {...v(p, "#EDE3D3")} />
          <Rect x={0} y={4} width={22} height={8} {...v(p, "#E0D3BE")} />
          <Rect x={178} y={4} width={22} height={8} {...v(p, "#E0D3BE")} />
          <Rect x={28} y={26} width={36} height={44} rx={1} {...v(p, "#D4A017")} />
          <Rect x={33} y={31} width={26} height={34} fill={p.sky("#8EC5FF")} />
          <Path d="M 33 65 L 42 50 L 48 58 L 52 52 L 59 65 Z" fill={p.ball("#3DB86A")} />
          <Circle cx={52} cy={38} r={3.5} fill={p.ball("#FFC23D")} />
          <Rect x={138} y={22} width={38} height={30} rx={1} {...v(p, "#D4A017")} />
          <Rect x={143} y={27} width={28} height={20} fill={p.sky("#FFD9A8")} />
          <Circle cx={157} cy={37} r={6} fill={p.ball("#E5484D")} />
          <Path d="M 34 108 L 34 88 M 166 108 L 166 88" stroke="#C98F0E" strokeWidth={3} />
          <Circle cx={34} cy={87} r={3} {...v(p, "#E0A21E")} />
          <Circle cx={166} cy={87} r={3} {...v(p, "#E0A21E")} />
          <Path d="M 34 90 Q 46 102 58 92 M 166 90 Q 154 102 142 92" stroke="#B8323A" strokeWidth={3} fill="none" strokeLinecap="round" />
        </>
      );
    case "caserne":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#A8DCFF")} />
          <Rect x={0} y={20} width={80} height={92} {...v(p, "#B5543C")} />
          <Path d="M 0 30 L 80 30 M 0 40 L 80 40 M 0 50 L 80 50 M 0 60 L 80 60" stroke="#94412D" strokeWidth={0.8} />
          <Rect x={-2} y={14} width={84} height={8} {...v(p, "#8E3A28")} />
          <Path d="M 10 112 L 10 74 Q 36 58 62 74 L 62 112 Z" {...v(p, "#3A3170")} />
          <Path d="M 10 84 L 62 84 M 10 94 L 62 94 M 10 104 L 62 104" stroke="#4A4778" strokeWidth={1.2} />
          <Circle cx={36} cy={38} r={7} {...v(p, "#FFC23D")} />
          <Rect x={0} y={110} width={200} height={30} {...v(p, "#9AA3B8")} />
          <Path d="M 126 112 L 126 88 L 152 88 L 160 76 L 186 76 L 194 92 L 194 112 Z" {...v(p, "#E5484D")} />
          <Rect x={164} y={80} width={18} height={10} rx={1} {...v(p, "#BFE3FF")} />
          <Path d="M 118 82 L 170 70" stroke="#C9CCE0" strokeWidth={5} />
          <Path d="M 124 80.5 L 125.5 86 M 134 78.2 L 135.5 83.6 M 144 75.9 L 145.5 81.4 M 154 73.6 L 155.5 79" stroke="#8A8FB0" strokeWidth={1.4} />
          <Rect x={170} y={70} width={8} height={6} rx={2} {...v(p, "#3D8BFD")} />
          <Path d="M 126 100 L 194 100" stroke="#FFFFFF" strokeWidth={2} />
          <Circle cx={140} cy={113} r={7} {...v(p, "#2A2150")} />
          <Circle cx={182} cy={113} r={7} {...v(p, "#2A2150")} />
          <Circle cx={140} cy={113} r={2.5} fill="#C9CCE0" />
          <Circle cx={182} cy={113} r={2.5} fill="#C9CCE0" />
        </>
      );
    case "fete_foraine":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#FFB59A")} />
          <Circle cx={38} cy={58} r={40} fill="none" stroke="#E5484D" strokeWidth={3} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <Path key={i} d={`M 38 58 L ${38 + 40 * Math.cos(a)} ${58 + 40 * Math.sin(a)}`} stroke="#C9CCE0" strokeWidth={1.4} />;
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            const fills = ["#3D8BFD", "#FFC23D", "#3DD486", "#A98BFF"];
            return <Rect key={i} x={38 + 40 * Math.cos(a) - 5} y={58 + 40 * Math.sin(a)} width={10} height={8} rx={2.5} {...v(p, fills[i % 4])} />;
          })}
          <Circle cx={38} cy={58} r={5} {...v(p, "#FFC23D")} />
          <Path d="M 22 112 L 38 58 L 54 112" stroke="#8A5A2B" strokeWidth={4} fill="none" />
          <Path d="M 140 112 L 140 76 L 196 76 L 196 112 Z" {...v(p, "#FFFFFF")} />
          {[0, 1, 2, 3].map((i) => (
            <Rect key={i} x={140 + i * 14} y={76} width={7} height={36} fill={p.ball("#E5484D")} />
          ))}
          <Path d="M 134 78 L 168 46 L 202 78 Z" {...v(p, "#E5484D")} />
          <Path d="M 168 46 L 168 36 L 178 39 L 168 42" stroke="#FFC23D" strokeWidth={2} fill="none" />
          <Path d="M 0 10 Q 50 24 100 12 Q 150 0 200 14" stroke="#4A4778" strokeWidth={1} fill="none" />
          {[10, 30, 50, 70, 90, 110, 130, 150, 170, 190].map((x, i) => (
            <Circle key={x} cx={x} cy={x < 100 ? 10 + 10 * Math.sin((x / 100) * Math.PI) + 3 : 12 - 8 * Math.sin(((x - 100) / 100) * Math.PI) + 4} r={2.4} fill={p.ball(["#FFC23D", "#3DD486", "#FF5C8A", "#3D8BFD"][i % 4])} />
          ))}
          <Rect x={0} y={110} width={200} height={30} {...v(p, "#D9B98A")} />
        </>
      );
    case "desert":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#FFD9A8")} />
          <Circle cx={160} cy={26} r={30} fill={p.halo("#FFF1B8")} />
          <Circle cx={160} cy={26} r={14} {...v(p, "#FFC23D")} />
          <Path d="M 100 84 L 124 52 L 148 84 Z" {...v(p, "#D9A65E")} />
          <Path d="M 124 52 L 148 84 L 132 84 Z" fill={p.ball("#B8853F")} />
          <Path d="M -10 96 Q 40 76 100 90 T 210 86 L 210 140 L -10 140 Z" {...v(p, "#F2C27A")} />
          <Path d="M -10 116 Q 60 100 120 114 T 210 112 L 210 140 L -10 140 Z" {...v(p, "#E8AE5E")} />
          <Path d="M 24 118 L 24 72 C 24 66 32 66 32 72 L 32 118 Z" {...v(p, "#3DA86A")} />
          <Path d="M 24 92 L 16 92 C 12 92 12 88 12 84 L 12 78 C 12 74 18 74 18 78 L 18 86 L 24 86 Z M 32 98 L 40 98 C 44 98 44 94 44 90 L 44 82 C 44 78 38 78 38 82 L 38 92 L 32 92 Z" {...v(p, "#3DA86A")} />
          <Path d="M 182 122 L 182 96 C 182 92 188 92 188 96 L 188 122 Z M 182 108 L 176 108 C 173 108 173 104 173 102 L 173 98 C 173 95 177 95 177 98 L 177 104 L 182 104 Z" {...v(p, "#3DA86A")} />
        </>
      );
    case "ville_nuit":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#1B2350")} />
          {STARS.map(([x, y]) => (
            <Circle key={`${x}-${y}`} cx={x} cy={y} r={1.2} fill={p.ball("#FFFFFF")} />
          ))}
          <Circle cx={158} cy={24} r={22} fill={p.halo("#FFF1B8")} />
          <Circle cx={158} cy={24} r={11} {...v(p, "#FFF1B8")} />
          {[[0, 50, 26], [24, 70, 22], [44, 40, 20], [140, 56, 22], [160, 36, 20], [178, 66, 24]].map(([x, top, w]) => (
            <Rect key={x} x={x} y={top} width={w} height={140 - top} {...v(p, "#2F3A72")} />
          ))}
          {[[0, 50, 26], [24, 70, 22], [44, 40, 20], [140, 56, 22], [160, 36, 20], [178, 66, 24]].flatMap(([x, top, w]) =>
            Array.from({ length: Math.floor((110 - top) / 12) }, (_, r) =>
              [0, 1].map((c) => ((x + r * 3 + c * 5) % 3 !== 0 ? <Rect key={`${x}-${r}-${c}`} x={x + 4 + c * (w / 2)} y={top + 6 + r * 12} width={w / 2 - 7} height={6} rx={1} fill={p.ball("#FFD866")} /> : null)),
            ),
          )}
          <Rect x={0} y={118} width={200} height={22} {...v(p, "#262C4F")} />
          <Path d="M 0 129 L 200 129" stroke="#FFC23D" strokeWidth={1.5} strokeDasharray="8 8" />
        </>
      );
    case "champ_fleurs":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#BFE6FF")} />
          {[[30, 22, 9], [42, 18, 11], [54, 24, 8], [150, 16, 7], [160, 13, 9]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} fill={p.ball("#FFFFFF")} />
          ))}
          <Path d="M -10 86 Q 50 70 110 82 T 210 78 L 210 140 L -10 140 Z" {...v(p, "#7FD07A")} />
          {[[12, 96, "#FF5C8A"], [30, 110, "#FFC23D"], [10, 126, "#A98BFF"], [44, 128, "#FF8A6B"], [52, 98, "#FFFFFF"], [150, 100, "#FFC23D"], [170, 92, "#FF5C8A"], [188, 110, "#A98BFF"], [160, 124, "#FFFFFF"], [186, 130, "#FF8A6B"], [140, 132, "#3D8BFD"], [28, 88, "#3D8BFD"]].map(([x, y, c]) => (
            <G key={`${x}-${y}`}>
              <Path d={`M ${x} ${(y as number) + 4} L ${x} ${(y as number) + 14}`} stroke="#2E9E5B" strokeWidth={1.6} />
              {[0, 1, 2, 3, 4].map((k) => (
                <Circle key={k} cx={(x as number) + 4 * Math.cos((k * 2 * Math.PI) / 5)} cy={(y as number) + 4 * Math.sin((k * 2 * Math.PI) / 5)} r={3} fill={p.ball(c as string)} stroke={shade(c as string, -0.45)} strokeOpacity={0.5} strokeWidth={0.8} />
              ))}
              <Circle cx={x as number} cy={y as number} r={2} fill={p.ball("#FFC23D")} />
            </G>
          ))}
          <Path d="M 150 50 C 144 42 140 52 150 54 C 140 56 144 66 150 58 C 156 66 160 56 150 54 C 160 52 156 42 150 50 Z" {...v(p, "#FF8A3D")} />
          <Path d="M 40 60 C 36 54 33 61 40 63 C 33 64 36 71 40 66 C 44 71 47 64 40 63 C 47 61 44 54 40 60 Z" {...v(p, "#A98BFF")} />
        </>
      );
    case "cabane":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#BFE6FF")} />
          <Rect x={0} y={112} width={200} height={28} {...v(p, "#6CC27E")} />
          <Path d="M 160 140 L 166 40 L 180 40 L 188 140 Z" {...v(p, "#8A5A2B")} />
          {[[150, 26, 26], [176, 14, 28], [196, 34, 22], [164, 44, 20]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} {...v(p, "#2E9E5B")} />
          ))}
          <Rect x={136} y={58} width={56} height={6} rx={1} {...v(p, "#A0652E")} />
          <Rect x={142} y={36} width={44} height={22} {...v(p, "#C98F4E")} />
          <Path d="M 138 38 L 164 22 L 190 38 Z" {...v(p, "#B8323A")} />
          <Rect x={150} y={42} width={10} height={10} rx={1} {...v(p, "#FFF1B8")} />
          <Path d="M 144 64 L 144 112 M 154 64 L 154 112 M 144 74 L 154 74 M 144 84 L 154 84 M 144 94 L 154 94 M 144 104 L 154 104" stroke="#8A5A2B" strokeWidth={1.8} />
          <Path d="M 10 140 L 14 70 L 24 70 L 28 140 Z" {...v(p, "#8A5A2B")} />
          {[[6, 58, 22], [28, 52, 20], [18, 40, 18]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} {...v(p, "#3DA86A")} />
          ))}
        </>
      );
    case "volcan":
      return (
        <>
          <Rect x={0} y={0} width={200} height={140} fill={p.sky("#FF9A6B")} />
          {[[150, 18, 12], [164, 12, 10], [140, 10, 8], [176, 22, 9]].map(([x, y, r]) => (
            <Circle key={x} cx={x} cy={y} r={r} fill={p.ball("#8A8399")} />
          ))}
          <Path d="M 104 112 L 146 40 L 172 40 L 214 112 Z" {...v(p, "#6B4A3A")} />
          <Path d="M 146 40 L 172 40 L 168 48 L 160 44 L 152 50 Z" {...v(p, "#FF6A2B")} />
          <Path d="M 156 46 C 154 60 162 70 156 84 C 152 96 160 104 158 112 L 168 112 C 168 102 162 94 166 82 C 170 68 162 58 164 46 Z" {...v(p, "#FF6A2B")} />
          <Path d="M -10 120 Q 50 104 110 114 T 210 110 L 210 140 L -10 140 Z" {...v(p, "#4A3A33")} />
          <Path d="M 22 116 L 26 82" stroke="#8A5A2B" strokeWidth={4} strokeLinecap="round" />
          <Path d="M 26 82 Q 10 76 2 86 M 26 82 Q 40 72 50 82 M 26 82 Q 22 66 10 66 M 26 82 Q 36 64 48 68" stroke="#2E9E5B" strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      );
  }
}

function DecorArt({ id }: { id: DecorId }) {
  const p = new Paints(`d${useId().replace(/[^a-zA-Z0-9]/g, "")}`);
  // Drawing the art first fills p with the gradients it needs.
  const shapes = Art({ id, p });
  return (
    <Svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice">
      {shapes}
      {/* Light from the top left, darker corners: the same depth as the cards. */}
      <Rect x={0} y={0} width={200} height={140} fill={`url(#${p.prefix}vignette)`} />
      <Defs>
        {p.defs()}
        <RadialGradient id={`${p.prefix}vignette`} cx="0.35" cy="0.3" r="0.95">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.18} />
          <Stop offset="0.55" stopColor="#FFFFFF" stopOpacity={0} />
          <Stop offset="1" stopColor="#0B0A1F" stopOpacity={0.28} />
        </RadialGradient>
      </Defs>
    </Svg>
  );
}

/** Cervelle in front of their decor (or just Cervelle when there is none). */
export function Scene({ equipped, width, height, radius = 22, children }: { equipped: string[]; width: number | `${number}%`; height: number; radius?: number; children: ReactNode }) {
  const decor = equipped.find((id): id is DecorId => (DECORS as readonly string[]).includes(id));
  return (
    <View style={{ width, height, borderRadius: radius, overflow: "hidden", alignItems: "center", justifyContent: "flex-end" }}>
      {decor ? (
        <View style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
          <DecorArt id={decor} />
        </View>
      ) : null}
      <View style={{ zIndex: 1 }}>{children}</View>
    </View>
  );
}

