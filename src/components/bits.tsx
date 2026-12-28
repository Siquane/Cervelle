import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FloatUp, Pop } from "./motion";
import { Emoji } from "./Emoji";
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import type { Mastery } from "../api/types";
import { color, font, radius, size, space, themed } from "../theme/tokens";
import { Button, T } from "./ui";
import { Coin } from "./Coin";

export const MASTERY: Record<Mastery, { label: string; icon: keyof typeof Ionicons.glyphMap; fg: string; bg: string; help: string }> = themed(() => ({
  new: { label: "En cours", icon: "sync", fg: color.skyDark, bg: color.skySoft, help: "Pas encore travaillée, ou seulement une fois. Continue les exercices !" },
  review: { label: "À revoir", icon: "alert-circle", fg: color.sunDark, bg: color.sunSoft, help: "Une erreur récente, ou il est temps de la revoir pour ne pas l'oublier." },
  mastered: { label: "Maîtrisé", icon: "checkmark-circle", fg: color.green, bg: color.greenSoft, help: "Réussie plusieurs fois, à des jours différents. Elle reviendra plus tard pour vérifier." },
}));

export function MasteryTag({ value, compact }: { value: Mastery; compact?: boolean }) {
  const m = MASTERY[value];
  return (
    <View style={[s.tag, { backgroundColor: m.bg }]}>
      <Ionicons name={m.icon} size={compact ? 14 : 16} color={m.fg} />
      <Text style={[s.tagText, { fontFamily: font.textBlack, color: m.fg }, compact && { fontSize: size.xs }]}>{m.label}</Text>
    </View>
  );
}

/** The « ? » next to the labels, with what each one means. */
export function MasteryHelp() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable accessibilityRole="button" accessibilityLabel="Que veulent dire les étiquettes ?" onPress={() => setOpen(true)} style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}>
        <Ionicons name="help-circle-outline" size={26} color={color.muted} />
      </Pressable>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Que veulent dire les étiquettes ?">
        {(Object.keys(MASTERY) as Mastery[]).map((k) => (
          <View key={k} style={{ gap: space.xs }}>
            <MasteryTag value={k} />
            <T v="body">{MASTERY[k].help}</T>
          </View>
        ))}
        <Button label="Compris" onPress={() => setOpen(false)} />
      </BottomSheet>
    </>
  );
}

export function BottomSheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  // Above the phone's navigation buttons.
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      {/* Fields in a sheet stay above the keyboard (the sheet rises with it). */}
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <Pressable style={s.backdrop} onPress={onClose} accessibilityLabel="Fermer" />
        <View style={[s.sheet, { paddingBottom: 34 + insets.bottom }]}>
          <View style={s.grabber} />
          <T v="h2">{title}</T>
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const ICON: Record<string, string> = {
  livre: "📘", plante: "🌱", planete: "🪐", couronne: "👑", globe: "🌍", calcul: "🔢", fiole: "🧪", atome: "⚛️", palette: "🎨",
  musique: "🎵", langue: "💬", plume: "🪶", sablier: "⏳", corps: "🫀", ballon: "⚽", ordinateur: "💻", carte: "🗺️", balance: "⚖️",
};
const TILE = themed(() => ([color.brandSoft, color.tealSoft, color.sunSoft, color.skySoft, color.violetSoft, color.corailSoft]));

export function RevisionIcon({ icon, size: px = 56, seed = "" }: { icon: string; size?: number; seed?: string }) {
  const bg = TILE[[...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % TILE.length];
  return (
    <View style={{ width: px, height: px, borderRadius: px * 0.3, backgroundColor: bg, alignItems: "center", justifyContent: "center" }}>
      <Emoji e={ICON[icon] ?? "📘"} size={px * 0.62} />
    </View>
  );
}

/** Coins, streak… in a little rounded chip. */
export function Stat({ icon, value, tint, label, word }: { icon: keyof typeof Ionicons.glyphMap | "coin"; value: string | number; tint: string; label: string; /** Petit mot visible après le chiffre (« jours », « gel »), pour qu'un enfant sache ce qu'il compte. */ word?: string }) {
  return (
    // Le compteur saute quand il change, et « +5 » s'envole quand il augmente.
    <Pop k={String(value)} scale={1.18} style={word ? { flexShrink: 1 } : undefined}>
      {word ? (
        // Pastille de l'accueil : l'icône et le chiffre en haut, le mot en petit dessous. Étroite, pour que
        // les trois pastilles tiennent sur une seule ligne, même avec une grande police et « 182 étoiles ».
        <View style={[s.stat, s.statTight]} accessibilityLabel={`${label} : ${value}`}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Ionicons name={icon === "coin" ? "ellipse" : icon} size={18} color={tint} />
            <Text style={[s.statText, { fontFamily: font.textBlack, flexShrink: 1 }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
              {value}
            </Text>
          </View>
          <Text style={[s.statWord, { fontFamily: font.textBold }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
            {word}
          </Text>
        </View>
      ) : (
        <View style={s.stat} accessibilityLabel={`${label} : ${value}`}>
          {icon === "coin" ? <Coin /> : <Ionicons name={icon} size={20} color={tint} />}
          <Text style={[s.statText, { fontFamily: font.textBlack }]}>{value}</Text>
        </View>
      )}
      {typeof value === "number" ? <FloatUp value={value} color={tint} /> : null}
    </Pop>
  );
}

const s = themed(() => StyleSheet.create({
  tag: { flexDirection: "row", alignItems: "center", gap: 5, alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  tagText: { fontSize: size.sm, includeFontPadding: false },
  backdrop: { flex: 1, backgroundColor: color.backdrop },
  sheet: { backgroundColor: color.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 22, paddingBottom: 34, gap: space.lg },
  grabber: { alignSelf: "center", width: 44, height: 5, borderRadius: 3, backgroundColor: color.line },
  stat: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: color.card, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 2, borderColor: color.line },
  statText: { fontSize: size.md, color: color.ink, includeFontPadding: false },
  statTight: { flexShrink: 1, flexDirection: "column", alignItems: "center", gap: 0, paddingHorizontal: 12, paddingVertical: 4, borderRadius: radius.lg },
  statWord: { fontSize: size.xs, color: color.muted, includeFontPadding: false },
}));
