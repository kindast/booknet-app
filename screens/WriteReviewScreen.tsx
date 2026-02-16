import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useNavigation } from "@react-navigation/native";
import HorizontalBookCard from "../components/cards/HorizontalBookCard";
import { useCallback, useEffect, useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import AccentButton from "../components/ui/AccentButton";
import Toast from "react-native-toast-message";
import axios from "axios";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import useSettingsStore from "../store/settingsStore";
import bookService from "../api/services/bookservice";

type Props = NativeStackScreenProps<Routes, "writereview">;

export default function WriteReviewScreen({ route }: Props) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const navigation = useNavigation();
  const { book, review, stars } = route.params;
  const [rateStars, setRateStars] = useState(0);
  const [text, setText] = useState("");
  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;
  const widthButton =
    (Dimensions.get("window").width - (SIZES.ph * 2 + 16)) / 2;

  const reviewBook = useCallback(async () => {
    if (rateStars === 0) {
      Toast.show({
        text1: i18n.t("WRSWarning"),
        text2: i18n.t("WRSPleaseRateTheBook"),
        position: "bottom",
        type: "error",
      });
      return;
    }

    const response = await bookService.review(book.id, {
      stars: rateStars,
      text,
    });
    if (response.state === "success") {
      Toast.show({
        type: "success",
        position: "bottom",
        text1: i18n.t("BDSSuccess"),
        text2: i18n.t("WRSReviewSubmitted"),
      });
      navigation.goBack();
    } else {
      Toast.show({
        type: "error",
        text1: i18n.t("WRSErrorTitle"),
        text2: i18n.t("WRSErrorSubmitReview"),
      });
    }
  }, [book, rateStars, text]);

  useEffect(() => {
    if (!review && stars) setRateStars(stars);
    if (review) {
      setRateStars(review.stars);
      setText(review.text);
    }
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
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <HorizontalBookCard book={book} style={{ marginTop: 30 }} />
        <View
          style={{
            height: 1,
            backgroundColor: isDarkMode ? "#35383f" : "rgba(0,0,0,0.1)",
            marginVertical: 25,
          }}
        />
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
          <View style={{ flexDirection: "row", gap: 20, marginTop: 15 }}>
            <TouchableOpacity
              onPress={() => {
                setRateStars(1);
              }}
            >
              <Image
                source={
                  rateStars >= 1
                    ? icons.fullstar
                    : isDarkMode
                      ? icons.ratestar
                      : icons.ratestarLight
                }
                style={{ width: 33, height: 33, resizeMode: "contain" }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRateStars(2);
              }}
            >
              <Image
                source={
                  rateStars >= 2
                    ? icons.fullstar
                    : isDarkMode
                      ? icons.ratestar
                      : icons.ratestarLight
                }
                style={{ width: 33, height: 33, resizeMode: "contain" }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRateStars(3);
              }}
            >
              <Image
                source={
                  rateStars >= 3
                    ? icons.fullstar
                    : isDarkMode
                      ? icons.ratestar
                      : icons.ratestarLight
                }
                style={{ width: 33, height: 33, resizeMode: "contain" }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRateStars(4);
              }}
            >
              <Image
                source={
                  rateStars >= 4
                    ? icons.fullstar
                    : isDarkMode
                      ? icons.ratestar
                      : icons.ratestarLight
                }
                style={{ width: 33, height: 33, resizeMode: "contain" }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRateStars(5);
              }}
            >
              <Image
                source={
                  rateStars >= 5
                    ? icons.fullstar
                    : isDarkMode
                      ? icons.ratestar
                      : icons.ratestarLight
                }
                style={{ width: 33, height: 33, resizeMode: "contain" }}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: isDarkMode ? "#35383f" : "rgba(0,0,0,0.1)",
            marginVertical: 25,
          }}
        />

        <Input
          label={i18n.t("WRSDescribeBook")}
          multiline
          style={{ height: 240 }}
          maxLength={500}
          value={text}
          onChangeText={setText}
        />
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
            title={i18n.t("WRSCancel")}
            style={{ width: widthButton }}
            onPress={() => {
              navigation.goBack();
            }}
          />
          <Button
            title={i18n.t("WRSSubmit")}
            showShadow={true}
            onPress={() => {
              reviewBook();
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
});
