import React, { useState } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import { useReader } from "@epubjs-react-native/core";
import { Text } from "react-native-paper";
import { contrast } from "./utils";
import * as Progress from "react-native-progress";
import { COLORS } from "../../constants";

export function Footer() {
  const { currentLocation, totalLocations, theme } = useReader();
  const { width } = useWindowDimensions();
  const [textWidth, setTextWidth] = useState(0);

  const progressBarWidth = width - 40 - textWidth - 10;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.body.background,
        },
      ]}
    >
      <Text
        style={[
          styles.location,
          {
            color:
              contrast[theme.body.background as keyof typeof contrast] ||
              "#000",
          },
        ]}
        variant="labelMedium"
        onLayout={(e) => setTextWidth(e.nativeEvent.layout.width)}
      >
        {currentLocation ? currentLocation.start.location : 0}/{totalLocations}
      </Text>
      <Progress.Bar
        progress={(currentLocation?.start.location ?? 0) / totalLocations}
        borderWidth={0}
        color={COLORS.primary}
        width={progressBarWidth}
        unfilledColor={
          theme.body.background === "#000000" ? "#35383f" : "#e0e0e0"
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  location: {
    letterSpacing: 1,
  },
});
