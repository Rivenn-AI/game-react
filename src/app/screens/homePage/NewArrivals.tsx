import { Box, Container, Stack } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { Link } from "react-router-dom";
import { retrieveNewProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import ProductCard from "../../components/productCard";

/** REDUX SLICE & SELECTOR */
const newProductsRetriever = createSelector(
  retrieveNewProducts,
  (newProducts) => ({ newProducts }),
);

interface NewArrivalsProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

export default function NewArrivals(props: NewArrivalsProps) {
  const { onAdd, compareItems, onCompareToggle } = props;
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
              <ProductCard
                key={product._id}
                product={product}
                onAdd={onAdd}
                compareItems={compareItems}
                onCompareToggle={onCompareToggle}
              />
            ))}
          </Box>
        ) : (
          <Box className="no-data">New products are not available yet</Box>
        )}
      </Container>
    </section>
  );
}
