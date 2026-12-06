import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../../src/api/hooks";
import { GoalRow } from "../../../src/components/GoalCard";
import { RoutineCard } from "../../../src/components/RoutineCard";
import { Tile } from "../../../src/components/Tile";
import { Button, Card, T } from "../../../src/components/ui";
import { useLid } from "../../../src/lib/lid";
import { useSession } from "../../../src/state/session";
import { color, GUTTER, space } from "../../../src/theme/tokens";

// Moi : mes progrès, ma routine, mes objectifs, et mes outils (minuteur,
// agenda, tâches, habitudes, journaux), puis les réglages.

export default function Me() {
  const { lid, asParent } = useLid();
  const goals = useGoals(lid);
  const signOut = useSession((s) => s.signOut);
  const go = (pathname: string) => router.push({ pathname: pathname as never, params: { lid } });
  const tab = (pathname: string) => router.navigate({ pathname: pathname as never, params: { lid } });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={{ padding: GUTTER, gap: space.md, paddingBottom: space.xxl }}>
        <T v="title">Moi</T>
        <Tile e="📈" label="Mes progrès" sub="Ce que tu as appris, tes jours de travail" onPress={() => tab("/child/progres")} />

        <RoutineCard lid={lid} />

        {goals.data?.length ? (
          <Card style={{ gap: space.sm }}>
            <T v="h3">Mes objectifs</T>
            {goals.data.map((g) => (
              <GoalRow key={g.id} g={g} child />
            ))}
          </Card>
        ) : null}

        <View style={{ gap: space.sm }}>
          <T v="h3">Mes outils</T>
          <Tile e="⏰" label="Minuteur" sub="Travailler concentré, puis une pause" onPress={() => tab("/child/minuteur")} />
          <Tile e="📅" label="Mon agenda" sub="Emploi du temps et interros" onPress={() => tab("/child/agenda")} />
          <Tile e="📝" label="Mes tâches" onPress={() => go("/todos")} />
          <Tile e="🔁" label="Mes habitudes" onPress={() => go("/habits")} />
          <Tile e="📖" label="Mon journal" sub="Ce que j'ai appris aujourd'hui" onPress={() => go("/journal")} />
          <Tile e="🌟" label="Mon journal de fierté" sub="Ma semaine, à envoyer à mes parents" onPress={() => go("/fierte")} />
          <Tile e="💬" label="Poser une question à Cervelle" onPress={() => go("/assistant")} />
          <Tile e="💡" label="Quel élève es-tu ?" onPress={() => go("/profil")} />
        </View>

        <View style={{ gap: space.sm }}>
          <Button tone="white" icon="settings" label="Réglages" onPress={() => router.push("/reglages")} />
          {asParent ? null : (
            <Button
              tone="white"
              icon="log-out"
              label="Déconnecter ce téléphone"
              onPress={async () => {
                await signOut();
                router.replace("/auth");
              }}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
