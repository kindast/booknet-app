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
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { useEffect, useState } from "react";
import axios from "axios";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { Routes } from "../navigation/routes";
import * as Yup from "yup";
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";
import useSettingsStore from "../store/settingsStore";
import { Formik } from "formik";
import authService from "../api/services/authService";

type Props = NativeStackScreenProps<Routes, "resetpassword">;

export default function ResetPasswordScreen({ route }: Props) {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const { email, code } = route.params;

  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .matches(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^\w\s]).{8,100}$/,
        i18n.t("SUSPasswordInvalid"),
      )
      .required(i18n.t("SUSPasswordRequired")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], i18n.t("SUSConfirmPasswordInvalid"))
      .required(i18n.t("SUSConfirmPasswordRequired")),
  });

  useEffect(() => {
    const backAction = () => {
      navigation.popToTop();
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

  return (
    <Formik
      initialValues={{
        password: "",
        confirmPassword: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting, setFieldError }) => {
        const response = await authService.resetPassword({
          email,
          code,
          newPassword: values.password,
        });

        if (response.state === "success") navigation.navigate("welcome");

        if (response.state === "error") navigation.goBack();

        setSubmitting(false);
      }}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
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
                marginTop: 30,
                fontFamily: FONT.bold,
                fontSize: SIZES.h1,
                color: isDarkMode ? COLORS.white : COLORS.black,
              }}
            >
              {i18n.t("CNPSTitle")}
            </Text>
            <Text
              style={{
                marginTop: 12,
                fontFamily: FONT.regular,
                fontSize: SIZES.h2,
                color: isDarkMode ? COLORS.white : COLORS.black,
              }}
            >
              {i18n.t("CNPSSubtitle")}
            </Text>
            <Input
              style={{ marginTop: 32 }}
              label={i18n.t("SUSPassword")}
              keyboardType="default"
              placeholder={i18n.t("SUSPassword")}
              maxLength={25}
              value={values.password}
              secureTextEntry
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              error={touched.password && errors.password}
            />
            <Input
              style={{ marginTop: 16 }}
              label={i18n.t("SUSConfirmPassword")}
              keyboardType="default"
              placeholder={i18n.t("SUSConfirmPassword")}
              maxLength={25}
              secureTextEntry
              value={values.confirmPassword}
              onChangeText={handleChange("confirmPassword")}
              onBlur={handleBlur("confirmPassword")}
              error={touched.confirmPassword && errors.confirmPassword}
            />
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
              title={i18n.t("FPSButton")}
              showShadow={true}
              onPress={handleSubmit}
            />
          </View>
        </View>
      )}
    </Formik>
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
