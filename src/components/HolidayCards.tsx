import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { LearnerHoliday, Missions, Postcard } from "../api/types";
import { holidayMood, holidayUntil, postcardLines, postcardTitle, shelterText, soonText } from "../lib/holidays";
import { Button, Card, T } from "./ui";
import { Emoji } from "./Emoji";
import { color, font, radius, size, space } from "../theme/tokens";

// Mode vacances à l'accueil de l'enfant : les vacances en cours (série à
// l'abri, petits défis facultatifs), les vacances qui arrivent, et la carte
// postale du retour. Textes dans src/lib/holidays.ts.

const SUN = "\u2600";
const BAG = "\u{1F392}";

/** Les vacances en cours : à la place de « À réviser aujourd'hui ». */
export function HolidayNow({
  holiday,
  streak,
  missions,
  onMission,
  onChest,
  chestLoading,
}: {
  holiday: NonNullable<LearnerHoliday["current"]>;
  streak: number;
  missions: Missions;
  onMission: (id: string) => void;
  onChest: () => void;
  chestLoading: boolean;
}) {
  const allDone = missions.total > 0 && missions.done === missions.total;
  return (
    <Card style={{ gap: space.md, boxShadow: `0 6px 18px ${color.shadow}` }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.sun, borderRadius: radius.md, padding: space.md }}>
        <Emoji e={SUN} size={30} />
        <View style={{ flex: 1 }}>
          <T v="bodyBold" style={{ color: color.onSun }}>
            {holiday.name}
          </T>
          <T v="small" style={{ color: color.onSun }}>
            {holidayUntil(holiday)}
          </T>
        </View>
      </View>
      <T v="h3">Cervelle est en vacances{"\u00a0!"}</T>
      <T v="body">
        {holidayMood(holiday.kind)} {shelterText(streak)}
      </T>
      <View style={{ gap: space.sm }}>
        <T v="bodyBold">
          Un petit défi, si tu veux{" "}
          <T v="small" style={{ color: color.muted }}>
            (pas obligé)
          </T>
        </T>
        {missions.list.map((m, i) => (
          <Pressable
            key={m.id}
            accessibilityRole="button"
            accessibilityLabel={`${m.label}${m.done ? ", fait" : ""}`}
            onPress={() => onMission(m.id)}
            style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, minHeight: 48, opacity: pressed ? 0.8 : 1 })}
          >
            <View style={{ width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: m.done ? color.greenFill : [color.tealFill, color.skyFill, color.brandFill][i % 3] }}>
              {m.done ? <Ionicons name="checkmark" size={20} color={color.white} /> : <T style={{ color: color.white, fontFamily: font.textBold, fontSize: size.sm }}>{String(i + 1)}</T>}
            </View>
            <T v="body" style={{ flex: 1, textDecorationLine: m.done ? "line-through" : "none", color: m.done ? color.muted : color.ink }}>
              {m.label}
            </T>
            {m.progress && !m.done ? <T v="small">{m.progress}</T> : <Ionicons name="chevron-forward" size={18} color={color.muted} />}
          </Pressable>
        ))}
      </View>
      {allDone && !missions.chestOpened ? <Button tone="sun" emoji={"\u{1F381}"} label={`Ouvrir le coffre · +${missions.chestCoins} pièces`} loading={chestLoading} onPress={onChest} /> : null}
      {missions.chestOpened ? <T v="small">Coffre ouvert aujourd'hui. Bravo pour tes défis !</T> : null}
    </Card>
  );
}

/** Les vacances arrivent dans quelques jours. */
export function HolidaySoon({ soon }: { soon: NonNullable<LearnerHoliday["soon"]> }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, minHeight: 52, borderRadius: radius.lg, backgroundColor: color.sunSoft, borderWidth: 2, borderColor: color.sunEdge, padding: space.md }}>
      <Emoji e={SUN} size={30} />
      <T v="bodyBold" style={{ flex: 1, color: color.ink }}>
        {soonText(soon)}
      </T>
    </View>
  );
}

/** La carte postale du retour, et une séance pour réveiller sa mémoire. */
export function PostcardCard({ postcard, streak, onWake }: { postcard: Postcard; streak: number; onWake: () => void }) {
  const lines = postcardLines(postcard, streak);
  return (
    <Card style={{ gap: space.md, backgroundColor: color.sunSoft, borderColor: color.sunEdge, borderWidth: 2 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
        <Emoji e={BAG} size={36} />
        <T v="h3" style={{ flex: 1 }}>
          {postcardTitle(postcard)}
        </T>
      </View>
      {lines.length ? (
        <View style={{ gap: space.sm }}>
          <T v="bodyBold">Pendant {postcard.name.toLowerCase().startsWith("vacances") ? `tes ${postcard.name.charAt(0).toLowerCase()}${postcard.name.slice(1)}` : "tes vacances"}</T>
          {lines.map((l, i) => (
            <View key={l.label} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
              <View style={{ minWidth: 36, height: 32, paddingHorizontal: 6, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: [color.tealFill, color.skyFill, color.brandFill][i % 3] }}>
                <T style={{ color: color.white, fontFamily: font.textBold, fontSize: size.sm }}>{String(l.n)}</T>
              </View>
              <T v="body" style={{ flex: 1 }}>
                {l.label}
              </T>
            </View>
          ))}
        </View>
      ) : null}
      <Button emoji={"\u{1F9E0}"} label="Réveiller ma mémoire · 5 min" onPress={onWake} />
    </Card>
  );
}
