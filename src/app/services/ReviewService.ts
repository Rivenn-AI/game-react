import axios from "axios";
import { serverApi } from "../../lib/config";
import { Review, ReviewInput } from "../../lib/types/review";

class ReviewService {
  public async getProductReviews(productId: string): Promise<Review[]> {
    const result = await axios.get(`${serverApi}/review/${productId}`);
    return result.data;
  }

  public async createReview(input: ReviewInput): Promise<Review> {
    const result = await axios.post(`${serverApi}/review/create`, input, {
      withCredentials: true,
    });
    return result.data;
  }

  public async deleteReview(reviewId: string): Promise<Review> {
    const result = await axios.delete(`${serverApi}/review/${reviewId}`, {
      withCredentials: true,
    });
    return result.data;
  }
}

export default ReviewService;
