import { useEffect, useRef } from "react";
import { router, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import * as Updates from "expo-updates";
import { useFonts } from "expo-font";
import { Outfit_600SemiBold, Outfit_700Bold } from "@expo-google-fonts/outfit";
import { AtkinsonHyperlegible_400Regular, AtkinsonHyperlegible_700Bold } from "@expo-google-fonts/atkinson-hyperlegible";
import { useReading } from "../src/state/reading";
import { useTheme } from "../src/state/theme";
import { queryClient } from "../src/api/hooks";
import { clearNotifications } from "../src/lib/notifications";
import { clearOffline } from "../src/lib/offline";
import { useParentPrefs } from "../src/state/parentPrefs";
import { useTimer } from "../src/state/timer";
import { API_URL, useSession } from "../src/state/session";
import { color } from "../src/theme/tokens";

SplashScreen.preventAutoHideAsync().catch(() => {});
SystemUI.setBackgroundColorAsync(color.bg).catch(() => {});

export default function RootLayout() {
  const [fonts] = useFonts({
    Outfit_600SemiBold,
    Outfit_700Bold,
    AtkinsonHyperlegible_400Regular,
    AtkinsonHyperlegible_700Bold,
    // Option « Police pour la dyslexie ».
    OpenDyslexic: require("../assets/fonts/OpenDyslexic-Regular.ttf"),
    OpenDyslexic_Bold: require("../assets/fonts/OpenDyslexic-Bold.ttf"),
  });
  const readingLoaded = useReading((s) => s.loaded);
  const loadReading = useReading((s) => s.load);
  const hydrated = useSession((s) => s.hydrated);
  const hydrate = useSession((s) => s.hydrate);
  const signedIn = useSession((s) => !!s.session);
  // Changing the theme (Réglages) redraws every screen at once: the navigator
  // gets a new key, then we reopen the page the change was made from.
  const themeVersion = useTheme((s) => s.version);
  const scheme = useTheme((s) => s.scheme);
  const returnTo = useTheme((s) => s.returnTo);

  useEffect(() => {
    hydrate();
    loadReading();
    // Wake the free-plan server while the app opens.
    fetch(`${API_URL}/health`).catch(() => {});
    // Install a JavaScript update published since this APK was built, at the next opening.
    if (!__DEV__) Updates.checkForUpdateAsync().then((r) => (r.isAvailable ? Updates.fetchUpdateAsync() : null)).catch(() => {});
  }, [hydrate, loadReading]);

  useEffect(() => {
    if (fonts && hydrated && readingLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fonts, hydrated, readingLoaded]);

  // Signed out (or the phone was unlinked): forget everything cached for the previous user.
  const wasSignedIn = useRef(false);
  useEffect(() => {
    if (!signedIn) {
      queryClient.clear();
      void clearNotifications();
      // Only on a real sign-out: at launch nobody is signed in yet, and the phone's copies must stay.
      if (wasSignedIn.current) {
        clearOffline();
        useTimer.getState().reset();
        useParentPrefs.setState({ learnerId: null });
      }
    }
    wasSignedIn.current = signedIn;
  }, [signedIn]);

  useEffect(() => {
    if (themeVersion === 0 || !returnTo) return;
    const t = setTimeout(() => router.navigate(returnTo as never), 0);
    return () => clearTimeout(t);
  }, [themeVersion, returnTo]);

  if (!fonts || !hydrated || !readingLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: color.bg }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style={scheme === "dark" ? "light" : "dark"} />
          <Stack key={themeVersion} screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg }, animation: "slide_from_right" }} />
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
