import { useEffect, useState } from "react";
import { Share, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, errorMessage } from "../src/api/client";
import { learnerPath, usePride, useRefreshLearner } from "../src/api/hooks";
import type { Pride, PrideReply } from "../src/api/types";
import { Field } from "../src/components/Field";
import { Mascot } from "../src/components/mascot/Mascot";
import { StarBurst } from "../src/components/motion";
import { PrideReplyBubble, PrideReplyRow } from "../src/components/PrideReplies";
import { Button, Card, ErrorBox, Loading, Page, T, TopBar } from "../src/components/ui";
import { WEEKDAYS, addDays, mondayOf, weekdayOf } from "../src/lib/dates";
import { de, longDate, todayIso } from "../src/lib/format";
import { useLid } from "../src/lib/lid";
import type { ReplyKind } from "../src/lib/prideReply";
import { API_URL } from "../src/state/session";
import { color, font, radius, space } from "../src/theme/tokens";

// Journal de fierté : chaque dimanche, la page de la semaine (ce que
// l'enfant a appris, ce dont il est fier, ses jours de travail). Il l'envoie
// à ses parents et peut partager le lien (grands-parents…). Les réponses des
// parents s'affichent sous chaque phrase. Un parent, lui, y répond ici (comme
// dans Passerelle) : les mots de l'enfant d'abord, les chiffres après.

function Stat({ value, label, tint }: { value: number; label: string; tint: string }) {
  return (
    <View style={{ flex: 1, alignItems: "center", backgroundColor: color.card, borderRadius: radius.md, borderWidth: 2, borderColor: color.line, padding: space.sm }}>
      <T style={{ fontFamily: font.title, fontSize: 26, color: tint }}>{value}</T>
      <T v="small" style={{ textAlign: "center" }}>
        {label}
      </T>
    </View>
  );
}

