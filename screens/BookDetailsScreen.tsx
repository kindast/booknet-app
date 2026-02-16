import { useFocusEffect, useNavigation } from "@react-navigation/native";
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ScrollView,
  RefreshControl,
  ImageSourcePropType,
} from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import { API_BASE_URL, COLORS, FONT, SIZES, icons } from "../constants";
import { use, useCallback, useState } from "react";
import Button from "../components/ui/Button";
import DetailsButton from "../components/ui/DetailsButton";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import useSettingsStore from "../store/settingsStore";
import { BookDto } from "../api/dto/book/book.dto";
import { RequestState } from "../api/dto/request-state.dto";
import bookService from "../api/services/bookservice";
import Toast from "react-native-toast-message";
import useAuthStore from "../store/authStore";
import RatingView from "../components/RatingView/RatingView";
import RatingInput from "../components/RatingInput/RatingInput";
import Review from "../components/ui/Review";
import VerticalSeparator from "../components/ui/VerticalSeparator";
import TransparentButton from "../components/ui/TransparentButton";

type Props = NativeStackScreenProps<Routes, "bookdetails">;

export default function BookDetailsScreen({ route }: Props) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const user = useAuthStore((s) => s.user);
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const [rateStars, setRateStars] = useState(0);
  const { id } = route.params;
  const [book, setBook] = useState<RequestState<BookDto>>({ state: "loading" });
  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;
  const updateWishlist = useCallback(
    (isInWishlist: boolean) => {
      if (book.state === "success") {
        setBook({
          state: book.state,
          code: book.code,
          data: {
            ...book.data,
            isInWishlist: isInWishlist,
          },
        });
      }
    },
    [book],
  );

  const fetchBook = useCallback(async () => {
    const response = await bookService.getById(id);
    setBook(response);
  }, [id]);

  const wishlistBook = useCallback(async () => {
    const response = await bookService.addToWishlist(id);
    if (response.state === "success" && book.state === "success") {
      const isWishlisted = !book.data.isInWishlist;
      updateWishlist(isWishlisted);
      Toast.show({
        text1: i18n.t("BDSSuccess"),
        text2: isWishlisted
          ? i18n.t("BDSAddWishlist")
          : i18n.t("BDSRemoveWishlist"),
        position: "bottom",
        type: "success",
      });
    }
  }, [id, book]);

  useFocusEffect(
    useCallback(() => {
      fetchBook();
    }, []),
  );

  return book.state === "loading" || book.state === "error" ? (
    <View
      style={{
        ...styles.container,
        backgroundColor: isDarkMode
          ? COLORS.darkBackground
          : COLORS.lightBackground,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  ) : (
    book.state === "success" && (
      <View
        style={{
          ...styles.container,
          backgroundColor: isDarkMode
            ? COLORS.darkBackground
            : COLORS.lightBackground,
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={book.state !== "success"}
              onRefresh={() => {
                fetchBook();
              }}
            />
          }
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
            {!book.data.isPurchased && (
              <TouchableOpacity
                onPress={() => {
                  wishlistBook();
                }}
              >
                {book.data.isInWishlist ? (
                  <Image
                    source={icons.wishlistFill}
                    style={{ width: 30, height: 30, resizeMode: "contain" }}
                  />
                ) : (
                  <Image
                    source={isDarkMode ? icons.addLight : icons.add}
                    style={{ width: 30, height: 30, resizeMode: "contain" }}
                  />
                )}
              </TouchableOpacity>
            )}
          </View>
          <View style={{ marginTop: 35, flexDirection: "row" }}>
            <Image
              source={{
                uri: API_BASE_URL + book.data.coverUrl,
              }}
              style={{
                height: 230,
                width: 150,
                resizeMode: "stretch",
                borderRadius: 7,
              }}
            />
            <View style={{ marginLeft: 16, flex: 1 }}>
              <Text
                adjustsFontSizeToFit
                style={{
                  fontFamily: FONT.bold,
                  fontSize: 30,
                  color: isDarkMode ? COLORS.white : COLORS.black,
                  maxHeight: 100,
                }}
              >
                {book.state === "success" && book.data.title}
              </Text>
              <Text
                adjustsFontSizeToFit
                style={{
                  fontFamily: FONT.regular,
                  color: COLORS.primary,
                  fontSize: 14,
                  maxHeight: 20,
                  marginTop: 15,
                }}
              >
                {book.state === "success" && book.data.author.fullName}
              </Text>
              <Text
                adjustsFontSizeToFit
                style={{
                  fontFamily: FONT.regular,
                  color: isDarkMode ? "#e0e0e0" : "#6f6f6f",
                  fontSize: 14,
                  maxHeight: 20,
                  marginTop: 15,
                }}
              >
                {i18n.t("BDSReleased")}{" "}
                {book.state === "success" && book.data.formatDate}
              </Text>
              <View
                style={{
                  marginTop: 15,
                  flexDirection: "row",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {book.state === "success" &&
                  book.data.genres.map((genre, index) => (
                    <View
                      key={index}
                      style={{
                        backgroundColor: isDarkMode ? "#35383f" : "#eeeeee",
                        paddingVertical: 6,
                        paddingHorizontal: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 6,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: FONT.regular,
                          fontSize: 10,
                          color: isDarkMode ? "#e0e0e0" : "#737373",
                        }}
                      >
                        {genre.name}
                      </Text>
                    </View>
                  ))}
              </View>
            </View>
          </View>
          <View
            style={{
              marginTop: 24,
              flexDirection: "row",
              justifyContent: "space-around",
            }}
          >
            <InfoItem
              mainText={`${book.data.rating}`}
              subText={book.data.reviews.length + " " + i18n.t("BDSReviews")}
              icon={isDarkMode ? icons.starLight : icons.star}
              isDarkMode={isDarkMode}
            />
            <VerticalSeparator isDarkMode={isDarkMode} />
            <InfoItem
              mainText={book.data.size}
              subText={i18n.t("BDSSize")}
              isDarkMode={isDarkMode}
            />
            <VerticalSeparator isDarkMode={isDarkMode} />
            <InfoItem
              mainText={`${book.data.pages}`}
              subText={i18n.t("BDSPages")}
              isDarkMode={isDarkMode}
            />
            <VerticalSeparator isDarkMode={isDarkMode} />
            <InfoItem
              mainText={`${book.data.purchases}`}
              subText={i18n.t("BDSPurchases")}
              isDarkMode={isDarkMode}
            />
          </View>
          {!book.data.isPurchased ? (
            <Button
              title={i18n.t("BDSBuy") + " " + book.data.price + "₽"}
              style={{ marginTop: 25 }}
              onPress={() => {
                navigation.navigate("paymentmethod", { book: book.data });
              }}
            />
          ) : (
            <Button
              title={i18n.t("BDSRead")}
              style={{ marginTop: 25 }}
              onPress={async () => {
                const fileUriLocal = `${FileSystem.documentDirectory}${book.data.id}.epub`;
                const fileInfo = await FileSystem.getInfoAsync(fileUriLocal);
                if (fileInfo.exists)
                  navigation.navigate("bookreader", {
                    book: book.data,
                    fileUri: fileUriLocal,
                  });
                else navigation.navigate("tabs");
              }}
            />
          )}
          <DetailsButton
            title={i18n.t("BDSAboutThisBook")}
            onPress={() => {
              navigation.navigate("aboutbook", { book: book.data });
            }}
            style={{ marginTop: 25 }}
          />
          <Text
            numberOfLines={4}
            style={{
              fontFamily: FONT.regular,
              fontSize: 18,
              color: isDarkMode ? "#e0e0e0" : "#6f6f6f",
              textAlign: "justify",
              marginTop: 25,
            }}
          >
            {book.data.description}
          </Text>
          <DetailsButton
            title={i18n.t("BDSRatingsAndReviews")}
            onPress={() => {
              navigation.navigate("reviews", { book: book.data });
            }}
            style={{ marginTop: 30 }}
          />
          <RatingView book={book.data} isDarkMode={isDarkMode} i18n={i18n} />
          <View
            style={{
              height: 1,
              backgroundColor: isDarkMode ? "#35383f" : "rgba(0,0,0,0.1)",
              marginVertical: 15,
            }}
          />
          {user !== null &&
          book.data.reviews.filter((r) => r.author.email === user.email)
            .length > 0 ? (
            <View style={{ marginBottom: 15 }}>
              <Review
                review={
                  book.data.reviews.filter(
                    (r) => r.author.email === user.email,
                  )[0]
                }
                isDarkMode={isDarkMode}
              />
              <TransparentButton
                style={{ marginTop: 15, marginBottom: 15 }}
                onPress={() => {
                  navigation.navigate("writereview", {
                    book: book.data,
                    review: book.data.reviews.filter(
                      (r) => r.author.email === user.email,
                    )[0],
                  });
                }}
                title={i18n.t("BDSUpdateReview")}
              />
            </View>
          ) : (
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 20,
                  fontFamily: FONT.bold,
                  color: isDarkMode ? COLORS.white : "#424242",
                }}
              >
                {i18n.t("BDSRateThisBook")}
              </Text>
              <RatingInput
                rateStars={rateStars}
                setRateStars={setRateStars}
                isDarkMode={isDarkMode}
              />
              <TransparentButton
                style={{ marginTop: 15, marginBottom: 15 }}
                onPress={() => {
                  if (!book.data.isPurchased) {
                    Toast.show({
                      text1: i18n.t("WRSWarning"),
                      text2: i18n.t("BDSErrorPurchaseBook"),
                      position: "bottom",
                      type: "info",
                    });
                    return;
                  }
                  navigation.navigate("writereview", {
                    book: book.data,
                    stars: rateStars,
                  });
                }}
                title={i18n.t("BDSWriteReview")}
              />
            </View>
          )}
        </ScrollView>
      </View>
    )
  );
}

interface InfoItemProps {
  mainText: string;
  subText: string;
  isDarkMode: boolean;
  icon?: ImageSourcePropType;
}

const InfoItem = ({ mainText, subText, isDarkMode, icon }: InfoItemProps) => {
  return (
    <View style={styles.containerItem}>
      <View style={styles.subContainerItem}>
        <Text
          style={[
            styles.mainText,
            { color: isDarkMode ? "#e0e0e0" : "#6f6f6f" },
          ]}
        >
          {mainText}
        </Text>
        {icon && <Image source={icon} style={styles.icon} />}
      </View>
      <Text
        style={[styles.subText, { color: isDarkMode ? "#e0e0e0" : "#6f6f6f" }]}
      >
        {subText}
      </Text>
    </View>
  );
};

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
  containerItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  subContainerItem: {
    flexDirection: "row",
    gap: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  mainText: {
    fontFamily: FONT.bold,
    fontSize: 18,
  },
  subText: {
    fontFamily: FONT.regular,
    fontSize: 14,
    marginTop: 6,
  },
  icon: {
    width: 17,
    height: 17,
    resizeMode: "contain",
  },
});
