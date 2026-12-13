import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  IconButton,
  Rating,
  Stack,
} from "@mui/material";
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
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { ProductActions } from "../../../lib/types/cart";
import { setChosenProduct, setReviews, setStore } from "./slice";
import {
  retrieveChosenProduct,
  retrieveReviews,
  retrieveStore,
} from "./selector";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import ReviewService from "../../services/ReviewService";
import { imageUrl, toCartItem } from "../../../lib/config";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import useWishlist from "../../hooks/useWishlist";
import ProductPrice from "../../components/productPrice";
import Reviews from "./Reviews";

export default function ChosenProduct(props: ProductActions) {
  const { onAdd, compareItems, onCompareToggle } = props;
  const { productId } = useParams<{ productId: string }>();
  const dispatch = useDispatch();
  const chosenProduct = useSelector(retrieveChosenProduct);
  const store = useSelector(retrieveStore);
  const reviews = useSelector(retrieveReviews);
  const { isLiked, toggleLike } = useWishlist();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    if (!productId) return;
    dispatch(setChosenProduct(null)); // so the previous product is not shown for a moment
    setNotFound(false);

    new ProductService()
      .getProduct(productId)
      .then((data) => dispatch(setChosenProduct(data)))
      .catch((err) => {
        console.log(err);
        setNotFound(true);
      });

    new ReviewService()
      .getProductReviews(productId)
      .then((data) => dispatch(setReviews(data)))
      .catch((err) => console.log(err));

    new MemberService()
      .getStore()
      .then((data) => dispatch(setStore(data)))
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
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;
  const liked = isLiked(chosenProduct._id);
  const compared = compareItems.some((item) => item._id === chosenProduct._id);
  const soldOut = chosenProduct.productLeftCount <= 0;
  const images = chosenProduct.productImages;
  const hasManyImages = images.length > 1;

  const addToBasketHandler = () => {
    const added = onAdd(toCartItem(chosenProduct));
    if (added) sweetTopSmallSuccessAlert("Added to cart", 900);
  };

  return (
    <div className="chosen-product">
      <Container>
        <Link to="/products" className="back-link">
          <ArrowBackIcon fontSize="small" /> Back to shop
        </Link>

        <Stack className="product-container">
          <Stack className="chosen-product-slider">
            <Swiper
              loop={hasManyImages}
              spaceBetween={10}
              navigation={hasManyImages}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="swiper-area"
            >
              {images.map((image, index) => (
                <SwiperSlide key={index}>
                  <img
                    className="slider-image"
                    src={imageUrl(image)}
                    alt={`${chosenProduct.productName} ${index + 1}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
            {hasManyImages && (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="thumbs-area"
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <img src={imageUrl(image)} alt="" />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Stack>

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
                    <ProductPrice product={chosenProduct} />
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
                  onClick={addToBasketHandler}
                >
                  {soldOut ? "Sold out" : "Add to cart"}
                </Button>
                <IconButton
                  className={liked ? "round-btn liked" : "round-btn"}
                  aria-label="wishlist"
                  onClick={() => toggleLike(chosenProduct._id)}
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
