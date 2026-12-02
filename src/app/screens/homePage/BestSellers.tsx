import { Box, Container, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Link } from "react-router-dom";
import { retrievePopularProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import ProductCard from "../../components/productCard";

/** REDUX SELECTOR — store'dagi ro'yxatni ajratib oladi */
const popularProductsRetriever = createSelector(
  retrievePopularProducts,
  (popularProducts) => ({ popularProducts }),
);

export default function BestSellers({ onAdd }: { onAdd: (item: CartItem) => void }) {
  // Store'dagi popularProducts o'zgarsa, komponent avtomatik qayta render bo'ladi
  const { popularProducts } = useSelector(popularProductsRetriever);

  return (
    <section className="home-section">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">Best Sellers</Box>
          <Link to="/products?order=productViews" className="see-all">
            See all
          </Link>
        </Stack>

        {popularProducts.length !== 0 ? (
          <Box className="cards-grid">
            {popularProducts.map((product: Product) => (
              <ProductCard key={product._id} product={product} onAdd={onAdd} />
            ))}
          </Box>
        ) : (
          <Box className="no-data">Best sellers are not available yet</Box>
        )}
      </Container>
    </section>
  );
}
