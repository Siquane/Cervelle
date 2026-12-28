import { View } from "react-native";
import { addDays } from "../lib/dates";
import { duration, shortDate } from "../lib/format";
import { color, font, space, type LearnerTint } from "../theme/tokens";
import { T } from "./ui";

const BAR = 72;

/** Le temps de révision des dernières semaines, une barre par semaine (la dernière est la semaine en cours). */
export function WeekBars({ weeks, tint }: { weeks: { monday: string; seconds: number }[]; tint: LearnerTint }) {
  if (weeks.length < 2) return null;
  if (weeks.every((w) => !w.seconds)) {
    return (
      <T v="small" style={{ textAlign: "center" }}>
        Pas encore de révision ces dernières semaines.
      </T>
    );
  }
  const max = Math.max(20 * 60, ...weeks.map((w) => w.seconds));
  const before = weeks[weeks.length - 2]!;
  return (
    <View style={{ alignSelf: "stretch", gap: space.lg }}>
      <T v="small" style={{ textAlign: "center" }}>
        La semaine dernière : {duration(before.seconds)}
      </T>
      <View style={{ flexDirection: "row", alignItems: "flex-end", gap: 8 }}>
        {weeks.map((w, i) => {
          const current = i === weeks.length - 1;
          const label = current ? "Cette semaine" : `Semaine du ${shortDate(w.monday)} au ${shortDate(addDays(w.monday, 6))}`;
          return (
            <View key={w.monday} accessible accessibilityLabel={`${label} : ${duration(w.seconds)}`} style={{ flex: 1, alignItems: "center", gap: 4 }}>
              <T v="small" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontSize: 13, fontFamily: current ? font.textBold : font.text, color: current ? color.ink : color.muted }}>
                {w.seconds ? duration(w.seconds) : ""}
              </T>
              <View style={{ width: "100%", height: Math.max(4, (w.seconds / max) * BAR), borderRadius: 6, backgroundColor: w.seconds ? tint.main : color.line, opacity: current || !w.seconds ? 1 : 0.55 }} />
              <T v="small" numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontSize: 13, fontFamily: current ? font.textBold : font.text, color: current ? color.ink : color.muted }}>
                {shortDate(w.monday)}
              </T>
            </View>
          );
        })}
      </View>
      <T v="small" style={{ textAlign: "center" }}>
        Une barre par semaine, à partir du lundi.
      </T>
    </View>
  );
}
