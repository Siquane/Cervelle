import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { errorMessage } from "../../../src/api/client";
import { useHome } from "../../../src/api/hooks";
import type { RevisionCard } from "../../../src/api/types";
import { RevisionRow } from "../../../src/components/RevisionRow";
import { Tile } from "../../../src/components/Tile";
import { Button, ErrorBox, Loading, T } from "../../../src/components/ui";
import { useLid } from "../../../src/lib/lid";
import { color, GUTTER, space } from "../../../src/theme/tokens";

// Mes leçons : toutes les leçons rangées par matière (comme « Mes cours » chez
// Wilgo), puis les leçons spéciales (dictée, calcul mental) et ce qui touche
// aux interros (copies corrigées, Brevet en 3e, programme de l'année).

export default function Lessons() {
  const { lid } = useLid();
  const home = useHome(lid);
  const go = (pathname: string) => router.push({ pathname: pathname as never, params: { lid } });

  if (home.isLoading) return <Loading />;
  if (home.error || !home.data) {
    return (
      <SafeAreaView style={{ flex: 1, padding: GUTTER }}>
        <ErrorBox message={errorMessage(home.error)} onRetry={() => home.refetch()} />
      </SafeAreaView>
    );
  }
  const { learner, revisions } = home.data;
  // Par matière, la matière la plus récente d'abord ; dans une matière, la plus récente d'abord.
  const groups = new Map<string, RevisionCard[]>();
  for (const r of [...revisions].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    const k = r.subject.trim() || "Autres leçons";
    groups.set(k, [...(groups.get(k) ?? []), r]);
  }
  const brevet = /^(3|troisi)/i.test(learner.grade.trim());

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={{ padding: GUTTER, gap: space.lg, paddingBottom: space.xxl }}>
        <T v="title">Mes leçons</T>
        {/* Bouton blanc : le gros bouton rose Photo de la barre du bas fait déjà la même chose. Les leçons passent devant. */}
        <Button tone="white" emoji="📷" label="Ajouter une leçon" onPress={() => go("/revision/new")} />

        {groups.size === 0 ? (
          <T v="body">Pas encore de leçon. Prends-en une en photo : Cervelle prépare les fiches et les quiz.</T>
        ) : (
          [...groups.entries()].map(([subject, list]) => (
            <View key={subject} style={{ gap: space.sm }}>
              <T v="h3">{subject}</T>
              {list.map((r) => (
                <RevisionRow key={r.id} r={r} lid={lid} />
              ))}
            </View>
          ))
        )}

        <View style={{ gap: space.sm }}>
          <T v="h3">Pour t'entraîner</T>
          <Tile e="✍" label="Dictée" sub="Tes mots de la semaine, lus à voix haute" onPress={() => go("/dictee")} />
          <Tile e="🧮" label="Calcul mental" sub="10 calculs, bats ton record" onPress={() => go("/calcul")} />
        </View>

        <View style={{ gap: space.sm }}>
          <T v="h3">Mes interros</T>
          <Tile e="📝" label="Mes interros corrigées" sub="Cervelle t'explique tes erreurs" onPress={() => go("/exam")} />
          {brevet ? <Tile e="🏆" label="Mode Brevet" sub="Des sujets pour t'entraîner" onPress={() => go("/brevet")} /> : null}
          <Tile e="🎒" label="Mon programme de l'année" onPress={() => go("/programme")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
