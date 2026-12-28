import type { ImageSourcePropType } from "react-native";

// Images du mini-jeu, peintes par scripts/vol/decors.html (node scripts/vol/make.js).

export type WorldArt = Record<"sky" | "far" | "clouds" | "mid" | "near" | "desk", ImageSourcePropType>;

export const WORLD_ART: WorldArt[] = [
  { sky: require("../../../assets/vol/sky0.webp"), far: require("../../../assets/vol/far0.webp"), clouds: require("../../../assets/vol/clouds0.webp"), mid: require("../../../assets/vol/mid0.webp"), near: require("../../../assets/vol/near0.webp"), desk: require("../../../assets/vol/desk0.webp") },
  { sky: require("../../../assets/vol/sky1.webp"), far: require("../../../assets/vol/far1.webp"), clouds: require("../../../assets/vol/clouds1.webp"), mid: require("../../../assets/vol/mid1.webp"), near: require("../../../assets/vol/near1.webp"), desk: require("../../../assets/vol/desk1.webp") },
  { sky: require("../../../assets/vol/sky2.webp"), far: require("../../../assets/vol/far2.webp"), clouds: require("../../../assets/vol/clouds2.webp"), mid: require("../../../assets/vol/mid2.webp"), near: require("../../../assets/vol/near2.webp"), desk: require("../../../assets/vol/desk2.webp") },
  { sky: require("../../../assets/vol/sky3.webp"), far: require("../../../assets/vol/far3.webp"), clouds: require("../../../assets/vol/clouds3.webp"), mid: require("../../../assets/vol/mid3.webp"), near: require("../../../assets/vol/near3.webp"), desk: require("../../../assets/vol/desk3.webp") },
];

export const PENCILS: ImageSourcePropType[] = [
  require("../../../assets/vol/pencil0.webp"),
  require("../../../assets/vol/pencil1.webp"),
  require("../../../assets/vol/pencil2.webp"),
  require("../../../assets/vol/pencil3.webp"),
  require("../../../assets/vol/pencil4.webp"),
];

/** 0 à 4 : une matière écrite sur le dos ; 5 à 7 : les pages et un marque-page. */
export const BOOKS: ImageSourcePropType[] = [
  require("../../../assets/vol/book0.webp"),
  require("../../../assets/vol/book1.webp"),
  require("../../../assets/vol/book2.webp"),
  require("../../../assets/vol/book3.webp"),
  require("../../../assets/vol/book4.webp"),
  require("../../../assets/vol/book5.webp"),
  require("../../../assets/vol/book6.webp"),
  require("../../../assets/vol/book7.webp"),
];

export const SPARK: ImageSourcePropType = require("../../../assets/vol/spark.webp");
export const STAR: ImageSourcePropType = require("../../../assets/vol/star.webp");
