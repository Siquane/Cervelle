import { useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import { usePathname } from "expo-router";
import * as Updates from "expo-updates";
import { useTimer } from "../state/timer";

// Les nouveautés (EAS Update) arrivent toutes seules : cherchées à l'ouverture
// et au retour dans l'appli, puis affichées dès que l'enfant est sur un écran
// calme. Jamais pendant un quiz, une saisie, le mini-jeu ou le minuteur : la
// relance de l'appli lui ferait perdre ce qu'il fait.

/** Entre deux recherches au retour dans l'appli. */
const EVERY_MS = 10 * 60_000;

const CALM = ["/child", "/child/jouer", "/child/lecons", "/child/moi", "/child/progres", "/parent"];
export const canReload = (pathname: string, timerIdle: boolean) => timerIdle && CALM.includes(pathname);

async function fetchUpdate(): Promise<boolean> {
  if (__DEV__ || !Updates.isEnabled) return false;
  try {
    const check = await Updates.checkForUpdateAsync();
    return check.isAvailable && (await Updates.fetchUpdateAsync()).isNew;
  } catch {
    // Pas de réseau : on garde la version du téléphone.
    return false;
  }
}

export function useAutoUpdate() {
  const pathname = usePathname();
  const timerIdle = useTimer((s) => s.phase === "idle");
  const [ready, setReady] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const look = () => {
      if (Date.now() - last.current < EVERY_MS) return;
      last.current = Date.now();
      void fetchUpdate().then((found) => found && setReady(true));
    };
    look();
    const sub = AppState.addEventListener("change", (s) => s === "active" && look());
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (ready && canReload(pathname, timerIdle)) Updates.reloadAsync().catch(() => {});
  }, [ready, pathname, timerIdle]);
}
