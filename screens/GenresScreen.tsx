import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useNavigation } from "@react-navigation/native";
import GenreCard from "../components/cards/GenreCard";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import useSettingsStore from "../store/settingsStore";
import genreService from "../api/services/genreService";
import { GenreDto } from "../api/dto/genre/genre.dto";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";

export default function GenresScreen() {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const windowWidth = Dimensions.get("window").width;
  const [genres, setGenres] = useState<GenreDto[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const fetchGenres = useCallback(async () => {
    setIsLoading(true);
    const response = await genreService.get();
    if (response.state === "success") {
      setGenres(response.data.genres);
    }
    setIsLoading(false);
  }, [setIsLoading, setGenres]);

  useEffect(() => {
    fetchGenres();
  }, []);

  return (
    <View
      style={{
        ...styles.container,
        backgroundColor: isDarkMode
          ? COLORS.darkBackground
          : COLORS.lightBackground,
      }}
    >
      <View style={styles.header}>
        <View style={styles.title}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}
          >
            <Image
              source={isDarkMode ? icons.backLight : icons.back}
              style={{ width: 25, height: 25 }}
            />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 24,
              marginLeft: 20,
            }}
          >
            {i18n.t("HSGenre")}
          </Text>
        </View>
      </View>
      {isLoading ? (
        <View
          style={{ alignItems: "center", justifyContent: "center", flex: 1 }}
        >
          <ActivityIndicator color={COLORS.primary} size="large" />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl onRefresh={fetchGenres} refreshing={isLoading} />
          }
          contentContainerStyle={{
            flex: 1,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 12,
            marginTop: 35,
          }}
        >
          {genres.map((item, index) => (
            <GenreCard
              genre={item}
              key={item.id}
              style={{
                height: (windowWidth - 50 - 12) / 2 / 2,
                width: (windowWidth - 50 - 12) / 2,
              }}
              onPress={() => {
                navigation.navigate("search", { genre: item });
              }}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: SIZES.pt,
    paddingHorizontal: SIZES.ph,
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    flexDirection: "row",
    alignItems: "center",
  },
});
