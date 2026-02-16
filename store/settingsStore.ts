import { create } from "zustand";
import * as SecureStore from "expo-secure-store";

type SettingsState = {
  theme: "light" | "dark";
  locale: "en" | "ru";
};

type SettingsActions = {
  setTheme: (theme: "light" | "dark") => void;
  setLocale: (locale: "en" | "ru") => void;
  loadOnStartupApp: () => Promise<void>;
};

const useSettingsStore = create<SettingsState & SettingsActions>((set) => ({
  theme: "light",
  locale: "ru",

  loadOnStartupApp: async () => {
    const theme = await SecureStore.getItemAsync("theme");
    const locale = await SecureStore.getItemAsync("locale");
    if (theme && locale)
      set({
        theme: theme === "dark" ? "dark" : "light",
        locale: locale === "ru" ? "ru" : "en",
      });
  },

  setTheme: async (theme: "light" | "dark") => {
    set({ theme });
    await SecureStore.setItemAsync("theme", theme);
  },
  setLocale: async (locale: "en" | "ru") => {
    set({ locale });
    await SecureStore.setItemAsync("locale", locale);
  },
}));

export default useSettingsStore;
