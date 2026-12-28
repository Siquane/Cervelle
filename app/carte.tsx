import { useEffect, useState } from "react";
import { Emoji } from "../src/components/Emoji";
import { Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Stop } from "react-native-svg";
import { errorMessage } from "../src/api/client";
import { useIslands, useRefreshLearner } from "../src/api/hooks";
import type { Island, TreasureMap } from "../src/api/types";
import { BottomSheet } from "../src/components/bits";
import { Coin } from "../src/components/Coin";
import { Mascot } from "../src/components/mascot/Mascot";
import { Button, ErrorBox, Loading, T } from "../src/components/ui";
import { useLid } from "../src/lib/lid";
import { font, GUTTER, radius, size, space } from "../src/theme/tokens";

// Carte au trésor : une île par matière, couverte de brouillard. Chaque
// notion « Maîtrisé » dévoile un lieu (12 par île) ; une île explorée ouvre
// son coffre. La mer est la même dans les deux thèmes : couleurs fixées ici
// (texte blanc sur la mer, encre sur les cartes claires).

const SEA = "#0B4A6F";
const SOFT = "#D7ECF7";
const INK = "#1F1A3D";
const GOLD = "#FFC94D";

/** Les matières de chaque île, en mots d'enfant (serveur : src/lib/cervelle/islands.ts, même tri). */
const SUBJECTS: Record<Island["id"], string> = {
  maths: "les maths (calcul, géométrie…)",
  francais: "le français (lecture, grammaire, orthographe…)",
  histoire: "l'histoire, la géographie ou l'EMC",
  sciences: "les sciences (SVT, physique-chimie, technologie…)",
  langues: "les langues (anglais, espagnol, allemand…)",
  talents: "la musique, les arts ou le sport",
  mystere: "une autre matière, qui ne va sur aucune île",
};

const LOOK: Record<Island["id"], { emoji: string; green: string; dark: string }> = {
  maths: { emoji: "🔢", green: "#3DB46D", dark: "#1F7A45" },
  francais: { emoji: "📖", green: "#7BC96F", dark: "#3E8A35" },
  histoire: { emoji: "🏛️", green: "#B5A55A", dark: "#7A6A28" },
  sciences: { emoji: "🔬", green: "#2EC4A6", dark: "#14806B" },
  langues: { emoji: "🌍", green: "#6FB8E8", dark: "#2C76B0" },
  talents: { emoji: "🎨", green: "#D98BD0", dark: "#9A4C92" },
  mystere: { emoji: "❓", green: "#9C95C9", dark: "#5E5794" },
};

// 12 lieux sur l'île (viewBox 0 0 300 170), dans l'ordre de l'exploration.
const SPOTS: [number, number][] = [
  [70, 112], [92, 82], [124, 66], [158, 60], [192, 68], [222, 88],
  [232, 116], [206, 132], [172, 138], [138, 132], [110, 118], [150, 98],
];

function IslandArt({ island }: { island: Island }) {
  const look = LOOK[island.id];
  const path = SPOTS.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  const done = SPOTS.slice(0, island.explored);
  const donePath = done.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <Svg width="100%" height="100%" viewBox="0 0 300 170">
      {/* L'île : sable, puis la végétation. */}
      <Path d="M 40 112 C 30 70 90 36 150 36 C 220 34 276 64 268 108 C 262 148 210 160 150 158 C 86 158 46 146 40 112 Z" fill="#F2D58C" />
      <Path d="M 58 110 C 52 78 100 50 150 50 C 210 48 252 72 248 106 C 244 136 204 146 150 146 C 96 146 62 136 58 110 Z" fill={look.green} />
      <Path d="M 90 96 C 100 80 120 76 130 86 M 176 80 C 186 70 204 72 210 84 M 120 126 C 130 116 146 118 152 128" stroke={look.dark} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* Le chemin des lieux. */}
      <Path d={path} stroke="rgba(255,255,255,0.55)" strokeWidth={3} strokeDasharray="6 6" fill="none" />
      {donePath ? <Path d={donePath} stroke={GOLD} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      {SPOTS.map(([x, y], i) =>
        i < island.explored ? (
          <G key={i}>
            <Circle cx={x} cy={y} r={10} fill={GOLD} stroke={INK} strokeWidth={2.5} />
            <Path d={`M ${x - 3.5} ${y} L ${x - 1} ${y + 3} L ${x + 4} ${y - 3}`} stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </G>
        ) : (
          // Brouillard : un petit nuage.
          <G key={i} opacity={0.92}>
            <Circle cx={x - 7} cy={y + 2} r={8} fill="#FFFFFF" />
            <Circle cx={x + 1} cy={y - 3} r={10} fill="#FFFFFF" />
            <Circle cx={x + 9} cy={y + 2} r={8} fill="#FFFFFF" />
            <Ellipse cx={x + 1} cy={y + 5} rx={16} ry={5} fill="#FFFFFF" />
          </G>
        ),
      )}
      {/* Le trésor : un X au centre, un coffre ouvert quand l'île est explorée. */}
      {island.complete ? (
        <G>
          <Path d="M 136 104 L 164 104 L 162 120 L 138 120 Z" fill="#A0652E" stroke={INK} strokeWidth={2.5} />
          <Path d="M 136 104 L 140 90 L 160 90 L 164 104 Z" fill="#C98F0E" stroke={INK} strokeWidth={2.5} />
          <Circle cx={145} cy={98} r={3} fill={GOLD} />
          <Circle cx={154} cy={97} r={3} fill={GOLD} />
        </G>
      ) : null}
    </Svg>
  );
}

