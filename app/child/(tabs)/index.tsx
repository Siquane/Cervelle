import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { router } from "expo-router";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api, errorMessage } from "../../../src/api/client";
import { keys, learnerPath, useAgenda, useHabits, useHome, useQueryClient, useRefreshLearner, useStars, useGoals, useTodos, useAdvent, useAlbumPending, usePride } from "../../../src/api/hooks";
import type { Advent, Reward, Todo } from "../../../src/api/types";
import { Check, Section, celebrate } from "../../../src/components/organize";
import { EVENT_KIND, itemsForDay, styleOf } from "../../../src/lib/agenda";
import { planSessions } from "../../../src/lib/plan";
import { weekdayOf } from "../../../src/lib/dates";
import { todayIso } from "../../../src/lib/format";
import { BottomSheet, RevisionIcon, Stat } from "../../../src/components/bits";
import { GoalRow } from "../../../src/components/GoalCard";
import { RoutineCard } from "../../../src/components/RoutineCard";
import { Alive, Cascade, useBlink } from "../../../src/components/motion";
import { Mascot } from "../../../src/components/mascot/Mascot";
import { Scene } from "../../../src/components/mascot/Scene";
import { RevisionRow } from "../../../src/components/RevisionRow";
import { Button, Card, ErrorBox, Loading, ProgressBar, T } from "../../../src/components/ui";
import { Emoji } from "../../../src/components/Emoji";
import { daysUntil, whenLabel } from "../../../src/lib/format";
import { useLid } from "../../../src/lib/lid";
import { flushOutbox, useOffline } from "../../../src/lib/offline";
import { keepOffline } from "../../../src/lib/keepOffline";
import { useSession } from "../../../src/state/session";
import { color, font, GUTTER, learnerColorOf, radius, size, space } from "../../../src/theme/tokens";

/** Agrandit la zone de toucher des compteurs (environ 38 px de haut) jusqu'à 44 px ou plus. */
const STAT_SLOP = { top: 6, bottom: 6, left: 2, right: 2 };

