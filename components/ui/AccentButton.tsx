import { View, Text, TouchableOpacity, ViewStyle } from "react-native";
import { COLORS, FONT, SIZES } from "../../constants";
import useSettingsStore from "../../store/settingsStore";

interface AccentButtonProps {
  title: string;
  style: ViewStyle;
  onPress: () => void;
}

export default function AccentButton({
  title,
  onPress,
  style,
}: AccentButtonProps) {
  const isDarkMode = useSettingsStore.getState().theme === "dark";

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          backgroundColor: isDarkMode ? "#35383f" : COLORS.secondary,
          paddingHorizontal: 16,
          paddingVertical: 18,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 100,
          ...style,
        }}
      >
        <Text
          style={{
            fontSize: SIZES.medium,
            fontFamily: FONT.bold,
            color: isDarkMode ? COLORS.white : COLORS.primary,
          }}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
