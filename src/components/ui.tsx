import { ReactNode, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Animated, KeyboardAvoidingView, Platform, Pressable, Vibration, ScrollView, StyleProp, StyleSheet, Text as RNText, TextProps, TextStyle, View, ViewStyle } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { color, font, GUTTER, onColor, radius, reading, size, space, themed } from "../theme/tokens";
import { notionsLabel, type NotionCounts } from "../lib/format";
import { WAKE_MESSAGES } from "../lib/wakeMessages";
import { useFontRefresh } from "../state/reading";
import { Coin } from "./Coin";
import { Emoji, withEmojis } from "./Emoji";
import { motionReduced, useFill } from "./motion";

type Variant = "title" | "h2" | "h3" | "body" | "bodyBold" | "small" | "label";

/** Calculé à l'affichage : la police peut changer (Réglages → Police pour la dyslexie). */
function textStyle(v: Variant): TextStyle {
  const k = 1;
  switch (v) {
    case "title":
      return { fontFamily: font.title, fontSize: size.xxl, lineHeight: 40, color: color.ink };
    case "h2":
      return { fontFamily: font.title, fontSize: size.xl, lineHeight: 34, color: color.ink };
    case "h3":
      return { fontFamily: font.titleBold, fontSize: size.lg, lineHeight: 26, color: color.ink };
    case "body":
      return { fontFamily: font.text, fontSize: size.md, lineHeight: Math.round(24 * k), color: color.ink };
    case "bodyBold":
      return { fontFamily: font.textBold, fontSize: size.md, lineHeight: Math.round(24 * k), color: color.ink };
    case "small":
      return { fontFamily: font.textSemi, fontSize: size.sm, lineHeight: Math.round(20 * k), color: color.muted };
    case "label":
      return { fontFamily: font.textBlack, fontSize: size.xs, lineHeight: Math.round(18 * k), color: color.muted, letterSpacing: 0.6, textTransform: "uppercase" };
  }
}

/** A text to READ (sheet, question, answer, explanation): the dyslexia font when the option is on. */
function readStyle(v: Variant): TextStyle | null {
  if (!reading.dyslexia) return null;
  const base = textStyle(v);
  const bold = v !== "body" && v !== "small";
  return {
    fontFamily: bold ? font.readBold : font.read,
    fontSize: Math.round((base.fontSize ?? size.md) * reading.sizeScale),
    lineHeight: Math.round((base.lineHeight ?? 24) * reading.lineScale),
    letterSpacing: 0,
  };
}

/** Hauteur de ligne sûre pour une taille de texte (pas de lettre ni d'émoji coupé). */
export const lineFor = (fontSize: number) => Math.ceil(fontSize * 1.3);

export function T({ v = "body", read = false, style, children, ...rest }: TextProps & { v?: Variant; read?: boolean; style?: StyleProp<TextStyle> }) {
  useFontRefresh();
  const flat = StyleSheet.flatten([textStyle(v), read ? readStyle(v) : null, style]) ?? {};
  const fontSize = flat.fontSize ?? size.md;
  // Une ligne trop basse pour la taille du texte coupe le haut des lettres et
  // des illustrations (émojis en 1,15 × la taille) : jamais moins de 1,3 ×.
  const lineHeight = Math.max(flat.lineHeight ?? 0, lineFor(fontSize));
  // Un titre s'annonce comme un titre au lecteur d'écran (sauf une question ou une fiche : c'est du texte à lire).
  const heading = !read && (v === "title" || v === "h2" || v === "h3");
  // Emojis become 3D images (Emoji.tsx), at the size of the letters.
  // textBreakStrategy : sur certains Android, la coupure « équilibrée » par défaut
  // passe le dernier mot sur une ligne invisible quand le texte a sa largeur juste.
  return (
    <RNText accessibilityRole={heading ? "header" : undefined} textBreakStrategy="simple" {...rest} style={[flat, { lineHeight }]}>
      {withEmojis(children, fontSize)}
    </RNText>
  );
}

/** A page: safe area, scroll, side gutter. */
/**
 * Keeps what is typed above the keyboard. On Android the app is drawn edge to
 * edge, so the window no longer shrinks for the keyboard by itself: the screen
 * makes room (padding) on both platforms.
 */
export function KeyboardSafe({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <KeyboardAvoidingView behavior="padding" style={[{ flex: 1 }, style]}>
      {children}
    </KeyboardAvoidingView>
  );
}

export function Page({ children, scroll = true, header, footer, bg = color.bg }: { children: ReactNode; scroll?: boolean; header?: ReactNode; footer?: ReactNode; bg?: string }) {
  // Android draws the app under the phone's navigation buttons (edge to edge):
  // whatever sits at the bottom (footer, or the end of the page) gets that height too.
  const bottom = useSafeAreaInsets().bottom;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={["top", "left", "right"]}>
      {header}
      <KeyboardSafe>
        {scroll ? (
          <ScrollView contentContainerStyle={{ paddingHorizontal: GUTTER, paddingBottom: 40 + (footer ? 0 : bottom), gap: space.lg }} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          <View style={{ flex: 1, paddingHorizontal: GUTTER, paddingBottom: footer ? 0 : bottom }}>{children}</View>
        )}
        {footer ? <View style={{ paddingBottom: bottom }}>{footer}</View> : null}
      </KeyboardSafe>
    </SafeAreaView>
  );
}

