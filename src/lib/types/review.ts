import { Member } from "./member";

export interface Review {
  _id: string;
  memberId: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
  /** Backend aggregate ($lookup) orqali qo'shiladi **/
  memberData?: Member;
}

export interface ReviewInput {
  productId: string;
  rating: number;
  comment: string;
}
