import { useEffect, useRef, useState } from "react";
import { Emoji } from "../src/components/Emoji";
import { FitLabel } from "../src/components/FitLabel";
import { Animated, Easing, Image, Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { errorMessage } from "../src/api/client";
import { useAlbum, useRefreshLearner } from "../src/api/hooks";
import type { Album, AlbumCard, CardRarity } from "../src/api/types";
import { BottomSheet } from "../src/components/bits";
import { SpeakButton } from "../src/components/VoiceButtons";
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { Mascot } from "../src/components/mascot/Mascot";
import { Button, Card, ErrorBox, Loading, Page, T, TopBar } from "../src/components/ui";
import { CARD_IMAGES } from "../src/lib/cardImages";
import { useLid } from "../src/lib/lid";
import { motionReduced, StarBurst } from "../src/components/motion";
import { color, font, radius, size, space, themed } from "../src/theme/tokens";

// Album de cartes « Animaux du monde » : une carte par notion « Maîtrisé ».
// Les cartes pas encore trouvées sont des ombres. Toucher une carte montre son
// fait étonnant, qu'on peut écouter.

const RARITY: Record<CardRarity, { label: string; fg: string; bg: string; edge: string }> = themed(() => ({
  commune: { label: "Commune", fg: color.teal, bg: color.tealSoft, edge: color.line },
  rare: { label: "Rare", fg: color.sky, bg: color.skySoft, edge: color.sky },
  legendaire: { label: "Légendaire ✨", fg: color.sunDark, bg: color.sunSoft, edge: color.sunEdge },
}));

function RarityTag({ rarity }: { rarity: CardRarity }) {
  const r = RARITY[rarity];
  return (
    <View style={{ alignSelf: "center", backgroundColor: r.bg, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3 }}>
      <T style={{ fontFamily: font.textBold, fontSize: 12, color: r.fg }}>{r.label}</T>
    </View>
  );
}

function CardTile({ card, n, onPress }: { card: AlbumCard; n: number; onPress: () => void }) {
  const owned = card.count > 0;
  const r = RARITY[card.rarity];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={owned ? `${card.name}, carte ${r.label.toLowerCase()}` : "Carte pas encore trouvée"}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        alignItems: "center",
        gap: 4,
        paddingVertical: space.sm,
        paddingHorizontal: 4,
        borderRadius: radius.md,
        backgroundColor: owned ? r.bg : color.card,
        borderWidth: 2,
        borderBottomWidth: owned ? 4 : 2,
        borderStyle: owned ? "solid" : "dashed",
        borderColor: owned ? r.edge : color.line,
        opacity: pressed ? 0.85 : 1,
      })}
    >
      {/* Pas encore trouvée : l'ombre de l'animal. */}
      <Image source={CARD_IMAGES[card.id]} style={{ width: 70, height: 70, tintColor: owned ? undefined : color.faint, opacity: owned ? 1 : 0.3 }} resizeMode="contain" />
      <FitLabel text={owned ? card.name : "?"} base={13} style={{ fontFamily: font.textBold, color: owned ? color.ink : color.muted }} />
      {owned ? null : (
        <T style={{ position: "absolute", top: 4, left: 8, fontFamily: font.textBold, fontSize: 11, color: color.muted }}>n° {n}</T>
      )}
      {card.count > 1 ? (
        <View style={{ position: "absolute", top: 4, right: 4, backgroundColor: color.brandFill, borderRadius: radius.pill, paddingHorizontal: 6, paddingVertical: 1 }}>
          <T style={{ fontFamily: font.textBold, fontSize: 11, color: color.white }}>×{card.count}</T>
        </View>
      ) : null}
    </Pressable>
  );
}

/** Une carte en grand : dessin, nom, rareté, fait étonnant. */
function BigCard({ card }: { card: Omit<AlbumCard, "count"> }) {
  const r = RARITY[card.rarity];
  return (
    <View style={{ alignItems: "center", gap: space.sm, borderRadius: radius.lg, borderWidth: 3, borderColor: r.edge, backgroundColor: r.bg, padding: space.lg }}>
      <Image source={CARD_IMAGES[card.id]} style={{ width: 140, height: 140 }} resizeMode="contain" accessibilityIgnoresInvertColors />
      <T v="h2">{card.name}</T>
      <RarityTag rarity={card.rarity} />
      <View style={{ flexDirection: "row", gap: space.sm, alignItems: "flex-start" }}>
        <T read v="body" style={{ flex: 1, textAlign: "center" }}>
          {card.fact}
        </T>
        <SpeakButton id={`card-${card.id}`} text={`${card.name}. ${card.fact}`} />
      </View>
    </View>
  );
}

