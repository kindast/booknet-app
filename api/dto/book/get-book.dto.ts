import { BookDto } from "./book.dto";

export interface GetBookDto {
  books: BookDto[];
  totalCount: number;
  totalPages: number;
  page: number;
  pageSize: number;
}
