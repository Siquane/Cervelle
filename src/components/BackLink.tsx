import { Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { T } from "./ui";
import { color, font, space } from "../theme/tokens";

/** « ‹ Retour » en haut d'une page ouverte depuis un onglet (minuteur, agenda, progrès, amis). */
export function BackLink() {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Retour"
      hitSlop={10}
      onPress={() => (router.canGoBack() ? router.back() : router.navigate("/child"))}
      style={{ flexDirection: "row", alignItems: "center", gap: 2, alignSelf: "flex-start", minHeight: 44, marginBottom: -space.sm }}
    >
      <Ionicons name="chevron-back" size={24} color={color.brand} />
      <T v="bodyBold" style={{ color: color.brand, fontFamily: font.textBold }}>
        Retour
      </T>
    </Pressable>
  );
}
