import {
  BackHandler,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useNavigation } from "@react-navigation/native";
import Button from "../components/ui/Button";
import { useCallback, useEffect, useState } from "react";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import CodeInput from "../components/ui/CodeInput";
import useSettingsStore from "../store/settingsStore";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import authService from "../api/services/authService";
import { RequestState } from "../api/dto/request-state.dto";
import useAuthStore from "../store/authStore";

type Props = NativeStackScreenProps<Routes, "OTPCode">;

export default function OTPCodeScreen({ route }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const isDarkMode = useSettingsStore.getState().theme === "dark";
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const { verifyAccount, email, password } = route.params;

  const locale = useSettingsStore.getState().locale;
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  useEffect(() => {
    const backAction = () => {
      if (verifyAccount) {
        navigation.popToTop();
      } else {
        navigation.goBack();
      }
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        backAction();
        return true;
      },
    );

    return () => backHandler.remove();
  }, []);

  const handleSend = useCallback(async () => {
    if (code.length < 4) {
      setError(i18n.t("OTPEnterValidCode"));
      return;
    }

    if (verifyAccount) {
      const response = await authService.verifyAccount({
        email,
        code,
      });

      if (response.state === "success" && password) {
        const auth = await authService.signIn({ email, password });
        if (auth.state === "error") navigation.popToTop();
      }

      if (response.state === "error") setError(response.errors.join("\n"));
    }

    if (!verifyAccount) {
      const responseCode = await authService.verifyCode({
        email,
        code,
      });
      if (responseCode.state === "success")
        navigation.navigate("resetpassword", {
          email,
          code,
        });

      if (responseCode.state === "error" && responseCode.code === 400)
        setError(i18n.t("OTPInvalidCode"));
    }
  }, [code, email, password, verifyAccount]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: isDarkMode
          ? COLORS.darkBackground
          : COLORS.lightBackground,
      }}
    >
      <View style={styles.container}>
        <TouchableOpacity
          onPress={() => {
            if (verifyAccount) {
              navigation.popToTop();
            } else {
              navigation.goBack();
            }
          }}
        >
          <Image
            source={isDarkMode ? icons.backLight : icons.back}
            style={{ width: 25, height: 25 }}
          />
        </TouchableOpacity>
        <Text
          style={{
            marginTop: 30,
            fontFamily: FONT.bold,
            fontSize: SIZES.h1,
            color: isDarkMode ? COLORS.white : COLORS.black,
          }}
        >
          {i18n.t("OTPTitle")}
        </Text>
        <Text
          style={{
            marginTop: 12,
            fontFamily: FONT.regular,
            fontSize: SIZES.h2,
            color: isDarkMode ? COLORS.white : COLORS.black,
          }}
        >
          {i18n.t("OTPSubtitle")}
        </Text>
        <CodeInput
          style={{ marginTop: 50 }}
          onCodeChange={(code) => {
            setCode(code);
          }}
        />
        <Text
          style={{
            fontFamily: FONT.regular,
            fontSize: 16,
            color: "#ff628c",
            marginTop: 10,
          }}
        >
          {error}
        </Text>
      </View>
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
          title={i18n.t("OTPButton")}
          showShadow={true}
          onPress={handleSend}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.ph,
    paddingTop: SIZES.pt,
    paddingBottom: SIZES.pb,
    flex: 1,
  },
});