/** Brouillard sur une île : des nappes blanches qui s'effacent sur les bords
 *  (on devine l'île dessous) et des traînées de brume qui la traversent. */
const PUFFS: [number, number, number][] = [
  [60, 48, 34], [32, 42, 26], [88, 42, 26], [42, 64, 24], [80, 64, 24], [60, 26, 22], [16, 56, 16], [104, 54, 16], [60, 74, 20],
];
function Fog({ id }: { id: string }) {
  return (
    <G>
      <Defs>
        <RadialGradient id={`fogp-${id}`} cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} />
          <Stop offset="0.55" stopColor="#F4F7FC" stopOpacity={0.75} />
          <Stop offset="1" stopColor="#E6ECF6" stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id={`fogw-${id}`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.8} />
          <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </LinearGradient>
      </Defs>
      {PUFFS.map(([x, y, r]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={`url(#fogp-${id})`} />
      ))}
      <Path d="M 2 30 C 30 24 50 32 70 27 C 88 23 104 28 118 25 M 4 72 C 26 66 46 75 66 70 C 86 65 102 71 116 67" stroke={`url(#fogw-${id})`} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M 20 52 C 40 47 70 55 100 49" stroke={`url(#fogw-${id})`} strokeWidth={3} fill="none" strokeLinecap="round" />
    </G>
  );
}

// Une île vue de haut sur la carte (viewBox 0 0 120 96).
const BLOB = "M10 46 C4 20 30 2 60 6 C88 2 116 16 112 44 C120 70 94 92 62 88 C30 96 2 76 10 46 Z";
const STEP = 118;

