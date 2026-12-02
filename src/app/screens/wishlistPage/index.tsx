import { useEffect } from "react";
import { Box, Button, Container } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { setWishlist } from "./slice";
import { retrieveWishlist } from "./selector";
import { WishlistItem } from "../../../lib/types/wishlist";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import WishlistService from "../../services/WishlistService";
import { useGlobals } from "../../hooks/useGlobals";
import ProductCard from "../../components/productCard";
import "../../../css/wishlist.css";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setWishlist: (data: WishlistItem[]) => dispatch(setWishlist(data)),
});
const wishlistRetriever = createSelector(retrieveWishlist, (wishlist) => ({
  wishlist,
}));

interface WishlistPageProps {
  onAdd: (item: CartItem) => void;
}

/** Sevimlilar — GET /wishlist/all */
export default function WishlistPage({ onAdd }: WishlistPageProps) {
  const { setWishlist } = actionDispatch(useDispatch());
  const { wishlist } = useSelector(wishlistRetriever);
  const { authMember, wishlistIds } = useGlobals();
  const navigate = useNavigate();

  // Yurakcha bosilib, ID'lar o'zgarsa ro'yxatni qayta yuklaymiz
  const idsKey = wishlistIds.join(",");
  useEffect(() => {
    if (!authMember) return;
    new WishlistService()
      .getMyWishlist()
      .then(setWishlist)
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey, authMember?._id]);

  if (!authMember) return <Navigate to="/" replace />;

  // O'chirilgan mahsulotlar populate'da null bo'lib keladi — ularni chiqarib tashlaymiz
  const products: Product[] = wishlist
    .map((item) => item.productId)
    .filter((p): p is Product => p !== null);

  return (
    <div className="wishlist-page">
      <Container>
        <Box className="page-eyebrow">Saved</Box>
        <Box className="page-title">
          Wishlist <span className="count">{products.length}</span>
        </Box>

        {products.length ? (
          <Box className="cards-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} onAdd={onAdd} />
            ))}
          </Box>
        ) : (
          <Box className="empty-state">
            <FavoriteBorderIcon />
            <h3>Nothing saved yet</h3>
            <p>Tap the heart on any product to keep it here.</p>
            <Button variant="contained" onClick={() => navigate("/products")}>
              Browse products
            </Button>
          </Box>
        )}
      </Container>
    </div>
  );
}
