import { useState } from "react";
import { Avatar, Box, Button, IconButton, Rating, Stack } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import { retrieveReviews } from "./selector";
import { setReviews } from "./slice";
import { Review } from "../../../lib/types/review";
import ReviewService from "../../services/ReviewService";
import { useGlobals } from "../../hooks/useGlobals";
import { imageUrl, Messages } from "../../../lib/config";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setReviews: (data: Review[]) => dispatch(setReviews(data)),
});
const reviewsRetriever = createSelector(retrieveReviews, (reviews) => ({ reviews }));

/** Sharhlar: ro'yxat (GET /review/:productId), yozish (POST /review/create), o'chirish (DELETE /review/:id) */
export default function Reviews({ productId }: { productId: string }) {
  const { setReviews } = actionDispatch(useDispatch());
  const { reviews } = useSelector(reviewsRetriever);
  const { authMember } = useGlobals();
  const [rating, setRating] = useState<number | null>(5);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);

  const reloadReviews = async () => {
    const review = new ReviewService();
    setReviews(await review.getProductReviews(productId));
  };

  const submitHandler = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (!comment.trim()) throw new Error(Messages.error4);
      if (!rating) throw new Error("Please choose a rating!");

      setSending(true);
      const review = new ReviewService();
      await review.createReview({ productId, rating, comment: comment.trim() });
      setComment("");
      setRating(5);
      await reloadReviews();
      sweetTopSmallSuccessAlert("Thanks for your review!", 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    } finally {
      setSending(false);
    }
  };

  const deleteHandler = async (reviewId: string) => {
    try {
      const confirmed = await sweetConfirm("Delete your review?", "Delete");
      if (!confirmed) return;
      const review = new ReviewService();
      await review.deleteReview(reviewId);
      await reloadReviews();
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
        {/* Sharh yozish */}
        <Box className="review-form">
          <Box className="review-form-title">Write a review</Box>
          {authMember ? (
            <>
              <Rating
                value={rating}
                onChange={(_e, value) => setRating(value)}
                size="large"
              />
              <textarea
                placeholder="What did you like or dislike?"
                value={comment}
                maxLength={1000}
                onChange={(e) => setComment(e.target.value)}
              />
              <Button
                variant="contained"
                disabled={sending}
                onClick={submitHandler}
              >
                Submit
              </Button>
            </>
          ) : (
            <p className="review-login-hint">Log in to share your experience.</p>
          )}
        </Box>

        {/* Ro'yxat */}
        <Stack className="review-list">
          {reviews.length === 0 && (
            <Box className="review-empty">Be the first to review this product.</Box>
          )}
          {reviews.map((review) => {
            const author = review.memberId;
            const isMine = !!authMember && author?._id === authMember._id;
            return (
              <Box key={review._id} className="review-item">
                <Stack direction="row" alignItems="center" gap={1.25}>
                  <Avatar
                    src={imageUrl(author?.memberImage) || undefined}
                    alt={author?.memberNick}
                    sx={{ width: 40, height: 40 }}
                  >
                    {author?.memberNick?.[0]?.toUpperCase() ?? "?"}
                  </Avatar>
                  <Box flex={1}>
                    <Box className="review-author">
                      {author?.memberNick ?? "Deleted user"}
                      {isMine && <span className="you-badge">You</span>}
                    </Box>
                    <Box className="review-date">
                      {dayjs(review.createdAt).format("MMM D, YYYY")}
                    </Box>
                  </Box>
                  <Rating value={review.rating} readOnly size="small" />
                  {isMine && (
                    <IconButton
                      size="small"
                      aria-label="delete review"
                      onClick={() => deleteHandler(review._id)}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  )}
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
