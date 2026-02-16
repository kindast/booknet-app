import { View, ActivityIndicator, Text, ViewStyle } from "react-native";
import { COLORS, FONT } from "../../constants";
import useSettingsStore from "../../store/settingsStore";

interface LoadingComponentProps {
  title?: string;
  style?: ViewStyle;
}

export default function LoadingComponent({
  title,
  style,
}: LoadingComponentProps) {
  const isDarkMode = useSettingsStore((state) => state.theme) === "dark";
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        gap: 10,
        ...style,
      }}
    >
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text
        style={{
          fontFamily: FONT.regular,
          fontSize: 16,
          color: isDarkMode ? COLORS.white : COLORS.black,
          display: title ? "flex" : "none",
        }}
      >
        {title}
      </Text>
    </View>
  );
}