export function TopBar({ title, right, onBack }: { title?: string; right?: ReactNode; onBack?: () => void }) {
  return (
    <View style={styles.topBar}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retour"
        hitSlop={12}
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace("/")))}
        style={styles.iconBtn}
      >
        <Ionicons name="chevron-back" size={26} color={color.ink} />
      </Pressable>
      <T v="h3" numberOfLines={2} style={{ flex: 1, textAlign: "center" }}>
        {title ?? ""}
      </T>
      <View style={{ minWidth: 44, alignItems: "flex-end" }}>{right}</View>
    </View>
  );
}

type BtnTone = "brand" | "teal" | "sun" | "sky" | "ghost" | "danger" | "white";
const tones: Record<BtnTone, { bg: string; edge: string; fg: string }> = themed(() => ({
  brand: { bg: color.brandFill, edge: color.brandEdge, fg: color.white },
  teal: { bg: color.tealFill, edge: color.tealEdge, fg: color.white },
  sun: { bg: color.sun, edge: color.sunEdge, fg: color.onSun },
  sky: { bg: color.skyFill, edge: color.skyEdge, fg: color.white },
  // Outline: a destructive action should not shout like the main button.
  danger: { bg: color.card, edge: color.red, fg: color.red },
  white: { bg: color.card, edge: color.line, fg: color.ink },
  ghost: { bg: "transparent", edge: "transparent", fg: color.ink },
}));

/** A chunky button that sinks when pressed. */
export function Button({
  label,
  onPress,
  tone = "brand",
  icon,
  loading,
  disabled,
  style,
  small,
  emoji,
}: {
  label: string;
  onPress?: () => void;
  tone?: BtnTone;
  icon?: keyof typeof Ionicons.glyphMap | "coin";
  /** Une illustration 3D (émoji de emojiImages.ts) à la place de l'icône. */
  emoji?: string;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
}) {
  useFontRefresh();
  const off = disabled || loading;
  // Désactivé : gris lisible (texte ≥ 4,5:1) plutôt que la couleur pâlie, où le blanc ne se lisait plus.
  const t = disabled && !loading && tone !== "ghost" ? { bg: color.chip, edge: color.line, fg: color.muted } : tones[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      onPress={off ? undefined : onPress}
      style={({ pressed }) => [
        styles.btn,
        small && styles.btnSmall,
        { backgroundColor: t.bg, borderColor: t.edge, borderBottomWidth: tone === "ghost" ? 0 : pressed && !off ? 2 : 5, opacity: off && !loading && tone === "ghost" ? 0.5 : 1, marginTop: pressed && !off && tone !== "ghost" ? 3 : 0 },
        // Dark theme: the pink button glows a little, like Passerelle's neon.
        tone === "brand" && !off ? { boxShadow: `0 0 16px ${color.glow}` } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={t.fg} />
      ) : (
        <>
          {emoji ? <Emoji e={emoji} size={small ? 22 : 28} /> : icon === "coin" ? <Coin size={small ? 18 : 22} /> : icon ? <Ionicons name={icon} size={small ? 18 : 22} color={t.fg} /> : null}
          <RNText textBreakStrategy="simple" style={[styles.btnText, { fontFamily: font.textBlack }, small && { fontSize: size.sm }, { color: t.fg, lineHeight: lineFor(small ? size.sm : size.md) }]}>{withEmojis(label, small ? size.sm : size.md)}</RNText>
        </>
      )}
    </Pressable>
  );
}

export function Card({ children, style, onPress }: { children: ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function ProgressBar({ value, tint = color.brand, track = color.line, height = 12 }: { value: number; tint?: string; track?: string; height?: number }) {
  const pct = Math.max(0, Math.min(100, value));
  // La barre se remplit jusqu'à sa valeur.
  const fill = useFill(pct);
  return (
    // Un contour à 3:1 : même vide, la barre se voit (WCAG 1.4.11).
    <View style={{ height, backgroundColor: track, borderRadius: radius.pill, overflow: "hidden", borderWidth: 1, borderColor: color.trackEdge }} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: pct }}>
      <Animated.View style={{ width: fill.interpolate({ inputRange: [0, 100], outputRange: ["0%", "100%"] }), height: "100%", backgroundColor: tint, borderRadius: radius.pill }} />
    </View>
  );
}

/** Au-delà, les parts seraient trop fines pour se compter : une barre pleine de la même proportion. */
const MAX_PARTS = 12;

