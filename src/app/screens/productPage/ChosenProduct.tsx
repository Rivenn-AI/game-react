import { useEffect, useState } from "react";
import { Box, Button, Container, IconButton, Rating, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Review } from "../../../lib/types/review";
import { CartItem } from "../../../lib/types/search";
import { setChosenProduct, setReviews, setStore } from "./slice";
import {
  retrieveChosenProduct,
  retrieveReviews,
  retrieveStore,
} from "./selector";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import ReviewService from "../../services/ReviewService";
import { formatPrice, imageUrl } from "../../../lib/config";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import useWishlist from "../../hooks/useWishlist";
import { useGlobals } from "../../hooks/useGlobals";
import Reviews from "./Reviews";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setStore: (data: Member | null) => dispatch(setStore(data)),
  setChosenProduct: (data: Product | null) => dispatch(setChosenProduct(data)),
  setReviews: (data: Review[]) => dispatch(setReviews(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  retrieveStore,
  retrieveReviews,
  (chosenProduct, store, reviews) => ({ chosenProduct, store, reviews }),
);

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct({ onAdd }: ChosenProductProps) {
  const { productId } = useParams<{ productId: string }>();
  const { setStore, setChosenProduct, setReviews } = actionDispatch(useDispatch());
  const { chosenProduct, store, reviews } = useSelector(chosenProductRetriever);
  const { isLiked, toggleWishlist } = useWishlist();
  const { compareItems, onCompareToggle } = useGlobals();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!productId) return;
    setChosenProduct(null); // oldingi mahsulot bir lahza ko'rinib qolmasin
    setNotFound(false);

    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => {
        console.log(err);
        setNotFound(true);
      });

    const review = new ReviewService();
    review
      .getProductReviews(productId)
      .then((data) => setReviews(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getStore()
      .then((data) => setStore(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (notFound) {
    return (
      <Container className="chosen-product">
        <Box className="no-data">
          Product not found. <Link to="/products">Back to shop</Link>
        </Box>
      </Container>
    );
  }
  if (!chosenProduct) return <Box className="page-loading" />;

  const average = reviews.length
    ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length
    : 0;
  const liked = isLiked(chosenProduct._id);
  const compared = compareItems.some((item) => item._id === chosenProduct._id);
  const soldOut = chosenProduct.productLeftCount <= 0;

  const addToBasket = () => {
    onAdd({
      _id: chosenProduct._id,
      quantity: 1,
      name: chosenProduct.productName,
      price: chosenProduct.productPrice,
      image: chosenProduct.productImages[0] ?? "",
    });
    sweetTopSmallSuccessAlert("Added to cart", 900);
  };

  return (
    <div className="chosen-product">
      <Container>
        <Link to="/products" className="back-link">
          <ArrowBackIcon fontSize="small" /> Back to shop
        </Link>

        <Stack className="product-container">
          {/* CHAP: rasmlar slayderi */}
          <Stack className="chosen-product-slider">
            <Swiper
              loop={chosenProduct.productImages.length > 1}
              spaceBetween={10}
              navigation
              thumbs={{
                swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="swiper-area"
            >
              {chosenProduct.productImages.map((ele: string, index: number) => (
                <SwiperSlide key={index}>
                  <img
                    className="slider-image"
                    src={imageUrl(ele)}
                    alt={`${chosenProduct.productName} ${index + 1}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            {chosenProduct.productImages.length > 1 && (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode
                watchSlidesProgress
                modules={[FreeMode, Navigation, Thumbs]}
                className="thumbs-area"
              >
                {chosenProduct.productImages.map((ele: string, index: number) => (
                  <SwiperSlide key={index}>
                    <img src={imageUrl(ele)} alt="" />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Stack>

          {/* O'NG: ma'lumotlar */}
          <Stack className="chosen-product-info">
            <Box className="info-box">
              <Stack direction="row" gap={1} alignItems="center">
                <span className="collection-chip">
                  {CollectionLabel[chosenProduct.productCollection]}
                </span>
                <span className="brand-badge">
                  {BrandLabel[chosenProduct.productBrand]}
                </span>
              </Stack>

              <h1 className="product-name">{chosenProduct.productName}</h1>

              <Box className="rating-box">
                <Rating value={average} precision={0.5} readOnly />
                <span className="rating-count">
                  {reviews.length
                    ? `${average.toFixed(1)} · ${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`
                    : "No reviews yet"}
                </span>
                <span className="product-view">
                  <VisibilityOutlinedIcon fontSize="small" />
                  {chosenProduct.productViews}
                </span>
              </Box>

              <p className="product-desc">
                {chosenProduct.productDesc || "No description"}
              </p>

              <Box className="product-price-row">
                <Box>
                  <Box className="price-label">Price:</Box>
                  <Box className="product-price">
                    {formatPrice(chosenProduct.productPrice)}
                  </Box>
                </Box>
                <span className={soldOut ? "stock out" : "stock"}>
                  {soldOut
                    ? "Out of stock"
                    : `${chosenProduct.productLeftCount} in stock`}
                </span>
              </Box>

              <Stack direction="row" gap={1.5} className="button-box">
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  startIcon={<ShoppingCartOutlinedIcon />}
                  disabled={soldOut}
                  onClick={addToBasket}
                >
                  {soldOut ? "Sold out" : "Add to cart"}
                </Button>
                <IconButton
                  className={liked ? "round-btn liked" : "round-btn"}
                  aria-label="wishlist"
                  onClick={() => toggleWishlist(chosenProduct._id)}
                >
                  {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
                <IconButton
                  className={compared ? "round-btn active" : "round-btn"}
                  aria-label="compare"
                  onClick={() => onCompareToggle(chosenProduct)}
                >
                  <BalanceIcon />
                </IconButton>
              </Stack>

              <Stack className="perks">
                <Stack direction="row" gap={1.25} alignItems="center">
                  <LocalShippingOutlinedIcon />
                  <span>Free delivery on orders from $100</span>
                </Stack>
                {store && (
                  <Stack direction="row" gap={1.25} alignItems="center">
                    <StorefrontOutlinedIcon />
                    <span>
                      Sold by <b>{store.memberNick}</b>
                      {store.memberPhone ? ` · ${store.memberPhone}` : ""}
                    </span>
                  </Stack>
                )}
              </Stack>
            </Box>
          </Stack>
        </Stack>

        <Reviews productId={chosenProduct._id} />
      </Container>
    </div>
  );
}
