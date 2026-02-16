import { BookDto } from "../api/dto/book/book.dto";
import { GenreDto } from "../api/dto/genre/genre.dto";
import { ReviewDto } from "../api/dto/review/review.dto";

export type Routes = {
  welcome: undefined;
  signin: undefined;
  signup: undefined;
  OTPCode: {
    verifyAccount: boolean;
    email: string;
    password?: string;
  };
  forgotpassword: undefined;
  resetpassword: {
    email: string;
    code: string;
  };
  tabs: undefined;
  home: undefined;
  search: { genre?: GenreDto };
  bookdetails: {
    id: string;
  };
  genres: undefined;
  bookreader: { book: BookDto; fileUri: string };
  aboutbook: { book: BookDto };
  reviews: { book: BookDto };
  writereview: {
    book: BookDto;
    review?: ReviewDto;
    stars?: number;
  };
  paymentmethod: { book: BookDto };
  addbankcard: { book: BookDto };
  paymenttotal: { book: BookDto };
  language: undefined;
};
