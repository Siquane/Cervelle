import { useStopSpeakingOnLeave } from "../src/lib/voice";
import { useEffect, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { api, errorMessage } from "../src/api/client";
import { cardsKey, learnerPath, useRefreshLearner } from "../src/api/hooks";
import type { AnswerResult, Question, QuizMode, SessionResult } from "../src/api/types";
import { MasteryTag } from "../src/components/bits";
import { Coin } from "../src/components/Coin";
import { Emoji } from "../src/components/Emoji";
import { Mascot } from "../src/components/mascot/Mascot";
import { SpeakButton } from "../src/components/VoiceButtons";
import { Reaction, StarBurst } from "../src/components/motion";
import { QuestionView, type Answer } from "../src/components/QuestionView";
import { Button, Card, ErrorBox, Loading, Page, ProgressBar, T, TopBar } from "../src/components/ui";
import { MODE_LABEL } from "../src/lib/format";
import { freezeEventText } from "../src/lib/freezes";
import { useLid } from "../src/lib/lid";
import { forgetLocal, isNetworkError, queueOffline, readLocal, saveLocal, withOffline } from "../src/lib/offline";
import { syncNotifications } from "../src/lib/notifications";
import { color, font, radius, space } from "../src/theme/tokens";

/**
 * L'enfant a choisi « À revoir » sur une carte : c'est honnête, et c'est
 * comme ça qu'on apprend. Un petit mot d'encouragement, jamais « raté ».
 */
export const ENCOURAGEMENTS = [
  "Bien vu ! Dire « à revoir », c'est déjà apprendre.",
  "Pas de souci : on la reverra bientôt, et tu la sauras.",
  "C'est en révisant qu'on retient. Courage !",
  "Tu es honnête, c'est top : on la retravaille ensemble.",
  "Chaque carte revue te rapproche du but. Continue !",
];
const encouragement = (seed: string) => ENCOURAGEMENTS[[...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % ENCOURAGEMENTS.length];

function Feedback({ r, mode }: { r: AnswerResult; mode: string }) {
  const selfGraded = mode === "cartes";
  return (
    <Reaction good={r.correct}>
    <Card style={{ gap: space.sm, backgroundColor: r.correct ? color.greenSoft : selfGraded ? color.sunSoft : color.redSoft, borderColor: r.correct ? color.green : selfGraded ? color.sunEdge : color.red }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
        <Ionicons name={r.correct ? "checkmark-circle" : selfGraded ? "heart" : "close-circle"} size={28} color={r.correct ? color.green : selfGraded ? color.sunDark : color.red} />
        <T v="h3" style={{ flex: 1, color: r.correct ? color.green : selfGraded ? color.sunDark : color.red }}>
          {r.correct ? (selfGraded ? "Super !" : "Bonne réponse !") : selfGraded ? encouragement(r.expected) : "Pas tout à fait"}
        </T>
        {r.coins ? (
          <View accessible accessibilityLabel={`${r.coins} pièces gagnées`} style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <T v="bodyBold" style={{ color: color.sunDark }}>+{r.coins}</T>
            <Coin size={20} />
          </View>
        ) : null}
      </View>
      {!r.correct && !selfGraded ? <T read v="bodyBold">Réponse : {r.expected}</T> : null}
      {r.comment ? <T read v="body">{r.comment}</T> : null}
      {r.explanation ? <T read v="body">{r.explanation}</T> : null}
      <MasteryTag value={r.mastery} compact />
    </Card>
    {r.correct ? <StarBurst k={r.expected} now /> : null}
    </Reaction>
  );
}

/** Un quiz commencé, gardé sur le téléphone pour le reprendre (24 h au plus). */
type SavedQuiz = { questions: Question[]; index: number; score: { correct: number; total: number; coins: number }; log: { notionId: string; notionTitle: string; correct: boolean }[]; seconds: number; savedAt: number };
const RESUME_MS = 24 * 3600 * 1000;

export default function Quiz() {
  useStopSpeakingOnLeave();
  const { mode = "qcm", revisionId, notionIds, replay } = useLocalSearchParams<{ mode?: QuizMode; revisionId?: string; notionIds?: string; replay?: string }>();
  const { lid } = useLid();
  const refresh = useRefreshLearner(lid);
  const quiz = useQuery({
    queryKey: ["quiz", lid, revisionId ?? "", mode, notionIds ?? "", replay ?? ""],
    queryFn: () => {
      const get = () => api.get<{ questions: Question[] }>(`${learnerPath(lid)}/quiz?mode=${mode}${revisionId ? `&revisionId=${revisionId}` : ""}${notionIds ? `&notionIds=${notionIds}${replay ? "&replay=1" : ""}` : ""}`).then((r) => r.questions);
      // Memory cards of a revision also work offline (kept by the home screen).
      return mode === "cartes" && revisionId && !notionIds ? withOffline(cardsKey(lid, revisionId), get) : get();
    },
    staleTime: Infinity,
    gcTime: 0,
  });
  // Reprendre un quiz commencé : on demande d'abord « Continuer » ou « Recommencer ».
  const progressKey = `quiz-progress-${lid}-${mode}-${revisionId ?? ""}-${notionIds ?? ""}`;
  const [saved] = useState(() => {
    const s = readLocal<SavedQuiz>(progressKey);
    return s && Date.now() - s.savedAt < RESUME_MS && s.index > 0 && s.index < s.questions.length ? s : null;
  });
  const [choice, setChoice] = useState<"ask" | "resume" | "new">(saved ? "ask" : "new");
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0, coins: 0 });
  // Chaque réponse, pour le bilan par notion à la fin.
  const [log, setLog] = useState<{ notionId: string; notionTitle: string; correct: boolean }[]>([]);
  const [summary, setSummary] = useState<SessionResult | null>(null);
  const startedAt = useRef(Date.now());

  const answer = useMutation({
    mutationFn: async ({ q, a }: { q: Question; a: Answer }): Promise<AnswerResult> => {
      const body = { questionId: q.id, mode, answer: a };
      try {
        return await api.post<AnswerResult>(`${learnerPath(lid)}/answers`, body);
      } catch (e) {
        // Offline, a memory card is graded by the child: keep the answer for later.
        if (mode !== "cartes" || !isNetworkError(e)) throw e;
        queueOffline(`${learnerPath(lid)}/answers`, body);
        const correct = a === "su";
        return { correct, expected: "", explanation: "", comment: "", mastery: correct ? "mastered" : "review", coins: 0, xp: 0, levelUp: null };
      }
    },
    onSuccess: (r, { q }) => {
      setResult(r);
      setScore((s) => ({ correct: s.correct + (r.correct ? 1 : 0), total: s.total + 1, coins: s.coins + r.coins }));
      setLog((l) => [...l, { notionId: q.notionId, notionTitle: q.notionTitle, correct: r.correct }]);
    },
  });
  const finish = useMutation({
    mutationFn: async (): Promise<SessionResult | null> => {
      const body = {
        revisionId: revisionId ?? null,
        mode,
        seconds: Math.min(4 * 3600, Math.round((Date.now() - startedAt.current) / 1000)),
        correct: score.correct,
        total: score.total,
      };
      try {
        return await api.post<SessionResult>(`${learnerPath(lid)}/sessions`, body);
      } catch (e) {
        if (!isNetworkError(e)) throw e;
        // Offline: the session counts when the network is back.
        queueOffline(`${learnerPath(lid)}/sessions`, body);
        return null;
      }
    },
    onSuccess: (r) => {
      setSummary(r);
      refresh();
      // Les notions « À revoir » ont changé : rappels recalculés (téléphone de l'enfant seulement).
      void syncNotifications();
    },
  });

  const questions = choice === "resume" && saved ? saved.questions : (quiz.data ?? []);
  const q = questions[index];
  const done = questions.length > 0 && index >= questions.length;

  // Après chaque réponse, l'avancement est gardé : en revenant, on peut continuer.
  useEffect(() => {
    if (choice === "ask" || !questions.length) return;
    if (done) return forgetLocal(progressKey);
    const answered = result ? index + 1 : index;
    if (answered === 0 || answered >= questions.length) return;
    saveLocal(progressKey, { questions, index: answered, score, log, seconds: Math.round((Date.now() - startedAt.current) / 1000), savedAt: Date.now() } satisfies SavedQuiz);
  }, [choice, index, result, done, questions.length]);

  useEffect(() => {
    if (done && !finish.isPending && !finish.isSuccess && !finish.isError) finish.mutate();
  }, [done, finish]);

  const title = MODE_LABEL[mode] ?? "Quiz";

  if (choice === "ask" && saved) {
    return (
      <Page header={<TopBar title={title} />}>
        <View style={{ alignItems: "center", gap: space.md, paddingTop: space.lg }}>
          <Mascot size={120} mood="happy" />
          <T v="h2" style={{ textAlign: "center" }}>
            {"Tu avais commencé ce quiz\u00a0!"}
          </T>
          <T v="body" style={{ textAlign: "center" }}>
            Tu en étais à la question {saved.index + 1} sur {saved.questions.length}. {"On continue\u00a0?"}
          </T>
          <ProgressBar value={(saved.index / saved.questions.length) * 100} />
        </View>
        <Button
          icon="play"
          label="Continuer où j'en étais"
          onPress={() => {
            setIndex(saved.index);
            setScore(saved.score);
            setLog(saved.log);
            startedAt.current = Date.now() - saved.seconds * 1000;
            setChoice("resume");
          }}
        />
        <Button
          tone="white"
          icon="refresh"
          label="Recommencer"
          onPress={() => {
            forgetLocal(progressKey);
            setChoice("new");
          }}
        />
      </Page>
    );
  }
  // A resumed quiz has its questions on the phone: no need for the server's.
  if (choice !== "resume" && quiz.isLoading) return <Loading />;
  if (choice !== "resume" && quiz.error) return <Page header={<TopBar title={title} />}><ErrorBox message={errorMessage(quiz.error)} onRetry={() => quiz.refetch()} /></Page>;
  if (questions.length === 0) {
    return (
      <Page header={<TopBar title={title} />}>
        <Card style={{ alignItems: "center", gap: space.md }}>
          <Mascot size={120} />
          <T v="h3" style={{ textAlign: "center" }}>
            {mode === "a_revoir" ? "Rien à revoir pour l'instant !" : "Pas de question de ce type ici. Essaie un autre exercice."}
          </T>
          <Button label="Retour" onPress={() => router.back()} />
        </Card>
      </Page>
    );
  }

  if (done) {
    const pct = score.total ? Math.round((score.correct / score.total) * 100) : 0;
    // L'apprentissage d'abord : les notions comprises et celles à revoir ; la note vient après, en petit.
    const left = score.total - score.correct;
    const notions = new Map<string, { title: string; ok: boolean }>();
    for (const e of log) notions.set(e.notionId, { title: e.notionTitle, ok: (notions.get(e.notionId)?.ok ?? true) && e.correct });
    const learned = [...notions.values()].filter((n) => n.ok);
    const toReview = [...notions.entries()].filter(([, n]) => !n.ok);
    const name = summary?.learner.name;
    const fan = log.slice(0, 5);
    return (
      <Page header={<TopBar title={title} />}>
        {/* Les cartes travaillées, en éventail, et Cervelle épatée. */}
        <View style={{ height: 150, alignItems: "center", justifyContent: "flex-end" }}>
          {fan.map((e, i) => {
            const mid = (fan.length - 1) / 2;
            return (
              <View key={i} style={{ position: "absolute", top: 10, width: 74, height: 100, borderRadius: 16, backgroundColor: e.correct ? color.greenSoft : color.sunSoft, borderWidth: 2, borderColor: color.line, alignItems: "center", justifyContent: "center", transform: [{ translateX: (i - mid) * 44 }, { rotate: `${(i - mid) * 11}deg` }] }}>
                <Ionicons name={e.correct ? "checkmark-circle" : "refresh-circle"} size={30} color={e.correct ? color.green : color.sunDark} />
              </View>
            );
          })}
          <View style={{ position: "absolute", right: 0, bottom: -6 }}>
            <Mascot size={92} mood="wow" accessories={summary?.learner.equipped ?? []} />
          </View>
        </View>
        <View style={{ alignItems: "center", gap: 2 }}>
          <T v="h2" style={{ textAlign: "center" }}>
            {name ? `Tu as bien travaillé, ${name} !` : "Tu as bien travaillé !"}
          </T>
          <T v="body" style={{ textAlign: "center", color: color.muted }}>
            {score.total} carte{score.total > 1 ? "s" : ""} travaillée{score.total > 1 ? "s" : ""}
          </T>
        </View>
        <View style={{ flexDirection: "row", gap: space.md }}>
          <View style={{ flex: 1, borderRadius: radius.lg, backgroundColor: color.greenSoft, padding: space.md, gap: 2 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Ionicons name="checkmark-circle" size={24} color={color.green} />
              <T v="title" style={{ color: color.green }}>
                {score.correct}
              </T>
            </View>
            <T v="bodyBold">carte{score.correct > 1 ? "s" : ""} que tu sais</T>
          </View>
          <View style={{ flex: 1, borderRadius: radius.lg, backgroundColor: color.sunSoft, padding: space.md, gap: 2 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Ionicons name="refresh-circle" size={24} color={color.sunDark} />
              <T v="title" style={{ color: color.sunDark }}>
                {left}
              </T>
            </View>
            <T v="bodyBold">carte{left > 1 ? "s" : ""} à revoir</T>
          </View>
        </View>
        {learned.length ? (
          <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
            <Emoji e="🧠" size={34} />
            <View style={{ flex: 1 }}>
              <T v="bodyBold">
                Tu as appris {learned.length} notion{learned.length > 1 ? "s" : ""}
              </T>
              <T v="small" numberOfLines={2}>
                {learned.map((n) => n.title).join(" · ")}
              </T>
            </View>
            <MasteryTag value="mastered" compact />
          </Card>
        ) : null}
        {toReview.length ? (
          <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
            <Emoji e="🔁" size={34} />
            <View style={{ flex: 1 }}>
              <T v="bodyBold">
                {toReview.length} notion{toReview.length > 1 ? "s" : ""} à revoir
              </T>
              <T v="small" numberOfLines={2}>
                {toReview.map(([, n]) => n.title).join(" · ")}
              </T>
            </View>
            <MasteryTag value="review" compact />
          </Card>
        ) : null}
        <View style={{ flexDirection: "row", gap: space.md }}>
          <Card style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: space.sm, padding: space.md }}>
            <Coin size={22} />
            <T v="bodyBold">+{score.coins + (summary?.session.coins ?? 0)} pièces</T>
          </Card>
          {summary?.streakIncreased ? (
            <Card style={{ flex: 1, flexDirection: "row", alignItems: "center", gap: space.sm, padding: space.md }}>
              <Emoji e="🔥" size={22} />
              <T v="bodyBold">
                {summary.learner.streak} jour{summary.learner.streak > 1 ? "s" : ""} d'affilée
              </T>
            </Card>
          ) : null}
        </View>
        {freezeEventText(summary?.freeze) ? (
          <Card style={{ flexDirection: "row", alignItems: "center", gap: space.sm, padding: space.md, backgroundColor: color.skySoft }}>
            <Ionicons name="snow" size={22} color={color.sky} />
            <T v="bodyBold" style={{ flex: 1, color: color.sky }}>
              {freezeEventText(summary?.freeze)}
            </T>
          </Card>
        ) : null}
        <T v="small" style={{ textAlign: "center" }}>
          {score.correct} réponse{score.correct > 1 ? "s" : ""} juste{score.correct > 1 ? "s" : ""} sur {score.total}
        </T>
        {finish.isPending ? <T v="small" style={{ textAlign: "center" }}>Enregistrement…</T> : null}
        {finish.error ? <ErrorBox message={errorMessage(finish.error)} onRetry={() => finish.mutate()} /> : null}
        {toReview.length ? (
          <Button
            tone="sun"
            icon="albums"
            label={toReview.length > 1 ? "Rejouer les notions à revoir" : "Rejouer la notion à revoir"}
            onPress={() => router.replace({ pathname: "/quiz", params: { lid, mode, ...(revisionId ? { revisionId } : {}), notionIds: toReview.map(([id]) => id).join(","), replay: "1" } })}
          />
        ) : null}
        <Button label="Terminer" icon="checkmark" onPress={() => router.back()} />
      </Page>
    );
  }

  // La carte se retourne : verte si tu la sais, violette si on la reverra.
  const flipped = result && mode !== "cartes";
  // Une carte mémoire : c'est l'enfant qui a dit « Je savais » ou « À revoir ».
  const selfGraded = q.type === "carte";
  const kind = result && !result.correct && selfGraded ? encouragement(q.id) : null;
  const back = flipped ? (
    <Reaction good={result.correct}>
      <View style={{ minHeight: 210, borderRadius: 28, backgroundColor: result.correct ? color.greenFill : QUIZ_VIOLET, borderBottomWidth: 6, borderColor: result.correct ? "#015C2E" : "#3F2394", padding: space.lg, gap: space.md, transform: [{ rotate: result.correct ? "-1.5deg" : "1.5deg" }] }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
          <Ionicons name={result.correct ? "checkmark-circle" : "bulb"} size={28} color={color.white} />
          <T v="h3" style={{ flex: 1, color: color.white }}>
            {result.correct ? "Tu la sais !" : selfGraded ? "Pas de souci, on la reverra !" : "Presque ! On la reverra"}
          </T>
          <SpeakButton tint={color.white} id={`r-${q.id}`} text={[result.correct ? "" : `La réponse : ${result.expected}`, result.comment, result.explanation].filter(Boolean).join(". ")} />
        </View>
        {!result.correct && result.expected && !selfGraded ? (
          <View style={{ borderRadius: radius.md, backgroundColor: "rgba(255,255,255,0.16)", padding: space.md }}>
            <T v="small" style={{ color: "rgba(255,255,255,0.9)" }}>
              La réponse
            </T>
            <T read v="bodyBold" style={{ color: color.white }}>
              {result.expected}
            </T>
          </View>
        ) : null}
        {result.comment ? (
          <T read v="body" style={{ color: color.white }}>
            {result.comment}
          </T>
        ) : null}
        {result.explanation ? (
          <T read v="body" style={{ color: color.white }}>
            {result.explanation}
          </T>
        ) : null}
        <View style={{ flex: 1 }} />
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Ionicons name="sync" size={14} color="rgba(255,255,255,0.9)" />
          <T v="small" style={{ color: "rgba(255,255,255,0.9)" }}>
            {result.mastery === "mastered" ? "Rangée dans « Je sais »" : result.correct ? "Encore une fois et elle est maîtrisée" : "Rangée dans « À revoir »"}
          </T>
        </View>
      </View>
      {result.correct ? <StarBurst k={result.expected} now /> : null}
    </Reaction>
  ) : undefined;
  const typed = q.type === "courte" || q.type === "trous";
  const hint = mode === "cartes" ? "Cherche la réponse dans ta tête, touche la carte, puis dis si tu savais." : typed ? "Écris ta réponse, ou dis-la au micro !" : q.type === "ordre" ? "Touche les éléments dans le bon ordre." : "Choisis ta réponse : la carte va se retourner !";
  const footer = result ? (
    <View style={{ paddingHorizontal: 20, paddingTop: space.md, paddingBottom: 20, gap: space.md, backgroundColor: result.correct ? color.greenSoft : color.sunSoft, borderTopLeftRadius: 28, borderTopRightRadius: 28 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.sm }}>
        <Mascot size={64} mood={result.correct ? "wow" : selfGraded ? "happy" : "sad"} />
        <View style={{ flex: 1, backgroundColor: color.card, borderRadius: 18, borderBottomLeftRadius: 6, paddingHorizontal: space.md, paddingVertical: space.sm }}>
          <T v="body">
            {kind ? (
              kind
            ) : (
              <>
                <T v="bodyBold" style={{ color: result.correct ? color.green : color.sunDark }}>
                  {result.correct ? "Bravo ! " : "Presque ! "}
                </T>
                {mode === "cartes" ? (result.correct ? "Tu la savais." : "On la reverra bientôt.") : result.correct ? "Tu la sais." : "Lis le dos de la carte, on la reverra."}
              </>
            )}
          </T>
        </View>
        {result.coins ? (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Coin size={20} />
            <T v="bodyBold">+{result.coins}</T>
          </View>
        ) : null}
      </View>
      <Button
        tone={result.correct ? "teal" : "sun"}
        icon="arrow-forward"
        label={index + 1 === questions.length ? "Voir ce que j'ai appris" : result.correct ? "Carte suivante" : "J'ai compris"}
        onPress={() => {
          setResult(null);
          answer.reset();
          setIndex(index + 1);
        }}
      />
    </View>
  ) : (
    <View style={{ flexDirection: "row", alignItems: "flex-end", gap: space.sm, paddingHorizontal: 20, paddingBottom: space.md }}>
      <Mascot size={64} />
      <View style={{ flex: 1, backgroundColor: color.card, borderWidth: 1, borderColor: color.line, borderRadius: 18, borderBottomLeftRadius: 6, padding: space.md, marginBottom: space.sm }}>
        <T v="body">{hint}</T>
      </View>
    </View>
  );

  return (
    <Page header={<QuizBar index={index} total={questions.length} />} footer={footer}>
      <QuestionView q={q} mode={mode} locked={!!result || answer.isPending} verdict={result} onAnswer={(a) => answer.mutate({ q, a })} frame={mode === "cartes" ? undefined : { index: index + 1, total: questions.length, back }} />
      {answer.isPending ? <T v="small">Correction…</T> : null}
      {answer.error ? <ErrorBox message={errorMessage(answer.error)} onRetry={() => answer.reset()} /> : null}
      {result && mode === "cartes" ? <Feedback r={result} mode={mode} /> : null}
    </Page>
  );
}

/** Un violet assez foncé pour du texte blanc, dans les deux thèmes. */
const QUIZ_VIOLET = "#5B34C9";

/** En haut : fermer, et une fine barre qui avance avec les cartes. */
function QuizBar({ index, total }: { index: number; total: number }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: space.md, paddingHorizontal: 20, paddingVertical: space.md }}>
      <Pressable accessibilityRole="button" accessibilityLabel="Quitter le quiz" hitSlop={10} onPress={() => router.back()}>
        <Ionicons name="close" size={28} color={color.muted} />
      </Pressable>
      <View style={{ flex: 1 }}>
        <ProgressBar value={(index / total) * 100} tint={color.ink} track={color.line} height={6} />
      </View>
      <T v="small" style={{ fontFamily: font.textBold, fontVariant: ["tabular-nums"] }}>
        {Math.min(index + 1, total)} sur {total}
      </T>
    </View>
  );
}
