import { useEffect } from "react";
import { Box, Button, Container } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { createSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { Navigate, useNavigate } from "react-router-dom";
import { setWishlist } from "./slice";
import { retrieveWishlist } from "./selector";
import { Wishlist } from "../../../lib/types/wishlist";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import WishlistService from "../../services/WishlistService";
import { useGlobals } from "../../hooks/useGlobals";
import ProductCard from "../../components/productCard";
import "../../../css/wishlist.css";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setWishlist: (data: Wishlist[]) => dispatch(setWishlist(data)),
});

const wishlistRetriever = createSelector(retrieveWishlist, (wishlist) => ({
  wishlist,
}));

interface WishlistPageProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

/** Sevimlilar (Like bosilgan mahsulotlar) — GET /wishlist/all */
export default function WishlistPage(props: WishlistPageProps) {
  const { onAdd, compareItems, onCompareToggle } = props;
  const { setWishlist } = actionDispatch(useDispatch());
  const { wishlist } = useSelector(wishlistRetriever);
  const { authMember } = useGlobals();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authMember) return;
    const wishlistService = new WishlistService();
    wishlistService
      .getMyWishlist()
      .then((data) => setWishlist(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="wishlist-page">
      <Container>
        <Box className="page-eyebrow">Saved</Box>
        <Box className="page-title">
          Wishlist <span className="count">{wishlist.length}</span>
        </Box>

        {wishlist.length !== 0 ? (
          <Box className="cards-grid">
            {wishlist.map((item: Wishlist) => (
              <ProductCard
                key={item._id}
                product={item.productData}
                onAdd={onAdd}
                compareItems={compareItems}
                onCompareToggle={onCompareToggle}
              />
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
