import { Box, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
} from "swiper/modules";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/effect-coverflow";
//@ts-ignore
import "swiper/css/navigation";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { guides } from "../../../lib/data/guides";

// The endless loop needs more slides than we have, so each one is used twice
const slides = [...guides, ...guides];

// "Dream setup" cards with a full background image. The cards on the sides
// are turned in 3D
export default function Guide() {
  const navigate = useNavigate();

  return (
    <section className="home-section guide-frame">
      <Container>
        <Stack className="section-head center">
          <Box className="category-title">
            G<span className="accent">:</span>guide
          </Box>
          <Box className="section-sub">
            Dream setups to inspire your next build
          </Box>
        </Stack>
      </Container>

      <Swiper
        className="guide-swiper"
        modules={[Autoplay, EffectCoverflow, Navigation]}
        effect="coverflow"
        coverflowEffect={{
          rotate: 32,
          depth: 160,
          stretch: 0,
          slideShadows: false,
        }}
        centeredSlides
        loop
        slidesPerView={1.15}
        spaceBetween={16}
        breakpoints={{
          700: { slidesPerView: 1.6, spaceBetween: 24 },
          1100: { slidesPerView: 2.2, spaceBetween: 28 },
        }}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        navigation
      >
        {slides.map((guide, index) => (
          <SwiperSlide key={index}>
            <Box
              className="guide-card"
              onClick={() =>
                navigate(`/products?collection=${guide.collection}`)
              }
            >
              <img className="guide-bg" src={guide.image} alt={guide.title} />

              <Box className="guide-content">
                <Box className="guide-tag">{guide.tag}</Box>
                <Box className="guide-title">{guide.title}</Box>
                <Box className="guide-text">{guide.text}</Box>

                <Box className="guide-link">
                  Shop this setup <ArrowForwardIcon />
                </Box>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
