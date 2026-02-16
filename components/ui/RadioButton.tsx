import { Image, Text, TouchableOpacity, View } from "react-native";
import { COLORS, FONT, icons } from "../../constants";
import useSettingsStore from "../../store/settingsStore";

interface RadioButtonProps {
  title: string;
  checked: boolean;
  onPress: () => void;
}

export default function RadioButton({
  title,
  checked,
  onPress,
}: RadioButtonProps) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ flexDirection: "row", gap: 15, alignItems: "center" }}>
        <Image
          source={checked ? icons.radioFill : icons.radioEmpty}
          style={{ width: 25, height: 25, resizeMode: "contain" }}
        />
        <Text
          style={{
            fontFamily: FONT.bold,
            fontSize: 18,
            color: isDarkMode ? COLORS.white : COLORS.black,
          }}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
