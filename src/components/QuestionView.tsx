import { MicButton, SpeakButton } from "./VoiceButtons";
import { useEffect, useState, type ReactNode } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Question } from "../api/types";
import { color, font, radius, readSize, size, space } from "../theme/tokens";
import { Button, T } from "./ui";

// One question, whatever its type. `onAnswer` sends what the child chose;
// `locked` once the server has graded it (the choice stays visible).

export type Answer = string | string[];

function Choice({ label, state, onPress, letter, tile }: { label: string; letter?: string; state: "idle" | "picked" | "right" | "wrong"; onPress?: () => void; tile?: boolean }) {
  const bg = { idle: color.card, picked: color.skySoft, right: color.greenSoft, wrong: color.redSoft }[state];
  const border = { idle: color.line, picked: color.sky, right: color.green, wrong: color.red }[state];
  if (tile) {
    // Une grosse tuile (réponses courtes, 2 par ligne).
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: state !== "idle" }} onPress={onPress} disabled={!onPress} style={{ flex: 1, minHeight: 96, borderRadius: 22, borderWidth: 2, borderBottomWidth: 5, borderColor: border, backgroundColor: bg, alignItems: "center", justifyContent: "center", padding: space.md }}>
        <T read v="h3" style={{ textAlign: "center" }}>
          {label}
        </T>
        {state === "right" ? <Ionicons name="checkmark-circle" size={24} color={color.green} style={{ position: "absolute", top: 8, right: 8 }} /> : state === "wrong" ? <Ionicons name="close-circle" size={24} color={color.red} style={{ position: "absolute", top: 8, right: 8 }} /> : null}
      </Pressable>
    );
  }
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: state !== "idle" }} onPress={onPress} disabled={!onPress} style={{ minHeight: 60, borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4, borderColor: border, backgroundColor: bg, flexDirection: "row", alignItems: "center", gap: space.md, paddingHorizontal: space.lg, paddingVertical: space.md }}>
      {letter ? (
        <View style={{ width: 30, height: 30, borderRadius: 8, borderWidth: 2, borderColor: border, alignItems: "center", justifyContent: "center" }}>
          <T v="bodyBold">{letter}</T>
        </View>
      ) : null}
      <T read v="bodyBold" style={{ flex: 1 }}>
        {label}
      </T>
      {state === "right" ? <Ionicons name="checkmark-circle" size={26} color={color.green} /> : state === "wrong" ? <Ionicons name="close-circle" size={26} color={color.red} /> : null}
    </Pressable>
  );
}

/** In a quiz: the question sits on a card (notion, number), and `back` replaces it once answered (the card turns over). */
export type CardFrame = { index: number; total: number; back?: ReactNode };

