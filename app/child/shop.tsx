import { useState } from "react";
import { FitLabel } from "../../src/components/FitLabel";
import { Alert, Pressable, ScrollView, View } from "react-native";
import { router } from "expo-router";
import { useMutation } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { api, errorMessage } from "../../src/api/client";
import { learnerPath, useHome, useRefreshLearner, useShop } from "../../src/api/hooks";
import type { ShopItem, ShopSlot } from "../../src/api/types";
import { BottomSheet, Stat } from "../../src/components/bits";
import { Coin } from "../../src/components/Coin";
import { Mascot } from "../../src/components/mascot/Mascot";
import { Scene } from "../../src/components/mascot/Scene";
import { Button, ErrorBox, Loading, Page, T, TopBar } from "../../src/components/ui";
import { shortDate, untilLabel } from "../../src/lib/format";
import { useLid } from "../../src/lib/lid";
import { color, font, radius, size, space, themed } from "../../src/theme/tokens";

type Rayon = ShopSlot | "series";

const RAYONS: { slot: Rayon; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { slot: "series", label: "Séries", icon: "albums" },
  { slot: "tete", label: "Tête", icon: "happy" },
  { slot: "visage", label: "Visage", icon: "glasses" },
  { slot: "cou", label: "Cou", icon: "ribbon" },
  { slot: "tenue", label: "Tenue", icon: "shirt" },
  { slot: "main", label: "Main", icon: "hand-left" },
  { slot: "couleur", label: "Couleurs", icon: "color-palette" },
  { slot: "decor", label: "Décors", icon: "image" },
];

const KIND_ORDER = { normal: 0, saison: 1, legendaire: 2, badge: 3, chemin: 4, avent: 5, tresor: 6 } as const;

const KIND_TAG: Record<Exclude<ShopItem["kind"], "normal">, { label: string; fg: string; bg: string }> = themed(() => ({
  saison: { label: "De saison", fg: color.sunDark, bg: color.sunSoft },
  legendaire: { label: "Légendaire", fg: color.violet, bg: color.violetSoft },
  badge: { label: "Badge", fg: color.teal, bg: color.tealSoft },
  chemin: { label: "Chemin d'étoiles", fg: color.sky, bg: color.skySoft },
  avent: { label: "Calendrier de l'Avent", fg: color.red, bg: color.redSoft },
  tresor: { label: "Carte au trésor", fg: color.teal, bg: color.tealSoft },
}));

/** What Cervelle wears with `item` tried on (it takes its slot's place). */
function wearWith(equipped: string[], items: ShopItem[], item: ShopItem | null): string[] {
  if (!item) return equipped;
  const slotOf = (id: string) => items.find((i) => i.id === id)?.slot;
  return [...equipped.filter((id) => slotOf(id) !== item.slot), item.id];
}

/** « 12-01 » → the next 1 December (for « Revient le … »). */
function nextDate(md: string): string {
  const now = new Date();
  let y = now.getFullYear();
  const d = `${y}-${md}`;
  if (d < now.toISOString().slice(0, 10)) y += 1;
  return shortDate(`${y}-${md}`);
}

/** Won, not bought (badge, chemin d'étoiles, Avent, carte au trésor). */
const won = (item: ShopItem) => item.kind === "badge" || item.kind === "chemin" || item.kind === "avent" || item.kind === "tresor";

/** For sale, but Cervelle must grow first: the level it asks is higher than the child's. A running gift opens it anyway. */
const waitsForLevel = (item: ShopItem, level: number) => !item.owned && !item.gift && !won(item) && (item.level ?? 1) > level;

