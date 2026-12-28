import { memo, useMemo } from "react";
import { Animated, Image, View } from "react-native";
import { GATE_W, GROUND, type Gate } from "../../lib/flight";
import { BOOKS, PENCILS } from "./art";

// Les obstacles : un crayon qui descend et une pile de livres posée sur le bureau.

const GateArt = memo(
  function GateArt({ g, s }: { g: Gate; s: number }) {
    const bottom = g.mid + g.gap / 2;
    const total = GROUND - bottom;
    const count = Math.max(1, Math.round(total / 38));
    const h = total / count;
    return (
      <View style={{ position: "absolute", left: g.x * s, top: 0, width: GATE_W * s, height: GROUND * s }}>
        <Image source={PENCILS[g.look]} fadeDuration={0} resizeMode="stretch" style={{ position: "absolute", left: -2 * s, top: (g.mid - g.gap / 2 - 520) * s, width: (GATE_W + 4) * s, height: 520 * s }} />
        {/* Du bas vers le haut : le marque-page passe devant le livre du dessous. */}
        {Array.from({ length: count }, (_, k) => {
          const nudge = k === count - 1 ? 0 : (((k + g.look) * 7) % 5) - 2;
          return (
            <Image
              key={k}
              source={BOOKS[(g.id * 3 + k * 5 + g.look) % BOOKS.length]}
              fadeDuration={0}
              resizeMode="stretch"
              style={{ position: "absolute", left: (-3 + nudge * 1.5) * s, top: (GROUND - h * (k + 1)) * s, width: 80 * s, height: h * (46 / 38) * s }}
            />
          );
        })}
      </View>
    );
  },
  // On compare l'obstacle lui-même, pas son numéro : d'une partie à l'autre, les
  // numéros et les places reviennent, mais pas les hauteurs. Sinon l'ancien
  // dessin reste affiché, et Cervelle se cogne dans un mur invisible.
  (a, b) => a.g === b.g && a.s === b.s,
);

/** Tous les obstacles avancent ensemble : une seule valeur animée. */
export const Gates = memo(function Gates({ gates, scroll, s }: { gates: Gate[]; scroll: Animated.Value; s: number }) {
  const translateX = useMemo(() => Animated.multiply(scroll, -s), [scroll, s]);
  return (
    <Animated.View pointerEvents="none" style={{ position: "absolute", left: 0, top: 0, right: 0, height: GROUND * s, transform: [{ translateX }] }}>
      {gates.map((g) => (
        <GateArt key={g.id} g={g} s={s} />
      ))}
    </Animated.View>
  );
});
