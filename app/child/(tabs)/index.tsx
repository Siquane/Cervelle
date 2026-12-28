import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, View } from "react-native";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { router } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api, errorMessage } from "../../../src/api/client";
import { learnerPath, useHome, useRefreshLearner, useStars, useAdvent, useAlbumPending, usePride, usePrideReply } from "../../../src/api/hooks";
import type { Advent, RevisionCard } from "../../../src/api/types";
import { RevisionIcon, Stat } from "../../../src/components/bits";
import { Alive, Cascade, useBlink } from "../../../src/components/motion";
import { Mascot } from "../../../src/components/mascot/Mascot";
import { Scene } from "../../../src/components/mascot/Scene";
import { RevisionRow } from "../../../src/components/RevisionRow";
import { Button, Card, ErrorBox, Loading, ProgressBar, T } from "../../../src/components/ui";
import { Emoji } from "../../../src/components/Emoji";
import { daysUntil, notionsLabel, untilLabel, whenLabel } from "../../../src/lib/format";
import { flightOpen } from "../../../src/lib/flight";
import { useLid } from "../../../src/lib/lid";
import { flushOutbox, useOffline } from "../../../src/lib/offline";
import { keepOffline } from "../../../src/lib/keepOffline";
import { guardText } from "../../../src/lib/freezes";
import { HolidayNow, HolidaySoon, PostcardCard } from "../../../src/components/HolidayCards";
import { HolidayWelcome } from "../../../src/components/HolidayWelcome";
import { color, font, GUTTER, learnerColorOf, radius, size, space } from "../../../src/theme/tokens";

// L'accueil, en simple (audit UX, sur le modèle de Wilgo) : Cervelle et deux
// compteurs, UNE chose à réviser aujourd'hui avec un seul gros bouton, mes
// dernières leçons, et une seule nouvelle à la fois. Le reste a sa place dans
// les onglets Leçons, Jouer et Moi ; la photo est au centre de la barre.

/** Agrandit la zone de toucher des compteurs (environ 38 px de haut) jusqu'à 44 px ou plus. */
const STAT_SLOP = { top: 6, bottom: 6, left: 2, right: 2 };

type Today = { kind: "exam" | "review" | "lesson"; r: RevisionCard | null; title: string; sub: string; run: () => void };

