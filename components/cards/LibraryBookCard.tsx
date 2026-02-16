import { Image, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { API_BASE_URL, COLORS, FONT, icons } from "../../constants";
import {
  Menu,
  MenuTrigger,
  MenuOption,
  MenuOptions,
} from "react-native-popup-menu";
import { useNavigation } from "@react-navigation/native";
import useSettingsStore from "../../store/settingsStore";
import { BookDto } from "../../api/dto/book/book.dto";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../../navigation/routes";
import * as Progress from "react-native-progress";
import { useCallback, useEffect, useState } from "react";
import * as FileSystem from "expo-file-system/legacy";
import useAuthStore from "../../store/authStore";

interface LibraryBookCardProps {
  book: BookDto;
  style?: ViewStyle;
  onMarkFinished?: () => void;
}

export default function LibraryBookCard({
  book,
  style,
  onMarkFinished,
}: LibraryBookCardProps) {
  const [progress, setProgress] = useState(0.0);
  const [downloading, setDownloading] = useState(false);
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileExists, setFileExists] = useState(false);
  const isDarkMode = useSettingsStore((state) => state.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();

  const fileName = `${book.id}.epub`;
  const fileUriLocal = `${FileSystem.documentDirectory}${fileName}`;

  const checkFileExists = useCallback(async () => {
    try {
      const fileInfo = await FileSystem.getInfoAsync(fileUriLocal);
      setFileExists(fileInfo.exists);
      if (fileInfo.exists) {
        setFileUri(fileUriLocal);
      }
    } catch (e) {
      setFileExists(false);
    }
  }, []);

  const downloadBook = useCallback(async () => {
    setDownloading(true);
    setProgress(0);

    const downloadResumable = FileSystem.createDownloadResumable(
      API_BASE_URL + `/api/books/${book.id}/file`,
      fileUriLocal,
      {
        headers: {
          Authorization: `Bearer ${useAuthStore.getState().accessToken}`,
        },
      },
      ({ totalBytesWritten, totalBytesExpectedToWrite }) => {
        const prog = totalBytesWritten / totalBytesExpectedToWrite;
        setProgress(prog);
      },
    );

    try {
      const result = await downloadResumable.downloadAsync();
      setFileUri(result?.uri || null);
      setFileExists(true);
    } catch (e) {
      console.error("Ошибка скачивания:", e);
    } finally {
      setDownloading(false);
    }
  }, [book]);

  useEffect(() => {
    checkFileExists();
  }, [book]);

  return (
    <TouchableOpacity
      onPress={() => {
        if (!fileUri) {
          downloadBook();
          return;
        }
        navigation.navigate("bookreader", {
          book: book,
          fileUri: fileUri ?? "",
        });
      }}
    >
      <View
        style={{
          ...style,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", gap: 15 }}>
          <Image
            source={{
              uri: API_BASE_URL + book.coverUrl,
            }}
            style={{
              width: 90,
              height: 138,
              resizeMode: "stretch",
              borderRadius: 11,
              backgroundColor: isDarkMode ? "#e0e0e2" : "#767575",
            }}
          />
          <View>
            <Text
              adjustsFontSizeToFit
              style={{
                fontSize: 18,
                fontFamily: FONT.bold,
                color: isDarkMode ? COLORS.white : COLORS.black,
                marginTop: 8,
                maxWidth: 240,
                maxHeight: 80,
              }}
            >
              {book.title}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 5,
              }}
            >
              <Image
                source={isDarkMode ? icons.starLight : icons.star}
                style={{ width: 14, height: 14 }}
              />
              <Text
                style={{
                  color: isDarkMode ? "#e0e0e2" : "#767575",
                  fontSize: 14,
                  fontFamily: FONT.bold,
                  marginLeft: 8,
                }}
              >
                {book.rating}
              </Text>
            </View>
            <Text
              style={{
                color: isDarkMode ? "#e0e0e2" : "#767575",
                fontSize: 14,
                fontFamily: FONT.bold,
                marginTop: 5,
              }}
            >
              {book.price}₽
            </Text>
            {downloading && (
              <Progress.Bar
                progress={progress}
                borderWidth={0}
                color={COLORS.primary}
                unfilledColor={isDarkMode ? "#35383f" : "#e0e0e0"}
              />
            )}
          </View>
          {!fileExists && !downloading && (
            <View>
              <TouchableOpacity
                onPress={downloadBook}
                disabled={downloading}
                style={{ marginTop: 20 }}
              >
                <View
                  style={{
                    backgroundColor: COLORS.primary,
                    padding: 10,
                    borderRadius: 10,
                    marginTop: 20,
                  }}
                >
                  <Image
                    source={icons.download}
                    style={{ width: 18, height: 18, resizeMode: "contain" }}
                  />
                </View>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <Menu
          style={{
            alignItems: "center",
            justifyContent: "center",
            display: "none",
          }}
        >
          <MenuTrigger>
            <View style={{ gap: 2, padding: 20, paddingRight: 0 }}>
              <View
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 100,
                  backgroundColor: isDarkMode ? COLORS.white : COLORS.black,
                }}
              />
              <View
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 100,
                  backgroundColor: isDarkMode ? COLORS.white : COLORS.black,
                }}
              />
              <View
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 100,
                  backgroundColor: isDarkMode ? COLORS.white : COLORS.black,
                }}
              />
            </View>
          </MenuTrigger>
          <MenuOptions
            optionsContainerStyle={{ borderRadius: 20, paddingHorizontal: 20 }}
          >
            <MenuOption onSelect={onMarkFinished}>
              <View
                style={{
                  flexDirection: "row",
                  gap: 15,
                  paddingVertical: 15,
                }}
              >
                <Image
                  source={isDarkMode ? icons.documentLight : icons.document}
                  style={{ width: 18, height: 18, resizeMode: "contain" }}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: FONT.regular,
                    color: isDarkMode ? COLORS.white : COLORS.black,
                  }}
                >
                  Mark as Finished
                </Text>
              </View>
            </MenuOption>
            <View
              style={{
                height: 1,
                backgroundColor: isDarkMode ? "#34363c" : "#efedef",
              }}
            />
            <MenuOption
              onSelect={() => {
                navigation.navigate("bookdetails", { id: book.id });
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  gap: 15,
                  paddingVertical: 15,
                }}
              >
                <Image
                  source={isDarkMode ? icons.infoLight : icons.info}
                  style={{ width: 18, height: 18, resizeMode: "contain" }}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontFamily: FONT.regular,
                    color: isDarkMode ? COLORS.white : COLORS.black,
                  }}
                >
                  About Ebook
                </Text>
              </View>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>
    </TouchableOpacity>
  );
}
