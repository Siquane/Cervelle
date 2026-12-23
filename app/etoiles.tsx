import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, View, type ScrollViewInstance } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { errorMessage } from "../src/api/client";
import { useRefreshLearner, useStars } from "../src/api/hooks";
import type { StarPath } from "../src/api/types";
import { BottomSheet } from "../src/components/bits";
import { Coin } from "../src/components/Coin";
import { Mascot } from "../src/components/mascot/Mascot";
import { Button, ErrorBox, Loading, T } from "../src/components/ui";
import { useLid } from "../src/lib/lid";
import { color, font, GUTTER, radius, size, space } from "../src/theme/tokens";

// « Chemin d'étoiles »: a month's path, from the bottom (start) to the top
// (100 cases, une toutes les 2 étoiles : 200 étoiles). The month's scene (night sky, ocean…)
// colours the header only, in both themes (white text on it); the path itself
// follows the chosen theme (tokens), like every other screen.

const SCENES: Record<StarPath["theme"]["id"], { bg: string; deco: string[] }> = {
  espace: { bg: "#17123F", deco: ["#6D3FD9", "#3D8BFD", "#FF8A6B"] },
  ocean: { bg: "#0B2E55", deco: ["#2C9BE0", "#2ED3C0", "#FFC94D"] },
  jungle: { bg: "#0F3324", deco: ["#22A85A", "#8FE3A8", "#FFC94D"] },
  nuit: { bg: "#141433", deco: ["#A98BFF", "#5AA2FF", "#FFC94D"] },
};
const INK = "#1F1A3D";
const DONE = "#FFC94D";
const RAIL = "#7C86D9";
const ROW = 118;

/** 0,5 → « ½ étoile », 1 → « 1 ». */
const half = (n: number) => (n === 0.5 ? "½ étoile" : n % 1 === 0.5 ? `${Math.floor(n)} ½` : String(n));

/** Les pièces données par une case (0 : pas de pièces, ou coffre pas encore ouvert). */
const coinsOf = (step: StarPath["steps"][number]) => step.result?.coins ?? (step.reward.type === "coins" ? step.reward.coins : 0);

/** Lu par le lecteur d'écran : la case, et ce qu'elle donne. */
function stepLabel(step: StarPath["steps"][number]) {
  const gift = step.result?.itemName ?? (coinsOf(step) ? `${coinsOf(step)} pièces` : step.reward.type === "chest" ? "un coffre surprise" : "le cadeau du mois");
  return `${step.at} étoiles${step.reached ? ", atteint" : ""}. Cadeau : ${gift}`;
}

function RewardArt({ step, item }: { step: StarPath["steps"][number]; item: string }) {
  if (step.reward.type === "item" || step.result?.item) {
    return <Mascot size={70} accessories={[step.result?.item ?? item]} />;
  }
  if (step.reward.type === "coins" || (step.result && step.result.coins)) {
    return (
      <View style={{ alignItems: "center", gap: 4 }}>
        <Coin size={40} />
        <T style={{ fontFamily: font.title, fontSize: size.sm, color: INK }} numberOfLines={1} adjustsFontSizeToFit>
          +{coinsOf(step)} pièces
        </T>
      </View>
    );
  }
  return (
    <View style={{ alignItems: "center", gap: 2 }}>
      <Ionicons name="gift" size={44} color="#C24F82" />
      <T style={{ fontFamily: font.textBold, fontSize: 12, color: INK }}>Surprise</T>
    </View>
  );
}