/** A small tile of the shelf: Cervelle wearing the item, its name, and its price or state. Touch to try it on. */
function Tile({ item, tried, onTry, tileW, level }: { item: ShopItem; tried: boolean; onTry: () => void; tileW: number; level: number }) {
  const waits = waitsForLevel(item, level);
  const tag = item.kind === "normal" || item.kind === "saison" ? null : KIND_TAG[item.kind];
  let foot: React.ReactNode;
  if (item.equipped) {
    foot = (
      <T v="small" style={{ color: color.teal, fontFamily: font.textBold, fontSize: 13 }}>
        Porté
      </T>
    );
  } else if (item.gift) {
    foot = (
      <View style={{ backgroundColor: color.brandSoft, borderRadius: radius.pill, paddingHorizontal: 6, paddingVertical: 1 }}>
        <T v="small" numberOfLines={1} style={{ color: color.brand, fontFamily: font.textBold, fontSize: 13 }}>
          Offert
        </T>
      </View>
    );
  } else if (item.owned) {
    foot = <T v="small" style={{ fontSize: 13 }}>À toi</T>;
  } else if (tag) {
    foot = (
      <View style={{ backgroundColor: tag.bg, borderRadius: radius.pill, paddingHorizontal: 6, paddingVertical: 1 }}>
        <T v="small" numberOfLines={1} style={{ color: tag.fg, fontFamily: font.textBold, fontSize: 13 }}>
          {item.kind === "legendaire" ? tag.label : item.kind === "badge" ? "Badge" : "À gagner"}
        </T>
      </View>
    );
  } else if (!item.onSale && item.season) {
    foot = <T v="small" style={{ fontSize: 13, textAlign: "center" }}>Le {nextDate(item.season[0])}</T>;
  } else if (waits) {
    foot = (
      <View style={{ backgroundColor: color.skySoft, borderRadius: radius.pill, paddingHorizontal: 6, paddingVertical: 1 }}>
        <T v="small" numberOfLines={1} style={{ color: color.sky, fontFamily: font.textBold, fontSize: 13 }}>
          Niveau {item.level}
        </T>
      </View>
    );
  } else {
    foot = (
      <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
        <Coin size={14} />
        <T v="small" style={{ fontFamily: font.textBold, color: color.ink, fontSize: 13 }}>
          {item.price}
        </T>
      </View>
    );
  }
  const locked = !item.owned && (won(item) || (!item.onSale && !!item.season) || waits);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Essayer : ${item.name}`}
      accessibilityState={{ selected: tried }}
      onPress={onTry}
      style={({ pressed }) => ({ width: tileW || "30%", alignItems: "center", gap: 2, paddingVertical: space.sm, paddingHorizontal: 4, borderRadius: radius.md, backgroundColor: color.card, borderWidth: tried ? 3 : 1, borderColor: tried ? color.brand : color.line, opacity: pressed ? 0.8 : 1 })}
    >
      {item.equipped ? (
        <View style={{ position: "absolute", top: 4, right: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: color.tealFill, alignItems: "center", justifyContent: "center", zIndex: 2 }}>
          <Ionicons name="checkmark" size={14} color={color.white} />
        </View>
      ) : item.gift ? (
        <View style={{ position: "absolute", top: 4, left: 4, flexDirection: "row", alignItems: "center", gap: 2, backgroundColor: color.brandFill, borderRadius: radius.pill, paddingHorizontal: 5, zIndex: 2 }}>
          <Ionicons name="gift" size={10} color={color.white} />
          <T v="small" style={{ color: color.white, fontFamily: font.textBold, fontSize: 13 }}>
            Cadeau
          </T>
        </View>
      ) : locked ? (
        <View style={{ position: "absolute", top: 4, right: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: color.chip, alignItems: "center", justifyContent: "center", zIndex: 2 }}>
          <Ionicons name="lock-closed" size={12} color={color.muted} />
        </View>
      ) : item.kind === "saison" ? (
        <View style={{ position: "absolute", top: 4, left: 4, backgroundColor: color.sunSoft, borderRadius: radius.pill, paddingHorizontal: 5, zIndex: 2 }}>
          <T v="small" style={{ color: color.sunDark, fontFamily: font.textBold, fontSize: 13 }}>
            Saison
          </T>
        </View>
      ) : null}
      {item.slot === "decor" ? (
        <Scene equipped={[item.id]} width={64} height={56} radius={10}>
          <Mascot size={40} />
        </Scene>
      ) : (
        <Mascot size={62} accessories={[item.id]} />
      )}
      <FitLabel text={item.name} base={13} style={{ fontFamily: font.textBold, color: color.ink }} />
      {foot}
    </Pressable>
  );
}

/** Shelves that can be left empty, and what their « Aucun » tile says. Colours have none: pink is Cervelle's own. */
const NONE_LABEL: Partial<Record<Rayon, string>> = {
  tete: "Rien sur la tête",
  visage: "Rien sur le visage",
  cou: "Rien autour du cou",
  tenue: "Pas de tenue",
  main: "Rien dans la main",
  decor: "Pas de décor",
};

/** First tile of a shelf: « Aucun » takes off what Cervelle wears there, in one touch. */
function NoneTile({ label, on, disabled, onPress, tileW, decor }: { label: string; on: boolean; disabled: boolean; onPress: () => void; tileW: number; decor: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Aucun : ${label}`}
      accessibilityState={{ selected: on, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({ width: tileW || "30%", alignItems: "center", gap: 2, paddingVertical: space.sm, paddingHorizontal: 4, borderRadius: radius.md, backgroundColor: color.card, borderWidth: 1, borderColor: color.line, opacity: pressed ? 0.8 : 1 })}
    >
      {on ? (
        <View style={{ position: "absolute", top: 4, right: 4, width: 22, height: 22, borderRadius: 11, backgroundColor: color.tealFill, alignItems: "center", justifyContent: "center", zIndex: 2 }}>
          <Ionicons name="checkmark" size={14} color={color.white} />
        </View>
      ) : null}
      {/* Même hauteur que le dessin des autres cases (décor 56, Cervelle 62 × 214/220), et le rond à la hauteur de sa tête. */}
      <View style={{ height: decor ? 56 : (62 * 214) / 220, paddingBottom: decor ? 0 : 2, alignItems: "center", justifyContent: decor ? "center" : "flex-end" }}>
        <Ionicons name="ban-outline" size={40} color={color.muted} />
      </View>
      <FitLabel text="Aucun" base={13} style={{ fontFamily: font.textBold, color: color.ink }} />
      <T v="small" style={{ fontSize: 13, ...(on ? { color: color.teal, fontFamily: font.textBold } : {}) }}>
        {on ? "Choisi" : "Enlever"}
      </T>
    </Pressable>
  );
}

