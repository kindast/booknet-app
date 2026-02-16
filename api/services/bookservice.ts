import { BookDto } from "../dto/book/book.dto";
import { GetBookParamsDto } from "../dto/book/get-book-params.dto";
import { GetBookDto } from "../dto/book/get-book.dto";
import { MessageDto } from "../dto/message.dto";
import { RequestState } from "../dto/request-state.dto";
import { AddReviewDto } from "../dto/review/add-review.dto";
import { handleError, httpClient } from "../httpClient";

const bookService = {
  get: async (params?: GetBookParamsDto): Promise<RequestState<GetBookDto>> => {
    try {
      const serializedParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((item) => serializedParams.append(key, String(item)));
          } else {
            serializedParams.append(key, String(value));
          }
        });
      }
      const response = await httpClient.get<GetBookDto>(
        "/api/books?" + serializedParams.toString(),
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  getById: async (id: string): Promise<RequestState<BookDto>> => {
    try {
      const response = await httpClient.get<BookDto>(`/api/books/${id}`);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  addToWishlist: async (id: string): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        `/api/books/wishlist/${id}`,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  getWishlist: async (): Promise<RequestState<GetBookDto>> => {
    try {
      const response = await httpClient.get<GetBookDto>(`/api/books/wishlist`);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  buy: async (id: string): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        `/api/books/buy/${id}`,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  getLibrary: async (): Promise<RequestState<GetBookDto>> => {
    try {
      const response = await httpClient.get<GetBookDto>(`/api/books/library`);
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },

  review: async (
    id: string,
    review: AddReviewDto,
  ): Promise<RequestState<MessageDto>> => {
    try {
      const response = await httpClient.post<MessageDto>(
        `/api/books/review/${id}`,
        review,
      );
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
};

export default bookService;
