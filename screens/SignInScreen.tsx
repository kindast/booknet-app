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
import useSettingsStore from "../store/settingsStore";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Routes } from "../navigation/routes";
import authService from "../api/services/authService";

export default function SignInScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const isDarkMode = useSettingsStore.getState().theme === "dark";

  const locale = useSettingsStore.getState().locale;
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;

  const validationSchema = Yup.object().shape({
    email: Yup.string().required(i18n.t("SUSEmailRequired")),
    password: Yup.string().required(i18n.t("SUSPasswordRequired")),
  });

  return (
    <Formik
      initialValues={{
        email: "",
        password: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting, setFieldError }) => {
        // axios
        //   .get(api + "/api/signin", {
        //     params: { email: values.email, password: values.password },
        //   })
        //   .then(async (response) => {
        //     let data = response.data;
        //     await AsyncStorage.setItem("user", JSON.stringify(data));
        //     dispatch(setUser(data));
        //   })
        //   .catch((error) => {
        //     if (error.response.status === 400) {
        //       setFieldError("password", i18n.t("SISWrongEmailOrPassword"));
        //     }
        //     if (error.response.status === 301) {
        //       axios.get(api + "/api/send-verification-code", {
        //         params: { email: values.email },
        //       });
        //       navigation.navigate("OTPCode", {
        //         email: values.email,
        //         verifyAccount: true,
        //       });
        //     }
        //   })
        //   .finally(() => {
        //     setSubmitting(false);
        //   });

        const response = await authService.signIn({
          email: values.email,
          password: values.password,
        });
        if (response.state === "error" && response.code === 400) {
          setFieldError("password", i18n.t("SISWrongEmailOrPassword"));
        }
        if (response.state === "error" && response.code === 403) {
          const sendCode = await authService.sendVerificationCode(values.email);
          if (sendCode.state === "success")
            navigation.navigate("OTPCode", {
              email: values.email,
              password: values.password,
              verifyAccount: true,
            });
        }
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
              {i18n.t("SISTitle")}
            </Text>
            <Text
              style={{
                marginTop: 12,
                fontFamily: FONT.regular,
                fontSize: SIZES.h2,
                color: isDarkMode ? COLORS.white : COLORS.black,
              }}
            >
              {i18n.t("SISSubtitle")}
            </Text>
            <Input
              style={{ marginTop: 32 }}
              label={i18n.t("SUSEmail")}
              keyboardType="default"
              placeholder={i18n.t("SUSEmail")}
              maxLength={30}
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
              error={touched.email && errors.email}
            />
            <Input
              style={{ marginTop: 24 }}
              label={i18n.t("SUSPassword")}
              keyboardType="default"
              placeholder={i18n.t("SUSPassword")}
              maxLength={25}
              onChangeText={handleChange("password")}
              onBlur={handleBlur("password")}
              value={values.password}
              error={touched.password && errors.password}
              secureTextEntry
            />
            <TouchableOpacity
              onPress={() => {
                navigation.navigate("forgotpassword");
              }}
            >
              <Text
                style={{
                  fontFamily: FONT.bold,
                  fontSize: SIZES.medium,
                  color: COLORS.primary,
                  textAlign: "center",
                  marginTop: 25,
                }}
              >
                {i18n.t("SISForgotPasssword")}
              </Text>
            </TouchableOpacity>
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
              title={i18n.t("SISButton")}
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
