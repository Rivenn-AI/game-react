import { useEffect } from "react";
import { Box, Button, Container } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { setWishlist } from "./slice";
import { retrieveWishlist } from "./selector";
import { ProductActions } from "../../../lib/types/cart";
import WishlistService from "../../services/WishlistService";
import { useGlobals } from "../../hooks/useGlobals";
import ProductCard from "../../components/productCard";
import "../../../css/wishlist.css";

// Products the member liked (pressed the heart)
export default function WishlistPage(props: ProductActions) {
  const dispatch = useDispatch();
  const wishlist = useSelector(retrieveWishlist);
  const { authMember } = useGlobals();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authMember) return;
    new WishlistService()
      .getMyWishlist()
      .then((data) => dispatch(setWishlist(data)))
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
            {wishlist.map((item) => (
              <ProductCard key={item._id} product={item.productData} {...props} />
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