/** La nouvelle carte arrive face cachée et se retourne. */
function Flip({ k, children }: { k: string; children: React.ReactNode }) {
  const v = useRef(new Animated.Value(motionReduced() ? 1 : 0)).current;
  useEffect(() => {
    if (motionReduced()) return;
    v.setValue(0);
    Animated.timing(v, { toValue: 1, duration: 650, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }).start();
  }, [k]);
  const rotateY = v.interpolate({ inputRange: [0, 1], outputRange: ["180deg", "360deg"] });
  // Le dos de la carte pendant la première moitié du retournement.
  const back = v.interpolate({ inputRange: [0, 0.5, 0.501, 1], outputRange: [1, 1, 0, 0] });
  return (
    <View>
      <Animated.View style={{ opacity: v.interpolate({ inputRange: [0, 0.5, 0.501, 1], outputRange: [0, 0, 1, 1] }), transform: [{ perspective: 900 }, { rotateY }] }}>{children}</Animated.View>
      <Animated.View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: back, borderRadius: radius.lg, backgroundColor: color.brandFill, alignItems: "center", justifyContent: "center", transform: [{ perspective: 900 }, { rotateY: v.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] }) }] }}>
        <Emoji e={"🧠"} size={74} />
      </Animated.View>
    </View>
  );
}

