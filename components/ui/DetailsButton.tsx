import { View, Text, Image, TouchableOpacity, ViewStyle } from "react-native";
import { FONT, COLORS, icons } from "../../constants";
import useSettingsStore from "../../store/settingsStore";

interface DetailsButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

export default function DetailsButton({
  title,
  onPress,
  style,
}: DetailsButtonProps) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          ...style,
        }}
      >
        <Text
          style={{
            fontFamily: FONT.bold,
            color: isDarkMode ? COLORS.white : COLORS.black,
            fontSize: 24,
          }}
        >
          {title}
        </Text>
        <Image source={icons.arrow} style={{ width: 16, height: 16 }} />
      </View>
    </TouchableOpacity>
  );
}
