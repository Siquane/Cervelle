import { useEffect, useState } from "react";
import { Modal, View } from "react-native";
import * as SecureStore from "expo-secure-store";
import type { LearnerHoliday } from "../api/types";
import { holidayMood } from "../lib/holidays";
import { Alive, motionReduced, StarBurst } from "./motion";
import { Mascot } from "./mascot/Mascot";
import { Scene } from "./mascot/Scene";
import { Button, T } from "./ui";
import { color, GUTTER, radius, space } from "../theme/tokens";

// Le grand écran « C'est les vacances ! », montré une fois par période de
// vacances, à la première ouverture de l'accueil. Cervelle en tenue de
// vacances, et deux portes : réviser un peu, ou s'amuser.

const KEY = "cervelle.holidayWelcome";

export function HolidayWelcome({
  learnerId,
  holiday,
  onRevise,
  onPlay,
}: {
  learnerId: string;
  holiday: NonNullable<LearnerHoliday["current"]> | null;
  onRevise: () => void;
  onPlay: () => void;
}) {
  const [open, setOpen] = useState(false);
  const stamp = holiday ? `${learnerId}:${holiday.start}` : null;

  useEffect(() => {
    if (!stamp) return;
    let alive = true;
    SecureStore.getItemAsync(KEY)
      .catch(() => null)
      .then((seen) => {
        if (alive && seen !== stamp) setOpen(true);
      });
    return () => {
      alive = false;
    };
  }, [stamp]);

  if (!holiday || !open) return null;
  const close = (then?: () => void) => {
    setOpen(false);
    void SecureStore.setItemAsync(KEY, stamp!).catch(() => undefined);
    then?.();
  };

  return (
    <Modal visible transparent animationType={motionReduced() ? "none" : "fade"} onRequestClose={() => close()}>
      <View style={{ flex: 1, backgroundColor: color.backdrop, justifyContent: "center", padding: GUTTER }}>
        <View style={{ backgroundColor: color.card, borderRadius: radius.lg + 8, padding: space.xl, gap: space.md, alignItems: "center", borderWidth: 4, borderColor: color.sun }}>
          <StarBurst k={stamp!} now />
          <Scene equipped={holiday.wear} width={220} height={180} radius={28}>
            <Alive>
              <Mascot size={150} accessories={holiday.wear} mood="happy" />
            </Alive>
          </Scene>
          <T v="title" style={{ textAlign: "center" }} accessibilityRole="header">
            C'est les vacances{"\u00a0!"}
          </T>
          <T v="body" style={{ textAlign: "center" }}>
            {holidayMood(holiday.kind)} Viens réviser un peu ou t'amuser, quand tu veux. Ta série est à l'abri.
          </T>
          <Button emoji={"\u{1F9E0}"} label="Réviser un peu" onPress={() => close(onRevise)} style={{ alignSelf: "stretch" }} />
          <Button tone="sun" icon="game-controller" label="M'amuser" onPress={() => close(onPlay)} style={{ alignSelf: "stretch" }} />
          <Button tone="ghost" label="Plus tard" onPress={() => close()} style={{ alignSelf: "stretch" }} />
        </View>
      </View>
    </Modal>
  );
}
