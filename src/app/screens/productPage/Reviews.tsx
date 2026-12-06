import { useState } from "react";
import { Avatar, Box, Button, IconButton, Rating, Stack } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { retrieveReviews } from "./selector";
import { setReviews } from "./slice";
import { ReviewInput } from "../../../lib/types/review";
import ReviewService from "../../services/ReviewService";
import { useGlobals } from "../../hooks/useGlobals";
import { Messages, imageUrl } from "../../../lib/config";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

// Reviews of a product: the list, a form to write one and deleting your own
export default function Reviews({ productId }: { productId: string }) {
  const dispatch = useDispatch();
  const reviews = useSelector(retrieveReviews);
  const { authMember } = useGlobals();
  const [rating, setRating] = useState<number | null>(5);
  const [comment, setComment] = useState<string>("");

  const submitReviewHandler = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (comment.trim() === "") throw new Error(Messages.error4);
      if (!rating) throw new Error(Messages.error3);

      const input: ReviewInput = {
        productId: productId,
        rating: rating,
        comment: comment,
      };
      const review = new ReviewService();
      await review.createReview(input);

      const data = await review.getProductReviews(productId);
      dispatch(setReviews(data));
      setComment("");
      setRating(5);
      sweetTopSmallSuccessAlert("Thanks for your review!", 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  const deleteReviewHandler = async (reviewId: string) => {
    try {
      const confirmation = await sweetConfirm("Delete your review?", "Delete");
      if (confirmation) {
        const review = new ReviewService();
        await review.deleteReview(reviewId);

        const data = await review.getProductReviews(productId);
        dispatch(setReviews(data));
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <section className="reviews-section">
      <Box className="reviews-title">
        Reviews <span>{reviews.length}</span>
      </Box>

      <Stack className="reviews-layout">
        <Box className="review-form">
          <Box className="review-form-title">Write a review</Box>
          {authMember ? (
            <>
              <Rating
                value={rating}
                onChange={(_, value) => setRating(value)}
                size="large"
              />
              <textarea
                placeholder="What did you like or dislike?"
                value={comment}
                maxLength={1000}
                onChange={(e) => setComment(e.target.value)}
              />
              <Button variant="contained" onClick={submitReviewHandler}>
                Submit
              </Button>
            </>
          ) : (
            <p className="review-login-hint">Log in to share your experience.</p>
          )}
        </Box>

        <Stack className="review-list">
          {reviews.length === 0 && (
            <Box className="review-empty">Be the first to review this product.</Box>
          )}
          {reviews.map((review) => {
            const author = review.memberData;
            const isMine = !!authMember && review.memberId === authMember._id;
            return (
              <Box key={review._id} className="review-item">
                <Stack direction="row" alignItems="center" gap={1.25}>
                  <Avatar
                    src={author?.memberImage ? imageUrl(author.memberImage) : undefined}
                    alt={author?.memberNick}
                    sx={{ width: 40, height: 40 }}
                  >
                    {author?.memberNick?.[0]?.toUpperCase() ?? "?"}
                  </Avatar>
                  <Box flex={1}>
                    <Box className="review-author">
                      {author?.memberNick ?? "Deleted user"}
                      {isMine ? <span className="you-badge">You</span> : null}
                    </Box>
                    <Box className="review-date">
                      {dayjs(review.createdAt).format("MMM D, YYYY")}
                    </Box>
                  </Box>
                  <Rating value={review.rating} readOnly size="small" />
                  {isMine ? (
                    <IconButton
                      size="small"
                      aria-label="delete review"
                      onClick={() => deleteReviewHandler(review._id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                </Stack>
                <p className="review-comment">{review.comment}</p>
              </Box>
            );
          })}
        </Stack>
      </Stack>
    </section>
  );
}
