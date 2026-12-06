import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { ProductActions } from "../../../lib/types/cart";
import ProductCard from "../../components/productCard";

interface ProductSectionProps extends ProductActions {
  title: string;
  seeAllLink: string;
  emptyText: string;
  products: Product[];
}

// A home page section with a title, a "See all" link and 4 product cards
export default function ProductSection(props: ProductSectionProps) {
  const { title, seeAllLink, emptyText, products, ...actions } = props;

  return (
    <section className="home-section">
      <Container>
        <Stack className="section-head">
          <Box className="category-title">{title}</Box>
          <Link to={seeAllLink} className="see-all">
            See all
          </Link>
        </Stack>

        {products.length !== 0 ? (
          <Box className="cards-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} {...actions} />
            ))}
          </Box>
        ) : (
          <Box className="no-data">{emptyText}</Box>
        )}
      </Container>
    </section>
  );
}
