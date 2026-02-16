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
import Button from "../components/ui/Button";
import Toast from "react-native-toast-message";
import axios from "axios";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { Routes } from "../navigation/routes";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import useSettingsStore from "../store/settingsStore";
import bookService from "../api/services/bookservice";

type Props = NativeStackScreenProps<Routes, "paymenttotal">;

export default function PaymentTotalScreen({ route }: Props) {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const { book } = route.params;
  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const buyBook = useCallback(async () => {
    const response = await bookService.buy(book.id);
    if (response.state === "success") {
      Toast.show({
        type: "success",
        text1: i18n.t("BDSSuccess"),
        text2: i18n.t("BDSAddBookToAccount"),
        position: "bottom",
      });
      navigation.navigate("bookdetails", { id: book.id });
    }
  }, [book]);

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
        <Text
          style={{
            fontFamily: FONT.bold,
            color: isDarkMode ? COLORS.white : COLORS.black,
            fontSize: 24,
            marginLeft: 20,
          }}
        >
          Подтверждение оплаты
        </Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <HorizontalBookCard book={book} style={{ marginTop: 30 }} />
        <View
          style={{
            height: 1,
            backgroundColor: isDarkMode ? "#35383f" : "rgba(0,0,0,0.1)",
            marginTop: 25,
          }}
        />
        <View
          style={{
            marginVertical: 20,
            backgroundColor: "#FAFAFA",
            borderWidth: 1,
            borderColor: "#EEEEEE",
            borderRadius: 15,
            padding: 20,
            gap: 15,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#616161",
                fontSize: 16,
                fontFamily: FONT.regular,
              }}
            >
              Итого
            </Text>
            <Text
              style={{
                color: COLORS.black,
                fontSize: 18,
                fontFamily: FONT.bold,
              }}
            >
              {book.price}₽
            </Text>
          </View>
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: isDarkMode ? "#35383f" : "rgba(0,0,0,0.1)",
          }}
        />
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 20 }}
        >
          <Image source={icons.mir} style={{ width: 60, height: 60 }} />
          <Text
            style={{
              fontFamily: FONT.bold,
              color: isDarkMode ? COLORS.white : COLORS.black,
              fontSize: 20,
              marginLeft: 15,
            }}
          >
            •••• •••• •••• 4783
          </Text>
        </View>
      </ScrollView>
      <View
        style={{
          borderTopColor: isDarkMode ? "#33363d" : "rgba(0,0,0,0.1)",
          borderTopWidth: 1,
          paddingHorizontal: SIZES.ph,
          paddingTop: SIZES.ph,
          paddingBottom: SIZES.pb,
        }}
      >
        <Button
          title={"Подтвердить"}
          showShadow={true}
          onPress={() => {
            buyBook();
          }}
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
    alignItems: "center",
  },
});
