import { GenreDto } from "./genre.dto";

export interface GetGenreDto {
  genres: GenreDto[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
}
