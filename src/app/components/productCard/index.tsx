import React, { useState } from "react";
import { Box, Button, IconButton, Rating, Stack } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { BrandLabel } from "../../../lib/enums/product.enum";
import { formatPrice, imageUrl } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import useWishlist from "../../hooks/useWishlist";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/card.css";

interface ProductCardProps {
  product: Product;
  onAdd: (item: CartItem) => void;
  /** Mahsulot reytingi ma'lum bo'lsa (masalan sharhlardan hisoblangan) */
  rating?: number;
}

/**
 * Mahsulot kartasi — namuna rasm asosida:
 * rasm (sichqoncha bilan surilganda boshqa rasmlar), yurakcha, taqqoslash,
 * nom, reyting, brend belgisi, narx va "Add to cart" tugmasi.
 */
export default function ProductCard({ product, onAdd, rating }: ProductCardProps) {
  const navigate = useNavigate();
  const { isLiked, toggleWishlist } = useWishlist();
  const { compareItems, onCompareToggle } = useGlobals();
  const [imageIndex, setImageIndex] = useState(0);

  const images = product.productImages.length ? product.productImages : [""];
  const liked = isLiked(product._id);
  const compared = compareItems.some((item) => item._id === product._id);
  const soldOut = product.productLeftCount <= 0;

  /** Rasm ustida sichqoncha harakatlansa — qaysi qismida bo'lsa o'sha rasm */
  const handleImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (images.length < 2) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(((e.clientX - rect.left) / rect.width) * images.length);
    setImageIndex(Math.min(images.length - 1, Math.max(0, index)));
  };

  const addToCartHandler = (e: React.MouseEvent) => {
    e.stopPropagation(); // kartaning onClick'iga (detal sahifasiga) o'tib ketmasin
    onAdd({
      _id: product._id,
      quantity: 1,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages[0] ?? "",
    });
    sweetTopSmallSuccessAlert("Added to cart", 900);
  };

  return (
    <Stack
      className="product-card"
      onClick={() => navigate(`/products/${product._id}`)}
    >
      <Box
        className="card-media"
        onMouseMove={handleImageMove}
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

        <Stack className="card-actions">
          <IconButton
            className={liked ? "round-btn liked" : "round-btn"}
            aria-label="wishlist"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product._id);
            }}
          >
            {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton
            className={compared ? "round-btn active" : "round-btn"}
            aria-label="compare"
            onClick={(e) => {
              e.stopPropagation();
              onCompareToggle(product);
            }}
          >
            <BalanceIcon />
          </IconButton>
        </Stack>

        {images.length > 1 && (
          <Stack className="card-dots" direction="row">
            {images.map((_, index) => (
              <span key={index} className={index === imageIndex ? "active" : ""} />
            ))}
          </Stack>
        )}
      </Box>

      <Box className="card-body">
        <Box className="card-title">{product.productName}</Box>

        <Stack className="card-meta" direction="row">
          <Stack direction="row" alignItems="center" gap={0.75}>
            <Rating value={rating ?? 0} precision={0.5} readOnly size="small" />
            <span className="card-views">
              <VisibilityOutlinedIcon /> {product.productViews}
            </span>
          </Stack>
          <span className="brand-badge">{BrandLabel[product.productBrand]}</span>
        </Stack>

        <Box className="card-price-label">Price:</Box>
        <Box className="card-price">{formatPrice(product.productPrice)}</Box>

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
