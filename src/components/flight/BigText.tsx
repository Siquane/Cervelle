import Svg, { Text as SvgText } from "react-native-svg";

/** Un grand mot blanc (ou jaune) cerné d'encre, lisible sur tous les décors. */
export function BigText({ children, size, width, fill = "#FFFFFF" }: { children: string; size: number; width: number; fill?: string }) {
  const at = { x: width / 2, y: size * 0.92, fontSize: size, fontFamily: "Outfit_700Bold", textAnchor: "middle" as const };
  return (
    <Svg width={width} height={size * 1.25} accessible accessibilityLabel={children}>
      <SvgText {...at} fill="#1F1A3D" stroke="#1F1A3D" strokeWidth={size * 0.17} strokeLinejoin="round">
        {children}
      </SvgText>
      <SvgText {...at} fill={fill}>
        {children}
      </SvgText>
    </Svg>
  );
}
