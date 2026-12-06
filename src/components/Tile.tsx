import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Emoji } from "./Emoji";
import { T } from "./ui";
import { color, radius, space } from "../theme/tokens";

/** Une ligne à toucher avec une illustration 3D : un endroit de l'appli où aller. */
export function Tile({ e, label, sub, onPress }: { e: string; label: string; sub?: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sub ? `${label}. ${sub}` : label}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, minHeight: 64, borderRadius: radius.lg, backgroundColor: color.card, borderWidth: 2, borderColor: color.line, paddingHorizontal: space.md, paddingVertical: space.sm, opacity: pressed ? 0.85 : 1 })}
    >
      <Emoji e={e} size={40} />
      <View style={{ flex: 1 }}>
        <T v="bodyBold">{label}</T>
        {sub ? <T v="small">{sub}</T> : null}
      </View>
      <Ionicons name="chevron-forward" size={22} color={color.faint} />
    </Pressable>
  );
}
