import { useCallback, useEffect, useState } from "react";
import { BackLink } from "../../../src/components/BackLink";
import { Alert, Pressable, ScrollView, TextInput, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "@tanstack/react-query";
import { api, errorMessage } from "../../../src/api/client";
import { keys, learnerPath, useDuels, useFriends, useQueryClient, useRevisions } from "../../../src/api/hooks";
import type { BoardRow, Duel } from "../../../src/api/types";
import { BottomSheet } from "../../../src/components/bits";
import { Mascot } from "../../../src/components/mascot/Mascot";
import { Button, KeyboardSafe, Card, ErrorBox, Loading, ProgressBar, T } from "../../../src/components/ui";
import { duration, de } from "../../../src/lib/format";
import { teamGoal } from "../../../src/lib/team";
import { useLid } from "../../../src/lib/lid";
import { color, font, GUTTER, learnerColorOf, radius, size, space } from "../../../src/theme/tokens";

export default function FriendsTab() {
  const { lid, asParent } = useLid();
  const friends = useFriends(lid);
  const qc = useQueryClient();
  const [code, setCode] = useState("");
  const [picked, setPicked] = useState<BoardRow | null>(null);
  const [duelFor, setDuelFor] = useState<BoardRow | null>(null);
  const duels = useDuels(lid);
  const revisions = useRevisions(lid);
  const startDuel = useMutation({
    mutationFn: ({ friendId, revisionId }: { friendId: string; revisionId: string }) => api.post<{ duel: { id: string } }>(`${learnerPath(lid)}/duels`, { friendId, revisionId }),
    onSuccess: (r) => {
      setDuelFor(null);
      qc.invalidateQueries({ queryKey: keys.duels(lid) });
      // The challenger plays first; the friend sees it in their list.
      router.push({ pathname: "/duel/[id]", params: { id: r.duel.id, lid } });
    },
    onError: (e) => Alert.alert("Oups, le défi n'est pas lancé", errorMessage(e)),
  });
  const refresh = () => qc.invalidateQueries({ queryKey: keys.friends(lid) });

  const add = useMutation({
    mutationFn: () => api.post<{ friendship: { name: string } }>(`${learnerPath(lid)}/friends`, { code }),
    onSuccess: (r) => {
      setCode("");
      refresh();
      Alert.alert("Demande envoyée", `Quand tes parents et ceux ${de(r.friendship.name)} auront dit oui, vous serez amis.`);
    },
    onError: (e) => Alert.alert("Oups, ta demande n'est pas partie", errorMessage(e)),
  });
  const cheer = useMutation({
    mutationFn: (b: { toId: string; kind: string }) => api.post(`${learnerPath(lid)}/cheers`, b),
    onSuccess: () => {
      setPicked(null);
      Alert.alert("Envoyé !", "Ton encouragement est parti.");
    },
    onError: (e) => Alert.alert("Oups, ton encouragement n'est pas parti", errorMessage(e)),
  });
  const challenge = useMutation({
    mutationFn: (toId: string) => api.post(`${learnerPath(lid)}/challenges`, { toId }),
    onSuccess: () => {
      setPicked(null);
      refresh();
      Alert.alert("Défi lancé !", "Qui travaillera le plus cette semaine ? Qui travaille le plus gagne 20 pièces.");
    },
    onError: (e) => Alert.alert("Oups, le défi n'est pas lancé", errorMessage(e)),
  });
  const answer = useMutation({
    mutationFn: (b: { id: string; action: "accept" | "decline" }) => api.post(`${learnerPath(lid)}/challenges/${b.id}/${b.action}`),
    onSuccess: refresh,
    onError: (e) => Alert.alert("Oups, ta réponse n'est pas partie", errorMessage(e)),
  });
  const unfriend = useMutation({
    mutationFn: (id: string) => api.delete(`${learnerPath(lid)}/friends/${id}`),
    onSuccess: () => {
      setPicked(null);
      refresh();
    },
    onError: (e) => Alert.alert("Oups, ton ami est encore dans ta liste", errorMessage(e)),
  });

  // Cheers are marked as read once the child has seen them here.
  const cheersCount = friends.data?.cheers.length ?? 0;
  const [shownCheers, setShownCheers] = useState(friends.data?.cheers ?? []);
  useEffect(() => {
    if (cheersCount) setShownCheers(friends.data!.cheers);
  }, [cheersCount, friends.data]);
  useFocusEffect(
    useCallback(() => {
      if (!cheersCount || asParent) return;
      const id = setTimeout(() => api.post(`${learnerPath(lid)}/cheers/seen`).then(refresh).catch(() => {}), 1500);
      return () => clearTimeout(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [cheersCount, asParent, lid]),
  );

  if (friends.isLoading) return <Loading />;
  if (friends.error || !friends.data) {
    return (
      <SafeAreaView style={{ flex: 1, padding: GUTTER }}>
        <ErrorBox message={errorMessage(friends.error)} onRetry={() => friends.refetch()} />
      </SafeAreaView>
    );
  }
  const f = friends.data;
  const team = teamGoal(f.board);
  const incoming = f.challenges.filter((c) => c.status === "pending" && !c.sentByMe);
  const others = f.challenges.filter((c) => !(c.status === "pending" && !c.sentByMe));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["top", "left", "right"]}>
      <KeyboardSafe>
      <ScrollView contentContainerStyle={{ padding: GUTTER, gap: space.lg, paddingBottom: 40 }}>
        <BackLink />
        <T v="h2">Mes amis</T>

        {shownCheers.length ? (
          <Card style={{ gap: space.sm, backgroundColor: color.brandSoft, borderColor: color.brandSoft }}>
            {shownCheers.slice(0, 4).map((c) => (
              <T key={c.id} v="bodyBold">
                {c.emoji} {c.fromName} : {c.label}
              </T>
            ))}
          </Card>
        ) : null}

        {incoming.map((c) => (
          <Card key={c.id} style={{ gap: space.md, backgroundColor: color.sunSoft, borderColor: color.sun }}>
            <T v="bodyBold">⚔️ {c.other.name} te lance un défi : qui travaillera le plus cette semaine ?</T>
            <View style={{ flexDirection: "row", gap: space.md }}>
              <Button small tone="sun" icon="checkmark" label="J'accepte" onPress={() => answer.mutate({ id: c.id, action: "accept" })} style={{ flex: 1 }} />
              <Button small tone="white" label="Non merci" onPress={() => answer.mutate({ id: c.id, action: "decline" })} style={{ flex: 1 }} />
            </View>
          </Card>
        ))}

        {duels.data?.length ? <DuelsCard duels={duels.data} lid={lid} canPlay={!asParent} /> : null}

        <Card style={{ gap: space.md }}>
          <T v="h3">Ensemble cette semaine</T>
          {/* Un but commun, sans rang ni minutes à côté d'un prénom : chacun aide, personne n'est dernier. */}
          {team.people > 1 ? (
            <>
              <T v="bodyBold" style={{ color: team.reached ? color.green : color.ink }}>
                {duration(team.minutes * 60)} de travail sur {duration(team.goal * 60)}
              </T>
              <ProgressBar value={(team.minutes / team.goal) * 100} tint={team.reached ? color.green : color.sun} />
              <T v="body">{team.reached ? "But atteint\u00a0! Bravo à toute l'équipe." : `Encore ${duration((team.goal - team.minutes) * 60)} à faire tous ensemble. Chaque minute compte\u00a0!`}</T>
            </>
          ) : (
            <T v="body" style={{ color: color.muted }}>
              Ajoute un ami avec son code : vos minutes de travail s'additionnent pour atteindre un but ensemble.
            </T>
          )}
          {team.rows.map((r) => {
            const c = learnerColorOf(r.color);
            return (
              <Pressable key={r.id} accessibilityRole="button" accessibilityLabel={r.me ? `${r.name}, moi` : `${r.name}${r.weekMinutes ? ", a travaillé cette semaine" : ""}. Encourager`} disabled={r.me} onPress={() => setPicked(r)} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, minHeight: 52, borderRadius: radius.md, backgroundColor: r.me ? c.soft : "transparent", paddingHorizontal: r.me ? 8 : 0 }}>
                <View style={{ width: 44, alignItems: "center" }}>
                  <Mascot size={40} accessories={r.equipped} />
                </View>
                <View style={{ flex: 1 }}>
                  <T v="bodyBold" numberOfLines={1}>
                    {r.me ? `${r.name} (moi)` : r.name}
                  </T>
                  <T v="small">
                    Niv. {r.level}
                    {r.sibling ? " · famille" : ""}
                  </T>
                </View>
                {r.weekMinutes ? <Ionicons name="checkmark-circle" size={22} color={color.green} /> : null}
                {r.me ? null : <Ionicons name="heart-outline" size={24} color={color.brand} />}
              </Pressable>
            );
          })}
          {team.people > 1 ? <T v="small">La coche verte : a travaillé cette semaine. Touche un prénom pour l'encourager.</T> : null}
        </Card>

        {others.length ? (
          <Card style={{ gap: space.md }}>
            <T v="h3">Mes défis</T>
            {others.map((c) => {
              const total = Math.max(1, c.myMinutes + c.theirMinutes);
              return (
                <View key={c.id} style={{ gap: 6 }}>
                  <T v="bodyBold">
                    {c.status === "pending"
                      ? `En attente ${de(c.other.name)}`
                      : c.status === "active"
                        ? `Moi contre ${c.other.name}`
                        : c.result === "won"
                          ? `Gagné contre ${c.other.name} ! +${c.prize} pièces`
                          : c.result === "tie"
                            ? `Égalité avec ${c.other.name} : +${c.prize / 2} pièces chacun`
                            : c.result === "lost"
                              ? `${c.other.name} a gagné. Revanche ?`
                              : `Défi avec ${c.other.name} terminé`}
                  </T>
                  {c.status !== "pending" ? (
                    <>
                      <ProgressBar value={(c.myMinutes / total) * 100} tint={color.brand} track={color.skySoft} />
                      <View style={{ flexDirection: "row" }}>
                        <T v="small" style={{ flex: 1 }}>
                          Moi : {duration(c.myMinutes * 60)}
                        </T>
                        <T v="small">
                          {c.other.name} : {duration(c.theirMinutes * 60)}
                        </T>
                      </View>
                    </>
                  ) : null}
                </View>
              );
            })}
          </Card>
        ) : null}

        <Card style={{ gap: space.md }}>
          <T v="h3">Mon code d'ami</T>
          <T style={{ fontFamily: font.title, fontSize: 40, lineHeight: 48, letterSpacing: 6, color: color.brand, textAlign: "center" }} selectable>
            {f.code}
          </T>
          <T v="small" style={{ textAlign: "center" }}>
            Donne ce code à un copain ou une copine. Vos parents devront dire oui tous les deux.
          </T>
          <View style={{ gap: space.sm }}>
            <TextInput
              value={code}
              onChangeText={(v) => setCode(v.toUpperCase().slice(0, 6))}
              placeholder="Code de ton ami"
              placeholderTextColor={color.faint}
              autoCapitalize="characters"
              autoCorrect={false}
              accessibilityLabel="Code de ton ami"
              style={{ minHeight: 52, borderRadius: radius.md, borderWidth: 2, borderColor: color.trackEdge, paddingHorizontal: 16, fontFamily: font.textBlack, fontSize: size.lg, letterSpacing: 3, color: color.ink }}
            />
            <Button icon="person-add" label="Ajouter" disabled={code.length !== 6} loading={add.isPending} onPress={() => add.mutate()} />
          </View>
          {f.pending.map((p) => (
            <View key={p.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
              <Ionicons name="hourglass" size={20} color={color.sunDark} />
              <T v="small" style={{ flex: 1 }}>
                {p.outgoing ? `Demande à ${p.name}` : `${p.name} veut être ton ami`} : en attente des parents
              </T>
            </View>
          ))}
        </Card>
      </ScrollView>
      </KeyboardSafe>

      <BottomSheet open={!!duelFor} onClose={() => setDuelFor(null)} title={`Défi quiz avec ${duelFor?.name ?? ""}`}>
        <T v="body">Choisis une leçon. Vous aurez les mêmes 10 questions. Fini = 10 pièces. Mieux que la dernière fois = 10 de plus !</T>
        <ScrollView style={{ maxHeight: 320 }} contentContainerStyle={{ gap: space.sm }}>
          {(revisions.data ?? [])
            .filter((r) => r.status === "ready")
            .map((r) => (
              <Pressable
                key={r.id}
                accessibilityRole="button"
                disabled={startDuel.isPending}
                onPress={() => duelFor && startDuel.mutate({ friendId: duelFor.id, revisionId: r.id })}
                style={({ pressed }) => ({ minHeight: 52, borderRadius: radius.md, borderWidth: 2, borderColor: color.line, paddingHorizontal: space.md, justifyContent: "center", opacity: pressed ? 0.7 : 1 })}
              >
                <T v="bodyBold" numberOfLines={1}>
                  {r.title}
                </T>
                <T v="small">{r.subject}</T>
              </Pressable>
            ))}
          {revisions.data && !revisions.data.some((r) => r.status === "ready") ? <T v="small">Prends d'abord une leçon en photo : le défi se fait sur ses questions.</T> : null}
        </ScrollView>
      </BottomSheet>

      <BottomSheet open={!!picked} onClose={() => setPicked(null)} title={picked?.name ?? ""}>
        <T v="bodyBold">Envoyer un encouragement</T>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
          {f.cheerKinds.map((k) => (
            <Pressable
              key={k.id}
              accessibilityRole="button"
              onPress={() => picked && cheer.mutate({ toId: picked.id, kind: k.id })}
              style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, minHeight: 46, borderRadius: radius.pill, borderWidth: 2, borderColor: color.line, backgroundColor: color.card }}
            >
              <T v="body">{k.emoji}</T>
              <T v="bodyBold">{k.label}</T>
            </Pressable>
          ))}
        </View>
        {!asParent ? (
          <Button emoji="⚡" label="Défi quiz sur une de mes leçons" onPress={() => { setDuelFor(picked); setPicked(null); }} />
        ) : null}
        <Button tone="sun" emoji="🏆" label="Lancer un défi pour la semaine" loading={challenge.isPending} onPress={() => picked && challenge.mutate(picked.id)} />
        {picked?.friendshipId ? <Button tone="ghost" icon="person-remove" label="Retirer de mes amis" loading={unfriend.isPending} onPress={() => {
          const { friendshipId, name } = picked;
          Alert.alert(`Retirer ${name} de tes amis ?`, "Vous ne verrez plus vos progrès. Pour redevenir amis, il faudra l'accord de vos parents.", [
            { text: "Garder", style: "cancel" },
            { text: "Retirer", style: "destructive", onPress: () => unfriend.mutate(friendshipId!) },
          ]);
        }} /> : null}
      </BottomSheet>
    </SafeAreaView>
  );
}

