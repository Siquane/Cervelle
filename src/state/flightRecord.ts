import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

// Le record du mini-jeu, un par enfant, gardé sur ce téléphone. Il n'est montré
// qu'à lui : ni classement, ni pièces.

const keyOf = (learnerId: string) => `cervelle.vol.${learnerId.replace(/[^a-zA-Z0-9_-]/g, "_")}`;

export async function readRecord(learnerId: string): Promise<number> {
  try {
    const v = Platform.OS === "web" ? globalThis.localStorage?.getItem(keyOf(learnerId)) : await SecureStore.getItemAsync(keyOf(learnerId));
    return Number(v) || 0;
  } catch {
    return 0;
  }
}

export async function saveRecord(learnerId: string, score: number): Promise<void> {
  try {
    if (Platform.OS === "web") globalThis.localStorage?.setItem(keyOf(learnerId), String(score));
    else await SecureStore.setItemAsync(keyOf(learnerId), String(score));
  } catch {
    // Le record ne s'enregistre pas : on peut jouer quand même.
  }
}