export default function ChildHome() {
  const { lid, asParent } = useLid();
  const stars = useStars(lid);
  const goals = useGoals(lid);
  const advent = useAdvent(lid);
  // Le dimanche : rappel du journal de fierté tant qu'il n'est pas envoyé.
  const [heroSize, setHeroSize] = useState({ w: 0, h: 0 });
  const sunday = new Date().getDay() === 0;
  const pride = usePride(sunday ? lid : "");
  const albumPending = useAlbumPending(lid);
  const teachUnseen = useQuery({ queryKey: ["teachUnseen", lid], enabled: !!lid, queryFn: () => api.get<{ unseen: number }>(`${learnerPath(lid)}/teach`).then((r) => r.unseen) });
  const home = useHome(lid);
  const offline = useOffline((st) => st.offline);
  // Back online: send what was done offline, then keep every ready revision on the phone.
  useEffect(() => {
    if (!home.data || offline) return;
    const ids = home.data.revisions.filter((r) => r.status === "ready").map((r) => r.id);
    void flushOutbox((path, body) => api.post(path, body)).then(() => keepOffline(lid, ids));
  }, [home.data, offline, lid]);
  const refresh = useRefreshLearner(lid);
  const signOut = useSession((s) => s.signOut);
  const insets = useSafeAreaInsets();
  const [menu, setMenu] = useState(false);
  const [allCorners, setCorners] = useState(false);
  // Cervelle cligne des yeux et saute de joie (coffre ouvert, missions finies).
  const blink = useBlink();
  const [joy, setJoy] = useState(0);
  const agenda = useAgenda(lid);
  const todos = useTodos(lid);
  const habits = useHabits(lid);
  const qc = useQueryClient();
  const afterReward = (r: Reward) => {
    refresh();
    qc.invalidateQueries({ queryKey: keys.todos(lid) });
    qc.invalidateQueries({ queryKey: keys.habits(lid) });
    setJoy((j) => j + 1);
    celebrate(r);
  };
  const tick = useMutation({
    mutationFn: (t: Todo) => api.patch<Reward>(`${learnerPath(lid)}/todos/${t.id}`, { done: !t.done }),
    onSuccess: afterReward,
    onError: (e) => Alert.alert("Oups, ta tâche n'est pas enregistrée", errorMessage(e)),
  });
  const habitTick = useMutation({
    mutationFn: (h: { id: string; on: boolean }) =>
      h.on ? api.delete<Reward>(`${learnerPath(lid)}/habits/${h.id}/check?day=${habits.data?.today ?? todayIso()}`) : api.post<Reward>(`${learnerPath(lid)}/habits/${h.id}/check`, {}),
    onSuccess: (r) => afterReward({ ...r, coins: r.coins ?? 0 }),
    onError: (e) => Alert.alert("Oups, ton habitude n'est pas enregistrée", errorMessage(e)),
  });
  const chest = useMutation({
    mutationFn: () => api.post<{ coins: number }>(`${learnerPath(lid)}/chest`),
    onSuccess: (r) => {
      refresh();
      setJoy((j) => j + 1);
      Alert.alert("Coffre ouvert !", `+${r.coins} pièces. Bravo pour tes missions !`);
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
  const { learner, missions, revisions, dueReview } = home.data;
  const tint = learnerColorOf(learner.color);
  const m = learner.mascot;
  const levelPct = m.nextLevelXp ? ((m.xp - m.levelXp) / (m.nextLevelXp - m.levelXp)) * 100 : 100;
  const ready = revisions.filter((r) => r.status === "ready");
  const nextExams = ready.filter((r) => r.examDate).sort((a, b) => a.examDate!.localeCompare(b.examDate!));
  const featured = (nextExams.length ? nextExams : ready).slice(0, 4);
  // An interro in the next 3 days goes to the top, with a quick quiz.
  const urgentExam = nextExams.find((r) => {
    const d = daysUntil(r.examDate!.slice(0, 10));
    return d >= 0 && d <= 3;
  });
  const today = habits.data?.today ?? todayIso();
  const nowHHMM = new Date().toTimeString().slice(0, 5);
  const todayItems = agenda.data ? itemsForDay([...agenda.data.events, ...planSessions(agenda.data.events, agenda.data.exams, today, learner.level)], agenda.data.exams, today).filter((i) => i.end === null || i.end >= nowHHMM).slice(0, 3) : [];
  const rank = (t: Todo) => (t.urgent && t.important ? 0 : t.important ? 1 : t.urgent ? 2 : 3);
  const openTodos = (todos.data ?? []).filter((t) => !t.done).sort((a, b) => rank(a) - rank(b) || (a.dueDay ?? "9").localeCompare(b.dueDay ?? "9")).slice(0, 4);
  const todayHabits = (habits.data?.habits ?? []).filter((h) => h.days.includes(weekdayOf(today)));

  // L'interro (ou la révision) à travailler en premier.
  const focus = urgentExam ?? nextExams[0] ?? ready[0] ?? null;
  const go = (pathname: string, params: Record<string, string> = {}) => router.push({ pathname: pathname as never, params: { lid, ...params } });
  const missionAction = (id: string): { label: string; icon: keyof typeof Ionicons.glyphMap; run: () => void } | null => {
    switch (id) {
      case "fiche":
        return focus ? { label: "Lire une fiche", icon: "book", run: () => router.push({ pathname: "/revision/[id]", params: { id: focus.id, lid } }) } : null;
      case "quiz":
      case "questions":
        return focus ? { label: id === "quiz" ? "Faire un quiz" : "Répondre aux questions", icon: "flash", run: () => go("/quiz", { revisionId: focus.id, mode: "express" }) } : null;
      case "minuteur":
        return { label: "Lancer le minuteur", icon: "timer", run: () => router.navigate({ pathname: "/child/minuteur", params: { lid } }) };
      case "habitudes":
        return { label: "Cocher mes habitudes", icon: "checkmark-done", run: () => go("/habits") };
      case "tache":
        return { label: "Voir mes tâches", icon: "list", run: () => go("/todos") };
      case "planifier":
        return { label: "Ajouter un devoir", icon: "add", run: () => go("/todos", { add: "1" }) };
      case "journal":
        return { label: "Écrire dans mon journal", icon: "create", run: () => go("/journal") };
      default:
        return null;
    }
  };
  // Le chemin : ce qui est fait, puis « maintenant », puis la suite.
  const steps = [...missions.list.filter((mi) => mi.done), ...missions.list.filter((mi) => !mi.done)];
  const nowIndex = steps.findIndex((mi) => !mi.done);
  const ratio = (p: string | null) => {
    const m = p?.match(/(\d+)\s*\/\s*(\d+)/);
    return m ? (Number(m[1]) / Math.max(1, Number(m[2]))) * 100 : 0;
  };
  // L'interro va dans l'étape « maintenant » quand cette étape est une révision.
  const nowMission = nowIndex >= 0 ? steps[nowIndex].id : null;
  const focusInPath = !!focus && (nowMission === "fiche" || nowMission === "quiz" || nowMission === "questions");
  // Les nouvelles du jour, en pastilles (la plus utile d'abord).
  const news: NewsChip[] = [];
  if (advent.data) news.push(adventChip(advent.data, () => go("/avent")));
  if (teachUnseen.data) news.push({ key: "teach", e: "🎒", label: teachUnseen.data > 1 ? "Tes parents ont répondu !" : "Un parent a répondu !", bg: color.skySoft, fg: color.ink, edge: color.sky, run: () => go("/apprends") });
  if (albumPending.data) news.push({ key: "album", e: "🃏", label: `${albumPending.data} nouvelle${albumPending.data > 1 ? "s" : ""} carte${albumPending.data > 1 ? "s" : ""}`, bg: color.sunSoft, fg: color.ink, edge: color.sunEdge, run: () => go("/album") });
  if (sunday && pride.data && !pride.data.pride.sent) news.push({ key: "pride", e: "🌟", label: "Ton journal de fierté", bg: color.brandSoft, fg: color.ink, edge: color.brand, run: () => go("/fierte") });
  const corners: { e: string; label: string; bg: string; run: () => void }[] = [
    { e: "🗺", label: "Carte au trésor", bg: color.skySoft, run: () => go("/carte") },
    { e: "📚", label: "Mon album", bg: color.brandSoft, run: () => go("/album") },
    { e: "🌟", label: "Chemin d'étoiles", bg: color.sunSoft, run: () => go("/etoiles") },
    { e: "🤝", label: "Apprends aux parents", bg: color.tealSoft, run: () => go("/apprends") },
    { e: "✏", label: "Dictée", bg: color.violetSoft, run: () => go("/dictee") },
    { e: "✨", label: "Aide aux devoirs", bg: color.greenSoft, run: () => go("/devoirs") },
  ];
  const sheet = (run: () => void) => () => {
    setCorners(false);
    run();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["left", "right"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 130 }}>
        {/* Cervelle en grand, dans son décor : touche pour l'habiller. */}
        <View
          onLayout={(e) => setHeroSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
          style={{ alignSelf: "stretch", paddingTop: insets.top + space.md, paddingHorizontal: GUTTER, paddingBottom: space.xxl + space.lg, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: "hidden" }}
        >
          {/* Le dégradé est dessiné à la taille mesurée du bandeau : en « 100 % »,
              certains Android le dessinaient moins large que l'écran. */}
          <Svg style={{ position: "absolute", top: 0, left: 0 }} width={heroSize.w} height={heroSize.h}>
            <Defs>
              <LinearGradient id="hero" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={color.skySoft} />
                <Stop offset="1" stopColor={tint.soft} />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width={heroSize.w} height={heroSize.h} fill="url(#hero)" />
          </Svg>
          <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
            {asParent ? (
              <Pressable accessibilityRole="button" accessibilityLabel="Retour à l'espace parent" hitSlop={10} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={28} color={color.ink} />
              </Pressable>
            ) : null}
            {/* Les trois compteurs s'ouvrent tous, avec une zone de toucher de 44 px ou plus. */}
            <Pressable accessibilityRole="button" accessibilityLabel={`${learner.streak} jours d'affilée : voir mes progrès`} hitSlop={STAT_SLOP} onPress={() => router.navigate({ pathname: "/child/progres", params: { lid } })}>
              <Stat icon="flame" tint={learner.streak ? color.flame : color.faint} value={learner.streak} label="Jours d'affilée" />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`${learner.coins} pièces : habiller Cervelle`} hitSlop={STAT_SLOP} onPress={() => go("/child/shop")}>
              <Stat icon="coin" tint={color.sunDark} value={learner.coins} label="Pièces" />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="Chemin d'étoiles" hitSlop={STAT_SLOP} onPress={() => go("/etoiles")}>
              <Stat icon="star" tint={color.star} value={stars.data?.stars ?? "…"} label="Étoiles" />
            </Pressable>
            <View style={{ flex: 1 }} />
            <Pressable accessibilityRole="button" accessibilityLabel="Menu" hitSlop={8} onPress={() => setMenu(true)} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: color.card, alignItems: "center", justifyContent: "center" }}>
              <Ionicons name="menu" size={24} color={color.ink} />
            </Pressable>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Habiller Cervelle" onPress={() => go("/child/shop")} style={{ alignSelf: "center", marginTop: space.md }}>
            <Scene equipped={learner.equipped} width={200} height={168} radius={28}>
              <Alive jump={joy}>
                <Mascot size={150} accessories={learner.equipped} mood={blink ? "sleep" : learner.streak ? "happy" : "wow"} />
              </Alive>
            </Scene>
            <View style={{ position: "absolute", right: -8, top: -8, width: 40, height: 40, borderRadius: 20, backgroundColor: color.card, alignItems: "center", justifyContent: "center", boxShadow: `0 2px 6px ${color.shadow}` }}>
              <Ionicons name="shirt" size={20} color={color.brand} />
            </View>
          </Pressable>
          <T v="title" style={{ textAlign: "center", marginTop: space.md }}>
            Salut {learner.name} !
          </T>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: space.sm, marginTop: 4 }}>
            <T v="bodyBold" style={{ color: tint.dark, fontSize: size.sm }}>
              Niveau {m.level} · {m.name}
            </T>
            <View style={{ width: 96 }}>
              <ProgressBar value={levelPct} tint={tint.main} track={color.card} height={8} />
            </View>
          </View>
          <T v="body" style={{ textAlign: "center", marginTop: space.xs, color: color.muted }}>
            {focus ? `Aujourd'hui, on révise « ${focus.title} » ensemble ?` : "Prends ta leçon en photo : on révise ensemble !"}
          </T>
        </View>

        <View style={{ paddingHorizontal: GUTTER, gap: space.lg, marginTop: -space.xl }}>
          {/* Le chemin du jour, tout en haut : une seule chose à faire « maintenant ».
              L'interro qui arrive s'affiche dans l'étape en cours quand c'est une révision. */}
          <Cascade index={0}>
            <Card style={{ gap: space.md, boxShadow: `0 6px 18px ${color.shadow}` }}>
              <T v="h2">Ton chemin du jour</T>
              {focus && !focusInPath ? <FocusLine r={focus} onPress={() => go("/quiz", { revisionId: focus.id, mode: "express" })} /> : null}
              <View style={{ gap: space.md }}>
                <View style={{ position: "absolute", left: 21, top: 24, bottom: 24, borderLeftWidth: 2, borderStyle: "dashed", borderColor: color.line }} />
                {steps.map((mi, i) => {
                  const now = i === nowIndex;
                  const act = now ? missionAction(mi.id) : null;
                  const withFocus = now && focusInPath && focus;
                  return (
                    <View key={mi.id} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
                      <View style={{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", backgroundColor: mi.done ? color.greenFill : now ? color.brandFill : color.card, borderWidth: mi.done || now ? 0 : 2, borderColor: color.line, boxShadow: now ? `0 0 0 6px ${color.brandSoft}` : undefined }}>
                        <Ionicons name={mi.done ? "checkmark" : now ? "play" : "ellipse-outline"} size={mi.done ? 24 : 20} color={mi.done || now ? color.white : color.faint} />
                      </View>
                      <View style={{ flex: 1, borderRadius: radius.lg, borderWidth: now ? 2 : 1, borderColor: now ? color.brand : mi.done ? color.greenSoft : color.line, backgroundColor: mi.done ? color.greenSoft : color.card, padding: space.md, gap: 4 }}>
                        {now ? (
                          <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
                            Maintenant
                          </T>
                        ) : null}
                        <T v="bodyBold">{mi.label}</T>
                        {mi.done ? <T v="small">Fait, bravo !</T> : withFocus ? null : mi.progress ? <T v="small">{mi.progress}</T> : null}
                        {withFocus ? (
                          <View style={{ gap: space.sm, marginTop: 2 }}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                              <RevisionIcon icon={focus.icon} seed={focus.id} size={36} />
                              <View style={{ flex: 1 }}>
                                <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
                                  {focus.examDate ? `Interro ${whenLabel(focus.examDate)}` : "À réviser"}
                                </T>
                                <T v="bodyBold" numberOfLines={2}>
                                  {focus.title}
                                </T>
                                <T v="small">{focus.progress} % compris</T>
                              </View>
                            </View>
                            <ProgressBar value={focus.progress} tint={tint.main} track={color.line} height={8} />
                          </View>
                        ) : now && mi.progress ? (
                          <ProgressBar value={ratio(mi.progress)} tint={tint.main} track={color.line} height={8} />
                        ) : null}
                        {act ? <Button small icon={act.icon} label={act.label} onPress={act.run} style={{ marginTop: space.sm }} /> : null}
                      </View>
                    </View>
                  );
                })}
                <View style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
                  <Ring value={missions.total ? missions.done / missions.total : 0} />
                  <View style={{ flex: 1, borderRadius: radius.lg, borderWidth: 1, borderColor: color.line, backgroundColor: color.card, padding: space.md, gap: space.sm }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                      <View style={{ flex: 1 }}>
                        <T v="bodyBold">Le coffre du jour</T>
                        <T v="small">
                          {missions.chestOpened
                            ? "Ouvert ! Reviens demain pour un nouveau chemin."
                            : missions.done === missions.total
                              ? `Il s'ouvre : +${missions.chestCoins} pièces !`
                              : `Encore ${missions.total - missions.done} étape${missions.total - missions.done > 1 ? "s" : ""} et il s'ouvre !`}
                        </T>
                      </View>
                      <View style={{ borderRadius: radius.pill, backgroundColor: color.tealSoft, paddingHorizontal: 10, paddingVertical: 4 }}>
                        <T v="small" style={{ color: color.teal, fontFamily: font.textBold }}>
                          {missions.done}/{missions.total}
                        </T>
                      </View>
                    </View>
                    {!missions.chestOpened && missions.done === missions.total ? <Button small tone="sun" emoji="🎁" label="Ouvrir le coffre" loading={chest.isPending} onPress={() => chest.mutate()} /> : null}
                  </View>
                </View>
              </View>
            </Card>
          </Cascade>

          {/* Pas encore de révision : on propose d'en ajouter une. */}
          {!focus ? (
            <Card style={{ alignItems: "center", gap: space.md }}>
              <T v="body" style={{ textAlign: "center" }}>
                Prends ta leçon en photo : Cervelle prépare des fiches et des quiz en une minute.
              </T>
              <Button tone="white" label="Ajouter une révision" emoji="📷" onPress={() => go("/revision/new")} />
            </Card>
          ) : null}

          {offline ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.skySoft, borderRadius: radius.md, padding: space.md }}>
              <Ionicons name="cloud-offline" size={22} color={color.sky} />
              <T v="small" style={{ flex: 1, color: color.ink }}>
                Pas de réseau : tu revois les fiches et les cartes gardées sur ton téléphone.
              </T>
            </View>
          ) : null}

          {/* Les nouvelles du jour : une seule rangée de pastilles qui défile. */}
          {news.length ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -GUTTER }} contentContainerStyle={{ paddingHorizontal: GUTTER, gap: space.sm }}>
              {news.map(({ key, ...n }) => (
                <Chip key={key} {...n} />
              ))}
            </ScrollView>
          ) : null}

          {dueReview > 0 ? (
            <Pressable accessibilityRole="button" onPress={() => go("/quiz", { mode: "a_revoir" })} style={{ flexDirection: "row", alignItems: "center", gap: space.md, backgroundColor: color.sunSoft, borderRadius: radius.lg, padding: space.md }}>
              <Emoji e="🔁" size={36} />
              <View style={{ flex: 1 }}>
                <T v="bodyBold">
                  {dueReview} notion{dueReview > 1 ? "s" : ""} à revoir
                </T>
                <T v="small" style={{ color: color.sunDark }}>
                  Quelques questions pour ne pas les oublier
                </T>
              </View>
              <Ionicons name="play-circle" size={36} color={color.sunDark} />
            </Pressable>
          ) : null}

          <RoutineCard lid={lid} />

          <Cascade index={1}>
            <Card style={{ gap: space.md }}>
              <Section title="Aujourd'hui" action="Agenda" onAction={() => router.navigate({ pathname: "/child/agenda", params: { lid } })} />
              {todayItems.length === 0 && openTodos.length === 0 ? (
                <T v="small">{agenda.data?.events.length ? "Plus rien de prévu aujourd'hui." : "Ajoute ton emploi du temps dans l'onglet Agenda."}</T>
              ) : null}
              {todayItems.map((i) => {
                const k = i.type === "exam" ? EVENT_KIND.interro : styleOf(i.event);
                return (
                  <View key={i.key} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                    <View style={{ width: 6, alignSelf: "stretch", borderRadius: 3, backgroundColor: k.main }} />
                    <T v="bodyBold" style={{ width: 56, fontVariant: ["tabular-nums"] }}>
                      {i.start ?? "Interro"}
                    </T>
                    <T v="body" numberOfLines={1} style={{ flex: 1 }}>
                      {i.type === "exam" ? i.exam.title : i.event.title}
                    </T>
                  </View>
                );
              })}
              {openTodos.slice(0, 2).map((t) => (
                <View key={t.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
                  <Check on={t.done} label={t.title} onPress={() => tick.mutate(t)} />
                  <T v="body" numberOfLines={2} style={{ flex: 1 }}>
                    {t.title}
                  </T>
                  {t.dueDay ? (
                    <T v="small" style={{ color: color.red, fontFamily: font.textBold }}>
                      Pour {whenLabel(t.dueDay)}
                    </T>
                  ) : null}
                </View>
              ))}
            </Card>
          </Cascade>

          {/* Mes coins : les jeux et les outils, en tuiles. */}
          <Cascade index={2}>
            <View style={{ gap: space.md }}>
              <Section title="Mes coins" action="Tout voir" onAction={() => setCorners(true)} />
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.md }}>
                {corners.map((c) => (
                  <Pressable key={c.label} accessibilityRole="button" accessibilityLabel={c.label} onPress={c.run} style={({ pressed }) => ({ width: "30.5%", flexGrow: 1, minHeight: 104, borderRadius: radius.lg, backgroundColor: c.bg, alignItems: "center", justifyContent: "center", gap: 6, padding: space.sm, opacity: pressed ? 0.85 : 1 })}>
                    <Emoji e={c.e} size={44} />
                    <T v="bodyBold" style={{ textAlign: "center", fontSize: size.sm, lineHeight: 18 }}>
                      {c.label}
                    </T>
                  </Pressable>
                ))}
              </View>
            </View>
          </Cascade>

          {goals.data?.length ? (
            <Card style={{ gap: space.sm }}>
              <T v="h3">Mes objectifs</T>
              {goals.data.map((g) => (
                <GoalRow key={g.id} g={g} child />
              ))}
            </Card>
          ) : null}

          <Cascade index={3}>
            <Card onPress={() => go("/exam/new")} style={{ flexDirection: "row", gap: space.md, alignItems: "center", backgroundColor: color.skyFill, borderColor: color.skyEdge, borderBottomWidth: 5 }}>
              <Emoji e="📖" size={44} />
              <View style={{ flex: 1, gap: 2 }}>
                <T v="bodyBold" style={{ color: color.white, fontFamily: font.title, fontSize: size.lg }}>
                  Interro corrigée ?
                </T>
                <T v="small" style={{ color: "rgba(255,255,255,0.8)" }}>
                  Prends-la en photo : Cervelle t'explique tes erreurs.
                </T>
              </View>
              <Ionicons name="chevron-forward" size={24} color={color.white} />
            </Card>
          </Cascade>
        </View>
      </ScrollView>

      {/* Le bouton photo reste en bas, au-dessus d'un fondu : blanc à contour rose et
          plus petit, pour laisser le seul bouton rose plein au chemin du jour. */}
      <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 100, alignItems: "center", justifyContent: "flex-end", paddingBottom: space.sm }}>
        <Svg pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, bottom: 0 }} width="100%" height={100} preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.55" stopColor={color.bg} stopOpacity="0.85" />
              <Stop offset="1" stopColor={color.bg} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100" fill="url(#fade)" />
        </Svg>
        <Pressable accessibilityRole="button" accessibilityLabel="Prends ta leçon en photo" onPress={() => go("/revision/new")} style={{ alignItems: "center", gap: 4 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: color.card, borderWidth: 2, borderBottomWidth: 4, borderColor: color.brand, alignItems: "center", justifyContent: "center" }}>
            <Ionicons name="camera" size={24} color={color.brand} />
          </View>
          <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
            Prends ta leçon en photo
          </T>
        </Pressable>
      </View>

      <BottomSheet open={allCorners} onClose={() => setCorners(false)} title="Tous mes coins">
        <ScrollView style={{ maxHeight: 520 }} contentContainerStyle={{ gap: space.sm }}>
          <Button tone="white" emoji="💬" label="Poser une question à Cervelle" onPress={sheet(() => go("/assistant"))} />
          <Button tone="white" emoji="📝" label="Mes tâches" onPress={sheet(() => go("/todos"))} />
          <Button tone="white" emoji="🔁" label="Mes habitudes" onPress={sheet(() => go("/habits"))} />
          <Button tone="white" emoji="🎒" label="Mon programme de l'année" onPress={sheet(() => go("/programme"))} />
          <Button tone="white" emoji="🧮" label="Calcul mental" onPress={sheet(() => go("/calcul"))} />
          <Button tone="white" emoji="🌟" label="Mon journal de fierté" onPress={sheet(() => go("/fierte"))} />
          <Button tone="white" emoji="📖" label="Journal de bord" onPress={sheet(() => go("/journal"))} />
          <Button tone="white" emoji="💡" label="Quel élève es-tu ?" onPress={sheet(() => go("/profil"))} />
          {/^(3|troisi)/i.test(learner.grade.trim()) ? <Button tone="white" emoji="🏆" label="Mode Brevet" onPress={sheet(() => go("/brevet"))} /> : null}
          <Button tone="white" emoji="📝" label="Mes interros corrigées" onPress={sheet(() => go("/exam"))} />
          {revisions.length ? (
            <>
              <T v="h3" style={{ marginTop: space.sm }}>
                Toutes mes révisions
              </T>
              {revisions.map((r) => (
                <RevisionRow key={r.id} r={r} lid={lid} />
              ))}
            </>
          ) : null}
        </ScrollView>
      </BottomSheet>

      <BottomSheet open={menu} onClose={() => setMenu(false)} title="Menu">
        <Button tone="white" emoji="👕" label="Habiller Cervelle" onPress={() => { setMenu(false); go("/child/shop"); }} />
        <Button tone="white" icon="settings" label="Réglages" onPress={() => { setMenu(false); router.push("/reglages"); }} />
        {asParent ? null : (
          <Button tone="white" icon="log-out" label="Déconnecter ce téléphone" onPress={async () => { setMenu(false); await signOut(); router.replace("/auth"); }} />
        )}
      </BottomSheet>
    </SafeAreaView>
  );
}

