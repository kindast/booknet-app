import { COLORS, FONT, icons } from "../constants";
import { Image, Text, View } from "react-native";
import english from "../locales/english.json";
import russian from "../locales/russian.json";
import { I18n } from "i18n-js";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import useSettingsStore from "../store/settingsStore";
import HomeScreen from "./HomeScreen";
import WishListScreen from "./WishListScreen";
import LibraryScreen from "./LibraryScreen";
import AccountScreen from "./AccountScreen";

const Tab = createBottomTabNavigator();
export default function BottomNavigationScreen() {
  const isDarkMode = useSettingsStore((s) => s.theme) === "dark";
  const locale = useSettingsStore((s) => s.locale);
  const i18n = new I18n({
    en: english,
    ru: russian,
  });
  i18n.locale = locale;
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          height: 90,
          backgroundColor: isDarkMode
            ? COLORS.darkBackground
            : COLORS.lightBackground,
        },
      }}
    >
      <Tab.Screen
        name="home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={focused ? icons.homeFill : icons.home}
                style={{ height: 25, width: 25, resizeMode: "contain" }}
              />
            );
          },
          tabBarLabel: ({ focused }) => {
            return (
              <Text
                style={{
                  fontFamily: focused ? FONT.bold : FONT.regular,
                  color: focused ? COLORS.primary : "#9c9d9e",
                  marginTop: 8,
                  letterSpacing: focused ? 0.2 : 0.4,
                  lineHeight: 14,
                  fontSize: 12,
                }}
              >
                {i18n.t("Home")}
              </Text>
            );
          },
        }}
      />
      <Tab.Screen
        name="wishlist"
        component={WishListScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={focused ? icons.wishlistFill : icons.wishlist}
                style={{ height: 25, width: 25, resizeMode: "contain" }}
              />
            );
          },
          tabBarLabel: ({ focused }) => {
            return (
              <Text
                style={{
                  fontFamily: focused ? FONT.bold : FONT.regular,
                  color: focused ? COLORS.primary : "#9c9d9e",
                  marginTop: 8,
                  letterSpacing: focused ? 0 : 0.6,
                  lineHeight: 14,
                  fontSize: 12,
                }}
              >
                {i18n.t("Wishlist")}
              </Text>
            );
          },
        }}
      />
      <Tab.Screen
        name="purchased"
        component={LibraryScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={focused ? icons.cartFill : icons.cart}
                style={{ height: 30, width: 30, resizeMode: "contain" }}
              />
            );
          },
          tabBarLabel: ({ focused }) => {
            return (
              <Text
                style={{
                  fontFamily: focused ? FONT.bold : FONT.regular,
                  color: focused ? COLORS.primary : "#9c9d9e",
                  marginTop: 8,
                  letterSpacing: focused ? 0 : 0.2,
                  lineHeight: 14,
                  fontSize: 12,
                }}
              >
                {i18n.t("Purchased")}
              </Text>
            );
          },
        }}
      />
      <Tab.Screen
        name="account"
        component={AccountScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={focused ? icons.accountFill : icons.account}
                style={{ height: 25, width: 25, resizeMode: "contain" }}
              />
            );
          },
          tabBarLabel: ({ focused }) => {
            return (
              <Text
                style={{
                  fontFamily: focused ? FONT.bold : FONT.regular,
                  color: focused ? COLORS.primary : "#9c9d9e",
                  marginTop: 8,
                  letterSpacing: focused ? 0 : 0.2,
                  lineHeight: 14,
                  fontSize: 12,
                }}
              >
                {i18n.t("Account")}
              </Text>
            );
          },
        }}
      />
    </Tab.Navigator>
  );
}