/** Les îles reliées par un chemin en pointillés, en zigzag au milieu de l'écran ; le bateau de Cervelle près de l'île en cours. */
function IslandPath({ islands, here, onOpen }: { islands: Island[]; here: Island | null; onOpen: (i: Island) => void }) {
  const [w, setW] = useState(0);
  const pos = islands.map((_, i) => ({ x: w / 2 + (i % 2 === 0 ? 1 : -1) * Math.min(80, w * 0.21), y: 62 + i * STEP }));
  const height = 62 + islands.length * STEP;
  const d = pos.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `C ${pos[i - 1].x} ${pos[i - 1].y + STEP / 2}, ${p.x} ${p.y - STEP / 2}, ${p.x} ${p.y}`)).join(" ");
  const hi = here ? islands.findIndex((i) => i.id === here.id) : -1;
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ height }}>
      {w ? (
        <>
          <Svg width={w} height={height} style={{ position: "absolute" }}>
            <Path d={d} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={4} strokeDasharray="2 12" strokeLinecap="round" fill="none" />
          </Svg>
          {islands.map((isl, i) => {
            const look = LOOK[isl.id];
            const fog = isl.explored === 0;
            const p = pos[i];
            return (
              <Pressable
                key={isl.id}
                accessibilityRole="button"
                accessibilityLabel={`${isl.name} : ${fog ? "dans le brouillard" : `${isl.explored} lieux sur ${isl.spots}`}${isl.complete ? ", île explorée" : ""}`}
                onPress={() => onOpen(isl)}
                style={{ position: "absolute", left: p.x - 64, top: p.y - 52, width: 128, alignItems: "center" }}
              >
                <View style={{ width: 120, height: 96, alignItems: "center", justifyContent: "center" }}>
                  <Svg width={120} height={96} viewBox="0 0 120 96" style={{ position: "absolute" }}>
                    <Path d={BLOB} fill="#F3E2B3" />
                    <G transform="translate(6,6) scale(0.9)">
                      <Path d={BLOB} fill={look.green} stroke={look.dark} strokeWidth={2.5} />
                    </G>
                    {fog ? <Fog id={isl.id} /> : null}
                  </Svg>
                  <View style={{ opacity: fog ? 0.35 : 1 }}>
                    <Emoji e={look.emoji} size={38} />
                  </View>
                  {isl.complete ? (
                    <View style={{ position: "absolute", right: 2, top: 0 }}>
                      <Emoji e="🎁" size={28} />
                    </View>
                  ) : null}
                </View>
                <T numberOfLines={2} style={{ fontFamily: font.textBold, fontSize: 13, color: "#FFFFFF", textAlign: "center", textShadowColor: "rgba(0,0,0,0.35)", textShadowRadius: 2 }}>
                  {isl.name}
                </T>
                <View style={{ marginTop: 2, borderRadius: radius.pill, paddingHorizontal: 8, paddingVertical: 1, backgroundColor: isl.complete ? GOLD : "#FFFFFF" }}>
                  <T style={{ fontFamily: font.textBold, fontSize: 13, color: isl.complete ? INK : fog ? "#5E5794" : look.dark }}>{isl.complete ? "Explorée !" : fog ? "Dans le brouillard" : `${isl.explored}/${isl.spots}`}</T>
                </View>
              </Pressable>
            );
          })}
          {hi >= 0 ? (
            // Le bateau de Cervelle, à côté de l'île en cours (côté mer).
            <View pointerEvents="none" style={{ position: "absolute", left: pos[hi].x + (hi % 2 === 0 ? -150 : 66), top: pos[hi].y - 30, alignItems: "center" }}>
              <Mascot size={54} accessories={["chapeau_pirate"]} />
              <Svg width={70} height={24} viewBox="0 0 70 24" style={{ marginTop: -10 }}>
                <Path d="M2 4 H68 L56 22 H14 Z" fill="#B8733A" stroke="#7A4A20" strokeWidth={2} />
              </Svg>
            </View>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

export default function TreasureMapScreen() {
  const { lid } = useLid();
  const map = useIslands(lid);
  const refresh = useRefreshLearner(lid);
  const [open, setOpen] = useState<Island | null>(null);
  const [info, setInfo] = useState(false);
  const [fresh, setFresh] = useState<TreasureMap["fresh"]>([]);
  const m = map.data;

  useEffect(() => {
    if (m?.fresh.length) {
      setFresh(m.fresh);
      // Pièces et objets gagnés : l'accueil et la boutique se mettent à jour.
      refresh();
    }
  }, [m]);

  const found = m ? m.islands.reduce((n, i) => n + i.explored, 0) : 0;
  // L'île où est Cervelle : la plus avancée pas encore explorée (sinon la première).
  const here = m ? ([...m.islands].filter((i) => !i.complete).sort((a, b) => b.explored - a.explored)[0] ?? m.islands[0]) : null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: SEA }} edges={["top", "left", "right"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: GUTTER, paddingVertical: space.sm, gap: space.sm }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" hitSlop={12} onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))} style={{ width: 44, height: 44, justifyContent: "center" }}>
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </Pressable>
        <T style={{ flex: 1, textAlign: "center", fontFamily: font.title, fontSize: size.lg, color: "#FFFFFF" }} numberOfLines={1}>
          Carte au trésor
        </T>
        <Pressable accessibilityRole="button" accessibilityLabel="Comment ça marche" hitSlop={12} onPress={() => setInfo(true)} style={{ width: 44, height: 44, alignItems: "flex-end", justifyContent: "center" }}>
          <Ionicons name="information-circle" size={28} color="#FFFFFF" />
        </Pressable>
      </View>

      {map.isLoading ? <Loading /> : null}
      {map.error ? (
        <View style={{ padding: GUTTER }}>
          <ErrorBox message={errorMessage(map.error)} onRetry={() => map.refetch()} />
        </View>
      ) : null}

      {m ? (
        <>
          <ScrollView contentContainerStyle={{ paddingHorizontal: GUTTER, paddingBottom: 130, gap: space.md }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: radius.lg, padding: space.md }}>
              <Mascot size={64} accessories={["chapeau_pirate", "loupe"]} />
              <View style={{ flex: 1, gap: 2 }}>
                <T style={{ fontFamily: font.title, fontSize: size.lg, color: "#FFFFFF" }}>
                  {found ? `${found} lieu${found > 1 ? "x" : ""} découvert${found > 1 ? "s" : ""}` : "À l'aventure !"}
                </T>
                <T style={{ color: SOFT, fontSize: size.sm }}>Chaque notion « Maîtrisé » chasse un nuage. 12 lieux et le coffre de l'île s'ouvre{"\u00a0"}!</T>
              </View>
            </View>
            <IslandPath islands={m.islands} here={here} onOpen={setOpen} />
          </ScrollView>
          {/* L'île en cours, toujours visible en bas. */}
          {here ? (
            <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: GUTTER, paddingBottom: space.lg, paddingTop: space.xl }}>
              <Pressable accessibilityRole="button" accessibilityLabel={`${here.name} : ${here.explored} lieux sur ${here.spots}`} onPress={() => setOpen(here)} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, backgroundColor: "#FFFFFF", borderRadius: radius.lg, padding: space.md, opacity: pressed ? 0.92 : 1, boxShadow: "0 6px 18px rgba(0,0,0,0.25)" })}>
                <Emoji e={LOOK[here.id].emoji} size={36} />
                <View style={{ flex: 1, gap: 6 }}>
                  <View style={{ flexDirection: "row", alignItems: "baseline", gap: space.sm }}>
                    <T style={{ flex: 1, fontFamily: font.textBold, fontSize: size.md, color: INK }} numberOfLines={1}>
                      {here.name}
                    </T>
                    <T style={{ fontFamily: font.textBold, fontSize: size.sm, color: LOOK[here.id].dark }}>
                      {here.explored}/{here.spots} lieux
                    </T>
                  </View>
                  <View style={{ height: 8, borderRadius: 4, backgroundColor: "#E3E6EF" }}>
                    <View style={{ height: 8, borderRadius: 4, width: `${(here.explored / here.spots) * 100}%`, backgroundColor: LOOK[here.id].dark }} />
                  </View>
                </View>
                <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: "#BC0F54", alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name="chevron-forward" size={22} color="#FFFFFF" />
                </View>
              </Pressable>
            </View>
          ) : null}
        </>
      ) : null}

      <BottomSheet open={!!open} onClose={() => setOpen(null)} title={open ? `${LOOK[open.id].emoji} ${open.name}` : ""}>
        {open ? (
          <View style={{ gap: space.sm }}>
            <View style={{ height: 150, borderRadius: radius.lg, backgroundColor: SEA, padding: space.xs }}>
              <IslandArt island={open} />
            </View>
            <T v="bodyBold">Matière : {SUBJECTS[open.id]}</T>
            {open.found.length ? (
              <>
                <T v="bodyBold">Ce que tu as appris ici :</T>
                <ScrollView style={{ maxHeight: 260 }} contentContainerStyle={{ gap: 6 }}>
                  {open.found.map((f, i) => (
                    <View key={i} style={{ flexDirection: "row", gap: space.sm, alignItems: "flex-start" }}>
                      <Ionicons name="checkmark-circle" size={20} color="#027C3E" />
                      <T v="body" style={{ flex: 1 }}>
                        {f.title}
                        <T v="small"> · {f.revisionTitle}</T>
                      </T>
                    </View>
                  ))}
                </ScrollView>
              </>
            ) : (
              <T v="body">Cette île est encore dans le brouillard. Révise une leçon : chaque notion « Maîtrisé » dévoile un lieu.</T>
            )}
            <T v="small">
              {open.complete
                ? `Île explorée ! Tu as maîtrisé ${open.mastered} notion${open.mastered > 1 ? "s" : ""} ici.`
                : `Encore ${open.spots - open.explored} notion${open.spots - open.explored > 1 ? "s" : ""} à maîtriser pour ouvrir le coffre.`}
            </T>
            <Button tone="white" label="Fermer" onPress={() => setOpen(null)} />
          </View>
        ) : null}
      </BottomSheet>

      <BottomSheet open={fresh.length > 0} onClose={() => setFresh([])} title="Trésor trouvé ! 🏴‍☠️">
        <View style={{ gap: space.md }}>
          {fresh.map((f, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
              {f.item ? <Mascot size={60} accessories={f.kind === "decor" ? [] : [f.item]} /> : <Coin size={40} />}
              <T v="bodyBold" style={{ flex: 1 }}>
                {f.kind === "coffre"
                  ? `${f.islandName} explorée : +${f.coins} pièces${f.itemName ? ` et ${f.itemName} !` : " !"}`
                  : f.kind === "chapeau"
                    ? `Ta première île ! Voici le ${f.itemName} : Cervelle le porte déjà.`
                    : `${m?.decorAfter ?? 3} îles explorées : le décor « ${f.itemName} » est à toi !`}
              </T>
            </View>
          ))}
          <Button label="Super !" onPress={() => setFresh([])} />
        </View>
      </BottomSheet>

      <BottomSheet open={info} onClose={() => setInfo(false)} title="Comment ça marche ?">
        <View style={{ gap: space.sm }}>
          <T v="body">🏝️ Chaque matière est une île, cachée dans le brouillard.</T>
          <T v="body">☁️ Quand une notion devient « Maîtrisé », un nuage s'en va : tu découvres un lieu.</T>
          <T v="body">💰 12 lieux découverts : l'île est explorée, son coffre s'ouvre et tu gagnes le badge d'explorateur.</T>
          <T v="body">🏴‍☠️ Première île explorée : un chapeau de pirate pour Cervelle. Trois îles : le décor « Île au trésor ».</T>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}
