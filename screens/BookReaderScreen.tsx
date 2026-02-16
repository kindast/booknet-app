import { useState, useRef, useEffect, useCallback, use } from "react";
import { useWindowDimensions, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Reader, Themes, useReader } from "@epubjs-react-native/core";
import { useFileSystem } from "@epubjs-react-native/expo-file-system";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import LoadingComponent from "../components/ui/LoadingComponent";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Header } from "../components/bookreader/Header";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  MAX_FONT_SIZE,
  themes,
  MIN_FONT_SIZE,
  availableFonts,
} from "../components/bookreader/utils";
import { Footer } from "../components/bookreader/Footer";
import BottomSheetModal from "@gorhom/bottom-sheet/lib/typescript/components/bottomSheetModal/BottomSheetModal";
import { TableOfContents } from "../components/bookreader/TableOfContents";

type Props = NativeStackScreenProps<Routes, "bookreader">;

export default function BookReaderScreen({ route }: Props) {
  const { width, height } = useWindowDimensions();
  const { fileUri, book } = route.params;
  const insets = useSafeAreaInsets();
  const [isFullScreen, setIsFullScreen] = useState(true);
  const [showFooter, setShowFooter] = useState(false);
  const [currentFontSize, setCurrentFontSize] = useState(14);
  const [currentFontFamily, setCurrentFontFamily] = useState(availableFonts[0]);
  const {
    theme,
    changeFontSize,
    changeFontFamily,
    changeTheme,
    goToLocation,
    currentLocation,
    progress,
  } = useReader();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  if (!fileUri) return <Text>Файл не загружен</Text>;

  // Сохранение прогресса каждые 5 сек или при смене главы
  useEffect(() => {
    if (progress > 0 && currentLocation) {
      const saveProgress = async () => {
        const key = `epub_progress_${book.id}`;
        await AsyncStorage.setItem(
          key,
          JSON.stringify({
            progress: Math.round(progress * 100),
            cfi: currentLocation,
            updatedAt: Date.now(),
          }),
        );
        console.log("Прогресс сохранён:", progress);
      };

      const timer = setInterval(saveProgress, 5000); // Автосейв
      return () => clearInterval(timer);
    }
  }, [progress, currentLocation, book]);

  // Восстановление прогресса при открытии книги
  const restoreProgress = useCallback(async () => {
    const key = `epub_progress_${book.id}`;
    const saved = await AsyncStorage.getItem(key);
    console.log("Восстанавливаем прогресс для книги", book.title);
    if (saved) {
      const data = JSON.parse(saved);
      if (data.cfi) {
        goToLocation(data.cfi.start.cfi);
        console.log("Прогресс восстановлен");
      }
    }
  }, [book, goToLocation]);

  const increaseFontSize = useCallback(async () => {
    if (currentFontSize < MAX_FONT_SIZE) {
      setCurrentFontSize(currentFontSize + 1);
      changeFontSize(`${currentFontSize + 1}px`);
      await AsyncStorage.setItem("font-size", `${currentFontSize}`);
      console.log("Увеличиваем размер шрифта:", currentFontSize + 1);
    }
  }, [currentFontSize, changeFontSize]);

  const decreaseFontSize = useCallback(async () => {
    if (currentFontSize > MIN_FONT_SIZE) {
      setCurrentFontSize(currentFontSize - 1);
      changeFontSize(`${currentFontSize - 1}px`);
      await AsyncStorage.setItem("font-size", `${currentFontSize}`);
      console.log("Уменьшаем размер шрифта:", currentFontSize - 1);
    }
  }, [currentFontSize, changeFontSize]);

  const switchTheme = useCallback(async () => {
    const index = Object.values(themes).indexOf(theme);
    const nextTheme =
      Object.values(themes)[(index + 1) % Object.values(themes).length];

    changeTheme(nextTheme);
    await AsyncStorage.setItem(
      "theme",
      `${Object.values(themes).indexOf(nextTheme)}`,
    );
    console.log("Смена темы на:", nextTheme);
  }, [changeTheme, theme]);

  const switchFontFamily = useCallback(async () => {
    const index = availableFonts.indexOf(currentFontFamily);
    const nextFontFamily = availableFonts[(index + 1) % availableFonts.length];

    setCurrentFontFamily(nextFontFamily);
    changeFontFamily(nextFontFamily);
    await AsyncStorage.setItem("font-family", nextFontFamily);
    console.log("Смена шрифта на:", nextFontFamily);
  }, [changeFontFamily, currentFontFamily]);

  const loadSettings = useCallback(async () => {
    const savedFontSize = await AsyncStorage.getItem("font-size");
    const savedThemeIndex = await AsyncStorage.getItem("theme");
    const savedFontFamily = await AsyncStorage.getItem("font-family");
    console.log(
      "Загружаем настройки: размер шрифта",
      savedFontSize,
      "тема",
      savedThemeIndex,
      "шрифт",
      savedFontFamily,
    );
    if (savedFontSize) {
      setCurrentFontSize(parseInt(savedFontSize));
      changeFontSize(`${savedFontSize}px`);
    }
    if (savedThemeIndex) {
      const themeIndex = parseInt(savedThemeIndex);
      const theme = Object.values(themes)[themeIndex];
      changeTheme(theme);
    }
    if (savedFontFamily && availableFonts.includes(savedFontFamily)) {
      setCurrentFontFamily(savedFontFamily);
      changeFontFamily(savedFontFamily);
    }
  }, [changeFontSize, changeTheme]);

  return (
    <GestureHandlerRootView
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
        backgroundColor: theme.body.background,
      }}
    >
      {!isFullScreen && (
        <Header
          currentFontSize={currentFontSize}
          increaseFontSize={increaseFontSize}
          decreaseFontSize={decreaseFontSize}
          switchTheme={switchTheme}
          switchFontFamily={switchFontFamily}
          onOpenTableOfContents={() => bottomSheetRef.current?.present()}
        />
      )}
      <Reader
        src={fileUri}
        width={width}
        height={height * 0.85}
        fileSystem={useFileSystem}
        defaultTheme={Themes.LIGHT}
        allowScriptedContent={true}
        allowPopups={true}
        waitForLocationsReady={true}
        onDoubleTap={() => {
          setIsFullScreen((prev) => !prev);
        }}
        renderLoadingFileComponent={() => (
          <LoadingComponent title="Загрузка книги..." />
        )}
        renderOpeningBookComponent={() => {
          return (
            <LoadingComponent
              title="Открытие книги..."
              style={{ backgroundColor: theme.body.background }}
            />
          );
        }}
        onReady={() => {
          loadSettings();
        }}
        onLocationsReady={() => {
          restoreProgress();
          setIsFullScreen(false);
          setShowFooter(true);
        }}
      />

      {!isFullScreen && (
        <TableOfContents
          ref={bottomSheetRef}
          onPressSection={(section) => {
            goToLocation(section.href);
            bottomSheetRef.current?.dismiss();
          }}
          onClose={() => bottomSheetRef.current?.dismiss()}
        />
      )}

      {showFooter && <Footer />}
    </GestureHandlerRootView>
  );
}
