import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator,
  ScrollView,
  Dimensions,
  TextInput,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "../components/ui/Button";
import AccentButton from "../components/ui/AccentButton";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import BookCard from "../components/cards/BookCard";
import HorizontalBookCard from "../components/cards/HorizontalBookCard";
import { Routes } from "../navigation/routes";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import useSettingsStore from "../store/settingsStore";
import SearchBox from "../components/ui/SearchBox";
import CheckBox from "../components/ui/CheckBox";
import RadioButton from "../components/ui/RadioButton";
import { BookDto } from "../api/dto/book/book.dto";
import genreService from "../api/services/genreService";
import { GenreDto } from "../api/dto/genre/genre.dto";
import bookService from "../api/services/bookservice";

type Props = NativeStackScreenProps<Routes, "search">;
let timeout: NodeJS.Timeout | null = null;
const debounce = (func: () => void, delay: number) => {
  if (timeout) {
    clearTimeout(timeout);
  }
  timeout = setTimeout(func, delay);
};

export default function SearchScreen({ route }: Props) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const [books, setBooks] = useState<BookDto[]>([]);
  const [genres, setGenres] = useState<GenreDto[]>([]);
  const [checkedGenres, setCheckedGenres] = useState<GenreDto[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchText, setSearchText] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortSelected, setSortSelected] = useState<
    "price" | "priceDesc" | "rating" | "ratingDesc" | "releaseDesc"
  >("releaseDesc");
  const [ratingSelected, setRatingSelected] = useState<
    "all" | "four" | "fourHalf"
  >("all");
  const [showInGrid, setShowInGrid] = useState(true);
  const inputRef = useRef<TextInput>(null);
  const widthButton =
    (Dimensions.get("window").width - (SIZES.ph * 2 + 16)) / 2;

  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  useEffect(() => {
    fetchGenres().then(() => {
      fetchBooks();
    });
  }, []);

  useEffect(() => {
    debounce(() => {
      if (genres.length > 0 && checkedGenres.length > 0) {
        fetchBooks();
      }
    }, 200);
  }, [searchText, genres, checkedGenres, sortSelected, ratingSelected]);

  const fetchBooks = useCallback(async () => {
    setIsLoading(true);
    const g =
      genres.length === checkedGenres.length
        ? undefined
        : checkedGenres.map((g) => g.id);
    const response = await bookService.get({
      ...(searchText !== "" && { search: searchText }),
      ...(g !== undefined && { genres: g }),
      sort: sortSelected,
      ...(ratingSelected !== "all" && { rating: ratingSelected }),
    });
    if (response.state === "success") setBooks(response.data.books);
    setIsLoading(false);
  }, [
    searchText,
    genres,
    checkedGenres,
    sortSelected,
    ratingSelected,
    setBooks,
    setIsLoading,
  ]);

  const fetchGenres = useCallback(async () => {
    const response = await genreService.get();

    if (response.state === "success") {
      setGenres(response.data.genres);
      route.params?.genre
        ? setCheckedGenres([
            ...response.data.genres.filter(
              (g) => g.id === route.params.genre?.id,
            ),
          ])
        : setCheckedGenres(response.data.genres);
    }
  }, [setGenres]);

  return !showFilters ? (
    <View
      style={{
        ...styles.container,
        backgroundColor: isDarkMode
          ? COLORS.darkBackground
          : COLORS.lightBackground,
      }}
    >
      <View style={styles.header}>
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
        <SearchBox
          inputRef={(ref: TextInput) => {
            if (ref) inputRef.current = ref;
          }}
          style={{ flex: 1, marginLeft: 15 }}
          value={searchText}
          onChangeText={setSearchText}
          onFilterPress={() => {
            setShowFilters(true);
          }}
        />
      </View>
      <View
        style={{
          marginVertical: 15,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontFamily: FONT.bold,
            fontSize: 20,
            color: isDarkMode ? COLORS.white : COLORS.black,
          }}
        >
          {i18n.t("SSShowIn")}
        </Text>
        <View style={{ flexDirection: "row", gap: 20 }}>
          <TouchableOpacity
            onPress={() => {
              setShowInGrid(true);
            }}
          >
            <Image
              source={showInGrid ? icons.viewFill : icons.view}
              style={{ width: 20, height: 20, resizeMode: "contain" }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setShowInGrid(false);
            }}
          >
            <Image
              source={!showInGrid ? icons.listFill : icons.list}
              style={{ width: 20, height: 20, resizeMode: "contain" }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ marginBottom: 15, flex: 1 }}>
        {isLoading ? (
          <View
            style={{ alignItems: "center", justifyContent: "center", flex: 1 }}
          >
            <ActivityIndicator color={COLORS.primary} size="large" />
          </View>
        ) : books.length === 0 ? (
          <View
            style={{ alignItems: "center", justifyContent: "center", flex: 1 }}
          >
            <Text
              style={{
                color: isDarkMode ? COLORS.white : COLORS.black,
                fontFamily: FONT.regular,
                fontSize: 16,
              }}
            >
              {i18n.t("SSNoResultsFound")}
            </Text>
            <Text
              style={{
                color: isDarkMode ? COLORS.white : COLORS.black,
                fontFamily: FONT.regular,
                fontSize: 16,
              }}
            >
              {i18n.t("SSNoResultsFoundSubtitle")}
            </Text>
          </View>
        ) : showInGrid ? (
          <FlatList
            key={0}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            data={books}
            numColumns={2}
            keyExtractor={(item: BookDto) => item.id}
            contentContainerStyle={{ gap: 20 }}
            columnWrapperStyle={{ gap: 15 }}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                onPress={() => {
                  navigation.navigate("bookdetails", { id: item.id });
                }}
              />
            )}
          />
        ) : (
          <FlatList
            key={1}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            data={books}
            keyExtractor={(item: BookDto) => item.id}
            contentContainerStyle={{ gap: 20 }}
            renderItem={({ item }) => (
              <HorizontalBookCard
                book={item}
                onPress={() => {
                  navigation.navigate("bookdetails", { id: item.id });
                }}
              />
            )}
          />
        )}
      </View>
    </View>
  ) : (
    <View
      style={{
        ...styles.container,
        backgroundColor: isDarkMode
          ? COLORS.darkBackground
          : COLORS.lightBackground,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TouchableOpacity
          onPress={() => {
            setShowFilters(false);
          }}
        >
          <Image
            source={isDarkMode ? icons.crossLight : icons.cross}
            style={{ width: 22, height: 22 }}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: FONT.bold,
            color: isDarkMode ? COLORS.white : COLORS.black,
            fontSize: 24,
            marginLeft: 15,
          }}
        >
          {i18n.t("SSFilter")}
        </Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            borderWidth: 2,
            borderRadius: 15,
            borderColor: isDarkMode ? "#35383f" : "#eeeeee",
            backgroundColor: isDarkMode ? "#1f222a" : "#fafafa",
            padding: 20,
            gap: 15,
            marginTop: 15,
          }}
        >
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 20,
            }}
          >
            {i18n.t("SSSort")}
          </Text>
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSNewReleases")}
            checked={sortSelected === "releaseDesc"}
            onPress={() => {
              setSortSelected("releaseDesc");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSHighestRating")}
            checked={sortSelected === "ratingDesc"}
            onPress={() => {
              setSortSelected("ratingDesc");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSLowestRating")}
            checked={sortSelected === "rating"}
            onPress={() => {
              setSortSelected("rating");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSHighestPrice")}
            checked={sortSelected === "priceDesc"}
            onPress={() => {
              setSortSelected("priceDesc");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSLowestPrice")}
            checked={sortSelected === "price"}
            onPress={() => {
              setSortSelected("price");
            }}
          />
        </View>
        <View
          style={{
            borderWidth: 2,
            borderRadius: 15,
            borderColor: isDarkMode ? "#35383f" : "#eeeeee",
            backgroundColor: isDarkMode ? "#1f222a" : "#fafafa",
            padding: 20,
            gap: 15,
            marginTop: 15,
          }}
        >
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 20,
            }}
          >
            {i18n.t("SSRating")}
          </Text>
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SSAll")}
            checked={ratingSelected === "all"}
            onPress={() => {
              setRatingSelected("all");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SS45")}
            checked={ratingSelected === "fourHalf"}
            onPress={() => {
              setRatingSelected("fourHalf");
            }}
          />
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <RadioButton
            title={i18n.t("SS40")}
            checked={ratingSelected === "four"}
            onPress={() => {
              setRatingSelected("four");
            }}
          />
        </View>
        <View
          style={{
            borderWidth: 2,
            borderRadius: 15,
            borderColor: isDarkMode ? "#35383f" : "#eeeeee",
            backgroundColor: isDarkMode ? "#1f222a" : "#fafafa",
            padding: 20,
            gap: 15,
            marginTop: 15,
          }}
        >
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 20,
            }}
          >
            {i18n.t("SSGenre")}
          </Text>
          <View
            style={{
              backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
              height: 2,
            }}
          />
          <CheckBox
            title={i18n.t("SSAll")}
            checked={checkedGenres.length === genres.length}
            onPress={() => {
              if (checkedGenres.length === genres.length) {
                setCheckedGenres([]);
              } else {
                setCheckedGenres(genres);
              }
            }}
          />
          {genres.map((item, index) => (
            <View key={item.id} style={{ gap: 15 }}>
              <View
                style={{
                  backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
                  height: 2,
                }}
              />
              <CheckBox
                title={item.name}
                checked={!!checkedGenres.find((g) => g.id === item.id)}
                onPress={() => {
                  if (checkedGenres.find((g) => g.id === item.id)) {
                    setCheckedGenres(
                      checkedGenres.filter((genre) => genre.id !== item.id),
                    );
                  } else {
                    setCheckedGenres([...checkedGenres, item]);
                  }
                }}
              />
            </View>
          ))}
        </View>
      </ScrollView>
      <View
        style={{
          borderTopColor: isDarkMode ? "#33363d" : "rgba(0,0,0,0.1)",
          borderTopWidth: 1,
          paddingTop: SIZES.ph,
          paddingBottom: SIZES.pb,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <AccentButton
            title={i18n.t("SSResetButton")}
            style={{ width: widthButton }}
            onPress={() => {
              setSortSelected("releaseDesc");
              setRatingSelected("all");
              setCheckedGenres(genres);
            }}
          />
          <Button
            title={i18n.t("SSApplyButton")}
            showShadow={true}
            onPress={() => {
              setShowFilters(false);
              fetchBooks();
            }}
            style={{ width: widthButton }}
          />
        </View>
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
