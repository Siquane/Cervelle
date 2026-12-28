import { forwardRef, memo, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import { Animated, Easing, Image, View } from "react-native";
import { motionReduced } from "../motion";
import { SPARK, STAR } from "./art";

// Les étincelles du mini-jeu : la traînée derrière Cervelle, un éclat à chaque
// passage, des étoiles au choc. Un petit nombre de grains, toujours les mêmes,
// que l'on relance : rien à créer pendant qu'on joue.

const FUN = ["#FF5C8A", "#FFC23D", "#10B5A5", "#3D8BFD", "#A56BFF"];
const TRAIL = ["#FFD45E", "#FFB3CB", "#FFFFFF"];
const COUNT = 36;

type Grain = { x: Animated.Value; y: Animated.Value; dx: Animated.Value; dy: Animated.Value; p: Animated.Value };
export type SparksHandle = { trail: (x: number, y: number) => void; ring: (x: number, y: number) => void; crash: (x: number, y: number) => void };

export const Sparks = memo(
  forwardRef<SparksHandle, { s: number }>(function Sparks({ s }, ref) {
    // 0 à 17 : traînée et éclats ; 18 à 35 : étoiles du choc.
    const grains = useRef<Grain[] | null>(null);
    grains.current ??= Array.from({ length: COUNT }, () => ({ x: new Animated.Value(0), y: new Animated.Value(0), dx: new Animated.Value(0), dy: new Animated.Value(0), p: new Animated.Value(1) }));
    const next = useRef(0);
    const throwOne = (g: Grain, x: number, y: number, dx: number, dy: number, ms: number) => {
      g.p.stopAnimation();
      g.x.setValue(x);
      g.y.setValue(y);
      g.dx.setValue(dx);
      g.dy.setValue(dy);
      g.p.setValue(0);
      Animated.timing(g.p, { toValue: 1, duration: ms, easing: Easing.out(Easing.quad), useNativeDriver: true }).start();
    };
    useImperativeHandle(ref, () => ({
      trail: (x, y) => {
        if (motionReduced()) return;
        throwOne(grains.current![next.current++ % 18], x * s, (y + Math.random() * 16 - 8) * s, -70 * s, (Math.random() * 24 - 12) * s, 600);
      },
      ring: (x, y) => {
        if (motionReduced()) return;
        for (let i = 0; i < 6; i++) throwOne(grains.current![next.current++ % 18], x * s, y * s, Math.cos(i * 1.047) * 62 * s, Math.sin(i * 1.047) * 62 * s, 450);
      },
      crash: (x, y) => {
        if (motionReduced()) return;
        for (let i = 0; i < 18; i++) {
          const a = (i / 18) * Math.PI * 2;
          const r = 70 + (i % 3) * 34;
          throwOne(grains.current![18 + i], x * s, y * s, Math.cos(a) * r * s, Math.sin(a) * r * s, 800);
        }
      },
    }));
    return (
      <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0 }}>
        {grains.current.map((g, i) => (
          <GrainView key={i} g={g} star={i >= 18} tint={i >= 18 ? FUN[i % FUN.length] : TRAIL[i % TRAIL.length]} size={(i >= 18 ? 20 + (i % 3) * 5 : 12 + (i % 3) * 5) * s} />
        ))}
      </View>
    );
  }),
);

const GrainView = memo(function GrainView({ g, star, tint, size }: { g: Grain; star: boolean; tint: string; size: number }) {
  const style = useMemo(
    () => ({
      position: "absolute" as const,
      left: -size / 2,
      top: -size / 2,
      opacity: g.p.interpolate({ inputRange: [0, 0.6, 1], outputRange: [1, 0.9, 0] }),
      transform: [
        { translateX: Animated.add(g.x, Animated.multiply(g.dx, g.p)) },
        { translateY: Animated.add(g.y, Animated.multiply(g.dy, g.p)) },
        { rotate: g.p.interpolate({ inputRange: [0, 1], outputRange: ["0deg", star ? "200deg" : "0deg"] }) },
        { scale: g.p.interpolate({ inputRange: [0, 1], outputRange: [1, star ? 0.6 : 0.2] }) },
      ],
    }),
    [g, size, star],
  );
  return (
    <Animated.View style={style}>
      <Image source={star ? STAR : SPARK} tintColor={tint} fadeDuration={0} style={{ width: size, height: size }} />
    </Animated.View>
  );
});

/** Une pluie de confettis, une seule fois (nouveau record). */
export function Confetti({ width, height }: { width: number; height: number }) {
  const v = useRef(new Animated.Value(0)).current;
  const bits = useMemo(() => Array.from({ length: 44 }, (_, i) => ({ x: Math.random() * width, drift: (Math.random() - 0.5) * 120, from: -20 - Math.random() * height * 0.6, turns: 1 + Math.random() * 3, w: 9 + Math.random() * 8, tint: FUN[i % FUN.length] })), [width, height]);
  useEffect(() => {
    if (motionReduced()) return;
    const a = Animated.timing(v, { toValue: 1, duration: 3400, easing: Easing.linear, useNativeDriver: true });
    a.start();
    return () => a.stop();
  }, [v]);
  if (motionReduced()) return null;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      {bits.map((b, i) => (
        <Animated.View
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: 0,
            width: b.w,
            height: b.w * 0.55,
            borderRadius: 1.5,
            backgroundColor: b.tint,
            transform: [
              { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [b.from, b.from + height * 1.7] }) },
              { translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, b.drift] }) },
              { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ["0deg", `${Math.round(b.turns * 360)}deg`] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}