export default function Shop() {
  const { lid } = useLid();
  const shop = useShop(lid);
  const home = useHome(lid);
  const refresh = useRefreshLearner(lid);
  const [slot, setSlot] = useState<Rayon>("tete");
  const [trying, setTrying] = useState<string | null>(null);
  const [shelfW, setShelfW] = useState(0);
  const cols = shelfW >= 420 ? 4 : 3;
  const tileW = shelfW ? Math.floor((shelfW - space.sm * (cols - 1)) / cols) : 0;
  const [saveOpen, setSaveOpen] = useState(false);
  const [howFor, setHowFor] = useState<ShopItem | null>(null);

  const onError = (e: unknown) => Alert.alert("Pas possible pour l'instant", errorMessage(e));
  const act = useMutation({
    mutationFn: ({ item, action }: { item: ShopItem; action: "buy" | "on" | "off" }) =>
      action === "buy" ? api.post(`${learnerPath(lid)}/shop/${item.id}/buy`) : api.post(`${learnerPath(lid)}/shop/${item.id}/equip`, { on: action === "on" }),
    onSuccess: () => {
      setTrying(null);
      refresh();
    },
    onError,
  });
  const outfit = useMutation({
    mutationFn: ({ n, save }: { n: number; save: boolean }) => (save ? api.put(`${learnerPath(lid)}/shop/outfits/${n}`, {}) : api.post(`${learnerPath(lid)}/shop/outfits/${n}/wear`)),
    onSuccess: () => {
      setSaveOpen(false);
      setTrying(null);
      refresh();
    },
    onError,
  });
  const holidayOutfit = useMutation({
    mutationFn: (on: boolean) => api.put(`${learnerPath(lid)}/holidays/outfit`, { on }),
    onSuccess: refresh,
    onError,
  });

  const data = shop.data;
  // Pendant les vacances, l'accueil habille Cervelle par-dessus sa tenue : l'enfant peut l'enlever.
  const holiday = home.data?.learner.holiday?.current ?? null;
  const holidayOn = holiday?.outfitOn;
  const items = data?.items ?? [];
  const equipped = items.filter((i) => i.equipped && i.id !== "rose").map((i) => i.id);
  const tried = items.find((i) => i.id === trying) ?? null;
  const wearing = wearWith(equipped, items, tried);
  const level = data?.level ?? 1;
  const shelf = items.filter((i) => i.slot === slot).sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.price - b.price);
  // Les séries à collectionner : chaque série avec ses objets, et combien tu en as.
  const series = (data?.series ?? []).map((s) => {
    const list = items.filter((i) => i.series === s.id).sort((a, b) => a.price - b.price);
    return { ...s, items: list, got: list.filter((i) => i.owned && !i.gift).length };
  });
  // En ce moment : un objet de saison en vente, pas encore à soi.
  const seasonal = items.find((i) => i.kind === "saison" && i.onSale && !i.owned) ?? null;
  // Le cadeau du jour : à mettre gratuitement pendant 24 heures.
  const gift = items.find((i) => i.gift) ?? null;
  // What Cervelle wears on this shelf, to take it off with « Aucun ».
  const wornHere = shelf.find((i) => i.equipped) ?? null;
  const noneLabel = NONE_LABEL[slot];
  const takeOff = () => {
    setTrying(null);
    if (wornHere) act.mutate({ item: wornHere, action: "off" });
  };
  const tryItem = (item: ShopItem) => {
    if (slot !== "series") setSlot(item.slot);
    setTrying(item.id);
  };

  // Under the stage: take it off, then buy it, wear it, or learn how to win it.
  let main: React.ReactNode = null;
  if (tried) {
    if (tried.gift) main = <Button icon="gift" label={tried.equipped ? "Déjà porté" : "Le mettre"} disabled={tried.equipped} loading={act.isPending} onPress={() => act.mutate({ item: tried, action: "on" })} style={{ flex: 1.4 }} />;
    else if (tried.owned) main = <Button emoji="👕" label={tried.equipped ? "Déjà porté" : "Garder"} disabled={tried.equipped} loading={act.isPending} onPress={() => act.mutate({ item: tried, action: "on" })} style={{ flex: 1.4 }} />;
    else if (won(tried)) main = <Button icon="lock-closed" label="Comment l'avoir ?" onPress={() => setHowFor(tried)} style={{ flex: 1.4 }} />;
    else if (!tried.onSale && tried.season) main = <Button tone="white" icon="calendar" label={`Le ${nextDate(tried.season[0])}`} disabled style={{ flex: 1.4 }} />;
    else if (waitsForLevel(tried, level)) main = <Button tone="white" icon="lock-closed" label={`Niveau ${tried.level}`} disabled style={{ flex: 1.4 }} />;
    else main = <Button tone="sun" icon="coin" label={`Acheter · ${tried.price}`} disabled={(data?.coins ?? 0) < tried.price} loading={act.isPending} onPress={() => act.mutate({ item: tried, action: "buy" })} style={{ flex: 1.4 }} />;
  }

  return (
    <Page header={<TopBar title="Habiller Cervelle" right={data ? <Stat icon="coin" tint={color.sunDark} value={data.coins} label="Pièces" /> : null} />}>
      {shop.isLoading ? <Loading /> : null}
      {shop.error ? <ErrorBox message={errorMessage(shop.error)} onRetry={() => shop.refetch()} /> : null}
      {data ? (
        <>
          {/* La cabine d'essayage : Cervelle en grand. */}
          <View style={{ borderRadius: 28, overflow: "hidden", backgroundColor: color.skySoft }}>
            <Scene equipped={wearing} width="100%" height={250} radius={28}>
              <View style={{ paddingBottom: space.sm }}>
                <Mascot size={200} accessories={wearing} mood={tried ? "wow" : "happy"} />
              </View>
            </Scene>
            <View style={{ position: "absolute", top: space.md, left: space.md, right: 64, flexDirection: "row" }}>
              <View style={{ flexShrink: 1, flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: color.card, borderRadius: radius.lg, paddingHorizontal: 12, paddingVertical: 6 }}>
                <Ionicons name="sparkles" size={14} color={color.brand} />
                <T v="small" numberOfLines={2} style={{ fontFamily: font.textBold, color: color.ink, flexShrink: 1 }}>
                  {tried ? `Tu essaies : ${tried.name}` : "Touche un objet pour l'essayer"}
                </T>
              </View>
            </View>
            <View style={{ position: "absolute", top: space.md, right: space.md, gap: space.sm }}>
              <Pressable accessibilityRole="button" accessibilityLabel="Mes tenues" onPress={() => setSaveOpen(true)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: color.card, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name="bookmark" size={20} color={color.brand} />
              </Pressable>
              {tried ? (
                <Pressable accessibilityRole="button" accessibilityLabel="Revenir à la tenue portée" onPress={() => setTrying(null)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: color.card, alignItems: "center", justifyContent: "center" }}>
                  <Ionicons name="refresh" size={20} color={color.ink} />
                </Pressable>
              ) : null}
            </View>
          </View>
          {tried ? (
            <View style={{ gap: space.xs }}>
              <View style={{ flexDirection: "row", gap: space.sm }}>
                <Button tone="white" icon="close" label="Enlever" disabled={act.isPending} onPress={() => (tried.equipped && tried.id !== "rose" ? act.mutate({ item: tried, action: "off" }) : setTrying(null))} style={{ flex: 1 }} />
                {main}
              </View>
              {tried.gift ? (
                <View style={{ gap: space.xs }}>
                  <T v="small" style={{ textAlign: "center" }}>
                    Offert jusqu'à {untilLabel(tried.gift.until)}. Pour le garder après : {tried.price} pièces.
                  </T>
                  {data.coins >= tried.price ? <Button small tone="white" icon="coin" label={`Acheter pour le garder · ${tried.price}`} loading={act.isPending} onPress={() => act.mutate({ item: tried, action: "buy" })} /> : null}
                </View>
              ) : null}
              {waitsForLevel(tried, level) ? (
                <T read v="small" style={{ textAlign: "center" }}>
                  Il se débloque au niveau {tried.level} de Cervelle{tried.levelName ? ` (« ${tried.levelName} »)` : ""}. Tu es au niveau {level} : continue à réviser pour y arriver !
                </T>
              ) : !tried.owned && !won(tried) && tried.onSale && data.coins < tried.price ? (
                <T v="small" style={{ textAlign: "center" }}>
                  Encore {tried.price - data.coins} pièces à gagner.
                </T>
              ) : null}
            </View>
          ) : null}

          {holiday && holidayOn !== undefined ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: color.line, backgroundColor: color.card, paddingHorizontal: space.md, paddingVertical: space.sm }}>
              <Mascot size={52} accessories={holiday.outfit ?? []} />
              <View style={{ flex: 1 }}>
                <T v="bodyBold">Tenue de vacances</T>
                <T v="small">{holidayOn ? "Cervelle la porte sur l'accueil." : "Enlevée : Cervelle porte ta tenue."}</T>
              </View>
              <Button small tone="white" label={holidayOn ? "Enlever" : "Remettre"} loading={holidayOutfit.isPending} onPress={() => holidayOutfit.mutate(!holidayOn)} />
            </View>
          ) : null}

          {gift ? (
            <Pressable accessibilityRole="button" accessibilityLabel={`Cadeau du jour : ${gift.name}, offert jusqu'à ${untilLabel(gift.gift!.until)}. Touche pour l'essayer.`} onPress={() => tryItem(gift)} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, borderRadius: radius.lg, backgroundColor: color.brandFill, paddingHorizontal: space.md, paddingVertical: space.sm, opacity: pressed ? 0.9 : 1 })}>
              {gift.slot === "decor" ? (
                <Scene equipped={[gift.id]} width={64} height={52} radius={12}>
                  <Mascot size={36} />
                </Scene>
              ) : (
                <Mascot size={52} accessories={[gift.id]} />
              )}
              <View style={{ flex: 1 }}>
                <T v="small" style={{ color: "rgba(255,255,255,0.85)", fontFamily: font.textBold, fontSize: 13 }}>
                  CADEAU DU JOUR
                </T>
                <T v="bodyBold" style={{ color: color.white }}>
                  {gift.name} : à toi jusqu'à {untilLabel(gift.gift!.until)}
                </T>
              </View>
              <Ionicons name="chevron-forward" size={22} color={color.white} />
            </Pressable>
          ) : seasonal ? (
            <Pressable accessibilityRole="button" accessibilityLabel={`En ce moment : ${seasonal.name}. Touche pour l'essayer.`} onPress={() => tryItem(seasonal)} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, borderRadius: radius.lg, backgroundColor: color.brandFill, paddingHorizontal: space.md, paddingVertical: space.sm, opacity: pressed ? 0.9 : 1 })}>
              <Mascot size={52} accessories={seasonal.slot === "decor" ? [] : [seasonal.id]} />
              <View style={{ flex: 1 }}>
                <T v="small" style={{ color: "rgba(255,255,255,0.85)", fontFamily: font.textBold, fontSize: 13 }}>
                  EN CE MOMENT
                </T>
                <T v="bodyBold" style={{ color: color.white }}>
                  {seasonal.name}, jusqu'au {shortDate(`${new Date().getFullYear() + (seasonal.season![1] < seasonal.season![0] && new Date().getMonth() > 5 ? 1 : 0)}-${seasonal.season![1]}`)}
                </T>
              </View>
              <Ionicons name="chevron-forward" size={22} color={color.white} />
            </Pressable>
          ) : null}

          {/* Les rayons, avec une icône chacun. */}
          <View style={{ backgroundColor: color.card, borderRadius: 24, borderWidth: 1, borderColor: color.line, padding: space.md, gap: space.md }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: space.sm }}>
              {RAYONS.map((r) => {
                const on = slot === r.slot;
                return (
                  <Pressable key={r.slot} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={r.label} onPress={() => setSlot(r.slot)} style={{ minWidth: 62, alignItems: "center", gap: 2, paddingHorizontal: 10, paddingVertical: 8, borderRadius: radius.md, backgroundColor: on ? color.brandFill : color.bg }}>
                    <Ionicons name={r.icon} size={22} color={on ? color.white : color.ink} />
                    <T v="small" style={{ fontFamily: font.textBold, fontSize: 13, color: on ? color.white : color.ink }}>
                      {r.label}
                    </T>
                  </Pressable>
                );
              })}
            </ScrollView>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <T v="bodyBold" style={{ flex: 1 }}>
                {RAYONS.find((r) => r.slot === slot)?.label}
              </T>
              <T v="small">Touche pour essayer</T>
            </View>
            {/* Colonnes de même largeur qui remplissent toute la ligne : 4 sur un grand écran, 3 sinon. */}
            {slot === "series" ? (
              <View onLayout={(e) => setShelfW(e.nativeEvent.layout.width)} style={{ gap: space.md }}>
                <T v="small">Rassemble tous les objets d'une série : à toi de compléter ta collection !</T>
                {series.map((s) => {
                  const done = s.items.length > 0 && s.got === s.items.length;
                  return (
                    <View key={s.id} style={{ gap: space.sm }}>
                      <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                        <T v="bodyBold" style={{ flex: 1 }}>
                          {s.name}
                        </T>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 4, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 3, backgroundColor: done ? color.greenSoft : color.bg }}>
                          {done ? <Ionicons name="checkmark-circle" size={14} color={color.green} /> : null}
                          <T v="small" style={{ fontFamily: font.textBold, color: done ? color.green : color.ink }}>
                            {done ? "Série complète" : `${s.got} sur ${s.items.length}`}
                          </T>
                        </View>
                      </View>
                      <View style={{ height: 6, borderRadius: 3, backgroundColor: color.bg, overflow: "hidden" }}>
                        <View style={{ width: `${s.items.length ? Math.round((s.got / s.items.length) * 100) : 0}%`, height: 6, borderRadius: 3, backgroundColor: done ? color.green : color.brand }} />
                      </View>
                      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
                        {s.items.map((item) => (
                          <Tile key={item.id} item={item} level={level} tileW={tileW} tried={trying === item.id} onTry={() => setTrying(trying === item.id ? null : item.id)} />
                        ))}
                      </View>
                    </View>
                  );
                })}
              </View>
            ) : (
              <View onLayout={(e) => setShelfW(e.nativeEvent.layout.width)} style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
                {noneLabel ? <NoneTile label={noneLabel} on={!wornHere && !tried} disabled={act.isPending} onPress={takeOff} tileW={tileW} decor={slot === "decor"} /> : null}
                {shelf.map((item) => (
                  <Tile key={item.id} item={item} level={level} tileW={tileW} tried={trying === item.id} onTry={() => setTrying(trying === item.id ? null : item.id)} />
                ))}
              </View>
            )}
          </View>
          <T v="small" style={{ textAlign: "center" }}>
            Un objet par endroit. Les plus beaux objets s'ouvrent quand Cervelle grandit : révise pour monter de niveau. Les objets de saison reviennent chaque année ; ceux des badges se gagnent dans « Tes badges ».
          </T>
        </>
      ) : null}

      <BottomSheet open={saveOpen} onClose={() => setSaveOpen(false)} title="Mes tenues">
        <T v="body">Touche une tenue pour la mettre, ou range celle de Cervelle.</T>
        <View style={{ flexDirection: "row", gap: space.sm }}>
          {(data?.outfits ?? []).map((o, i) => (
            <Pressable
              key={i}
              accessibilityRole="button"
              accessibilityLabel={o ? `Mettre la tenue ${i + 1}` : `Tenue ${i + 1}, vide`}
              disabled={!o || outfit.isPending}
              onPress={() => outfit.mutate({ n: i + 1, save: false })}
              style={({ pressed }) => ({ flex: 1, alignItems: "center", gap: 2, paddingVertical: space.sm, borderRadius: radius.md, borderWidth: 2, borderColor: color.line, backgroundColor: color.card, opacity: pressed ? 0.7 : 1 })}
            >
              {o ? <Mascot size={58} accessories={o} /> : <Ionicons name="add-circle-outline" size={40} color={color.faint} style={{ marginVertical: 8 }} />}
              <T v="small" style={{ fontFamily: font.textBold, color: color.ink }}>
                Tenue {i + 1}
              </T>
            </Pressable>
          ))}
        </View>
        <T v="bodyBold">Ranger la tenue de Cervelle :</T>
        <View style={{ flexDirection: "row", gap: space.sm }}>
          {[1, 2, 3].map((n) => (
            <Button key={n} small tone={data?.outfits[n - 1] ? "white" : "brand"} label={`Tenue ${n}`} loading={outfit.isPending && outfit.variables?.n === n && outfit.variables.save} onPress={() => outfit.mutate({ n, save: true })} style={{ flex: 1 }} />
          ))}
        </View>
        <T v="small">Une tenue déjà rangée est remplacée.</T>
      </BottomSheet>
      <BottomSheet open={!!howFor} onClose={() => setHowFor(null)} title={howFor ? `Comment avoir : ${howFor.name}` : ""}>
        {howFor ? (
          <View style={{ gap: space.md }}>
            <View style={{ alignItems: "center" }}>
              <Mascot size={110} accessories={howFor.slot === "decor" ? [] : [howFor.id]} />
            </View>
            <T read v="body">
              {howFor.how ?? (howFor.kind === "badge" ? `Gagne le badge « ${howFor.badge} » dans « Tes badges ».` : "Gagne toutes les étoiles du chemin d'étoiles du mois.")}
            </T>
            <T v="small">Tu peux déjà l'essayer sur Cervelle.</T>
            <Button
              icon={howFor.kind === "badge" ? "ribbon" : howFor.kind === "avent" ? "gift" : howFor.kind === "tresor" ? "map" : "star"}
              label={howFor.kind === "badge" ? "Voir mes badges" : howFor.kind === "avent" ? "Voir le calendrier de l'Avent" : howFor.kind === "tresor" ? "Voir ma carte au trésor" : "Voir le chemin d'étoiles"}
              onPress={() => {
                const target = howFor.kind === "badge" ? "/badges" : howFor.kind === "avent" ? "/avent" : howFor.kind === "tresor" ? "/carte" : "/etoiles";
                setHowFor(null);
                router.push({ pathname: target, params: { lid } });
              }}
            />
            <Button tone="white" label="Fermer" onPress={() => setHowFor(null)} />
          </View>
        ) : null}
      </BottomSheet>
    </Page>
  );
}
