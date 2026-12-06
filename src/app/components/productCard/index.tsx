import React, { useState } from "react";
import { Box, Button, IconButton, Rating, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { Wishlist } from "../../../lib/types/wishlist";
import { T } from "../../../lib/types/common";
import { BrandLabel } from "../../../lib/enums/product.enum";
import { Messages, serverApi } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { setWishlist } from "../../screens/wishlistPage/slice";
import { retrieveWishlist } from "../../screens/wishlistPage/selector";
import WishlistService from "../../services/WishlistService";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/card.css";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setWishlist: (data: Wishlist[]) => dispatch(setWishlist(data)),
});

const wishlistRetriever = createSelector(retrieveWishlist, (wishlist) => ({
  wishlist,
}));

interface ProductCardProps {
  product: Product;
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

/**
 * Mahsulot kartasi (namuna rasm asosida):
 * rasm, yurakcha (like), taqqoslash, nom, reyting, brend, narx va "Add to cart".
 */
export default function ProductCard(props: ProductCardProps) {
  const { product, onAdd, compareItems, onCompareToggle } = props;
  const navigate = useNavigate();
  const { authMember } = useGlobals();
  const { setWishlist } = actionDispatch(useDispatch());
  const { wishlist } = useSelector(wishlistRetriever);
  const [imageIndex, setImageIndex] = useState<number>(0);

  const images = product.productImages;
  const liked = wishlist.some((item: Wishlist) => item.productId === product._id);
  const compared = compareItems.some((item: Product) => item._id === product._id);
  const soldOut = product.productLeftCount <= 0;

  /** HANDLERS */
  // Rasm ustida sichqoncha qaysi qismida bo'lsa — o'sha rasm ko'rinadi
  const imageMoveHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length < 2) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(
      ((e.clientX - rect.left) / rect.width) * images.length,
    );
    setImageIndex(Math.min(images.length - 1, Math.max(0, index)));
  };

  // Like / Unlike: backend'da toggle, keyin ro'yxatni qayta olib Redux'ga yozamiz
  const likeHandler = async (e: T) => {
    try {
      e.stopPropagation(); // kartaning onClick'iga (detal sahifasiga) o'tib ketmasin
      if (!authMember) throw new Error(Messages.error2);

      const wishlistService = new WishlistService();
      await wishlistService.toggleWishlist(product._id);
      const data = await wishlistService.getMyWishlist();
      setWishlist(data);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const compareHandler = (e: T) => {
    e.stopPropagation();
    onCompareToggle(product);
  };

  const addToCartHandler = (e: T) => {
    e.stopPropagation();
    onAdd({
      _id: product._id,
      quantity: 1,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages[0],
    });
    sweetTopSmallSuccessAlert("Added to cart", 900).then();
  };

  return (
    <Stack
      className="product-card"
      onClick={() => navigate(`/products/${product._id}`)}
    >
      <Box
        className="card-media"
        onMouseMove={imageMoveHandler}
        onMouseLeave={() => setImageIndex(0)}
      >
        {images[imageIndex] ? (
          <img
            src={`${serverApi}/${images[imageIndex]}`}
            alt={product.productName}
            loading="lazy"
          />
        ) : (
          <Box className="card-noimage">No image</Box>
        )}

        <Stack className="card-actions">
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
            onClick={compareHandler}
          >
            <BalanceIcon />
          </IconButton>
        </Stack>

        {images.length > 1 ? (
          <Stack className="card-dots" direction="row">
            {images.map((ele: string, index: number) => (
              <span
                key={index}
                className={index === imageIndex ? "active" : ""}
              />
            ))}
          </Stack>
        ) : null}
      </Box>

      <Box className="card-body">
        <Box className="card-title">{product.productName}</Box>

        <Stack className="card-meta" direction="row">
          <Stack direction="row" alignItems="center" gap={0.75}>
            <Rating value={0} precision={0.5} readOnly size="small" />
            <span className="card-views">
              <VisibilityOutlinedIcon /> {product.productViews}
            </span>
          </Stack>
          <span className="brand-badge">{BrandLabel[product.productBrand]}</span>
        </Stack>

        <Box className="card-price-label">Price:</Box>
        <Box className="card-price">
          ${product.productPrice.toLocaleString("en-US")}
        </Box>

        <Button
          fullWidth
          variant="contained"
          color="secondary"
          className="card-cart-btn"
          startIcon={<ShoppingCartOutlinedIcon />}
          disabled={soldOut}
          onClick={addToCartHandler}
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </Button>
      </Box>
    </Stack>
  );
}