export default function StarsScreen() {
  const { lid } = useLid();
  const stars = useStars(lid);
  const refresh = useRefreshLearner(lid);
  const [info, setInfo] = useState(false);
  const [fresh, setFresh] = useState<StarPath["fresh"]>([]);
  const p = stars.data;

  useEffect(() => {
    if (p?.fresh.length) {
      setFresh(p.fresh);
      // A prize is worn at once: the home screen and the shop show it.
      if (p.fresh.some((f) => f.item)) refresh();
    }
  }, [p]);

  const scene = SCENES[p?.theme.id ?? "espace"];
  const insets = useSafeAreaInsets();
  const steps = p ? [...p.steps].reverse() : [];
  const next = p?.steps.find((s) => !s.reached && s.reward.type !== "none");
  const square = p ? Math.min(p.steps.length, Math.floor(p.stars / (p.steps[0]?.at || 5))) : 0;
  // Le chemin est long : on descend tout seul jusqu'à la case où en est l'enfant.
  const scroll = useRef<ScrollViewInstance>(null);
  const scrolled = useRef(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["left", "right"]}>
      <View style={{ backgroundColor: scene.bg, paddingTop: insets.top }}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: GUTTER, paddingVertical: space.sm, gap: space.sm }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" hitSlop={12} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} style={{ width: 44, height: 44, justifyContent: "center" }}>
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </Pressable>
        <T style={{ flex: 1, textAlign: "center", fontFamily: font.title, fontSize: size.lg, color: "#FFFFFF" }} numberOfLines={1}>
          {p?.theme.label ?? "Chemin d'étoiles"}
        </T>
        <Pressable accessibilityRole="button" accessibilityLabel="Comment gagner des étoiles" hitSlop={12} onPress={() => setInfo(true)} style={{ width: 44, height: 44, alignItems: "flex-end", justifyContent: "center" }}>
          <Ionicons name="information-circle" size={28} color="#FFFFFF" />
        </Pressable>
      </View>
      </View>

      {stars.isLoading ? <Loading /> : null}
      {stars.error ? (
        <View style={{ padding: GUTTER }}>
          <ErrorBox message={errorMessage(stars.error)} onRetry={() => stars.refetch()} />
        </View>
      ) : null}

      {p ? (
        <ScrollView ref={scroll} contentContainerStyle={{ paddingHorizontal: GUTTER, paddingBottom: 60 }}>
          {/* Le ciel du mois continue sous l'en-tête, jusqu'au résumé ; le chemin suit le thème choisi. */}
          <View style={{ backgroundColor: scene.bg, marginHorizontal: -GUTTER, paddingHorizontal: GUTTER, paddingBottom: space.lg, borderBottomLeftRadius: 28, borderBottomRightRadius: 28, marginBottom: space.lg }}>
          <View style={{ backgroundColor: "rgba(255,255,255,0.1)", borderRadius: radius.lg, padding: space.md, gap: 4 }}>
            <T style={{ fontFamily: font.title, fontSize: size.xl, color: "#FFFFFF" }}>⭐ {p.stars} étoile{p.stars > 1 ? "s" : ""} ce mois-ci</T>
            <T style={{ color: "#DDE3FF", fontSize: size.sm }}>
              {next ? `Case ${square} sur ${p.steps.length}. Encore ${next.at - p.stars} étoile${next.at - p.stars > 1 ? "s" : ""} pour la prochaine récompense.` : `Chemin terminé ! Ton cadeau : ${p.theme.itemName}.`} Le chemin repart de zéro le 1er du mois.
            </T>
          </View>
          </View>

          {steps.map((s, i) => {
            // The bubble with the current count sits just above the first step reached.
            const bubble = s.reached && (i === 0 || !steps[i - 1].reached);
            const plain = s.reward.type === "none";
            return (
              <View
                key={s.at}
                onLayout={
                  bubble
                    ? (e) => {
                        if (scrolled.current) return;
                        scrolled.current = true;
                        scroll.current?.scrollTo({ y: Math.max(0, e.nativeEvent.layout.y - 160), animated: false });
                      }
                    : undefined
                }
              >
                {bubble ? (
                  <View style={{ flexDirection: "row", alignItems: "center", height: 44 }}>
                    <View style={{ width: 60, alignItems: "center" }}>
                      <View style={{ position: "absolute", top: 0, bottom: 0, width: 14, backgroundColor: DONE }} />
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#FFFFFF", borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 6 }}>
                      <Ionicons name="star" size={18} color="#E0A100" />
                      <T style={{ fontFamily: font.title, fontSize: size.md, color: INK }}>{p.stars}</T>
                    </View>
                  </View>
                ) : null}
                {plain ? (
                  <View style={{ flexDirection: "row", alignItems: "center", height: 40 }} accessible accessibilityLabel={`${s.at} étoiles${s.reached ? ", atteint" : ""}`}>
                    <View style={{ width: 60, alignItems: "center", alignSelf: "stretch", justifyContent: "center" }}>
                      <View style={{ position: "absolute", top: 0, bottom: 0, width: 14, backgroundColor: s.reached ? DONE : RAIL }} />
                      <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: color.card, borderWidth: 3, borderColor: s.reached ? DONE : RAIL }} />
                    </View>
                    <T style={{ fontFamily: font.textBold, fontSize: size.sm, color: s.reached ? color.sunDark : color.muted }}>{s.at}</T>
                  </View>
                ) : (
                <View style={{ flexDirection: "row", alignItems: "center", height: ROW }}>
                  <View style={{ width: 60, alignItems: "center", alignSelf: "stretch" }}>
                    <View style={{ position: "absolute", top: 0, bottom: 0, width: 14, backgroundColor: s.reached ? DONE : RAIL }} />
                    <View style={{ position: "absolute", top: ROW / 2 - 2, width: 22, height: 4, borderRadius: 2, backgroundColor: color.card }} />
                  </View>
                  <View accessible accessibilityLabel={stepLabel(s)} style={{ flex: 1, flexDirection: "row", alignItems: "center", height: ROW - 18, borderRadius: radius.lg, backgroundColor: s.reached ? DONE : color.card, borderWidth: s.reached ? 0 : 1, borderColor: color.line, paddingLeft: space.lg, paddingRight: space.sm, gap: space.md }}>
                    <View style={{ flex: 1 }}>
                      <T style={{ fontFamily: font.title, fontSize: size.xl, lineHeight: 30, color: s.reached ? INK : color.ink }}>{s.at}</T>
                      <T style={{ fontFamily: font.textBold, fontSize: size.sm, color: s.reached ? INK : color.ink }}>étoiles</T>
                    </View>
                    <View style={{ width: 96, height: 84, borderRadius: radius.md, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E3E6EF", alignItems: "center", justifyContent: "center" }}>
                      <RewardArt step={s} item={p.theme.item} />
                      {s.result ? (
                        <View style={{ position: "absolute", top: -6, right: -6, width: 26, height: 26, borderRadius: 13, backgroundColor: "#027C3E", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#FFFFFF" }}>
                          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                        </View>
                      ) : null}
                    </View>
                  </View>
                </View>
                )}
              </View>
            );
          })}
          <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, marginTop: space.md }}>
            <View style={{ width: 60, alignItems: "center" }}>
              <Ionicons name="flag" size={28} color={color.sunDark} />
            </View>
            <T style={{ color: color.ink, fontFamily: font.textBold }}>Départ</T>
          </View>
        </ScrollView>
      ) : null}

      <BottomSheet open={info} onClose={() => setInfo(false)} title="Gagner des étoiles">
        {p ? (
          <View style={{ gap: space.sm }}>
            <T v="body">⭐ {half(p.rules.quiz)} par quiz fini, +{half(p.rules.effort)} si tu revois tes erreurs ou fais 10 questions et plus</T>
            <T v="body">⭐ {p.rules.interro} par interro de Cervelle</T>
            <T v="body">⭐ {p.rules.day} par jour de révision, +{p.rules.week} pour 7 jours d'affilée</T>
            <T v="body">⭐ {p.rules.chest} quand tu ouvres le coffre des missions</T>
            <T v="body">⭐ {p.rules.win} par défi gagné, {p.rules.badge} par badge</T>
            <T v="small">
              Ce mois-ci : révisions {p.breakdown.revision}, régularité {p.breakdown.regularite}, missions {p.breakdown.missions}, défis et badges {p.breakdown.defis}.
            </T>
          </View>
        ) : null}
      </BottomSheet>

      <BottomSheet open={fresh.length > 0} onClose={() => setFresh([])} title="Nouveaux paliers !">
        {fresh.map((f) => (
          <View key={f.at} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
            {f.item ? <Mascot size={56} accessories={[f.item]} /> : <Coin size={36} />}
            <T v="bodyBold" style={{ flex: 1 }}>
              Palier {f.at} : {f.item ? `${f.itemName} ! Cervelle le porte déjà.` : `+${f.coins} pièces`}
            </T>
          </View>
        ))}
        <Button label="Super !" onPress={() => setFresh([])} />
      </BottomSheet>
    </SafeAreaView>
  );
}
