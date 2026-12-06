import { useState } from "react";
import { Avatar, Box, Button, IconButton, Rating, Stack } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { createSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import dayjs from "dayjs";
import { retrieveReviews } from "./selector";
import { setReviews } from "./slice";
import { Review, ReviewInput } from "../../../lib/types/review";
import { T } from "../../../lib/types/common";
import ReviewService from "../../services/ReviewService";
import { useGlobals } from "../../hooks/useGlobals";
import { Messages, serverApi } from "../../../lib/config";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setReviews: (data: Review[]) => dispatch(setReviews(data)),
});

const reviewsRetriever = createSelector(retrieveReviews, (reviews) => ({
  reviews,
}));

interface ReviewsProps {
  productId: string;
}

/** Sharhlar (comment): ro'yxat, yozish va o'z sharhini o'chirish */
export default function Reviews(props: ReviewsProps) {
  const { productId } = props;
  const { setReviews } = actionDispatch(useDispatch());
  const { reviews } = useSelector(reviewsRetriever);
  const { authMember } = useGlobals();
  const [rating, setRating] = useState<number | null>(5);
  const [comment, setComment] = useState<string>("");

  /** HANDLERS */
  const ratingHandler = (e: T, value: number | null) => {
    setRating(value);
  };

  const commentHandler = (e: T) => {
    setComment(e.target.value);
  };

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

      // Ro'yxatni qayta olib, Redux'ga yozamiz
      const data = await review.getProductReviews(productId);
      setReviews(data);
      setComment("");
      setRating(5);
      sweetTopSmallSuccessAlert("Thanks for your review!", 1200).then();
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const deleteReviewHandler = async (reviewId: string) => {
    try {
      const confirmation = await sweetConfirm("Delete your review?", "Delete");
      if (confirmation) {
        const review = new ReviewService();
        await review.deleteReview(reviewId);

        const data = await review.getProductReviews(productId);
        setReviews(data);
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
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
              <Rating value={rating} onChange={ratingHandler} size="large" />
              <textarea
                placeholder="What did you like or dislike?"
                value={comment}
                maxLength={1000}
                onChange={commentHandler}
              />
              <Button variant="contained" onClick={submitReviewHandler}>
                Submit
              </Button>
            </>
          ) : (
            <p className="review-login-hint">Log in to share your experience.</p>
          )}
        </Box>

        {/* Ro'yxat */}
        <Stack className="review-list">
          {reviews.length === 0 ? (
            <Box className="review-empty">Be the first to review this product.</Box>
          ) : null}
          {reviews.map((review: Review) => {
            const author = review.memberData;
            const isMine = !!authMember && review.memberId === authMember._id;
            return (
              <Box key={review._id} className="review-item">
                <Stack direction="row" alignItems="center" gap={1.25}>
                  <Avatar
                    src={
                      author?.memberImage
                        ? `${serverApi}/${author.memberImage}`
                        : undefined
                    }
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
