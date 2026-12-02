import { Box, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/navigation";
//@ts-ignore
import "swiper/css/pagination";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import LaptopMacOutlinedIcon from "@mui/icons-material/LaptopMacOutlined";
import MonitorOutlinedIcon from "@mui/icons-material/MonitorOutlined";
import MouseOutlinedIcon from "@mui/icons-material/MouseOutlined";
import MemoryOutlinedIcon from "@mui/icons-material/MemoryOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { Guide as GuideItem, guides } from "../../../lib/data/guides";

const icons: Record<GuideItem["icon"], React.ReactNode> = {
  pc: <DesktopWindowsOutlinedIcon />,
  laptop: <LaptopMacOutlinedIcon />,
  monitor: <MonitorOutlinedIcon />,
  mouse: <MouseOutlinedIcon />,
  chip: <MemoryOutlinedIcon />,
};

/** G:guide — markazdagi katta slayd, yonlarida kichikroq (wireframe bo'yicha) */
export default function Guide() {
  const navigate = useNavigate();

  return (
    <section className="home-section guide-frame">
      <Container>
        <Stack className="section-head center">
          <Box className="category-title">
            G<span className="accent">:</span>guide
          </Box>
          <Box className="section-sub">Short tips before you buy</Box>
        </Stack>
      </Container>

      <Swiper
        className="guide-swiper"
        modules={[Autoplay, Navigation, Pagination]}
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
        pagination={{ clickable: true }}
      >
        {guides.map((guide) => (
          <SwiperSlide key={guide.id}>
            <Box
              className={`guide-card tone-${guide.id % 3}`}
              onClick={() =>
                navigate(`/products?collection=${guide.collection}`)
              }
            >
              <Box className="guide-icon">{icons[guide.icon]}</Box>
              <Box className="guide-tag">{guide.tag}</Box>
              <Box className="guide-title">{guide.title}</Box>
              <Box className="guide-text">{guide.text}</Box>
              <Box className="guide-link">
                Shop {guide.tag.toLowerCase()} <ArrowForwardIcon />
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
