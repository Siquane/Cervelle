import { memo, useEffect, useMemo, useRef } from "react";
import { Animated, Image, View, type ImageSourcePropType } from "react-native";
import { GROUND, WORLD_H } from "../../lib/flight";
import { WORLD_ART } from "./art";

// Les quatre décors du mini-jeu. Chaque couche (montagnes, nuages, village,
// arbres, bureau) glisse à sa vitesse : plus c'est loin, plus c'est lent.

const TILE = 1200;

const Layer = memo(function Layer({ source, scroll, speed, top, height, s }: { source: ImageSourcePropType; scroll: Animated.Value; speed: number; top: number; height: number; s: number }) {
  // L'image se répète : on revient au début dès qu'elle a défilé en entier.
  const x = useMemo(() => Animated.multiply(Animated.modulo(Animated.multiply(scroll, speed), TILE), -s), [scroll, speed, s]);
  return (
    <Animated.View style={{ position: "absolute", left: 0, top: top * s, width: TILE * 2 * s, height: height * s, flexDirection: "row", transform: [{ translateX: x }] }}>
      {[0, 1].map((i) => (
        <Image key={i} source={source} resizeMode="stretch" fadeDuration={0} style={{ width: TILE * s, height: height * s }} />
      ))}
    </Animated.View>
  );
});

const World = memo(function World({ i, shown, scroll, s }: { i: number; shown: boolean; scroll: Animated.Value; s: number }) {
  const opacity = useRef(new Animated.Value(shown ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(opacity, { toValue: shown ? 1 : 0, duration: 1200, useNativeDriver: true }).start();
  }, [shown, opacity]);
  const a = WORLD_ART[i];
  return (
    <Animated.View style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, opacity }}>
      <Image source={a.sky} resizeMode="cover" fadeDuration={0} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: GROUND * s }} />
      <Layer source={a.far} scroll={scroll} speed={0.1} top={GROUND - 330} height={300} s={s} />
      <Layer source={a.clouds} scroll={scroll} speed={0.18} top={30} height={330} s={s} />
      <Layer source={a.mid} scroll={scroll} speed={0.28} top={GROUND - 200} height={200} s={s} />
      <Layer source={a.near} scroll={scroll} speed={0.5} top={GROUND - 110} height={110} s={s} />
      <Layer source={a.desk} scroll={scroll} speed={1} top={GROUND} height={WORLD_H - GROUND} s={s} />
    </Animated.View>
  );
});

/**
 * Le décor en cours, et le suivant déjà prêt mais invisible (pas d'à-coup au
 * changement). `scroll` : le chemin parcouru, en unités du monde ; `s` : la taille
 * d'une unité à l'écran.
 */
export const Backdrop = memo(function Backdrop({ world, scroll, s }: { world: number; scroll: Animated.Value; s: number }) {
  const n = WORLD_ART.length;
  const prev = useRef({ world, last: world });
  if (prev.current.world !== world) prev.current = { world, last: prev.current.world };
  const mounted = new Set([prev.current.last, world, (world + 1) % n]);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
      {WORLD_ART.map((_, i) => (mounted.has(i) ? <World key={i} i={i} shown={i === world} scroll={scroll} s={s} /> : null))}
    </View>
  );
});
