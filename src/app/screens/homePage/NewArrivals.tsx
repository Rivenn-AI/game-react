import { Box, Container, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { Link } from "react-router-dom";
import { retrieveNewProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import ProductCard from "../../components/productCard";

/** REDUX SELECTOR */
const newProductsRetriever = createSelector(
  retrieveNewProducts,
  (newProducts) => ({ newProducts }),
);

export default function NewArrivals({ onAdd }: { onAdd: (item: CartItem) => void }) {
  const { newProducts } = useSelector(newProductsRetriever);

  return (
    <section className="home-section">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">New Arrivals</Box>
          <Link to="/products" className="see-all">
            See all
          </Link>
        </Stack>

        {newProducts.length !== 0 ? (
          <Box className="cards-grid">
            {newProducts.map((product: Product) => (
              <ProductCard key={product._id} product={product} onAdd={onAdd} />
            ))}
          </Box>
        ) : (
          <Box className="no-data">New products are not available yet</Box>
        )}
      </Container>
    </section>
  );
}
