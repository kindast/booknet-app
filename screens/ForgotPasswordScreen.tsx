import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS, FONT, SIZES, icons } from "../constants";
import { useNavigation } from "@react-navigation/native";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { Formik } from "formik";
import * as Yup from "yup";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import useSettingsStore from "../store/settingsStore";
import authService from "../api/services/authService";

export default function ForgotPasswordScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const isDarkMode = useSettingsStore.getState().theme === "dark";

  const locale = useSettingsStore.getState().locale;
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email(i18n.t("SUSEmailInvalid"))
      .required(i18n.t("SUSEmailRequired")),
  });

  return (
    <Formik
      initialValues={{
        email: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting, setFieldError }) => {
        const response = await authService.sendVerificationCode(values.email);

        if (response.state === "success")
          navigation.replace("OTPCode", {
            verifyAccount: false,
            email: values.email,
          });

        if (response.state === "error" && response.code === 400)
          setFieldError("email", i18n.t("FPSUserNotExist"));

        if (response.state === "error" && response.code === 500)
          setFieldError("email", i18n.t("FPSFailedSendEmail"));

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
              {i18n.t("FPSTitle")}
            </Text>
            <Text
              style={{
                marginTop: 12,
                fontFamily: FONT.regular,
                fontSize: SIZES.h2,
                color: isDarkMode ? COLORS.white : COLORS.black,
              }}
            >
              {i18n.t("FPSSubtitle")}
            </Text>
            <Input
              style={{ marginTop: 32 }}
              label={i18n.t("SUSEmail")}
              keyboardType="email-address"
              placeholder={i18n.t("SUSEmail")}
              maxLength={30}
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
              error={touched.email && errors.email}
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
