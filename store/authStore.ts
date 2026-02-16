import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import { UserDto } from "../api/dto/user/user.dto";
import authService from "../api/services/authService";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserDto | null;
  isAuthenticated: boolean;
};

type AuthActions = {
  setTokens: (accessToken: string, refreshToken: string) => Promise<void>;
  setUser: (user: UserDto) => Promise<void>;
  loadOnStartupApp: () => Promise<void>;
  clearTokens: () => Promise<void>;
};

const useAuthStore = create<AuthState & AuthActions>((set) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isAuthenticated: false,

  setTokens: async (accessToken, refreshToken) => {
    set({
      accessToken,
      refreshToken,
      isAuthenticated: true,
    });
    await SecureStore.setItemAsync("accessToken", accessToken);
    await SecureStore.setItemAsync("refreshToken", refreshToken);
    await authService.profile();
  },

  setUser: async (user: UserDto) => {
    set({ user });
    await SecureStore.setItemAsync("user", JSON.stringify(user));
  },

  loadOnStartupApp: async () => {
    const accessToken = await SecureStore.getItemAsync("accessToken");
    const refreshToken = await SecureStore.getItemAsync("refreshToken");
    const userData = await SecureStore.getItemAsync("user");
    if (userData) {
      set({ user: JSON.parse(userData) });
    }
    if (accessToken && refreshToken)
      set({ accessToken, refreshToken, isAuthenticated: true });
  },

  clearTokens: async () => {
    set({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      user: null,
    });
    await SecureStore.deleteItemAsync("accessToken");
    await SecureStore.deleteItemAsync("refreshToken");
    await SecureStore.deleteItemAsync("user");
  },
}));

export default useAuthStore;
