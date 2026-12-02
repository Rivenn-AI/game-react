/** Backend .populate("memberId", "memberNick memberImage") qiladi */
export interface ReviewAuthor {
  _id: string;
  memberNick: string;
  memberImage?: string | null;
}

export interface Review {
  _id: string;
  memberId: ReviewAuthor | null; // a'zo o'chirilgan bo'lsa null keladi
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewInput {
  productId: string;
  rating: number;
  comment: string;
}
