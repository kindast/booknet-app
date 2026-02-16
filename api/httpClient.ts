import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { API_BASE_URL } from "../constants";
import useAuthStore from "../store/authStore";
import { RequestState } from "./dto/request-state.dto";
import { ErrorDto } from "./dto/error.dto";
import authService from "./services/authService";

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
});

httpClient.interceptors.request.use((config) => {
  const accessToken = useAuthStore.getState().accessToken;
  if (accessToken) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig;

    if (
      error.response?.status === 401 &&
      originalRequest.url !== "/api/auth/refresh"
    ) {
      const refreshToken = useAuthStore.getState().refreshToken;
      if (refreshToken) {
        const refreshResponse = await authService.refresh(refreshToken);
        if (refreshResponse.state === "success")
          return httpClient(originalRequest);
        if (
          refreshResponse.state === "error" &&
          (refreshResponse.code === 401 || refreshResponse.code === 400)
        )
          await useAuthStore.getState().clearTokens();
      }
    }

    return Promise.reject(error);
  },
);

export function handleError<T>(error: unknown): RequestState<T> {
  const serverError = error as AxiosError<ErrorDto>;
  return {
    state: "error",
    code: serverError.response?.status || 500,
    errors: serverError.response?.data.errors || [],
  };
}
