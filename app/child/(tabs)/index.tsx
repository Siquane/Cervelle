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
  const corners: { e: string; label: string; bg: string; run: () => void }[] = [
    { e: "🗺", label: "Carte au trésor", bg: color.skySoft, run: () => go("/carte") },
    { e: "📚", label: "Mon album", bg: color.brandSoft, run: () => go("/album") },
    { e: "🌟", label: "Chemin d'étoiles", bg: color.sunSoft, run: () => go("/etoiles") },
    { e: "🤝", label: "Apprends-le aux parents", bg: color.tealSoft, run: () => go("/apprends") },
    { e: "✏", label: "Dictée", bg: color.violetSoft, run: () => go("/dictee") },
    { e: "✨", label: "Aide aux devoirs", bg: color.greenSoft, run: () => go("/devoirs") },
  ];
  const sheet = (run: () => void) => () => {
    setCorners(false);
    run();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["left", "right"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 150 }}>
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
            <Stat icon="flame" tint={learner.streak ? "#FF7A1A" : color.faint} value={learner.streak} label="Jours d'affilée" />
            <Stat icon="coin" tint={color.sunDark} value={learner.coins} label="Pièces" />
            <Pressable accessibilityRole="button" accessibilityLabel="Chemin d'étoiles" onPress={() => go("/etoiles")}>
              <Stat icon="star" tint="#E0A100" value={stars.data?.stars ?? "…"} label="Étoiles" />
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
            <View style={{ position: "absolute", right: -8, top: -8, width: 40, height: 40, borderRadius: 20, backgroundColor: color.card, alignItems: "center", justifyContent: "center", boxShadow: "0 2px 6px rgba(31,26,61,0.15)" }}>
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
          {/* L'interro qui arrive : un gros bouton pour s'y mettre. */}
          <Cascade index={0}>
            {focus ? (
              <Card style={{ gap: space.md, boxShadow: "0 6px 18px rgba(31,26,61,0.10)" }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
                  <RevisionIcon icon={focus.icon} seed={focus.id} size={56} />
                  <View style={{ flex: 1 }}>
                    <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
                      {focus.examDate ? `INTERRO ${whenLabel(focus.examDate).toUpperCase()}` : "À RÉVISER"}
                    </T>
                    <T v="h3" numberOfLines={2}>
                      {focus.title}
                    </T>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <T v="h3">{focus.progress} %</T>
                    <T v="small">compris</T>
                  </View>
                </View>
                <ProgressBar value={focus.progress} tint={tint.main} track={color.line} height={10} />
                <Button emoji="⚡" label="C'est parti : 5 minutes" onPress={() => go("/quiz", { revisionId: focus.id, mode: "express" })} />
              </Card>
            ) : (
              <Card style={{ alignItems: "center", gap: space.md, boxShadow: "0 6px 18px rgba(31,26,61,0.10)" }}>
                <T v="body" style={{ textAlign: "center" }}>
                  Prends ta leçon en photo : Cervelle prépare des fiches et des quiz en une minute.
                </T>
                <Button label="Ajouter une révision" emoji="📷" onPress={() => go("/revision/new")} />
              </Card>
            )}
          </Cascade>

          {offline ? (
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.skySoft, borderRadius: radius.md, padding: space.md }}>
              <Ionicons name="cloud-offline" size={22} color={color.sky} />
              <T v="small" style={{ flex: 1, color: color.ink }}>
                Pas de réseau : tu revois les fiches et les cartes gardées sur ton téléphone.
              </T>
            </View>
          ) : null}
          {teachUnseen.data ? (
            <Button tone="sky" emoji="🎒" label={teachUnseen.data > 1 ? "Tes parents ont répondu à tes quiz !" : "Un parent a répondu à ton quiz !"} onPress={() => go("/apprends")} />
          ) : null}
          {albumPending.data ? (
            <Button tone="sun" emoji="🃏" label={`${albumPending.data} nouvelle${albumPending.data > 1 ? "s" : ""} carte${albumPending.data > 1 ? "s" : ""} pour ton album ! 🎁`} onPress={() => go("/album")} />
          ) : null}
          {sunday && pride.data && !pride.data.pride.sent ? <Button tone="sun" emoji="🌟" label="C'est dimanche : prépare ton journal de fierté !" onPress={() => go("/fierte")} /> : null}
          {advent.data ? <AdventCard a={advent.data} onPress={() => go("/avent")} /> : null}

          <RoutineCard lid={lid} />

          {/* Le chemin du jour : les missions, l'une après l'autre, jusqu'au coffre. */}
          <Cascade index={1}>
            <View style={{ gap: space.md }}>
              <T v="h2">Ton chemin du jour</T>
              <View style={{ gap: space.md }}>
                <View style={{ position: "absolute", left: 21, top: 24, bottom: 24, borderLeftWidth: 2, borderStyle: "dashed", borderColor: color.line }} />
                {steps.map((mi, i) => {
                  const now = i === nowIndex;
                  const act = now ? missionAction(mi.id) : null;
                  return (
                    <View key={mi.id} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
                      <View style={{ width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", backgroundColor: mi.done ? color.green : now ? color.brandFill : color.card, borderWidth: mi.done || now ? 0 : 2, borderColor: color.line, boxShadow: now ? `0 0 0 6px ${color.brandSoft}` : undefined }}>
                        <Ionicons name={mi.done ? "checkmark" : now ? "play" : "ellipse-outline"} size={mi.done ? 24 : 20} color={mi.done || now ? color.white : color.faint} />
                      </View>
                      <View style={{ flex: 1, borderRadius: radius.lg, borderWidth: now ? 2 : 1, borderColor: now ? color.brand : mi.done ? color.greenSoft : color.line, backgroundColor: mi.done ? color.greenSoft : color.card, padding: space.md, gap: 4 }}>
                        {now ? (
                          <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
                            MAINTENANT
                          </T>
                        ) : null}
                        <T v="bodyBold">{mi.label}</T>
                        {mi.done ? <T v="small">Fait, bravo !</T> : mi.progress ? <T v="small">{mi.progress}</T> : null}
                        {now && mi.progress ? <ProgressBar value={ratio(mi.progress)} tint={tint.main} track={color.line} height={8} /> : null}
                        {act ? <Button small tone="white" icon={act.icon} label={act.label} onPress={act.run} style={{ marginTop: space.sm }} /> : null}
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
            </View>
          </Cascade>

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

          {goals.data?.length ? (
            <Card style={{ gap: space.sm }}>
              <T v="h3">Mes objectifs</T>
              {goals.data.map((g) => (
                <GoalRow key={g.id} g={g} child />
              ))}
            </Card>
          ) : null}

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

          <Cascade index={3}>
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

          <Cascade index={4}>
            <Card onPress={() => go("/exam/new")} style={{ flexDirection: "row", gap: space.md, alignItems: "center", backgroundColor: color.inverse, borderColor: color.inverse }}>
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

      {/* Le bouton photo reste en bas, au-dessus d'un fondu. */}
      <View pointerEvents="box-none" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 120, alignItems: "center", justifyContent: "flex-end", paddingBottom: space.sm }}>
        <Svg pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, bottom: 0 }} width="100%" height={120} preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color.bg} stopOpacity="0" />
              <Stop offset="0.55" stopColor={color.bg} stopOpacity="0.85" />
              <Stop offset="1" stopColor={color.bg} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="120" fill="url(#fade)" />
        </Svg>
        <Pressable accessibilityRole="button" accessibilityLabel="Prends ta leçon en photo" onPress={() => go("/revision/new")} style={{ alignItems: "center", gap: 4 }}>
          <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: color.brandFill, borderBottomWidth: 4, borderColor: color.brandEdge, alignItems: "center", justifyContent: "center", boxShadow: `0 6px 14px ${color.glow}` }}>
            <Ionicons name="add" size={34} color={color.white} />
          </View>
          <T v="small" style={{ color: color.brand, fontFamily: font.textBold }}>
            Prends ta leçon en photo
          </T>
        </Pressable>
      </View>

      <BottomSheet open={allCorners} onClose={() => setCorners(false)} title="Tous mes coins">
        <ScrollView style={{ maxHeight: 520 }} contentContainerStyle={{ gap: space.sm }}>
          <Button tone="white" emoji="📝" label="Mes tâches" onPress={sheet(() => go("/todos"))} />
          <Button tone="white" emoji="🔁" label="Mes habitudes" onPress={sheet(() => go("/habits"))} />
          <Button tone="white" emoji="🎒" label="Mon programme de l'année" onPress={sheet(() => go("/programme"))} />
          <Button tone="white" emoji="🧮" label="Calcul mental" onPress={sheet(() => go("/calcul"))} />
          <Button tone="white" emoji="🌟" label="Mon journal de fierté" onPress={sheet(() => go("/fierte"))} />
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
        <Button tone="white" emoji="💬" label="Poser une question à Cervelle" onPress={() => { setMenu(false); go("/assistant"); }} />
        <Button tone="white" emoji="📖" label="Journal de bord" onPress={() => { setMenu(false); go("/journal"); }} />
        <Button tone="white" emoji="💡" label="Quel élève es-tu ?" onPress={() => { setMenu(false); go("/profil"); }} />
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

