import React, { useState } from "react";
import { Box, Button, IconButton, Rating, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { ProductActions } from "../../../lib/types/cart";
import { BrandLabel } from "../../../lib/enums/product.enum";
import { imageUrl, toCartItem } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { stopTiltHandler, tiltHandler } from "../../../lib/tilt";
import ProductPrice from "../productPrice";
import useWishlist from "../../hooks/useWishlist";
import "../../../css/card.css";

interface ProductCardProps extends ProductActions {
  product: Product;
}

export default function ProductCard(props: ProductCardProps) {
  const { product, onAdd, compareItems, onCompareToggle } = props;
  const navigate = useNavigate();
  const { isLiked, toggleLike } = useWishlist();
  const [imageIndex, setImageIndex] = useState<number>(0);

  const images = product.productImages;
  const liked = isLiked(product._id);
  const compared = compareItems.some((item) => item._id === product._id);
  const soldOut = product.productLeftCount <= 0;

  const imageMoveHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length < 2) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(
      ((e.clientX - rect.left) / rect.width) * images.length,
    );
    setImageIndex(Math.min(images.length - 1, Math.max(0, index)));
  };

  const likeHandler = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleLike(product._id);
  };

  const compareHandler = (e: React.MouseEvent) => {
    e.stopPropagation();
    onCompareToggle(product);
  };

  const addToCartHandler = (e: React.MouseEvent) => {
    e.stopPropagation();
    const added = onAdd(toCartItem(product));
    if (added) sweetTopSmallSuccessAlert("Added to cart", 900);
  };

  return (
    <Stack
      className="product-card"
      onPointerMove={tiltHandler}
      onPointerLeave={stopTiltHandler}
      onClick={() => navigate(`/products/${product._id}`)}
    >
      <Box
        className="card-media"
        onMouseMove={imageMoveHandler}
        onMouseLeave={() => setImageIndex(0)}
      >
        {images[imageIndex] ? (
          <img
            src={imageUrl(images[imageIndex])}
            alt={product.productName}
            loading="lazy"
          />
        ) : (
          <Box className="card-noimage">No image</Box>
        )}

        {Boolean(product.productDiscount) && (
          <span className="card-discount">-{product.productDiscount}%</span>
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
            {images.map((_, index) => (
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

        <Box className="card-price">
          <ProductPrice product={product} />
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