/** Quiz duels: to play first, then waiting, then finished. */
function DuelsCard({ duels, lid, canPlay }: { duels: Duel[]; lid: string; canPlay: boolean }) {
  const toPlay = duels.filter((d) => d.status === "open" && d.myScore === null);
  const rest = duels.filter((d) => !toPlay.includes(d)).slice(0, 5);
  return (
    <Card style={{ gap: space.md }}>
      <T v="h3">Défis quiz</T>
      {toPlay.map((d) => (
        <View key={d.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.sunSoft, borderRadius: radius.md, padding: space.md }}>
          <Ionicons name="flash" size={24} color={color.sunDark} />
          <View style={{ flex: 1 }}>
            <T v="bodyBold" numberOfLines={2}>
              {d.sentByMe ? `Ton défi « ${d.title} »` : `${d.friend.name} te défie : « ${d.title} »`}
            </T>
            <T v="small">{d.theyPlayed ? `${d.friend.name} a déjà joué` : "10 questions"}</T>
          </View>
          {canPlay ? <Button small tone="sun" label="Jouer" onPress={() => router.push({ pathname: "/duel/[id]", params: { id: d.id, lid } })} /> : null}
        </View>
      ))}
      {rest.map((d) => (
        <View key={d.id} style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
          <T v="body" style={{ width: 28, textAlign: "center" }}>
            {d.result === "progress" ? "📈" : d.result === "finished" ? "🤝" : d.status === "expired" ? "⌛" : "⏳"}
          </T>
          <View style={{ flex: 1 }}>
            <T v="bodyBold" numberOfLines={1}>
              {d.title} · avec {d.friend.name}
            </T>
            <T v="small">
              {d.status === "open"
                ? `Tu as fini · en attente ${de(d.friend.name)}`
                : d.status === "expired"
                  ? "Terminé sans gagnant"
                  : `Fini tous les deux · +10 pièces${d.result === "progress" ? " · +10 pour ton progrès" : ""}`}
            </T>
          </View>
        </View>
      ))}
    </Card>
  );
}
