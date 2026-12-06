import axios from "axios";
import { serverApi } from "../../lib/config";
import { Review, ReviewInput } from "../../lib/types/review";

class ReviewService {
  private readonly path: string;

  constructor() {
    this.path = serverApi;
  }

  /** Bosh sahifa uchun eng oxirgi 3 ta sharh */
  public async getLatestReviews(): Promise<Review[]> {
    try {
      const url = `${this.path}/review/latest`;
      const result = await axios.get(url);
      console.log("getLatestReviews", result);

      return result.data;
    } catch (err) {
      console.log("Error, getLatestReviews", err);
      throw err;
    }
  }

  public async getProductReviews(productId: string): Promise<Review[]> {
    try {
      const url = `${this.path}/review/${productId}`;
      const result = await axios.get(url);
      console.log("getProductReviews", result);

      return result.data;
    } catch (err) {
      console.log("Error, getProductReviews", err);
      throw err;
    }
  }

  public async createReview(input: ReviewInput): Promise<Review> {
    try {
      const url = `${this.path}/review/create`;
      const result = await axios.post(url, input, { withCredentials: true });
      console.log("createReview", result);

      return result.data;
    } catch (err) {
      console.log("Error, createReview", err);
      throw err;
    }
  }

  public async deleteReview(reviewId: string): Promise<Review> {
    try {
      const url = `${this.path}/review/${reviewId}`;
      const result = await axios.delete(url, { withCredentials: true });
      console.log("deleteReview", result);

      return result.data;
    } catch (err) {
      console.log("Error, deleteReview", err);
      throw err;
    }
  }
}

export default ReviewService;
