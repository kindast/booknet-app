export interface GetGenreParamsDto {
  page?: number;
  pageSize?: number;
  search?: string;
  sort?: "asc" | "desc";
}