export function QuestionView({ q, onAnswer, locked, verdict, mode, frame }: { q: Question; onAnswer: (a: Answer) => void; locked: boolean; verdict: { correct: boolean } | null; mode: string; frame?: CardFrame }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [order, setOrder] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setPicked(null);
    setText("");
    setOrder([]);
    setFlipped(false);
  }, [q.id]);

  const stateOf = (value: string): "idle" | "picked" | "right" | "wrong" => {
    if (picked !== value) return "idle";
    if (!verdict) return "picked";
    return verdict.correct ? "right" : "wrong";
  };

  const pick = (value: string) => {
    if (locked) return;
    setPicked(value);
    onAnswer(value);
  };

  // Cards (and short answers in card mode): flip, then say if you knew it.
  if (q.type === "carte" || (mode === "cartes" && (q.type === "courte" || q.type === "trous"))) {
    const back = q.back ?? null;
    return (
      <View style={{ gap: space.lg }}>
        <Pressable accessibilityRole="button" accessibilityLabel={flipped ? "Réponse" : "Retourner la fiche"} onPress={() => setFlipped(true)} style={{ minHeight: 220, borderRadius: radius.lg, backgroundColor: flipped ? color.tealSoft : color.card, borderWidth: 2, borderBottomWidth: 6, borderColor: flipped ? color.teal : color.line, alignItems: "center", justifyContent: "center", padding: space.xl, gap: space.md }}>
          <T v="label">{flipped ? "Réponse" : "Question"}</T>
          <T read v="h3" style={{ textAlign: "center" }}>
            {flipped ? back ?? "Dis la réponse à voix haute, puis vérifie avec la correction." : q.prompt}
          </T>
          {!flipped ? <T v="small">Touche pour retourner</T> : null}
        </Pressable>
        <View style={{ alignItems: "center" }}>
          <SpeakButton id={`c-${q.id}-${flipped ? "b" : "f"}`} text={flipped ? back ?? "" : q.prompt} />
        </View>
        {flipped && !locked ? (
          <View style={{ flexDirection: "row", gap: space.md }}>
            <Button tone="sun" icon="refresh" label="À revoir" onPress={() => pick("pas_su")} style={{ flex: 1 }} />
            <Button tone="teal" icon="checkmark" label="Je savais" onPress={() => pick("su")} style={{ flex: 1 }} />
          </View>
        ) : null}
      </View>
    );
  }

  switch (q.type) {
    case "qcm":
      return (
        <View style={{ gap: space.md }}>
          <Prompt q={q} frame={frame} extra={q.choices!.map((c, i) => `${"ABCDE"[i]} : ${c}`)} />
          {frame && q.choices!.length === 4 && q.choices!.every((c) => c.length <= 18) ? (
            [0, 2].map((row) => (
              <View key={row} style={{ flexDirection: "row", gap: space.md }}>
                {[row, row + 1].map((i) => (
                  <Choice key={i} tile label={q.choices![i]} state={stateOf(String(i))} onPress={locked ? undefined : () => pick(String(i))} />
                ))}
              </View>
            ))
          ) : (
            q.choices!.map((c, i) => <Choice key={i} letter={"ABCDE"[i]} label={c} state={stateOf(String(i))} onPress={locked ? undefined : () => pick(String(i))} />)
          )}
        </View>
      );
    case "vrai_faux":
      return (
        <View style={{ gap: space.md }}>
          <Prompt q={q} frame={frame} extra={["Vrai ou faux ?"]} />
          <View style={{ flexDirection: "row", gap: space.md }}>
            <View style={{ flex: 1 }}>
              <Choice label="Vrai" state={stateOf("vrai")} onPress={locked ? undefined : () => pick("vrai")} />
            </View>
            <View style={{ flex: 1 }}>
              <Choice label="Faux" state={stateOf("faux")} onPress={locked ? undefined : () => pick("faux")} />
            </View>
          </View>
        </View>
      );
    case "ordre": {
      const remaining = q.items!.filter((it) => !order.includes(it));
      return (
        <View style={{ gap: space.md }}>
          <Prompt q={q} frame={frame} extra={q.items!} />
          <T v="small">Touche les éléments dans le bon ordre.</T>
          <View style={{ gap: space.sm, minHeight: 40 }}>
            {order.map((it, i) => (
              <Pressable key={it} disabled={locked} onPress={() => setOrder(order.filter((x) => x !== it))} accessibilityRole="button" accessibilityLabel={`${i + 1}. ${it}, toucher pour retirer`} style={{ flexDirection: "row", gap: space.sm, alignItems: "center", backgroundColor: color.skySoft, borderRadius: radius.md, padding: space.md }}>
                <T v="bodyBold" style={{ color: color.skyDark, width: 22 }}>
                  {i + 1}.
                </T>
                <T read v="bodyBold" style={{ flex: 1 }}>
                  {it}
                </T>
              </Pressable>
            ))}
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.sm }}>
            {remaining.map((it) => (
              <Pressable key={it} disabled={locked} onPress={() => setOrder([...order, it])} accessibilityRole="button" style={{ borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4, borderColor: color.line, backgroundColor: color.card, paddingHorizontal: space.lg, paddingVertical: space.md }}>
                <T read v="bodyBold">{it}</T>
              </Pressable>
            ))}
          </View>
          {!locked ? <Button label="Valider" icon="checkmark" disabled={remaining.length > 0} onPress={() => onAnswer(order)} /> : null}
        </View>
      );
    }
    default: {
      // courte / trous: type the answer, or say it (🎤).
      return (
        <View style={{ gap: space.md }}>
          <Prompt q={q} frame={frame} />
          <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
          <TextInput
            value={text}
            onChangeText={setText}
            editable={!locked}
            placeholder="Ta réponse"
            placeholderTextColor={color.faint}
            accessibilityLabel="Ta réponse"
            autoCorrect={false}
            returnKeyType="done"
            onSubmitEditing={() => text.trim() && !locked && onAnswer(text.trim())}
            style={{ flex: 1, minHeight: 56, borderRadius: radius.md, borderWidth: 2, borderColor: verdict ? (verdict.correct ? color.green : color.red) : color.line, backgroundColor: color.card, paddingHorizontal: 16, fontFamily: font.readBold, fontSize: readSize(size.lg), color: color.ink }}
          />
          <MicButton onText={setText} disabled={locked} />
          </View>
          {!locked ? <Button label="Valider" icon="checkmark" disabled={!text.trim()} onPress={() => onAnswer(text.trim())} /> : null}
        </View>
      );
    }
  }
}

