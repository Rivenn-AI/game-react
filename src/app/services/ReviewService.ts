import axios from "axios";
import { serverApi } from "../../lib/config";
import { Review, ReviewInput } from "../../lib/types/review";

class ReviewService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** GET /review/:productId — hamma uchun ochiq */
  public async getProductReviews(productId: string): Promise<Review[]> {
    try {
      const url = `${this.path}/review/${productId}`;
      const result = await axios.get(url);
      return result.data;
    } catch (err) {
      console.log("Error, getProductReviews:", err);
      throw err;
    }
  }

  /** POST /review/create — body: { productId, rating (1-5), comment } */
  public async createReview(input: ReviewInput): Promise<Review> {
    try {
      const url = `${this.path}/review/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, createReview:", err);
      throw err;
    }
  }

  /** DELETE /review/:id — faqat o'z sharhini o'chira oladi */
  public async deleteReview(reviewId: string): Promise<Review> {
    try {
      const url = `${this.path}/review/${reviewId}`;
      const result = await axios.delete(url, { withCredentials: true });
      return result.data;
    } catch (err) {
      console.log("Error, deleteReview:", err);
      throw err;
    }
  }
}

export default ReviewService;
