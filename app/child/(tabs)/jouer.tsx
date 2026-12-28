import { ScrollView, View } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { errorMessage } from "../../../src/api/client";
import { useAdvent, useFriends, useHome, useStars } from "../../../src/api/hooks";
import { Mascot } from "../../../src/components/mascot/Mascot";
import { Scene } from "../../../src/components/mascot/Scene";
import { BigTile, TileGrid } from "../../../src/components/BigTile";
import { Button, Card, ErrorBox, Loading, T } from "../../../src/components/ui";
import { flightOpen } from "../../../src/lib/flight";
import { useLid } from "../../../src/lib/lid";
import { color, GUTTER, space } from "../../../src/theme/tokens";

// Jouer : tout ce qui récompense le travail, au même endroit (habiller
// Cervelle, étoiles, badges, album, carte au trésor, Avent en saison, amis).

export default function Play() {
  const { lid, asParent } = useLid();
  const home = useHome(lid);
  const stars = useStars(lid);
  const advent = useAdvent(lid);
  const friends = useFriends(lid);
  const go = (pathname: string) => router.push({ pathname: pathname as never, params: { lid } });

  if (home.isLoading) return <Loading />;
  if (home.error || !home.data) {
    return (
      <SafeAreaView style={{ flex: 1, padding: GUTTER }}>
        <ErrorBox message={errorMessage(home.error)} onRetry={() => home.refetch()} />
      </SafeAreaView>
    );
  }
  const { learner, missions } = home.data;
  // Le mini-jeu : la pause, quand les missions du jour sont finies.
  const canFly = asParent || flightOpen(missions);
  const news = (friends.data?.cheers.length ?? 0) + (friends.data?.challenges.filter((c) => c.status === "pending" && !c.sentByMe).length ?? 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={{ padding: GUTTER, gap: space.md, paddingBottom: space.xxl }}>
        <T v="title">Jouer</T>
        <Card style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
          <Scene equipped={learner.equipped} width={110} height={92} radius={20}>
            <Mascot size={80} accessories={learner.equipped} />
          </Scene>
          <View style={{ flex: 1, gap: space.sm }}>
            <T v="bodyBold">{learner.coins} pièces</T>
            <Button small emoji="👕" label="Habiller Cervelle" onPress={() => go("/child/shop")} />
          </View>
        </Card>
        {/* De grandes tuiles plutôt qu'une longue liste : l'enfant trouve d'un coup d'œil. */}
        <TileGrid>
          {advent.data ? <BigTile e="🎁" label="Calendrier de l'Avent" sub="Une case par jour" onPress={() => go("/avent")} /> : null}
          <BigTile e="🚀" label="Le vol de Cervelle" sub={canFly ? "Le jeu est ouvert\u00a0!" : `Après tes ${missions.holiday ? "défis" : "missions"} : ${missions.done}/${missions.total}`} onPress={() => go("/vol")} />
          <BigTile e="🌟" label="Chemin d'étoiles" sub={stars.data ? `${stars.data.stars} étoile${stars.data.stars > 1 ? "s" : ""}` : undefined} onPress={() => go("/etoiles")} />
          <BigTile e="🏆" label="Mes badges" onPress={() => go("/badges")} />
          <BigTile e="🃏" label="Mon album" onPress={() => go("/album")} />
          <BigTile e="🗺" label="Carte au trésor" onPress={() => go("/carte")} />
          <BigTile e="🤝" label="Amis et défis" sub={news ? `${news} nouveauté${news > 1 ? "s" : ""}` : undefined} onPress={() => router.navigate({ pathname: "/child/amis", params: { lid } })} />
        </TileGrid>
      </ScrollView>
    </SafeAreaView>
  );
}
