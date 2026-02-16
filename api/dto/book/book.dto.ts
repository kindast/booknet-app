import { AuthorDto } from "../author/author.dto";
import { GenreDto } from "../genre/genre.dto";
import { PublisherDto } from "../publisher/publisher.dto";
import { ReviewDto } from "../review/review.dto";

export interface BookDto {
  id: string;
  title: string;
  description?: string | null;
  isbn: string;
  author: AuthorDto;
  publisher: PublisherDto;
  price: number;
  pages: number;
  size: string;
  releaseDate: string;
  formatDate: string;
  coverUrl: string;
  isPurchased: boolean;
  isInWishlist: boolean;
  rating: number;
  purchases: number;
  reviews: ReviewDto[];
  genres: GenreDto[];
}
