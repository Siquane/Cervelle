import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "@tanstack/react-query";
import { api, errorMessage } from "../../src/api/client";
import { learnerPath, useRefreshLearner, useRevision } from "../../src/api/hooks";
import type { QuizMode, RevisionDetail } from "../../src/api/types";
import { BottomSheet, MasteryHelp, MasteryTag, RevisionIcon } from "../../src/components/bits";
import { DateField } from "../../src/components/DateField";
import { Mascot } from "../../src/components/mascot/Mascot";
import { BossArt, bossName } from "../../src/components/Boss";
import { SlideIn } from "../../src/components/motion";
import { Button, Card, ErrorBox, Loading, NotionsBar, Page, Segmented, T, TopBar } from "../../src/components/ui";
import { notionsLabel, shortDate, whenLabel } from "../../src/lib/format";
import { useLid } from "../../src/lib/lid";
import { color, font, radius, space } from "../../src/theme/tokens";

/**
 * Une façon de réviser : son icône (une case grise ressemblait à une case à
 * cocher qui ne fait rien), cochée en vert une fois faite. Toute la ligne l'ouvre.
 */
function Step({ done, icon, label, detail, onPress }: { done: boolean; icon: keyof typeof Ionicons.glyphMap; label: string; detail: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}. ${detail}${done ? ". Fait" : ""}`} onPress={onPress} style={{ flexDirection: "row", alignItems: "center", gap: space.md, minHeight: 52 }}>
      <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: done ? color.greenFill : color.brandSoft, alignItems: "center", justifyContent: "center" }}>
        <Ionicons name={done ? "checkmark" : icon} size={22} color={done ? color.white : color.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <T v="bodyBold">{label}</T>
        <T v="small">{detail}</T>
      </View>
      <Ionicons name="chevron-forward" size={22} color={color.muted} />
    </Pressable>
  );
}

/** Le boss de fin de chapitre : il arrive quand chaque notion a été travaillée. */
function BossCard({ r, lid }: { r: RevisionDetail; lid: string }) {
  const boss = r.boss!;
  const name = bossName(r.id);
  return (
    <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md, borderColor: boss.ready && !boss.beaten ? color.brand : color.line, borderWidth: 2 }}>
      <View style={{ opacity: boss.ready ? 1 : 0.35 }}>
        <BossArt revisionId={r.id} size={74} beaten={boss.beaten} />
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <T v="bodyBold">{boss.beaten ? `${name} est battu 🏆` : boss.ready ? `${name} est apparu !` : "Boss de fin de chapitre"}</T>
        <T v="small">
          {boss.beaten
            ? "Tu peux le défier encore pour réviser."
            : boss.ready
              ? `Tu as travaillé chaque notion. ${boss.hearts} cœurs à lui enlever avec tes réponses !`
              : "Il arrive quand tu auras travaillé chaque notion de la leçon."}
        </T>
        {boss.ready ? (
          <Button small tone={boss.beaten ? "white" : "brand"} emoji="⚡" label={boss.beaten ? "Revanche" : "Combattre"} onPress={() => router.push({ pathname: "/boss", params: { lid, revisionId: r.id } })} style={{ alignSelf: "flex-start" }} />
        ) : null}
      </View>
    </Card>
  );
}

function Progression({ r, lid }: { r: RevisionDetail; lid: string }) {
  const [open, setOpen] = useState<string | null>(r.notions[0]?.id ?? null);
  const { asParent } = useLid();
  const [more, setMore] = useState(false);
  // What is left to learn, rather than a mark.
  const toReview = r.notions.flatMap((n): { mastery: string }[] => (n.children.length ? n.children : [n])).filter((n) => n.mastery !== "mastered").length;
  const toReviewLabel = toReview ? `${toReview} notion${toReview > 1 ? "s" : ""} à revoir` : "tout est compris";
  const leaves = r.notions.flatMap((n): { mastery: string }[] => (n.children.length ? n.children : [n]));
  const counts = { mastered: leaves.filter((n) => n.mastery === "mastered").length, review: leaves.filter((n) => n.mastery === "review").length, new: leaves.filter((n) => n.mastery === "new").length };
  const play = (mode: QuizMode) => router.push({ pathname: "/quiz", params: { lid, revisionId: r.id, mode } });
  // « Apprends-le à papa/maman » : 5 questions de la leçon envoyées aux parents (dans Passerelle).
  const teach = useMutation({
    mutationFn: () => api.post(`${learnerPath(lid)}/teach`, { revisionId: r.id }),
    onSuccess: () =>
      Alert.alert("Quiz envoyé ! 🧠", "Tes parents vont recevoir 5 questions sur ta leçon. Quand ils auront répondu, tu verras leurs réponses et tu gagneras des étoiles.", [
        { text: "Voir mes quiz", onPress: () => router.push({ pathname: "/apprends", params: { lid } }) },
        { text: "OK" },
      ]),
    onError: (e) => Alert.alert("Oups, ton quiz n'est pas parti", errorMessage(e)),
  });
  return (
    <>
      <Card style={{ gap: space.sm }}>
        {/* Ce qui est appris, en notions : pas de pourcentage qui ressemble à une note. */}
        <View style={{ gap: space.xs, marginBottom: space.sm }}>
          <T v="bodyBold">{notionsLabel(counts)}</T>
          <NotionsBar counts={counts} height={12} />
        </View>
        {/* Un seul gros bouton : Cervelle choisit les questions (les notions à revoir d'abord). */}
        <Button emoji="⚡" label="Réviser · 5 minutes" onPress={() => play("express")} />
        <Step done={r.steps.sheets} icon="book" label="Lire mes fiches" detail={r.steps.sheets ? "Lues" : `${r.sheets.length} fiches à lire`} onPress={() => router.push({ pathname: "/revision/sheets", params: { lid, id: r.id } })} />
        <Step done={r.steps.quizBest !== null} icon="flash" label="Quiz" detail={r.steps.quizBest !== null ? `Fait · ${toReviewLabel}` : "10 questions rapides"} onPress={() => play("qcm")} />
        <Step done={false} icon="albums" label="Cartes mémoire" detail="Retourne la carte : tu savais ?" onPress={() => play("cartes")} />
        <Step done={r.steps.examBest !== null} icon="school" label="Interro blanche" detail={r.steps.examBest !== null ? `Faite · ${toReviewLabel}` : "15 questions, comme en classe"} onPress={() => play("interro")} />
        {/* Les autres façons de réviser, repliées pour ne pas tout montrer d'un coup. */}
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: more }} onPress={() => setMore(!more)} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, minHeight: 44, marginTop: space.sm }}>
          <T v="bodyBold" style={{ flex: 1, color: color.brand }}>
            Plus de façons de réviser
          </T>
          <Ionicons name={more ? "chevron-up" : "chevron-down"} size={22} color={color.brand} />
        </Pressable>
        {more ? (
          <View style={{ gap: space.sm }}>
            <Button tone="white" small emoji="🧠" label="Carte mentale" onPress={() => router.push({ pathname: "/revision/mindmap", params: { lid, revisionId: r.id } })} />
            <Button tone="white" small emoji="🤝" label="Réviser à deux" onPress={() => router.push({ pathname: "/duo/[id]", params: { id: r.id, lid } })} />
            <Button tone="white" small emoji="🗣" label="Apprends-le à tes parents" loading={teach.isPending} onPress={() => teach.mutate()} />
            <Button tone="white" small emoji="💬" label="Poser une question à Cervelle" onPress={() => router.push({ pathname: "/assistant", params: { lid, revisionId: r.id } })} />
          </View>
        ) : null}
      </Card>

      {r.boss ? <BossCard r={r} lid={lid} /> : null}

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <T v="h2" style={{ flex: 1 }}>
          {asParent ? "Ses connaissances" : "Ce que je sais"}
        </T>
        <MasteryHelp />
      </View>
      {r.notions.map((n) => (
        <Card key={n.id} style={{ gap: space.md }}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: open === n.id }} onPress={() => setOpen(open === n.id ? null : n.id)} style={{ gap: space.sm }}>
            <MasteryTag value={n.mastery} />
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
              <T v="h3" style={{ flex: 1 }}>
                {n.title}
              </T>
              <Ionicons name={open === n.id ? "chevron-up" : "chevron-down"} size={24} color={color.ink} />
            </View>
          </Pressable>
          {open === n.id
            ? n.children.map((c) => (
                <View key={c.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, borderWidth: 2, borderColor: color.line, borderRadius: radius.md, padding: space.md }}>
                  <View style={{ flex: 1, gap: 2 }}>
                    <T v="body">{c.title}</T>
                    {c.fromProgramme ? (
                      <T v="small" style={{ color: color.tealDark }}>
                        Ajouté : au programme, pas dans ton cours
                      </T>
                    ) : null}
                  </View>
                  <MasteryTag value={c.mastery} compact />
                </View>
              ))
            : null}
        </Card>
      ))}
    </>
  );
}

function SheetList({ r, lid }: { r: RevisionDetail; lid: string }) {
  return (
    <>
      {r.summary ? (
        <Card style={{ backgroundColor: color.skySoft, borderColor: color.skySoft }}>
          <T read v="body">{r.summary}</T>
        </Card>
      ) : null}
      {r.sheets.map((s, i) => (
        <Card key={s.notionId} onPress={() => router.push({ pathname: "/revision/sheets", params: { lid, id: r.id, start: String(i) } })} style={{ gap: 4 }}>
          <T v="label">{s.parentTitle}</T>
          <T read v="h3">{s.title}</T>
          <T read v="body" numberOfLines={3} style={{ color: color.muted }}>
            {s.essentiel}
          </T>
        </Card>
      ))}
    </>
  );
}

export default function RevisionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { lid } = useLid();
  const revision = useRevision(lid, id);
  const refresh = useRefreshLearner(lid);
  const [tab, setTab] = useState<"progress" | "sheets">("progress");
  const [menu, setMenu] = useState(false);

  const retry = useMutation({ mutationFn: () => api.post(`${learnerPath(lid)}/revisions/${id}/retry`), onSuccess: () => { revision.refetch(); refresh(); }, onError: (e) => Alert.alert("Oups, la préparation n'a pas redémarré", errorMessage(e)) });
  const remove = useMutation({ mutationFn: () => api.delete(`${learnerPath(lid)}/revisions/${id}`), onSuccess: () => refresh() });
  const setDate = useMutation({ mutationFn: (examDate: string | null) => api.patch(`${learnerPath(lid)}/revisions/${id}`, { examDate }), onSuccess: () => { revision.refetch(); refresh(); }, onError: (e) => Alert.alert("Oups, la date n'est pas enregistrée", errorMessage(e)) });

  const r = revision.data;
  const menuButton = (
    <Pressable accessibilityRole="button" accessibilityLabel="Options" hitSlop={10} onPress={() => setMenu(true)}>
      <Ionicons name="ellipsis-horizontal" size={26} color={color.ink} />
    </Pressable>
  );

  return (
    <Page header={<TopBar right={r ? menuButton : null} />}>
      {revision.isLoading ? <Loading /> : null}
      {revision.error ? <ErrorBox message={errorMessage(revision.error)} onRetry={() => revision.refetch()} /> : null}
      {r?.status === "processing" ? (
        <Card style={{ alignItems: "center", gap: space.md, paddingVertical: space.xxl }}>
          <Mascot size={150} mood="wow" accessories={["lunettes"]} />
          <T v="h3" style={{ textAlign: "center" }}>
            Cervelle lit ton cours…
          </T>
          <T v="body" style={{ textAlign: "center", color: color.muted }}>
            Il découpe les notions, écrit les fiches et prépare les questions. Environ une minute.
          </T>
          <ActivityIndicator size="large" color={color.brand} />
        </Card>
      ) : null}
      {r?.status === "failed" ? (
        <Card style={{ alignItems: "center", gap: space.md }}>
          <Mascot size={120} mood="sad" />
          <T v="h3" style={{ textAlign: "center" }}>
            Oups, ça n'a pas marché
          </T>
          <T v="body" style={{ textAlign: "center" }}>
            {r.error}
          </T>
          <Button label="Réessayer" icon="refresh" loading={retry.isPending} onPress={() => retry.mutate()} />
          <Button tone="white" label="Reprendre les photos" emoji="📷" onPress={() => { remove.mutate(); router.replace({ pathname: "/revision/new", params: { lid } }); }} />
        </Card>
      ) : null}
      {r?.status === "ready" ? (
        <>
          {/* En-tête : icône + matière et infos sur une ligne, titre sur toute la largeur, programme à part. */}
          <View style={{ gap: space.md }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
              <RevisionIcon icon={r.icon} seed={r.id} size={60} />
              <View style={{ flex: 1, gap: 2 }}>
                {r.subject ? (
                  <T v="label" style={{ color: color.brand }}>
                    {r.subject}
                  </T>
                ) : null}
                <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: space.md, rowGap: 2 }}>
                  <Meta icon="calendar-outline" text={r.examDate ? `Interro ${whenLabel(r.examDate)}` : shortDate(r.createdAt)} />
                  <Meta icon="camera-outline" text={`${r.photoCount} ${r.photoCount > 1 ? "pages" : "page"}`} />
                  <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/revision/pages", params: { lid, id: r.id } })} style={{ minHeight: 44, flexDirection: "row", alignItems: "center", gap: 2 }}>
                    <Ionicons name="add-circle" size={18} color={color.sky} />
                    <T v="small" style={{ color: color.sky, fontFamily: font.textBold }}>
                      Ajouter des pages
                    </T>
                  </Pressable>
                </View>
              </View>
            </View>
            <T v="h2">{r.title}</T>
            {r.error ? (
              <View style={{ flexDirection: "row", gap: space.sm, alignItems: "center", backgroundColor: color.sunSoft, borderRadius: radius.md, padding: space.md }}>
                <Ionicons name="alert-circle" size={22} color={color.sunDark} />
                <T v="small" style={{ flex: 1, color: color.ink }}>
                  {r.error}
                </T>
              </View>
            ) : null}
            {r.programme ? (
              <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: "/programme", params: { lid } })} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.tealSoft, borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: space.sm }}>
                <Ionicons name="school" size={20} color={color.teal} />
                <View style={{ flex: 1 }}>
                  <T v="small" style={{ color: color.teal }}>
                    Au programme
                  </T>
                  <T v="bodyBold" style={{ color: color.ink }}>
                    {r.programme.chapter}
                  </T>
                </View>
                <Ionicons name="chevron-forward" size={20} color={color.teal} />
              </Pressable>
            ) : null}
          </View>
          <Segmented options={[{ key: "progress", label: "Progression" }, { key: "sheets", label: "Fiches" }]} value={tab} onChange={setTab} />
          <SlideIn k={tab} direction={tab === "sheets" ? 1 : -1} style={{ gap: space.lg }}>
            {tab === "progress" ? <Progression r={r} lid={lid} /> : <SheetList r={r} lid={lid} />}
          </SlideIn>
        </>
      ) : null}

      <BottomSheet open={menu} onClose={() => setMenu(false)} title="Options">
        <DateField label="Date de l'interro" value={r?.examDate ?? null} onChange={(d) => setDate.mutate(d)} />
        {r?.status === "ready" ? <Button tone="white" emoji="📷" label="Ajouter des pages à la leçon" onPress={() => { setMenu(false); router.push({ pathname: "/revision/pages", params: { lid, id } }); }} /> : null}
        <Button tone="white" emoji="📝" label="Envoyer l'interro corrigée" onPress={() => { setMenu(false); router.push({ pathname: "/exam/new", params: { lid, revisionId: id } }); }} />
        <Button
          tone="danger"
          icon="trash"
          label="Supprimer la leçon"
          loading={remove.isPending}
          onPress={() =>
            Alert.alert("Supprimer la leçon ?", "Les fiches, les questions et les progrès de cette leçon seront effacés.", [
              { text: "Garder", style: "cancel" },
              { text: "Supprimer la leçon", style: "destructive", onPress: () => { setMenu(false); remove.mutate(undefined, { onSuccess: () => router.back(), onError: (e) => Alert.alert("Oups, la leçon n'est pas supprimée", errorMessage(e)) }); } },
            ])
          }
        />
      </BottomSheet>
    </Page>
  );
}

function Meta({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
      <Ionicons name={icon} size={16} color={color.muted} />
      <T v="small">{text}</T>
    </View>
  );
}
