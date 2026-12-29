import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect, useRef } from "react";
import { Alert, AppState, useWindowDimensions, View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "@tanstack/react-query";
import { errorMessage } from "../../../src/api/client";
import { useFriends, useHome, useRefreshLearner } from "../../../src/api/hooks";
import { saveFocus, type FocusBody } from "../../../src/lib/focus";
import { useLid } from "../../../src/lib/lid";
import { useChildNotifications } from "../../../src/lib/notifications";
import { useTimer } from "../../../src/state/timer";
import { color, font } from "../../../src/theme/tokens";

type IconName = keyof typeof Ionicons.glyphMap;

// 4 onglets et la photo au centre (audit UX, sur le modèle de Wilgo).
const TABS: { name: string; title: string; icon: IconName; on: IconName }[] = [
  { name: "index", title: "Accueil", icon: "home-outline", on: "home" },
  { name: "lecons", title: "Leçons", icon: "library-outline", on: "library" },
  { name: "photo", title: "Photo", icon: "camera", on: "camera" },
  { name: "jouer", title: "Jouer", icon: "game-controller-outline", on: "game-controller" },
  { name: "moi", title: "Moi", icon: "person-circle-outline", on: "person-circle" },
];
// Anciens onglets, devenus des pages ouvertes depuis Jouer et Moi (mêmes adresses).
const HIDDEN = ["agenda", "minuteur", "progres", "amis"];
// Sans bouton dans la barre, mais ouvrables. Surtout pas « href: null » : depuis
// expo-router 58, il renvoie à l'accueil quand on ouvre la page.
const HIDDEN_TAB = { tabBarButton: () => null, tabBarItemStyle: { display: "none" } } as const;

/** Ends the timer's phase when its time is up, whichever tab is open. */
function useTimerWatcher(lid: string) {
  const home = useHome(lid);
  const refresh = useRefreshLearner(lid);
  const busy = useRef(false);
  const finish = useMutation({
    mutationFn: (body: FocusBody) => saveFocus(lid, body),
    onSuccess: () => refresh(),
  });

  useEffect(() => {
    const check = () => {
      const t = useTimer.getState();
      if (busy.current || !t.running || !t.endsAt || t.endsAt > Date.now()) return;
      busy.current = true;
      const pause = home.data?.learner.timer.pause ?? 5;
      if (t.phase === "focus") {
        const target = t.target;
        const seconds = t.stop();
        finish.mutate(
          { seconds, label: target.label, revisionId: target.revisionId, todoId: target.todoId },
          {
            onSettled: (r, err) => {
              busy.current = false;
              const gain = r && r.coins > 0 ? ` +${r.coins} pièces.` : "";
              const grew = r?.levelUp ? ` Cervelle passe au niveau ${r.levelUp.level} !` : "";
              Alert.alert(
                "Séance terminée !",
                err
                  ? `Ta séance n'a pas pu être enregistrée. ${errorMessage(err)}`
                  : `Bravo, ${Math.round(seconds / 60)} minutes de travail.${gain}${grew}${r ? "" : " Elle sera enregistrée quand tu auras du réseau."}`,
                [
                  { text: "Plus tard", style: "cancel" },
                  { text: `Pause de ${pause} min`, onPress: () => useTimer.getState().startPause(pause) },
                ],
              );
            },
          },
        );
      } else {
        t.stop();
        busy.current = false;
        Alert.alert("La pause est finie", "On repart pour une séance ?");
      }
    };
    const id = setInterval(check, 1000);
    const sub = AppState.addEventListener("change", (s) => s === "active" && check());
    return () => {
      clearInterval(id);
      sub.remove();
    };
  }, [finish, home.data?.learner.timer.pause]);
}

export default function ChildTabs() {
  const { lid } = useLid();
  const insets = useSafeAreaInsets();
  // La barre grandit avec le texte du téléphone, pour que les mots ne soient pas coupés en bas.
  const extra = Math.round(Math.max(0, useWindowDimensions().fontScale - 1) * 24);
  useTimerWatcher(lid);
  useChildNotifications(lid);
  const friends = useFriends(lid);
  const news = (friends.data?.cheers.length ?? 0) + (friends.data?.challenges.filter((c) => c.status === "pending" && !c.sentByMe).length ?? 0);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color.brand,
        tabBarInactiveTintColor: color.muted,
        tabBarLabelStyle: { fontFamily: font.textBold, fontSize: 13 },
        // The fixed height must include the phone's navigation buttons, or the tabs slide under them.
        tabBarStyle: { backgroundColor: color.card, borderTopColor: color.line, borderTopWidth: 2, height: 64 + extra + insets.bottom, paddingTop: 6, paddingBottom: insets.bottom + 4 },
        sceneStyle: { backgroundColor: color.bg },
      }}
    >
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ focused, color: c }) =>
              t.name === "photo" ? (
                // La photo : une pastille rose dans la barre. Le livre dans un cadre de visée dit « prends ta leçon en photo ».
                <View style={{ width: 68, height: 34, borderRadius: 17, marginTop: -6, backgroundColor: color.brandFill, alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name="scan-outline" size={30} color={color.white} />
                  <Ionicons name="book" size={16} color={color.white} style={{ position: "absolute" }} />
                </View>
              ) : (
                <Ionicons name={focused ? t.on : t.icon} size={26} color={c as string} />
              ),
            tabBarAccessibilityLabel: t.name === "photo" ? "Prendre une photo : leçon, exercice ou copie" : undefined,
            tabBarBadge: t.name === "jouer" && news > 0 ? news : undefined,
            tabBarBadgeStyle: { backgroundColor: color.brandFill, color: color.white, fontFamily: font.textBlack },
          }}
        />
      ))}
      {HIDDEN.map((name) => (
        <Tabs.Screen key={name} name={name} options={HIDDEN_TAB} />
      ))}
    </Tabs>
  );
}
