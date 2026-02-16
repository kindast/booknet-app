/* eslint-disable react/no-array-index-key */
/* eslint-disable @typescript-eslint/no-use-before-define */
import { Section as SectionType, useReader } from "@epubjs-react-native/core";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { IconButton, MD3Colors, Text } from "react-native-paper";
import { contrast } from "./utils";
import { COLORS } from "../../constants";

interface Props {
  isCurrentSection: boolean;
  section: SectionType;
  onPress: (section: SectionType) => void;
}

function Section({ isCurrentSection, section, onPress }: Props) {
  const { theme } = useReader();

  return (
    <TouchableOpacity
      key={section.id}
      style={styles.container}
      onPress={() => onPress(section)}
    >
      <View style={styles.icon}>
        <IconButton
          icon="book-marker"
          size={24}
          iconColor={isCurrentSection ? COLORS.primary : COLORS.black}
        />
      </View>

      <View style={styles.info}>
        <Text
          style={{
            ...styles.name,
            color: isCurrentSection ? COLORS.primary : COLORS.black,
          }}
        >
          {section?.label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    justifyContent: "center",
    alignItems: "center",
  },
  info: {},
  chapter: { marginBottom: 2 },
  name: { fontStyle: "italic" },
  highlight: { backgroundColor: "yellow" },
});

export default Section;
