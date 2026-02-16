import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { loadAsync } from "expo-font";
import { hideAsync, preventAutoHideAsync } from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, useColorScheme } from "react-native";
import { MenuProvider } from "react-native-popup-menu";
import { ReaderProvider } from "@epubjs-react-native/core";
import WelcomeScreen from "./screens/WelcomeScreen";
import SignUpScreen from "./screens/SignUpScreen";
import { Routes } from "./navigation/routes";
import SignInScreen from "./screens/SignInScreen";
import OTPCodeScreen from "./screens/OTPCodeScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";
import useSettingsStore from "./store/settingsStore";
import useAuthStore from "./store/authStore";
import ResetPasswordScreen from "./screens/ResetPasswordScreen";
import BottomNavigationScreen from "./screens/BottomNavigationScreen";
import BookDetailsScreen from "./screens/BookDetailsScreen";
import AboutBookScreen from "./screens/AboutBookScreen";
import Toast from "react-native-toast-message";
import PaymentMethodScreen from "./screens/PaymentMethodScreen";
import AddBankCardScreen from "./screens/AddBankCardScreen";
import PaymentTotalScreen from "./screens/PaymentTotalScreen";
import ReviewsScreen from "./screens/ReviewsScreen";
import WriteReviewScreen from "./screens/WriteReviewScreen";
import SearchScreen from "./screens/SearchScreen";
import GenresScreen from "./screens/GenresScreen";
import authService from "./api/services/authService";
import LanguageScreen from "./screens/LanguageScreen";
import BookReaderScreen from "./screens/BookReaderScreen";

const Stack = createNativeStackNavigator<Routes>();
preventAutoHideAsync();
export default function App() {
  const theme = useColorScheme();
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const fonts = {
    "OpenSans-Bold": require("./assets/fonts/OpenSans-Bold.ttf"),
    "OpenSans-Regular": require("./assets/fonts/OpenSans-Regular.ttf"),
  };

  useEffect(() => {
    async function loadSettings() {
      await loadAsync(fonts);
      await useAuthStore.getState().loadOnStartupApp();
      useSettingsStore.getState().setTheme(theme === "dark" ? "dark" : "light");
      setFontsLoaded(true);
      await authService.profile();

      await hideAsync();
    }
    loadSettings();
  }, []);

  return fontsLoaded ? (
    <MenuProvider>
      <ReaderProvider>
        <NavigationContainer>
          <StatusBar style={theme === "dark" ? "light" : "dark"} />
          {isAuthenticated ? <AppStack /> : <AuthStack />}
        </NavigationContainer>
        <Toast />
      </ReaderProvider>
    </MenuProvider>
  ) : null;
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" component={WelcomeScreen} />
      <Stack.Screen name="signup" component={SignUpScreen} />
      <Stack.Screen name="signin" component={SignInScreen} />
      <Stack.Screen name="OTPCode" component={OTPCodeScreen} />
      <Stack.Screen name="forgotpassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="resetpassword" component={ResetPasswordScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="tabs" component={BottomNavigationScreen} />
      <Stack.Screen name="bookdetails" component={BookDetailsScreen} />
      <Stack.Screen name="aboutbook" component={AboutBookScreen} />
      <Stack.Screen name="paymentmethod" component={PaymentMethodScreen} />
      <Stack.Screen name="addbankcard" component={AddBankCardScreen} />
      <Stack.Screen name="paymenttotal" component={PaymentTotalScreen} />
      <Stack.Screen name="reviews" component={ReviewsScreen} />
      <Stack.Screen name="writereview" component={WriteReviewScreen} />
      <Stack.Screen name="search" component={SearchScreen} />
      <Stack.Screen name="genres" component={GenresScreen} />
      <Stack.Screen name="language" component={LanguageScreen} />
      <Stack.Screen name="bookreader" component={BookReaderScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