export default function PrideScreen() {
  const { lid, asParent } = useLid();
  const qc = useQueryClient();
  const refresh = useRefreshLearner(lid);
  const { week } = useLocalSearchParams<{ week?: string }>();
  const q = usePride(lid, week);
  const [message, setMessage] = useState("");
  const [stars, setStars] = useState(0);
  const p = q.data?.pride;

  useEffect(() => {
    if (p) setMessage(p.message);
  }, [p?.week]);

  // Les réponses affichées sont lues (le serveur ignore un parent qui regarde).
  const unread = [...(p?.replies ?? []), ...(p?.journalReplies ?? [])].some((r) => !r.seen);
  useEffect(() => {
    if (!p || !unread || asParent) return;
    api
      .post<void>(`${learnerPath(lid)}/pride/replies/seen?week=${p.week}`)
      .then(() => qc.invalidateQueries({ queryKey: ["prideReply", lid] }))
      .catch(() => undefined);
  }, [p?.week, unread, asParent]);

  // Un parent ouvre la page envoyée : elle est lue.
  useEffect(() => {
    if (!p?.sent || p.seen || !asParent) return;
    api
      .post<void>(`${learnerPath(lid)}/pride/seen?week=${p.week}`)
      .then(() => qc.setQueriesData<{ pride: Pride; stars: number }>({ queryKey: ["pride", lid] }, (old) => (old?.pride.week === p.week ? { ...old, pride: { ...old.pride, seen: true } } : old)))
      .catch(() => undefined);
  }, [p?.week, p?.sent, p?.seen, asParent]);

  const send = useMutation({
    mutationFn: () => api.post<{ pride: Pride; stars: number }>(`${learnerPath(lid)}/pride${p ? `?week=${p.week}` : ""}`, { message }),
    onSuccess: (r) => {
      qc.setQueryData(["pride", lid, week ?? ""], { pride: r.pride, stars: q.data?.stars ?? 1 });
      if (r.stars) {
        setStars(r.stars);
        refresh();
      }
    },
  });

  const share = async (path: string) => {
    try {
      await Share.share({ message: `${asParent && p ? `Le journal de fierté ${de(p.name)}` : "Mon journal de fierté de la semaine"} : ${API_URL}${path}` });
    } catch {
      // L'enfant a fermé le partage.
    }
  };

  if (q.isLoading) return <Loading />;
  if (!p) {
    return (
      <Page header={<TopBar title="Journal de fierté" />}>
        <ErrorBox message={errorMessage(q.error)} onRetry={() => q.refetch()} />
      </Page>
    );
  }
  const thisWeek = p.week === mondayOf(todayIso());
  const empty = !p.learned.length && !p.proud.length && !p.notions.length && p.activeDays === 0;

  const notionsCard = p.notions.length ? (
    <Card style={{ gap: space.xs }}>
      <T v="h3">{asParent ? `Ce que ${p.name} a appris` : "Ce que j'ai appris"}</T>
      {p.notions.map((n) => (
        <View key={n} style={{ flexDirection: "row", gap: space.sm, alignItems: "center" }}>
          <Ionicons name="checkmark-circle" size={22} color={color.green} />
          <T v="body" style={{ flex: 1 }}>
            {n}
          </T>
        </View>
      ))}
    </Card>
  ) : null;

  /** Les phrases du journal ; dessous, les réponses (enfant) ou de quoi répondre (parent). */
  const phrases = (kind: ReplyKind, list: Pride["proud"], replies: PrideReply[] | undefined) =>
    list.map((x, i) =>
      asParent ? (
        <View key={x.day} style={[{ gap: space.sm }, i > 0 && { borderTopWidth: 2, borderTopColor: color.line, paddingTop: space.md }]}>
          <View>
            <T v="small">{WEEKDAYS[weekdayOf(x.day)]}</T>
            <T v="body">{x.text}</T>
          </View>
          {p.sent ? <PrideReplyRow lid={lid} pride={p} kind={kind} day={x.day} text={x.text} /> : null}
        </View>
      ) : (
        <View key={x.day} style={{ gap: space.xs }}>
          <T v="body">
            {"•"} {x.text}
          </T>
          {(replies ?? []).filter((r) => r.day === x.day).map((r) => (
            <PrideReplyBubble key={r.id} r={r} />
          ))}
        </View>
      ),
    );
  const learnedCard = p.learned.length ? (
    <Card style={{ gap: asParent ? space.md : space.xs }}>
      <T v="h3">Dans {asParent ? "son" : "mon"} journal : « j'ai appris… »</T>
      {phrases("learned", p.learned, p.journalReplies)}
    </Card>
  ) : null;
  const proudCard = p.proud.length ? (
    <Card style={{ gap: asParent ? space.md : space.xs }}>
      <View>
        <T v="h3">{asParent ? "Ses fiertés" : "Ce dont je suis fier"}</T>
        {asParent && p.sent ? <T v="small">Réponds à celles que tu veux.</T> : null}
      </View>
      {phrases("proud", p.proud, p.replies)}
    </Card>
  ) : null;

  return (
    <Page header={<TopBar title="Journal de fierté" />}>
      <View style={{ alignItems: "center", gap: space.xs, backgroundColor: color.brandFill, borderRadius: radius.lg, padding: space.lg }}>
        <Mascot size={80} mood="happy" />
        <T style={{ fontFamily: font.title, fontSize: 22, color: color.white, textAlign: "center" }}>{asParent ? `La semaine ${de(p.name)}` : "Ma semaine dont je suis fier"}</T>
        <T style={{ fontFamily: font.textSemi, color: color.white, textAlign: "center" }}>
          Du {longDate(p.week)} au {longDate(p.to)}
        </T>
      </View>

      {asParent ? (
        <>
          {p.message ? (
            <Card style={{ gap: space.xs, backgroundColor: color.brandSoft, borderColor: color.brand }}>
              <T v="small" style={{ color: color.ink }}>
                Son mot pour toi
              </T>
              <T v="h3">« {p.message} »</T>
            </Card>
          ) : null}
          {!p.sent && !empty ? <T v="body">{p.name} n'a pas encore envoyé sa page. Tu pourras répondre dès qu'elle sera envoyée.</T> : null}
          {proudCard}
          {learnedCard}
        </>
      ) : null}

      <View style={{ flexDirection: "row", gap: space.sm }}>
        {/* Pas de « 0 jour », « 0 notion » ni « 0 minute » : la page montre ce qui est fait. */}
        {p.activeDays ? <Stat value={p.activeDays} label={p.activeDays > 1 ? "jours de travail" : "jour de travail"} tint={color.teal} /> : null}
        {p.notions.length ? <Stat value={p.notions.length} label={p.notions.length > 1 ? "notions apprises" : "notion apprise"} tint={color.brand} /> : null}
        {p.minutes ? <Stat value={p.minutes} label={p.minutes > 1 ? "minutes de révision" : "minute de révision"} tint={color.sky} /> : null}
      </View>

      {empty ? (
        <Card style={{ gap: space.sm }}>
          <T v="body">
            {asParent
              ? `La page ${de(p.name)} est encore vide cette semaine. Elle se remplit avec son journal de bord et ses révisions.`
              : "Ta page est encore vide. Écris dans ton journal de bord ce que tu as appris aujourd'hui, et révise un peu : tout s'ajoutera ici."}
          </T>
          {!asParent ? <Button small tone="white" emoji="📖" label="Ouvrir mon journal de bord" onPress={() => router.push({ pathname: "/journal", params: { lid } })} /> : null}
        </Card>
      ) : null}

      {asParent ? null : (
        <>
          {notionsCard}
          {learnedCard}
          {proudCard}
        </>
      )}
      {asParent ? notionsCard : null}
      {p.badges.length ? (
        <Card style={{ gap: space.xs }}>
          <T v="h3">{asParent ? "Ses" : "Mes"} badges de la semaine</T>
          <T v="body">{p.badges.join(", ")}</T>
        </Card>
      ) : null}

      {asParent || (!thisWeek && !p.sent) ? null : (
        <>
          <Field label="Un mot pour mes parents (si tu veux)" value={message} onChangeText={setMessage} multiline maxLength={400} placeholder="Cette semaine, ma plus grande fierté, c'est…" />
          <Button icon={p.sent ? "refresh" : "send"} label={p.sent ? "Mettre à jour ma page" : "Envoyer à mes parents"} loading={send.isPending} onPress={() => send.mutate()} />
          {p.sent ? (
            <T v="small" style={{ textAlign: "center" }}>
              {p.seen ? "Tes parents ont lu ta page." : "Ta page est envoyée à tes parents."}
            </T>
          ) : null}
          {stars ? (
            <T v="bodyBold" style={{ textAlign: "center", color: color.sunDark }}>
              +{stars} étoile ! ⭐
            </T>
          ) : null}
        </>
      )}
      {p.sharePath ? <Button tone="white" icon="share-social" label={`Partager ${asParent ? "sa" : "ma"} page (grands-parents…)`} onPress={() => share(p.sharePath!)} /> : null}
      <Button
        small
        tone="white"
        icon={thisWeek ? "chevron-back" : "calendar"}
        label={thisWeek ? "Voir la semaine d'avant" : "Revenir à cette semaine"}
        onPress={() => router.replace({ pathname: "/fierte", params: thisWeek ? { lid, week: addDays(p.week, -7) } : { lid } })}
      />
      {send.error ? <ErrorBox message={errorMessage(send.error)} /> : null}
      {stars ? <StarBurst k="sent" now /> : null}
    </Page>
  );
}
