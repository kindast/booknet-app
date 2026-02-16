import { View, Text, StyleSheet } from "react-native";
import * as Progress from "react-native-progress";
import { COLORS, FONT } from "../../constants";

interface RatingBarProps {
  rating: number;
  progress: number;
  isDarkMode: boolean;
}

const RatingBar = ({ rating, progress, isDarkMode }: RatingBarProps) => {
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.text,
          {
            color: isDarkMode ? COLORS.white : COLORS.black,
            fontFamily: FONT.regular,
          },
        ]}
      >
        {rating}
      </Text>
      <Progress.Bar
        progress={progress}
        borderWidth={0}
        color={COLORS.primary}
        unfilledColor={isDarkMode ? "#35383f" : "#e0e0e0"}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  text: {
    fontSize: 16,
  },
});

export default RatingBar;
