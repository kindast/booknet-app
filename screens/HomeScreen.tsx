import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import useSettingsStore from "../store/settingsStore";
import BookCard from "../components/cards/BookCard";
import DetailsButton from "../components/ui/DetailsButton";
import GenreCard from "../components/cards/GenreCard";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import { BookDto } from "../api/dto/book/book.dto";
import { GenreDto } from "../api/dto/genre/genre.dto";
import bookService from "../api/services/bookservice";
import genreService from "../api/services/genreService";

export default function HomeScreen() {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const [books, setBooks] = useState<BookDto[]>([]);
  const [genres, setGenres] = useState<GenreDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;
  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    const response = await bookService.get();

    if (response.state === "success") setBooks(response.data.books);

    setIsLoading(false);
  }, [setBooks, setIsLoading]);

  const fetchGenres = useCallback(async () => {
    const response = await genreService.get();

    if (response.state === "success") setGenres(response.data.genres);
  }, [setGenres]);

  useFocusEffect(
    useCallback(() => {
      fetchBooks();
      fetchGenres();
    }, []),
  );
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
        <View style={styles.logo}>
          <Image
            source={icons.logo}
            style={{ height: 25, width: 25, resizeMode: "contain" }}
          />
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 24,
              marginLeft: 15,
            }}
          >
            BookNet
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("search", {});
          }}
        >
          <Image
            source={isDarkMode ? icons.searchLight : icons.search}
            style={{ width: 25, height: 25 }}
          />
        </TouchableOpacity>
      </View>
      <View style={{ marginTop: 35, flexDirection: "row" }}>
        {isLoading ? (
          <View
            style={{ alignItems: "center", justifyContent: "center", flex: 1 }}
          >
            <ActivityIndicator color={COLORS.primary} size="large" />
          </View>
        ) : (
          <FlatList
            refreshControl={
              <RefreshControl
                refreshing={isLoading}
                onRefresh={() => {
                  fetchBooks();
                }}
              />
            }
            horizontal
            showsHorizontalScrollIndicator={false}
            data={books}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                onPress={() => {
                  navigation.navigate("bookdetails", { id: item.id });
                }}
                style={{ marginLeft: 12 }}
              />
            )}
          />
        )}
      </View>
      <View style={{ marginTop: 25 }}>
        <DetailsButton
          title={i18n.t("HSGenre")}
          onPress={() => {
            navigation.navigate("genres");
          }}
        />

        <FlatList
          style={{ marginTop: 15 }}
          horizontal
          data={genres}
          renderItem={({ item }) => (
            <GenreCard
              genre={item}
              key={item.id}
              style={{ marginRight: 12, width: 160, height: 80 }}
              onPress={() => {
                navigation.navigate("search", { genre: item });
              }}
            />
          )}
        />
      </View>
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
  logo: {
    flexDirection: "row",
    alignItems: "center",
  },
});
