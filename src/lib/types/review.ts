import { Member } from "./member";

export interface Review {
  _id: string;
  memberId: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
  memberData?: Member;
}

export interface ReviewInput {
  productId: string;
  rating: number;
  comment: string;
}
