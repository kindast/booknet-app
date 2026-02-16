import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { useReader } from "@epubjs-react-native/core";
import { IconButton, MD3Colors } from "react-native-paper";
import { MAX_FONT_SIZE, MIN_FONT_SIZE } from "./utils";

interface HeaderProps {
  currentFontSize: number;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  switchFontFamily: () => void;
  switchTheme: () => void;
  onOpenTableOfContents?: () => void;
}

export function Header({
  currentFontSize,
  increaseFontSize,
  decreaseFontSize,
  switchFontFamily,
  switchTheme,
  onOpenTableOfContents,
}: HeaderProps) {
  const navigation = useNavigation();
  const { theme } = useReader();

  const [showSettings, setShowSettings] = useState(false);

  return (
    <View style={styles.container}>
      <IconButton
        icon="arrow-left"
        iconColor={MD3Colors.neutral50}
        size={22}
        onPress={() => navigation.goBack()}
      />

      <View style={styles.actions}>
        {showSettings && (
          <TouchableOpacity
            onPress={switchTheme}
            style={{
              ...styles.themeIcon,
              borderColor: MD3Colors.neutral50,
              backgroundColor: theme.body.background,
            }}
          />
        )}

        {showSettings && (
          <IconButton
            icon="format-font-size-increase"
            iconColor={MD3Colors.neutral50}
            size={20}
            onPress={increaseFontSize}
            disabled={currentFontSize === MAX_FONT_SIZE}
          />
        )}

        {showSettings && (
          <IconButton
            icon="format-font-size-decrease"
            iconColor={MD3Colors.neutral50}
            size={20}
            onPress={decreaseFontSize}
            disabled={currentFontSize === MIN_FONT_SIZE}
          />
        )}

        {showSettings && (
          <IconButton
            icon="format-font"
            iconColor={MD3Colors.neutral50}
            size={20}
            onPress={switchFontFamily}
          />
        )}

        {!showSettings && false && (
          <IconButton
            icon="format-list-bulleted-square"
            iconColor={MD3Colors.neutral50}
            size={20}
            onPress={onOpenTableOfContents}
          />
        )}

        <IconButton
          icon={showSettings ? "cog" : "cog-outline"}
          iconColor={MD3Colors.neutral50}
          size={20}
          onPress={() => setShowSettings((oldState) => !oldState)}
        />

        <IconButton
          icon="format-list-bulleted-square"
          size={20}
          animated
          onPress={onOpenTableOfContents}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 10,
  },
  themeIcon: {
    width: 24,
    height: 24,
    borderRadius: 32,
    borderWidth: 2,
    marginRight: 10,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
