import { UserDto } from "../user/user.dto";

export interface ReviewDto {
  id: string;
  author: UserDto;
  text: string;
  stars: number;
  dateAdded: string;
}