/** L'anneau du coffre : il se remplit avec les missions faites. */
function Ring({ value }: { value: number }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <View style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center", backgroundColor: color.bg }}>
      <Svg width={44} height={44} style={{ position: "absolute" }}>
        <Circle cx={22} cy={22} r={r} stroke={color.line} strokeWidth={5} fill={color.card} />
        <Circle cx={22} cy={22} r={r} stroke={color.teal} strokeWidth={5} fill="none" strokeDasharray={`${c * value} ${c}`} strokeLinecap="round" transform="rotate(-90 22 22)" />
      </Svg>
      <Emoji e="🎁" size={22} />
    </View>
  );
}

type NewsChip = { key: string; e: string; label: string; bg: string; fg: string; edge: string; run: () => void };

/** Une nouvelle du jour : une pastille de 44 px de haut, à toucher. */
function Chip({ e, label, bg, fg, edge, run }: Omit<NewsChip, "key">) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={run} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.sm, minHeight: 44, borderRadius: radius.pill, backgroundColor: bg, borderWidth: 2, borderColor: edge, paddingLeft: space.sm, paddingRight: space.md, opacity: pressed ? 0.85 : 1 })}>
      <Emoji e={e} size={26} />
      <T v="bodyBold" style={{ color: fg, fontSize: size.sm }}>
        {label}
      </T>
    </Pressable>
  );
}

/** L'interro qui arrive, en une ligne, quand l'étape en cours n'est pas une révision. */
function FocusLine({ r, onPress }: { r: { id: string; icon: string; title: string; examDate: string | null; progress: number }; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${r.title} : ${r.progress} % compris. Faire un quiz`} onPress={onPress} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.sm, borderRadius: radius.md, backgroundColor: color.chip, padding: space.sm, opacity: pressed ? 0.85 : 1 })}>
      <RevisionIcon icon={r.icon} seed={r.id} size={36} />
      <View style={{ flex: 1 }}>
        <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
          {r.examDate ? `Interro ${whenLabel(r.examDate)}` : "À réviser"}
        </T>
        <T v="bodyBold" numberOfLines={1}>
          {r.title}
        </T>
      </View>
      <T v="small">{r.progress} % compris</T>
      <Ionicons name="chevron-forward" size={20} color={color.faint} />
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
          ? "Ta case de l'Avent t'attend !"
          : "Avent : révise pour ta case"
        : ready
          ? "Avent : une case à rattraper"
          : "Avent : à demain !";
  return { key: "advent", e: "🎁", label, bg: color.adventNight, fg: color.white, edge: ready ? color.adventGold : color.adventEdge, run };
}