export default function ChildHome() {
  const { lid, asParent } = useLid();
  const stars = useStars(lid);
  const advent = useAdvent(lid);
  const sunday = new Date().getDay() === 0;
  const pride = usePride(sunday ? lid : "");
  const prideReply = usePrideReply(lid);
  const albumPending = useAlbumPending(lid);
  const teachUnseen = useQuery({ queryKey: ["teachUnseen", lid], enabled: !!lid, queryFn: () => api.get<{ unseen: number }>(`${learnerPath(lid)}/teach`).then((r) => r.unseen) });
  const home = useHome(lid);
  const offline = useOffline((st) => st.offline);
  const [heroSize, setHeroSize] = useState({ w: 0, h: 0 });
  // Back online: send what was done offline, then keep every ready revision on the phone.
  useEffect(() => {
    if (!home.data || offline) return;
    const ids = home.data.revisions.filter((r) => r.status === "ready").map((r) => r.id);
    void flushOutbox((path, body) => api.post(path, body)).then(() => keepOffline(lid, ids));
  }, [home.data, offline, lid]);
  const refresh = useRefreshLearner(lid);
  const insets = useSafeAreaInsets();
  // Cervelle cligne des yeux et saute de joie quand le coffre s'ouvre.
  const blink = useBlink();
  const [joy, setJoy] = useState(0);
  const chest = useMutation({
    mutationFn: () => api.post<{ coins: number }>(`${learnerPath(lid)}/chest`),
    onSuccess: (r) => {
      refresh();
      setJoy((j) => j + 1);
      Alert.alert("Coffre ouvert !", `+${r.coins} pièces. Bravo pour ton travail !`);
    },
    onError: (e) => Alert.alert("Coffre pas encore ouvert", errorMessage(e)),
  });

  if (home.isLoading) return <Loading />;
  if (home.error || !home.data) {
    return (
      <SafeAreaView style={{ flex: 1, padding: GUTTER }}>
        <ErrorBox message={errorMessage(home.error)} onRetry={() => home.refetch()} />
      </SafeAreaView>
    );
  }
  const { learner, missions, revisions, dueReview, gift, postcard } = home.data;
  // Mode vacances : Cervelle en tenue de vacances, petits défis facultatifs.
  const holiday = learner.holiday?.current ?? null;
  const soon = learner.holiday?.soon ?? null;
  const wear = holiday?.wear ?? learner.equipped;
  const tint = learnerColorOf(learner.color);
  const m = learner.mascot;
  const levelPct = m.nextLevelXp ? ((m.xp - m.levelXp) / (m.nextLevelXp - m.levelXp)) * 100 : 100;
  const go = (pathname: string, params: Record<string, string> = {}) => router.push({ pathname: pathname as never, params: { lid, ...params } });

  // UNE chose à réviser aujourd'hui : l'interro qui arrive (3 jours), puis les
  // notions à revoir, puis la leçon la moins sue.
  const ready = revisions.filter((r) => r.status === "ready");
  const nextExams = ready.filter((r) => r.examDate && daysUntil(r.examDate.slice(0, 10)) >= 0).sort((a, b) => a.examDate!.localeCompare(b.examDate!));
  const urgent = nextExams.find((r) => daysUntil(r.examDate!.slice(0, 10)) <= 3);
  const weakest = [...ready].sort((a, b) => a.progress - b.progress)[0];
  const today: Today | null = urgent
    ? { kind: "exam", r: urgent, title: urgent.title, sub: `Interro ${whenLabel(urgent.examDate!)} · ${notionsLabel(urgent.counts)}`, run: () => go("/quiz", { revisionId: urgent.id, mode: "express" }) }
    : dueReview > 0
      ? { kind: "review", r: null, title: `${dueReview} notion${dueReview > 1 ? "s" : ""} à revoir`, sub: "Quelques questions pour ne pas les oublier", run: () => go("/quiz", { mode: "a_revoir" }) }
      : weakest
        ? { kind: "lesson", r: weakest, title: weakest.title, sub: notionsLabel(weakest.counts), run: () => go("/quiz", { revisionId: weakest.id, mode: "express" }) }
        : null;
  // Les petits défis des vacances : sur ce que l'enfant sait déjà.
  const best = [...ready].sort((a, b) => b.progress - a.progress)[0];
  const holidayMission = (id: string) => {
    if (id === "rejouer" && best) go("/quiz", { revisionId: best.id, mode: "qcm" });
    else if (id === "fiche" && best) router.push({ pathname: "/revision/sheets", params: { lid, id: best.id } });
    else if (id === "minuteur") router.navigate({ pathname: "/child/minuteur", params: { lid } });
    else if (id === "journal") go("/journal");
  };
  // La leçon déjà mise en avant en haut n'est pas répétée dans la liste.
  const recent = [...revisions].filter((r) => r.id !== today?.r?.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);

  // Une seule nouvelle à la fois, la plus utile d'abord.
  const news: NewsChip | null = gift
    ? {
        e: "🎁",
        label: gift.wearing ? `Ton cadeau : ${gift.name}, à toi jusqu'à ${untilLabel(gift.until)}` : `Cadeau du jour\u00a0: ${gift.name}\u00a0! Viens l'essayer.`,
        bg: color.adventNight,
        fg: color.white,
        edge: color.adventGold,
        run: () => go("/child/shop"),
      }
    : prideReply.data
    ? { e: "💌", label: `${prideReply.data.name} a répondu à ton journal de fierté`, bg: color.brandSoft, fg: color.ink, edge: color.brand, run: () => go("/fierte", { week: prideReply.data!.week }) }
    : teachUnseen.data
    ? { e: "🗣", label: teachUnseen.data > 1 ? "Tes parents ont répondu à tes quiz\u00a0!" : "Un parent a répondu à ton quiz\u00a0!", bg: color.skySoft, fg: color.ink, edge: color.sky, run: () => go("/apprends") }
    : albumPending.data
      ? { e: "🃏", label: `${albumPending.data} nouvelle${albumPending.data > 1 ? "s" : ""} carte${albumPending.data > 1 ? "s" : ""} pour ton album`, bg: color.sunSoft, fg: color.ink, edge: color.sunEdge, run: () => go("/album") }
      : sunday && pride.data && !pride.data.pride.sent
        ? { e: "🌟", label: "C'est dimanche : ton journal de fierté", bg: color.brandSoft, fg: color.ink, edge: color.brand, run: () => go("/fierte") }
        : advent.data
          ? adventChip(advent.data, () => go("/avent"))
          : null;
  // L'Avent et son cadeau du jour, en bleu nuit : sous « Mes leçons ».
  const adventNews = !!news && news.bg === color.adventNight;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["left", "right"]}>
      {/* Le grand écran « C'est les vacances ! », une fois par période (pas quand un parent regarde). */}
      {!asParent ? (
        <HolidayWelcome
          learnerId={learner.id}
          holiday={holiday}
          onRevise={() => holidayMission(best ? "rejouer" : "minuteur")}
          onPlay={() => router.navigate({ pathname: "/child/jouer", params: { lid } })}
        />
      ) : null}
      <ScrollView contentContainerStyle={{ paddingBottom: space.xxl }}>
        {/* Cervelle et deux compteurs. Touche Cervelle pour l'habiller. */}
        <View
          onLayout={(e) => setHeroSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
          style={{ alignSelf: "stretch", paddingTop: insets.top + space.md, paddingHorizontal: GUTTER, paddingBottom: space.xxl, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: "hidden" }}
        >
          {/* Dégradé dessiné à la taille mesurée du bandeau (en « 100 % », certains Android le dessinaient trop étroit). */}
          <Svg style={{ position: "absolute", top: 0, left: 0 }} width={heroSize.w} height={heroSize.h}>
            <Defs>
              <LinearGradient id="hero" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color.skySoft} />
                <Stop offset="1" stopColor={tint.soft} />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width={heroSize.w} height={heroSize.h} fill="url(#hero)" />
          </Svg>
          {/* Une seule ligne de pastilles : le mot est sous le chiffre (Stat), et chaque pastille peut rétrécir. */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
            {asParent ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Retour à l'espace parent" hitSlop={10} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={28} color={color.ink} />
              </Pressable>
            ) : null}
            <Pressable accessibilityRole="button" accessibilityLabel={`${learner.streak} jours d'affilée : voir mes progrès`} hitSlop={STAT_SLOP} style={{ flexShrink: 1 }} onPress={() => router.navigate({ pathname: "/child/progres", params: { lid } })}>
              <Stat icon="flame" tint={learner.streak ? color.flame : color.faint} value={learner.streak} label="Jours d'affilée" word={learner.streak > 1 ? "jours" : "jour"} />
            </Pressable>
            {learner.freezes ? (
              <Pressable accessibilityRole="button" accessibilityLabel={`${learner.freezes.count} gel${learner.freezes.count > 1 ? "s" : ""} de série : voir mes progrès`} hitSlop={STAT_SLOP} style={{ flexShrink: 1 }} onPress={() => router.navigate({ pathname: "/child/progres", params: { lid } })}>
                <Stat icon="snow" tint={learner.freezes.count ? color.sky : color.faint} value={learner.freezes.count} label="Gels de série" word={learner.freezes.count > 1 ? "gels" : "gel"} />
              </Pressable>
            ) : null}
            <Pressable accessibilityRole="button" accessibilityLabel="Mes étoiles" hitSlop={STAT_SLOP} style={{ flexShrink: 1 }} onPress={() => go("/etoiles")}>
              <Stat icon="star" tint={color.star} value={stars.data?.stars ?? "…"} label="Étoiles" word={(stars.data?.stars ?? 0) > 1 ? "étoiles" : "étoile"} />
            </Pressable>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, marginTop: space.md }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Habiller Cervelle" onPress={() => go("/child/shop")}>
              <Scene equipped={wear} width={124} height={104} radius={24}>
                <Alive jump={joy}>
                  <Mascot size={92} accessories={wear} mood={blink ? "sleep" : learner.streak ? "happy" : "wow"} />
                </Alive>
              </Scene>
            </Pressable>
            <View style={{ flex: 1, gap: 4 }}>
              <T v="h2" numberOfLines={2}>
                Salut {learner.name}{"\u00a0!"}
              </T>
              <T v="bodyBold" style={{ color: tint.dark, fontSize: size.sm }}>
                Niveau {m.level} · {m.name}
              </T>
              <ProgressBar value={levelPct} tint={tint.main} track={color.card} height={8} />
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: GUTTER, gap: space.lg, marginTop: -space.xl }}>
          {guardText(learner.freezes) ? (
            <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md, backgroundColor: color.skySoft, borderColor: color.sky, borderWidth: 2 }}>
              <Ionicons name="snow" size={28} color={color.sky} />
              <T v="bodyBold" style={{ flex: 1, color: color.sky }}>
                {guardText(learner.freezes)}
              </T>
            </Card>
          ) : null}
          {postcard && !holiday ? <PostcardCard postcard={postcard} streak={learner.streak} onWake={today ? today.run : () => go("/revision/new")} /> : null}
          {soon ? <HolidaySoon soon={soon} /> : null}
          {/* 1. À réviser aujourd'hui : une seule chose, un seul gros bouton. Pendant les vacances : de petits défis. */}
          <Cascade index={0}>
            {holiday ? (
              <HolidayNow holiday={holiday} streak={learner.streak} missions={missions} onMission={holidayMission} onChest={() => chest.mutate()} chestLoading={chest.isPending} />
            ) : today ? (
              <Card style={{ gap: space.md, boxShadow: `0 6px 18px ${color.shadow}` }}>
                <T v="small" style={{ color: color.brand, fontFamily: font.textBold, letterSpacing: 0.6 }}>
                  À RÉVISER AUJOURD'HUI
                </T>
                <View style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
                  {today.r ? <RevisionIcon icon={today.r.icon} seed={today.r.id} size={56} /> : <Emoji e="🔁" size={52} />}
                  <View style={{ flex: 1, gap: 2 }}>
                    <T v="h3" numberOfLines={2}>
                      {today.title}
                    </T>
                    <T v="small">{today.sub}</T>
                  </View>
                </View>
                {today.r ? <ProgressBar value={today.r.progress} tint={tint.main} track={color.line} height={8} /> : null}
                <Button emoji="⚡" label="Réviser · 5 minutes" onPress={today.run} />
                {/* Le coffre du jour : il s'ouvre quand les 3 missions de révision sont faites. */}
                <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                  <Emoji e="🎁" size={28} />
                  <T v="small" style={{ flex: 1 }}>
                    {missions.chestOpened
                      ? "Coffre ouvert aujourd'hui. Reviens demain !"
                      : missions.done === missions.total
                        ? `Missions finies : +${missions.chestCoins} pièces !`
                        : `Missions du jour : ${missions.done}/${missions.total}. ${missions.list.find((x) => !x.done)?.label ?? ""}`}
                  </T>
                  {!missions.chestOpened && missions.done === missions.total ? <Button small tone="sun" label="Ouvrir" loading={chest.isPending} onPress={() => chest.mutate()} /> : null}
                </View>
              </Card>
            ) : (
              // Pas encore de leçon : on commence par là.
              <Card style={{ alignItems: "center", gap: space.md, boxShadow: `0 6px 18px ${color.shadow}` }}>
                <Emoji e="📷" size={56} />
                <T v="h3" style={{ textAlign: "center" }}>
                  Prends ta leçon en photo
                </T>
                <T v="body" style={{ textAlign: "center" }}>
                  Cervelle prépare des fiches et des quiz en une minute.
                </T>
                <Button emoji="📷" label="Photographier ma leçon" onPress={() => go("/revision/new")} />
              </Card>
            )}
          </Cascade>

          {/* Tout est fait : le mini-jeu est ouvert, pour souffler. */}
          {!asParent && flightOpen(missions) ? (
            <Chip e="🚀" label={"Tu as tout fait\u00a0! Viens jouer."} bg={color.tealSoft} fg={color.ink} edge={color.teal} run={() => go("/vol")} />
          ) : null}

          {offline ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.skySoft, borderRadius: radius.md, padding: space.md }}>
              <Ionicons name="cloud-offline" size={22} color={color.sky} />
              <T v="small" style={{ flex: 1, color: color.ink }}>
                Pas de réseau : tu revois les fiches et les cartes gardées sur ton téléphone.
              </T>
            </View>
          ) : null}

          {/* 2. Une seule nouvelle à la fois. L'Avent (bleu nuit) va sous les leçons, pour ne pas couper le fil. */}
          {news && !adventNews ? <Chip {...news} /> : null}

          {/* 3. Mes dernières leçons. */}
          {recent.length ? (
            <Cascade index={1}>
              <View style={{ gap: space.sm }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <T v="h2" style={{ flex: 1 }}>
                    Mes leçons
                  </T>
                  <Pressable accessibilityRole="button" hitSlop={10} onPress={() => router.navigate({ pathname: "/child/lecons", params: { lid } })}>
                    <T v="bodyBold" style={{ color: color.brand }}>
                      Toutes ›
                    </T>
                  </Pressable>
                </View>
                {recent.map((r) => (
                  <RevisionRow key={r.id} r={r} lid={lid} />
                ))}
              </View>
            </Cascade>
          ) : null}

          {news && adventNews ? <Chip {...news} /> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type NewsChip = { e: string; label: string; bg: string; fg: string; edge: string; run: () => void };

/** La nouvelle du jour : une grande pastille à toucher. */
function Chip({ e, label, bg, fg, edge, run }: NewsChip) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={run} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.sm, minHeight: 52, borderRadius: radius.lg, backgroundColor: bg, borderWidth: 2, borderColor: edge, paddingHorizontal: space.md, opacity: pressed ? 0.85 : 1 })}>
      <Emoji e={e} size={30} />
      <T v="bodyBold" style={{ color: fg, flex: 1 }}>
        {label}
      </T>
      <Ionicons name="chevron-forward" size={20} color={fg} />
    </Pressable>
  );
}

/** Le calendrier de l'Avent (du 20 novembre au 6 janvier), en pastille. */
function adventChip(a: Advent, run: () => void): NewsChip {
  const todayCell = a.today ? a.cells[a.today - 1] : null;
  const missed = a.cells.filter((c) => c.arrived && !c.opened).length;
  const ready = !!todayCell?.openable || (missed > 0 && a.keysLeft > 0);
  const label =
    a.phase === "bientot"
      ? `L'Avent dans ${a.daysUntil} jour${a.daysUntil > 1 ? "s" : ""}`
      : todayCell && !todayCell.opened
        ? todayCell.openable
          ? "Ta case de l'Avent t'attend\u00a0!"
          : "Avent : révise pour ta case"
        : ready
          ? "Avent : une case à rattraper"
          : "Avent : à demain\u00a0!";
  return { e: "🎁", label, bg: color.adventNight, fg: color.white, edge: ready ? color.adventGold : color.adventEdge, run };
}
