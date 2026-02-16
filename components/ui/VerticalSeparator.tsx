import { View } from "react-native";

interface VerticalSeparatorProps {
  isDarkMode: boolean;
  width?: number;
}

const VerticalSeparator = ({
  isDarkMode,
  width = 1,
}: VerticalSeparatorProps) => {
  return (
    <View
      style={{
        width: width,
        backgroundColor: isDarkMode ? "#fff" : "rgba(0,0,0,0.1)",
      }}
    />
  );
};

export default VerticalSeparator;
