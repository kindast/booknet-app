import { GetGenreParamsDto } from "../dto/genre/get-genre-params.dto";
import { GetGenreDto } from "../dto/genre/get-genre.dto";
import { RequestState } from "../dto/request-state.dto";
import { handleError, httpClient } from "../httpClient";

const genreService = {
  get: async (
    params?: GetGenreParamsDto,
  ): Promise<RequestState<GetGenreDto>> => {
    try {
      const response = await httpClient.get<GetGenreDto>("/api/genres", {
        params,
      });
      return { state: "success", code: response.status, data: response.data };
    } catch (error) {
      return handleError(error);
    }
  },
};

export default genreService;
