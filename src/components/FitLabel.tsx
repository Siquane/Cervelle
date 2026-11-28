import { useState } from "react";
import { PixelRatio, View, type StyleProp, type TextStyle } from "react-native";
import { T } from "./ui";

// Un court libellé dans une case (routine, tuile) : la taille baisse un peu
// pour que chaque mot tienne entier sur sa ligne (jamais « carta… » ni un mot
// coupé en deux), sur 2 lignes au plus. On estime la largeur du plus long mot
// (≈ 0,6 em par lettre en Atkinson ou Outfit), sans descendre sous 70 %.

// Mesuré sur l'écran : ≈ 0,5 em par lettre en moyenne ; 0,55 garde une marge.
const EM = 0.55;

/** Nombre de lignes du texte coupé aux espaces, à cette taille, dans `width`. */
function linesAt(words: string[], width: number, fontSize: number): number {
  const perLine = width / (fontSize * EM);
  let lines = 1;
  let used = 0;
  for (const w of words) {
    if (w.length > perLine) return Infinity; // un mot ne tient pas entier
    const need = used === 0 ? w.length : used + 1 + w.length;
    if (need <= perLine) used = need;
    else {
      lines += 1;
      used = w.length;
    }
  }
  return lines;
}

/** La plus grande taille (≤ base, ≥ min) où le texte tient sur `lines` lignes sans couper de mot. */
export function fitSize(text: string, width: number, base: number, lines = 2, min = base * 0.7): number {
  // La police du téléphone peut être agrandie (réglage d'accessibilité) : on en tient compte.
  const scale = PixelRatio.getFontScale();
  const words = text.split(/\s+/).filter(Boolean);
  for (let size = base; size > min; size -= 0.5) {
    if (linesAt(words, width, size * scale) <= lines) return size;
  }
  return min;
}

export function FitLabel({ text, base = 15, lines = 2, style }: { text: string; base?: number; lines?: number; style?: StyleProp<TextStyle> }) {
  const [w, setW] = useState(0);
  const fontSize = w ? fitSize(text, w, base, lines) : base;
  return (
    <View style={{ alignSelf: "stretch" }} onLayout={(e) => setW(e.nativeEvent.layout.width)}>
      <T v="small" numberOfLines={lines} adjustsFontSizeToFit minimumFontScale={0.7} style={[{ textAlign: "center", fontSize, lineHeight: Math.round(fontSize * 1.25) }, style]}>
        {text}
      </T>
    </View>
  );
}
