import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Animated, AppState, Easing, Platform, Pressable, View } from "react-native";
import { router, Stack, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { errorMessage } from "../src/api/client";
import { useHome } from "../src/api/hooks";
import type { Missions } from "../src/api/types";
import { Backdrop } from "../src/components/flight/Backdrop";
import { BigText } from "../src/components/flight/BigText";
import { Gates } from "../src/components/flight/Gates";
import { Confetti, Sparks, type SparksHandle } from "../src/components/flight/Sparks";
import { Mascot } from "../src/components/mascot/Mascot";
import { motionReduced, Pop } from "../src/components/motion";
import { Button, Card, ErrorBox, Loading, Page, T, TopBar } from "../src/components/ui";
import { advance, flap, flightOpen, newFlight, passages, STAGE, WORLD_H, WORLD_NAMES, worldAt, type Flight, type Gate } from "../src/lib/flight";
import { useLid } from "../src/lib/lid";
import { readRecord, saveRecord } from "../src/state/flightRecord";
import { color, GUTTER, space } from "../src/theme/tokens";

// Le vol de Cervelle : la pause après le travail. On touche l'écran pour voler
// entre les crayons et les livres. Ouvert quand les missions du jour sont
// finies, sans limite de temps. On n'y gagne ni pièces ni étoiles, seulement
// son record à soi. Un parent peut toujours l'essayer.

const TITLE = "Le vol de Cervelle";

export default function FlightScreen() {
  const { lid, asParent } = useLid();
  const home = useHome(lid);
  // Une fois ouvert, le jeu le reste jusqu'à ce qu'on quitte l'écran (minuit passe, la liste change…).
  const opened = useRef(false);
  if (asParent || (home.data && flightOpen(home.data.missions))) opened.current = true;

  if (home.isLoading) return <Loading />;
  if (!home.data) {
    return (
      <Page header={<TopBar title={TITLE} />}>
        <ErrorBox message={errorMessage(home.error)} onRetry={() => home.refetch()} />
      </Page>
    );
  }
  const { learner, missions } = home.data;
  const wear = learner.holiday?.current?.wear ?? learner.equipped;
  if (!opened.current) return <Locked missions={missions} wear={wear} lid={lid} />;
  return <Game learnerId={learner.id} wear={wear} lid={lid} asParent={asParent} />;
}

/** Pas encore ouvert : ce qu'il reste à faire aujourd'hui. */
function Locked({ missions, wear, lid }: { missions: Missions; wear: string[]; lid: string }) {
  return (
    <Page header={<TopBar title={TITLE} />}>
      <View style={{ alignItems: "center", gap: space.md, paddingTop: space.md }}>
        <Mascot size={130} mood="sleep" accessories={wear} />
        <T v="h2" style={{ textAlign: "center" }}>
          Cervelle se repose
        </T>
        <T v="body" style={{ textAlign: "center" }}>
          {missions.holiday ? "Finis tes petits défis du jour, et on s'envole\u00a0!" : "Finis tes missions du jour, et on s'envole\u00a0!"}
        </T>
      </View>
      <Card style={{ gap: space.md }}>
        {missions.list.map((m) => (
          <View key={m.id} accessible accessibilityLabel={`${m.label}${m.done ? ", fait" : ", à faire"}`} style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
            <Ionicons name={m.done ? "checkmark-circle" : "ellipse-outline"} size={28} color={m.done ? color.green : color.faint} />
            <T v="body" style={{ flex: 1 }}>
              {m.label}
            </T>
            {m.progress && !m.done ? <T v="small">{m.progress}</T> : null}
          </View>
        ))}
      </Card>
      <Button icon="play" label="J'y vais" onPress={() => router.dismissTo({ pathname: "/child", params: { lid } })} />
    </Page>
  );
}

type Phase = "menu" | "fly" | "pause" | "over";

/** Passe des valeurs au moteur natif : ensuite, `setValue` déplace les images sans redessiner l'écran. */
function toNative(values: Animated.Value[]) {
  if (Platform.OS === "web") return;
  for (const v of values) Animated.timing(v, { toValue: 0, duration: 0, useNativeDriver: true }).start();
}

function Game({ learnerId, wear, lid, asParent }: { learnerId: string; wear: string[]; lid: string; asParent: boolean }) {
  const insets = useSafeAreaInsets();
  const [box, setBox] = useState({ w: 0, h: 0 });
  const s = box.h / WORLD_H;
  const [phase, setPhase] = useState<Phase>("menu");
  const phaseRef = useRef<Phase>("menu");
  const go = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);
  const [score, setScore] = useState(0);
  const [hit, setHit] = useState(false);
  const [world, setWorld] = useState(0);
  const [gates, setGates] = useState<Gate[]>([]);
  const [best, setBest] = useState(0);
  const [record, setRecord] = useState(false);
  const bestRef = useRef(0);

  const flight = useRef<Flight | null>(null);
  const sparks = useRef<SparksHandle>(null);
  // Le décor avance même au menu ; les obstacles suivent la partie.
  const road = useRef(0);
  const back = useRef(new Animated.Value(0)).current;
  const scroll = useRef(new Animated.Value(0)).current;
  const heroY = useRef(new Animated.Value(0)).current;
  const tilt = useRef(new Animated.Value(0)).current;
  const squash = useRef(new Animated.Value(0)).current;
  const shake = useRef(new Animated.Value(0)).current;

  const lift = useMemo(() => Animated.multiply(heroY, s), [heroY, s]);

  useEffect(() => toNative([back, scroll, heroY, tilt]), [back, scroll, heroY, tilt]);
  useEffect(() => {
    void readRecord(learnerId).then((n) => {
      bestRef.current = Math.max(bestRef.current, n);
      setBest(bestRef.current);
    });
  }, [learnerId]);

  const land = useCallback(
    (f: Flight) => {
      const better = f.score > bestRef.current;
      if (better) {
        bestRef.current = f.score;
        setBest(f.score);
        // Un parent qui essaie ne touche pas au record de l'enfant.
        if (!asParent) void saveRecord(learnerId, f.score);
      }
      setRecord(better);
      go("over");
    },
    [asParent, go, learnerId],
  );

  // La boucle du jeu : elle calcule, puis déplace quatre valeurs animées.
  // React ne redessine que pour un nouvel obstacle, un point ou un choc.
  useFocusEffect(
    useCallback(() => {
      if (!s) return;
      let raf = 0;
      let last = 0;
      let trail = 0;
      let lastGate = 0;
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
        last = now;
        const f = flight.current;
        const calm = motionReduced();
        if (phaseRef.current === "fly" && f) {
          const before = { score: f.score, scroll: f.scroll, mode: f.mode };
          advance(f, dt);
          road.current += f.scroll - before.scroll;
          scroll.setValue(f.scroll);
          heroY.setValue(f.y);
          tilt.setValue(Math.max(-0.35, Math.min(0.6, f.v / 900)));
          const newest = f.gates[f.gates.length - 1].id;
          if (newest !== lastGate) {
            lastGate = newest;
            setGates([...f.gates]);
          }
          if (f.score !== before.score) {
            setScore(f.score);
            setWorld(worldAt(f.score));
            sparks.current?.ring(f.x, f.y);
          }
          if (f.mode === "fly" && (trail += dt) > 0.09) {
            trail = 0;
            sparks.current?.trail(f.x - 26, f.y + 6);
          }
          if (f.mode === "hit" && before.mode === "fly") {
            setHit(true);
            sparks.current?.crash(f.x, f.y);
            if (!calm) {
              shake.setValue(0);
              Animated.timing(shake, { toValue: 1, duration: 380, easing: Easing.linear, useNativeDriver: true }).start();
            }
          }
          if (f.mode === "hit" && f.sinceHit > 0.75) land(f);
        } else if (phaseRef.current === "menu" && !calm) road.current += 45 * dt;
        else return;
        if (!calm) back.setValue(road.current);
      };
      raf = requestAnimationFrame(frame);
      return () => {
        cancelAnimationFrame(raf);
        if (phaseRef.current === "fly") go("pause");
      };
    }, [s, back, scroll, heroY, tilt, shake, land, go]),
  );

  // On quitte l'appli en plein vol : pause.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active" && phaseRef.current === "fly") go("pause");
    });
    return () => sub.remove();
  }, [go]);

  const start = () => {
    const f = newFlight(box.w / s);
    flight.current = f;
    scroll.setValue(0);
    heroY.setValue(f.y);
    tilt.setValue(0);
    setGates([...f.gates]);
    setScore(0);
    setWorld(0);
    setHit(false);
    setRecord(false);
    go("fly");
  };

  const tap = () => {
    const f = flight.current;
    if (!f || f.mode !== "fly") return;
    if (phaseRef.current === "pause") go("fly");
    if (phaseRef.current !== "fly") return;
    flap(f);
    if (motionReduced()) return;
    squash.setValue(1);
    Animated.timing(squash, { toValue: 0, duration: 200, useNativeDriver: true }).start();
  };
  // Sur téléphone, chaque doigt posé compte (même si un autre touche déjà l'écran).
  const touch = Platform.OS === "web" ? { onStartShouldSetResponder: () => true, onResponderGrant: tap } : { onTouchStart: tap };

  const heroSize = 72 * s;
  const playing = phase === "fly" || phase === "pause";
  const stage = score > 0 && score % STAGE === 0 ? WORLD_NAMES[world] : null;

  return (
    <View style={{ flex: 1, backgroundColor: "#8FD6FF", overflow: "hidden" }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      <Stack.Screen options={{ gestureEnabled: false }} />
      {s ? (
        <>
          <Animated.View
            style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, transform: [{ translateX: shake.interpolate({ inputRange: [0, 0.15, 0.35, 0.55, 0.75, 1], outputRange: [0, -10, 9, -6, 3, 0] }) }] }}
          >
            <Backdrop world={world} scroll={back} s={s} />
            {phase !== "menu" ? (
              <>
                <Gates gates={gates} scroll={scroll} s={s} />
                <Sparks ref={sparks} s={s} />
                <Animated.View
                  pointerEvents="none"
                  renderToHardwareTextureAndroid
                  style={{
                    position: "absolute",
                    left: (flight.current?.x ?? 0) * s - heroSize / 2,
                    top: -38 * s,
                    transform: [
                      { translateY: lift },
                      { rotate: tilt.interpolate({ inputRange: [-1, 1], outputRange: ["-1rad", "1rad"] }) },
                      { scaleX: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 0.86] }) },
                      { scaleY: squash.interpolate({ inputRange: [0, 1], outputRange: [1, 1.16] }) },
                    ],
                  }}
                >
                  <Mascot size={heroSize} accessories={wear} mood={hit ? "wow" : "happy"} shadow={false} />
                </Animated.View>
              </>
            ) : null}
          </Animated.View>

          {playing ? (
            <View accessible accessibilityRole="button" accessibilityLabel="Toucher pour voler" style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }} {...touch} />
          ) : null}

          {playing ? (
            <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: insets.top + space.sm, alignItems: "center" }}>
              <Pop k={score}>
                <BigText size={72} width={200}>
                  {String(score)}
                </BigText>
              </Pop>
              {phase === "pause" ? (
                <BigText size={30} width={box.w} fill={color.sun}>
                  Pause : touche l'écran
                </BigText>
              ) : stage && !hit ? (
                <BigText size={Math.min(32, box.w / 12)} width={box.w} fill={color.sun}>
                  {stage}
                </BigText>
              ) : null}
            </View>
          ) : null}

          {phase === "menu" ? <MenuArt width={box.w} top={insets.top + 56} wear={wear} /> : null}
          {phase === "over" && record ? <Confetti width={box.w} height={box.h} /> : null}

          {!playing ? (
            <View style={{ position: "absolute", left: GUTTER, right: GUTTER, bottom: insets.bottom + space.lg, alignItems: "center" }}>
              <Card style={{ width: "100%", maxWidth: 420, gap: space.md }}>
                <View accessibilityLiveRegion="polite" style={{ gap: 4 }}>
                  <T v="h2" style={{ textAlign: "center" }}>
                    {phase === "menu" ? "Prêt à décoller\u00a0?" : record ? "Nouveau record\u00a0!" : score ? "Bien volé\u00a0!" : "Presque\u00a0!"}
                  </T>
                  <T v="body" style={{ textAlign: "center" }}>
                    {phase === "menu"
                      ? `Touche l'écran pour voler entre les crayons et les livres.${best ? ` Ton record : ${best}.` : ""}`
                      : !score
                        ? `Tapote l'écran doucement, plusieurs fois.${best ? ` Ton record : ${best}.` : ""}`
                        : `${passages(score)}. ${record ? "Tu t'es dépassé\u00a0!" : `Ton record : ${best}.`}`}
                  </T>
                </View>
                <Button icon="play" label={phase === "menu" ? "Jouer" : "Rejouer"} onPress={start} />
                <Button tone="white" emoji={"\u{1F455}"} label="Changer de tenue" onPress={() => router.push({ pathname: "/child/shop", params: { lid } })} />
              </Card>
            </View>
          ) : null}

          {!playing ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Quitter le jeu"
              onPress={() => (router.canGoBack() ? router.back() : router.replace("/child"))}
              style={{ position: "absolute", left: GUTTER, top: insets.top + space.sm, width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: color.card }}
            >
              <Ionicons name="close" size={28} color={color.ink} />
            </Pressable>
          ) : null}
        </>
      ) : null}
    </View>
  );
}

/** Le titre et Cervelle qui flotte, au menu. */
function MenuArt({ width, top, wear }: { width: number; top: number; wear: string[] }) {
  const bob = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (motionReduced()) return;
    const ease = { duration: 1200, easing: Easing.inOut(Easing.sin), useNativeDriver: true };
    const loop = Animated.loop(Animated.sequence([Animated.timing(bob, { toValue: 1, ...ease }), Animated.timing(bob, { toValue: 0, ...ease })]));
    loop.start();
    return () => loop.stop();
  }, [bob]);
  const big = Math.min(62, width / 6.4);
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top, alignItems: "center" }}>
      <View style={{ transform: [{ rotate: "-3deg" }], alignItems: "center" }}>
        <BigText size={big} width={width}>
          Le vol de
        </BigText>
        <View style={{ marginTop: -big * 0.35 }}>
          <BigText size={big} width={width} fill={color.sun}>
            Cervelle
          </BigText>
        </View>
      </View>
      <Animated.View style={{ marginTop: space.md, transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [-8, 10] }) }] }}>
        <Mascot size={150} accessories={wear} shadow={false} />
      </Animated.View>
    </View>
  );
}