/** The question, with a 🔊 button that reads it (and the choices) aloud. */
function Prompt({ q, extra = [], frame }: { q: Question; extra?: string[]; frame?: CardFrame }) {
  const said = q.type === "trous" ? q.prompt.replace(/_{3,}/g, " … ") : q.prompt;
  if (frame) {
    // La question sur une carte (deux cartes dessous pour faire un paquet) ; une fois répondue, elle se retourne.
    return (
      <View style={{ marginBottom: space.md }}>
        <View style={{ position: "absolute", left: 22, right: 22, top: 14, bottom: -14, borderRadius: 28, borderWidth: 2, borderColor: color.line, backgroundColor: color.card, opacity: 0.6 }} />
        <View style={{ position: "absolute", left: 11, right: 11, top: 7, bottom: -7, borderRadius: 28, borderWidth: 2, borderColor: color.line, backgroundColor: color.card }} />
        {frame.back ?? (
          <View style={{ minHeight: 210, borderRadius: 28, borderWidth: 2, borderBottomWidth: 6, borderColor: color.line, backgroundColor: color.card, padding: space.lg, gap: space.md }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1, backgroundColor: color.brandSoft, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 4 }}>
                <Ionicons name="pricetag" size={14} color={color.brand} />
                <T v="small" numberOfLines={1} style={{ color: color.brand, fontFamily: font.textBold, flexShrink: 1 }}>
                  {q.notionTitle}
                </T>
              </View>
              <View style={{ flex: 1 }} />
              <SpeakButton id={`q-${q.id}`} text={[said, ...extra].join(". ")} />
            </View>
            {q.type === "trous" ? <BlankPrompt prompt={q.prompt} big /> : <T read v="title">{q.prompt}</T>}
            <View style={{ flex: 1 }} />
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Ionicons name="layers" size={14} color={color.muted} />
              <T v="small">
                Carte {frame.index} sur {frame.total}
              </T>
            </View>
          </View>
        )}
      </View>
    );
  }
  return (
    <View style={{ flexDirection: "row", alignItems: "flex-start", gap: space.sm }}>
      <View style={{ flex: 1 }}>{q.type === "trous" ? <BlankPrompt prompt={q.prompt} /> : <T read v="h3">{q.prompt}</T>}</View>
      <SpeakButton id={`q-${q.id}`} text={[said, ...extra].join(". ")} />
    </View>
  );
}

function BlankPrompt({ prompt, big }: { prompt: string; big?: boolean }) {
  const [before, after] = splitBlank(prompt);
  return (
    <T read v={big ? "title" : "h3"}>
      {before}
      <T read v={big ? "title" : "h3"} style={{ color: color.brand }}>
        {" ____ "}
      </T>
      {after}
    </T>
  );
}

function splitBlank(prompt: string): [string, string] {
  const i = prompt.indexOf("___");
  if (i < 0) return [prompt, ""];
  return [prompt.slice(0, i), prompt.slice(i).replace(/^_+/, "")];
}
