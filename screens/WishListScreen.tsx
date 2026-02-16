import {
  Image,
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import useSettingsStore from "../store/settingsStore";
import bookService from "../api/services/bookservice";
import { BookDto } from "../api/dto/book/book.dto";
import WishListBookCard from "../components/cards/WishListBookCard";

export default function WishListScreen() {
  const isDarkMode = useSettingsStore((state) => state.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const [books, setBooks] = useState<BookDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const locale = useSettingsStore((state) => state.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const fetchWishlist = useCallback(async () => {
    setIsLoading(true);
    const response = await bookService.getWishlist();
    if (response.state === "success") {
      setBooks(response.data.books);
    } else {
      setBooks([]);
    }
    setIsLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchWishlist();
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
            {i18n.t("WLSTitle")}
          </Text>
        </View>
      </View>
      <View style={{ marginTop: 15, flex: 1 }}>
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
              {i18n.t("WLSNoBooks")}
            </Text>
          </View>
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={books}
            renderItem={({ item }) => (
              <WishListBookCard
                book={item}
                onPress={() => {
                  navigation.navigate("bookdetails", { id: item.id });
                }}
                style={{ marginBottom: 15 }}
                onRemoveWishlist={() => {
                  bookService.addToWishlist(item.id).then((response) => {
                    setBooks(books.filter((book) => book.id !== item.id));
                  });
                }}
              />
            )}
          />
        )}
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
