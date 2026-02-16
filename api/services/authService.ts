import useAuthStore from "../../store/authStore";
import { AuthDto } from "../dto/auth/auth.dto";
import { ResetPasswordDto } from "../dto/auth/reset-password.dto";
import { SignInDto } from "../dto/auth/sign-in.dto";
import { SignUpDto } from "../dto/auth/sign-up.dto";
import { VerifyAccountDto } from "../dto/auth/verify-account.dto";
import { MessageDto } from "../dto/message.dto";
import { RequestState } from "../dto/request-state.dto";
import { UserDto } from "../dto/user/user.dto";
import { handleError, httpClient } from "../httpClient";

const authService = {
  signUp: async (data: SignUpDto): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        "/api/auth/signup",
        data,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  signIn: async (data: SignInDto): Promise<RequestState<AuthDto>> => {
    try {
      const response = await httpClient.post<AuthDto>("/api/auth/signin", data);
      await useAuthStore
        .getState()
        .setTokens(response.data.accessToken, response.data.refreshToken);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  refresh: async (refreshToken: string): Promise<RequestState<AuthDto>> => {
    try {
      const response = await httpClient.post<AuthDto>("/api/auth/refresh", {
        refreshToken,
      });
      await useAuthStore
        .getState()
        .setTokens(response.data.accessToken, response.data.refreshToken);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  logout: async (): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>("/api/auth/logout");
      await useAuthStore.getState().clearTokens();
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  profile: async (): Promise<RequestState<UserDto>> => {
    try {
      const response = await httpClient.get<UserDto>("/api/users");
      await useAuthStore.getState().setUser(response.data);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  sendVerificationCode: async (
    email: string,
  ): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        "/api/auth/send-verification-code",
        { email },
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  verifyAccount: async (
    data: VerifyAccountDto,
  ): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        "/api/auth/verify-account",
        data,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  resetPassword: async (
    data: ResetPasswordDto,
  ): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        "/api/auth/reset-password",
        data,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
  verifyCode: async (
    data: VerifyAccountDto,
  ): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        "/api/auth/verify-code",
        data,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
};

export default authService;
