import { Pressable, View } from "react-native";
import type { ReactNode } from "react";
import { Emoji } from "./Emoji";
import { T } from "./ui";
import { color, radius, space } from "../theme/tokens";

/**
 * Une grande tuile à toucher : une grosse illustration et un nom court.
 * Un enfant cherche une image avant de lire : les choses qu'il ouvre souvent
 * vont en tuiles, deux par ligne (TileGrid), plutôt qu'en longue liste.
 * Toutes de la même hauteur (avec ou sans petite phrase) : la grille reste droite.
 */
export function BigTile({ e, label, sub, onPress }: { e: string; label: string; sub?: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sub ? `${label}. ${sub}` : label}
      onPress={onPress}
      style={({ pressed }) => ({ flexGrow: 1, flexBasis: "45%", alignItems: "center", justifyContent: "center", gap: space.xs, minHeight: 158, borderRadius: radius.lg, backgroundColor: color.card, borderWidth: 2, borderColor: color.line, padding: space.md, opacity: pressed ? 0.85 : 1 })}
    >
      <Emoji e={e} size={52} />
      <T v="bodyBold" style={{ textAlign: "center" }} numberOfLines={2}>
        {label}
      </T>
      {sub ? (
        <T v="small" style={{ textAlign: "center" }} numberOfLines={2}>
          {sub}
        </T>
      ) : null}
    </Pressable>
  );
}

/** Deux tuiles par ligne. */
export function TileGrid({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>{children}</View>;
}
