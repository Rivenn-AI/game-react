import { Avatar, Box, Container, Rating, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import dayjs from "dayjs";
import { retrieveLatestReviews } from "./selector";
import { serverApi } from "../../../lib/config";
import { Review } from "../../../lib/types/review";
import { sampleTestimonials } from "../../../lib/data/testimonials";

/** REDUX SLICE & SELECTOR */
const reviewsRetriever = createSelector(
  retrieveLatestReviews,
  (latestReviews) => ({
    latestReviews,
  }),
);

/** "Loved by gamers" — haqiqiy sharhlar; hali yo'q bo'lsa namuna fikrlar */
export default function Testimonials() {
  const { latestReviews } = useSelector(reviewsRetriever);

  const hasReal = latestReviews.length > 0;
  const average = hasReal
    ? latestReviews.reduce((a: number, r: Review) => a + r.rating, 0) /
      latestReviews.length
    : 0;

  const cards = hasReal
    ? latestReviews.map((r: Review) => ({
        id: r._id,
        name: r.memberData?.memberNick ?? "Gamer",
        image: r.memberData?.memberImage ?? null,
        rating: r.rating,
        comment: r.comment,
        date: dayjs(r.createdAt).format("MMM D, YYYY"),
      }))
    : sampleTestimonials.map((t) => ({ ...t, image: null, date: "" }));

  return (
    <section className="home-section testimonials-frame">
      <Container>
        <Stack className="section-head center">
          <Box className="section-eyebrow">
            {hasReal
              ? `★ ${average.toFixed(1)} average from recent reviews`
              : "What players say"}
          </Box>
          <Box className="category-title">Loved by gamers</Box>
        </Stack>

        <Box className="comments-grid">
          {cards.map((card) => (
            <Box key={card.id} className="comment-card">
              <Rating value={card.rating} readOnly size="small" />
              <p className="comment-text">“{card.comment}”</p>
              <Stack direction="row" alignItems="center" gap={1.25}>
                <Avatar
                  src={card.image ? `${serverApi}/${card.image}` : undefined}
                  alt={card.name}
                  sx={{ width: 36, height: 36 }}
                >
                  {card.name[0]?.toUpperCase()}
                </Avatar>
                <Box>
                  <Box className="comment-name">{card.name}</Box>
                  {card.date && <Box className="comment-date">{card.date}</Box>}
                </Box>
              </Stack>
            </Box>
          ))}
        </Box>
      </Container>
    </section>
  );
}
