import { ScrollView } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Mascot } from "../../../src/components/mascot/Mascot";
import { Tile } from "../../../src/components/Tile";
import { T } from "../../../src/components/ui";
import { useLid } from "../../../src/lib/lid";
import { color, GUTTER, space } from "../../../src/theme/tokens";

// Le bouton photo, au centre de la barre : une photo, trois usages (comme le
// scanner de Wilgo). La leçon devient des fiches et des quiz, l'exercice une
// aide pas à pas, la copie corrigée une explication des erreurs.

export default function Photo() {
  const { lid } = useLid();
  const go = (pathname: string) => router.push({ pathname: pathname as never, params: { lid } });
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.bg }} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={{ padding: GUTTER, gap: space.md, paddingBottom: space.xxl }}>
        <Mascot size={110} mood="happy" accessories={["lunettes"]} />
        <T v="title">Qu'est-ce que tu prends en photo ?</T>
        <Tile e="📚" label="Ma leçon" sub="Cervelle en fait des fiches et des quiz" onPress={() => go("/revision/new")} />
        <Tile e="✏" label="Mon exercice" sub="Des indices, un par un, pour trouver toi-même" onPress={() => go("/devoirs")} />
        <Tile e="📝" label="Ma copie corrigée" sub="Cervelle t'explique tes erreurs" onPress={() => go("/exam/new")} />
      </ScrollView>
    </SafeAreaView>
  );
}