/** Une leçon : une part par notion, remplie quand elle est apprise. Dit la même chose que `notionsLabel`. */
export function NotionsBar({ counts, height = 8 }: { counts: NotionCounts; height?: number }) {
  const total = counts.mastered + counts.review + counts.new;
  if (!total) return null;
  return (
    <View accessible accessibilityLabel={notionsLabel(counts)}>
      {total > MAX_PARTS ? (
        <ProgressBar value={(counts.mastered / total) * 100} tint={color.teal} height={height} />
      ) : (
        <View style={{ flexDirection: "row", gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <View key={i} style={{ flex: 1, height, borderRadius: radius.pill, borderWidth: 1, borderColor: i < counts.mastered ? color.teal : color.trackEdge, backgroundColor: i < counts.mastered ? color.teal : color.line }} />
          ))}
        </View>
      )}
    </View>
  );
}

/** Two or more choices side by side (a child's name, a time range…). */
export function Segmented<K extends string>({ options, value, onChange, tint = color.brandFill }: { options: { key: K; label: string }[]; value: K; onChange: (k: K) => void; tint?: string }) {
  useFontRefresh();
  // La pastille glisse jusqu'à l'onglet choisi, et sa couleur change en douceur.
  const [width, setWidth] = useState(0);
  const index = Math.max(0, options.findIndex((o) => o.key === value));
  const pos = useRef(new Animated.Value(index)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const [colors, setColors] = useState({ from: tint, to: tint });
  useEffect(() => {
    if (motionReduced()) pos.setValue(index);
    else Animated.spring(pos, { toValue: index, useNativeDriver: false, speed: 16, bounciness: 6 }).start();
  }, [index]);
  useEffect(() => {
    if (tint === colors.to) return;
    setColors({ from: colors.to, to: tint });
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 280, useNativeDriver: false }).start();
  }, [tint]);
  const PAD = 5;
  const GAP = 5;
  const n = options.length;
  const itemW = width ? (width - PAD * 2 - GAP * (n - 1)) / n : 0;
  const left = pos.interpolate({ inputRange: [0, Math.max(1, n - 1)], outputRange: [PAD, PAD + Math.max(1, n - 1) * (itemW + GAP)] });
  const bg = fade.interpolate({ inputRange: [0, 1], outputRange: [colors.from, colors.to] });
  return (
    <View style={styles.segment} accessibilityRole="tablist" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {itemW > 0 ? <Animated.View pointerEvents="none" style={{ position: "absolute", top: PAD, bottom: PAD, width: itemW, left, borderRadius: radius.md, backgroundColor: bg }} /> : null}
      {options.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => {
              if (on) return;
              // Petite vibration, comme un vrai bouton.
              if (Platform.OS === "android" && !motionReduced()) Vibration.vibrate(8);
              onChange(o.key);
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={[styles.segmentItem, on && itemW === 0 && { backgroundColor: tint }]}
          >
            <RNText numberOfLines={1} style={[styles.segmentText, { fontFamily: font.textBlack, color: on ? onColor(tint) : color.muted }]}>
              {o.label}
            </RNText>
          </Pressable>
        );
      })}
    </View>
  );
}

// After a few seconds, say why it is slow: the free server is often asleep and
// the app keeps trying on its own while it wakes up (src/api/retry.ts).
// After 30 seconds, a second message says that such a long wait is normal.
export function Loading() {
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => {
    const timers = WAKE_MESSAGES.map((m) => setTimeout(() => setMessage(m.text), m.afterMs));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 40, gap: space.md }}>
      <ActivityIndicator size="large" color={color.brand} />
      {message ? (
        <T v="body" style={{ color: color.muted, textAlign: "center" }}>
          {message}
        </T>
      ) : null}
    </View>
  );
}

export function ErrorBox({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Card style={{ gap: space.md, alignItems: "flex-start", backgroundColor: color.redSoft, borderColor: color.redSoft }}>
      <T v="bodyBold" style={{ color: color.red }}>
        {message}
      </T>
      {onRetry ? <Button small tone="white" label="Réessayer" icon="refresh" onPress={onRetry} /> : null}
    </Card>
  );
}

export const styles = themed(() => StyleSheet.create({
  topBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: GUTTER - 6, paddingVertical: space.sm, gap: space.sm },
  iconBtn: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  btn: {
    minHeight: 56,
    borderRadius: radius.md,
    borderWidth: 2,
    paddingHorizontal: space.xl,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
  },
  btnSmall: { minHeight: 44, paddingHorizontal: space.lg, borderRadius: radius.sm },
  // includeFontPadding: false — Android otherwise sizes the line from the font's bounding box.
  btnText: { fontSize: size.md, includeFontPadding: false },
  card: { backgroundColor: color.card, borderRadius: radius.lg, padding: space.lg, borderWidth: 2, borderColor: color.line },
  segment: { flexDirection: "row", backgroundColor: color.chip, borderRadius: radius.lg, padding: 5, gap: 5 },
  segmentItem: { flex: 1, minHeight: 46, borderRadius: radius.md, alignItems: "center", justifyContent: "center", paddingHorizontal: space.sm },
  segmentText: { fontSize: size.md, includeFontPadding: false },
}));
