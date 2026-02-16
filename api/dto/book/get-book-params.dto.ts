export interface GetBookParamsDto {
  page?: number;
  pageSize?: number;
  search?: string;
  sort?: "price" | "priceDesc" | "rating" | "ratingDesc" | "releaseDesc";
  rating?: "four" | "fourHalf";
  genres?: string[];
}
