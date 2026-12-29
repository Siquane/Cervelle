import Svg, { Circle, Path } from "react-native-svg";
import { BRAIN, FOLDS, MID_FOLD } from "./mascot/geometry";
import { color } from "../theme/tokens";

/** Under this size (px) only the middle fold is drawn: the others would blur. */
const DETAIL_FROM = 28;

/**
 * A gold coin with Cervelle's little brain: the shop's currency. No star on
 * it, so that it is never taken for the stars of the « chemin d'étoiles ».
 */
export function Coin({ size: px = 20 }: { size?: number }) {
  const detailed = px >= DETAIL_FROM;
  const edge = Math.max(2, px / 10) * (100 / px);
  // The brain (centre 104, 101 in the mascot's drawing), scaled into a 100 × 100 coin.
  const scale = detailed ? 0.4 : 0.44;
  const line = detailed ? 8 : 11;
  return (
    <Svg width={px} height={px} viewBox="0 0 100 100">
      <Circle cx={50} cy={50} r={50 - edge / 2} fill={color.sun} stroke={color.sunEdge} strokeWidth={edge} />
      <Path
        d={BRAIN}
        transform={`translate(50 50) scale(${scale}) translate(-104 -101)`}
        fill="#FF7FA3"
        stroke="#8E1F45"
        strokeWidth={line}
        strokeLinejoin="round"
      />
      <Path
        d={(detailed ? FOLDS : [MID_FOLD]).join(" ")}
        transform={`translate(50 50) scale(${scale}) translate(-104 -101)`}
        fill="none"
        stroke="#8E1F45"
        strokeWidth={line}
        strokeLinecap="round"
      />
    </Svg>
  );
}
