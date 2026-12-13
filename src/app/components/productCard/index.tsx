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

  // Moving the mouse across the image shows the other images of the product
  const imageMoveHandler = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length < 2) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(
      ((e.clientX - rect.left) / rect.width) * images.length,
    );
    setImageIndex(Math.min(images.length - 1, Math.max(0, index)));
  };

  // The card turns to the mouse. CSS uses --x and --y (from -0.5 to 0.5)
  const tiltHandler = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty("--x", x.toFixed(3));
    e.currentTarget.style.setProperty("--y", y.toFixed(3));
  };

  const stopTiltHandler = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--x", "0");
    e.currentTarget.style.setProperty("--y", "0");
  };

  // The buttons call stopPropagation so the card click (open product page) does not run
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