/** Le calendrier de l'Avent sur l'accueil (du 20 novembre au 6 janvier). */
function AdventCard({ a, onPress }: { a: Advent; onPress: () => void }) {
  const todayCell = a.today ? a.cells[a.today - 1] : null;
  const missed = a.cells.filter((c) => c.arrived && !c.opened).length;
  const text =
    a.phase === "bientot"
      ? `Il commence dans ${a.daysUntil} jour${a.daysUntil > 1 ? "s" : ""} : une révision par jour ouvre une case.`
      : todayCell && !todayCell.opened
        ? todayCell.openable
          ? "Ta case du jour t'attend ! Touche pour l'ouvrir."
          : "Fais une petite révision pour ouvrir la case du jour."
        : missed && a.keysLeft > 0
          ? "Tu peux rattraper une case oubliée !"
          : missed
            ? `${missed} case${missed > 1 ? "s" : ""} à rattraper : fais deux révisions le même jour.`
            : "Case du jour ouverte. À demain !";
  const ready = !!todayCell?.openable || (missed > 0 && a.keysLeft > 0);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Calendrier de l'Avent. ${text}`}
      onPress={onPress}
      style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: space.md, borderRadius: radius.lg, backgroundColor: "#102A43", borderBottomWidth: 5, borderColor: ready ? "#FFC94D" : "#0A1C2E", padding: space.md, opacity: pressed ? 0.9 : 1 })}
    >
      <View style={{ width: 56, height: 56, borderRadius: radius.md, backgroundColor: ready ? "#FFC94D" : "#B42A2F", alignItems: "center", justifyContent: "center" }}>
        <Ionicons name="gift" size={32} color={ready ? "#1F1A3D" : "#FFFFFF"} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <T style={{ fontFamily: font.title, fontSize: size.lg, color: "#FFFFFF" }}>Calendrier de l'Avent</T>
        <T style={{ fontSize: size.sm, color: "#D9E6F5" }}>{text}</T>
      </View>
      <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
    </Pressable>
  );
}
