import type { ImageSourcePropType } from "react-native";

export type IconName = "shelfbook";

export const images: Record<IconName, ImageSourcePropType> = {
  shelfbook: require("../assets/images/shelfbook.png"),
} as const;

export default images;
