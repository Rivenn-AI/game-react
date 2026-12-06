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
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/free-mode";
//@ts-ignore
import "swiper/css/navigation";
//@ts-ignore
import "swiper/css/thumbs";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { createSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { Link, useParams } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { Member } from "../../../lib/types/member";
import { Review } from "../../../lib/types/review";
import { Wishlist } from "../../../lib/types/wishlist";
import { CartItem } from "../../../lib/types/search";
import { setChosenProduct, setReviews, setStore } from "./slice";
import {
  retrieveChosenProduct,
  retrieveReviews,
  retrieveStore,
} from "./selector";
import { setWishlist } from "../wishlistPage/slice";
import { retrieveWishlist } from "../wishlistPage/selector";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import ReviewService from "../../services/ReviewService";
import WishlistService from "../../services/WishlistService";
import { Messages, serverApi } from "../../../lib/config";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import Reviews from "./Reviews";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setStore: (data: Member) => dispatch(setStore(data)),
  setChosenProduct: (data: Product | null) => dispatch(setChosenProduct(data)),
  setReviews: (data: Review[]) => dispatch(setReviews(data)),
  setWishlist: (data: Wishlist[]) => dispatch(setWishlist(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct }),
);

const storeRetriever = createSelector(retrieveStore, (store) => ({
  store,
}));

const reviewsRetriever = createSelector(retrieveReviews, (reviews) => ({
  reviews,
}));

const wishlistRetriever = createSelector(retrieveWishlist, (wishlist) => ({
  wishlist,
}));

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd, compareItems, onCompareToggle } = props;
  const { productId } = useParams<{ productId: string }>();

  const { setStore, setChosenProduct, setReviews, setWishlist } =
    actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { store } = useSelector(storeRetriever);
  const { reviews } = useSelector(reviewsRetriever);
  const { wishlist } = useSelector(wishlistRetriever);
  const { authMember } = useGlobals();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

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
    ? reviews.reduce((a: number, r: Review) => a + r.rating, 0) /
      reviews.length
    : 0;
  const liked = wishlist.some(
    (item: Wishlist) => item.productId === chosenProduct._id,
  );
  const compared = compareItems.some(
    (item: Product) => item._id === chosenProduct._id,
  );
  const soldOut = chosenProduct.productLeftCount <= 0;

  /** HANDLERS */
  const addToBasketHandler = () => {
    onAdd({
      _id: chosenProduct._id,
      quantity: 1,
      name: chosenProduct.productName,
      price: chosenProduct.productPrice,
      image: chosenProduct.productImages[0],
    });
    sweetTopSmallSuccessAlert("Added to cart", 900).then();
  };

  // Like / Unlike: backend'da toggle, keyin ro'yxatni qayta olib Redux'ga yozamiz
  const likeHandler = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const wishlistService = new WishlistService();
      await wishlistService.toggleWishlist(chosenProduct._id);
      const data = await wishlistService.getMyWishlist();
      setWishlist(data);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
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
              navigation={chosenProduct.productImages.length > 1}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="swiper-area"
            >
              {chosenProduct.productImages.map((ele: string, index: number) => {
                const imagePath = `${serverApi}/${ele}`;
                return (
                  <SwiperSlide key={index}>
                    <img
                      className="slider-image"
                      src={imagePath}
                      alt={`${chosenProduct.productName} ${index + 1}`}
                    />
                  </SwiperSlide>
                );
              })}
            </Swiper>
            {chosenProduct.productImages.length > 1 ? (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="thumbs-area"
              >
                {chosenProduct.productImages.map(
                  (ele: string, index: number) => {
                    const imagePath = `${serverApi}/${ele}`;
                    return (
                      <SwiperSlide key={index}>
                        <img src={imagePath} alt="" />
                      </SwiperSlide>
                    );
                  },
                )}
              </Swiper>
            ) : null}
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
                {chosenProduct.productDesc
                  ? chosenProduct.productDesc
                  : "No description"}
              </p>

              <Box className="product-price-row">
                <Box>
                  <Box className="price-label">Price:</Box>
                  <Box className="product-price">
                    ${chosenProduct.productPrice.toLocaleString("en-US")}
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
                  onClick={likeHandler}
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
                {store ? (
                  <Stack direction="row" gap={1.25} alignItems="center">
                    <StorefrontOutlinedIcon />
                    <span>
                      Sold by <b>{store.memberNick}</b>
                      {store.memberPhone ? ` · ${store.memberPhone}` : ""}
                    </span>
                  </Stack>
                ) : null}
              </Stack>
            </Box>
          </Stack>
        </Stack>

        <Reviews productId={chosenProduct._id} />
      </Container>
    </div>
  );
}