export default function AlbumScreen() {
  const { lid } = useLid();
  const album = useAlbum(lid);
  const refresh = useRefreshLearner(lid);
  const [shown, setShown] = useState<AlbumCard | null>(null);
  const [fresh, setFresh] = useState<Album["fresh"]>([]);
  const [step, setStep] = useState(0);
  const a = album.data;

  useEffect(() => {
    if (a?.fresh.length) {
      setFresh(a.fresh);
      setStep(0);
      // Doublons → pièces, et plus de cartes en attente sur l'accueil.
      refresh();
    }
  }, [a]);

  const current = fresh[step];
  // Le numéro d'une carte : sa place dans l'album.
  const number = new Map((a?.cards ?? []).map((c, i) => [c.id, i + 1]));
  const pct = a ? Math.round((a.collected / a.total) * 100) : 0;
  const ring = 2 * Math.PI * 30;

  return (
    <Page
      header={<TopBar title="Mon album" />}
      footer={
        a ? (
          <View style={{ paddingHorizontal: 20, paddingBottom: space.md, paddingTop: space.sm }}>
            <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md, padding: space.md, boxShadow: "0 4px 14px rgba(31,26,61,0.12)" }}>
              <Mascot size={52} />
              <T v="small" style={{ flex: 1, color: color.ink }}>
                <T v="small" style={{ fontFamily: font.textBold, color: color.ink }}>
                  Touche une carte
                </T>{" "}
                pour lire ce que Cervelle sait sur cet animal.
              </T>
            </Card>
          </View>
        ) : null
      }
    >
      {album.isLoading ? <Loading /> : null}
      {album.error ? <ErrorBox message={errorMessage(album.error)} onRetry={() => album.refetch()} /> : null}
      {a ? (
        <>
          {/* Le compteur : combien d'animaux trouvés. */}
          <View style={{ borderRadius: 24, overflow: "hidden", padding: space.lg, flexDirection: "row", alignItems: "center", gap: space.lg }}>
            <Svg style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} width="100%" height="100%" preserveAspectRatio="none">
              <Defs>
                <LinearGradient id="albumBand" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0" stopColor="#02786D" />
                  <Stop offset="1" stopColor="#0B61CF" />
                </LinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#albumBand)" />
            </Svg>
            <View style={{ width: 76, height: 76, alignItems: "center", justifyContent: "center" }}>
              <Svg width={76} height={76} style={{ position: "absolute" }}>
                <Circle cx={38} cy={38} r={30} stroke="rgba(255,255,255,0.3)" strokeWidth={8} fill="none" />
                <Circle cx={38} cy={38} r={30} stroke="#FFC23D" strokeWidth={8} fill="none" strokeDasharray={`${(ring * pct) / 100} ${ring}`} strokeLinecap="round" transform="rotate(-90 38 38)" />
              </Svg>
              <T v="bodyBold" style={{ color: color.white }}>
                {pct} %
              </T>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <T v="h3" style={{ color: color.white }}>
                {a.collected} carte{a.collected > 1 ? "s" : ""} sur {a.total}
              </T>
              <T v="small" style={{ color: "rgba(255,255,255,0.92)" }}>
                Chaque notion maîtrisée te donne une carte. Déjà trouvée ? Elle se change en pièces.
              </T>
            </View>
          </View>

          {/* Les cartes, rangées par rareté, 3 par ligne. */}
          {(["commune", "rare", "legendaire"] as const).map((rar) => {
            const list = a.cards.filter((c) => c.rarity === rar);
            const r = RARITY[rar];
            const rows: AlbumCard[][] = [];
            for (let i = 0; i < list.length; i += 3) rows.push(list.slice(i, i + 3));
            return (
              <View key={rar} style={{ gap: space.sm }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={{ backgroundColor: r.bg, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 4 }}>
                    <T style={{ fontFamily: font.textBold, fontSize: size.sm, color: r.fg }}>{rar === "commune" ? "Communes" : rar === "rare" ? "Rares" : "Légendaires"}</T>
                  </View>
                  <View style={{ flex: 1 }} />
                  <T v="bodyBold" style={{ color: r.fg }}>
                    {list.filter((c) => c.count > 0).length} sur {list.length}
                  </T>
                </View>
                {rows.map((row, i) => (
                  <View key={i} style={{ flexDirection: "row", gap: space.sm }}>
                    {row.map((c) => (
                      <CardTile key={c.id} card={c} n={number.get(c.id) ?? 0} onPress={() => setShown(c)} />
                    ))}
                    {row.length < 3 ? Array.from({ length: 3 - row.length }, (_, k) => <View key={`v${k}`} style={{ flex: 1 }} />) : null}
                  </View>
                ))}
              </View>
            );
          })}
        </>
      ) : null}

      <BottomSheet open={!!shown} onClose={() => setShown(null)} title={shown && shown.count > 0 ? "Ta carte" : "Pas encore trouvée"}>
        {shown ? (
          shown.count > 0 ? (
            <View style={{ gap: space.md }}>
              <BigCard card={shown} />
              {shown.count > 1 ? <T v="small">Tu l'as trouvée {shown.count} fois.</T> : null}
            </View>
          ) : (
            <View style={{ gap: space.md, alignItems: "center" }}>
              <Image source={CARD_IMAGES[shown.id]} style={{ width: 110, height: 110, tintColor: color.faint, opacity: 0.35 }} resizeMode="contain" />
              <T v="body" style={{ textAlign: "center" }}>
                Une carte {RARITY[shown.rarity].label.replace(" ✨", "").toLowerCase()} t'attend. Maîtrise des notions pour la trouver !
              </T>
            </View>
          )
        ) : null}
      </BottomSheet>

      <BottomSheet open={!!current} onClose={() => setFresh([])} title={fresh.length > 1 ? `Nouvelle carte ${step + 1}/${fresh.length} !` : "Nouvelle carte !"}>
        {current ? (
          <View style={{ gap: space.md }}>
            <Flip k={`${step}-${current.id}`}>
              <BigCard card={current} />
              {!current.duplicate ? <StarBurst k={`${step}-${current.id}`} now color={current.rarity === "legendaire" ? "#FFC23D" : "#FF8FB1"} /> : null}
            </Flip>
            {current.duplicate ? (
              <T v="bodyBold" style={{ textAlign: "center", color: color.sunDark }}>
                Déjà dans ton album : +{current.coins} pièces !
              </T>
            ) : null}
            <Button label={step + 1 < fresh.length ? "Carte suivante" : "Ranger dans l'album"} icon={step + 1 < fresh.length ? "arrow-forward" : "checkmark"} onPress={() => (step + 1 < fresh.length ? setStep(step + 1) : setFresh([]))} />
          </View>
        ) : null}
      </BottomSheet>
    </Page>
  );
}
