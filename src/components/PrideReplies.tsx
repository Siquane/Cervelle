import { useState } from "react";
import { Alert, Pressable, View } from "react-native";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, errorMessage } from "../api/client";
import { learnerPath } from "../api/hooks";
import type { Pride, PrideReply } from "../api/types";
import { PRIDE_EMOJIS, PRIDE_REPLY_MAX, repliesFor, toggleEmoji, type ReplyDraft, type ReplyKind } from "../lib/prideReply";
import { color, radius, space } from "../theme/tokens";
import { Emoji } from "./Emoji";
import { Field } from "./Field";
import { Button, T } from "./ui";

/** La réponse d'un parent, dans une bulle sous la phrase. */
export function PrideReplyBubble({ r, asParent }: { r: PrideReply; asParent?: boolean }) {
  return (
    <View accessible accessibilityLabel={`${r.name} ${asParent ? "a répondu" : "t'a répondu"} : ${[r.emoji, r.text].filter(Boolean).join(" ")}`} style={{ flexDirection: "row", alignItems: "center", gap: space.sm, backgroundColor: color.brandSoft, borderRadius: radius.md, padding: space.sm, marginLeft: space.md }}>
      {r.emoji ? <Emoji e={r.emoji} size={32} /> : null}
      <View style={{ flex: 1 }}>
        <T v="small" style={{ color: color.ink }}>
          {r.name}
        </T>
        {r.text ? <T v="body">{r.text}</T> : null}
      </View>
    </View>
  );
}

/**
 * Sous une phrase, dans l'espace parent : un émoji part dès qu'on le touche, le
 * petit mot est facultatif. Rien n'oblige à répondre à tout. Sous « j'ai
 * appris… », seulement le petit mot. Mêmes règles que dans Passerelle.
 */
export function PrideReplyRow({ lid, pride, kind, day, text }: { lid: string; pride: Pride; kind: ReplyKind; day: string; text: string }) {
  const qc = useQueryClient();
  const { mine, others } = repliesFor(kind === "proud" ? pride.replies : pride.journalReplies, day);
  const saved: ReplyDraft = { emoji: mine?.emoji ?? "", text: mine?.text ?? "" };
  const [draft, setDraft] = useState<string | null>(null);

  const send = useMutation({
    mutationFn: (body: ReplyDraft) => api.put<Pick<Pride, "replies" | "journalReplies">>(`${learnerPath(lid)}/pride/replies/${day}`, { ...body, kind }),
    // L'accueil et cette page gardent la même semaine sous deux clés : les deux sont mises à jour.
    onSuccess: (r) =>
      qc.setQueriesData<{ pride: Pride; stars: number }>({ queryKey: ["pride", lid] }, (old) => (old?.pride.week === pride.week ? { ...old, pride: { ...old.pride, ...r } } : old)),
    onError: (e) => Alert.alert("Oups, ta réponse n'est pas envoyée", errorMessage(e)),
  });
  // L'émoji touché s'allume tout de suite, sans attendre le serveur.
  const shown = send.isPending ? send.variables.emoji : saved.emoji;

  return (
    <View style={{ gap: space.sm }}>
      {others.map((r) => (
        <PrideReplyBubble key={r.id} r={r} asParent />
      ))}
      {kind === "proud" ? (
        <View style={{ flexDirection: "row", gap: 6 }}>
          {PRIDE_EMOJIS.map(({ emoji, label }) => {
            const on = shown === emoji;
            return (
              <Pressable
                key={emoji}
                accessibilityRole="button"
                accessibilityLabel={`${label}, pour « ${text} »`}
                accessibilityState={{ selected: on, disabled: send.isPending }}
                disabled={send.isPending}
                onPress={() => send.mutate(toggleEmoji(saved, emoji))}
                style={{ flex: 1, maxWidth: 64, minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: radius.md, borderWidth: 2, borderColor: on ? color.brand : color.line, backgroundColor: on ? color.brandSoft : color.card }}
              >
                <Emoji e={emoji} size={28} />
              </Pressable>
            );
          })}
        </View>
      ) : null}
      {draft !== null ? (
        <View style={{ gap: space.sm }}>
          <Field label={`Ton mot pour ${pride.name}`} autoFocus multiline maxLength={PRIDE_REPLY_MAX} value={draft} onChangeText={setDraft} placeholder="Bravo, continue comme ça !" />
          <View style={{ flexDirection: "row", gap: space.sm }}>
            <Button small tone="ghost" label="Annuler" onPress={() => setDraft(null)} />
            <Button
              small
              icon={saved.text && !draft.trim() ? "trash" : "send"}
              label={saved.text && !draft.trim() ? "Retirer mon mot" : "Envoyer"}
              style={{ flex: 1 }}
              disabled={draft.trim() === saved.text}
              loading={send.isPending}
              onPress={() => send.mutate({ emoji: saved.emoji, text: draft.trim() }, { onSuccess: () => setDraft(null) })}
            />
          </View>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={saved.text ? `Ton mot : ${saved.text}. Modifier` : `Écrire un petit mot, pour « ${text} »`}
          onPress={() => setDraft(saved.text)}
          style={{ minHeight: 44, justifyContent: "center" }}
        >
          {saved.text ? (
            <T v="body">
              Ton mot : « {saved.text} » <T v="bodyBold" style={{ color: color.brand }}>Modifier</T>
            </T>
          ) : (
            <T v="bodyBold" style={{ color: color.brand }}>
              Écrire un petit mot
            </T>
          )}
        </Pressable>
      )}
      {mine?.seen && draft === null ? <T v="small">{pride.name} a lu ta réponse.</T> : null}
    </View>
  );
}
