import { Box, Button, Container, IconButton, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { ProductActions } from "../../../lib/types/cart";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import { imageUrl, toCartItem } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/compare.css";

interface ComparePageProps extends ProductActions {
  onCompareDeleteAll: () => void;
}

// Compare works only on the frontend (localStorage "compareData")
export default function ComparePage(props: ComparePageProps) {
  const { onAdd, compareItems, onCompareToggle, onCompareDeleteAll } = props;
  const navigate = useNavigate();

  // The cheapest price is highlighted
  const minPrice = Math.min(...compareItems.map((item) => item.productPrice));

  const addToCartHandler = (product: Product) => {
    const added = onAdd(toCartItem(product));
    if (added) sweetTopSmallSuccessAlert("Added to cart", 900);
  };

  return (
    <div className="compare-page">
      <Container>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <Box>
            <Box className="page-eyebrow">Side by side</Box>
            <Box className="page-title">Compare</Box>
          </Box>
          {compareItems.length > 0 ? (
            <Button color="inherit" onClick={() => onCompareDeleteAll()}>
              Clear all
            </Button>
          ) : null}
        </Stack>

        {compareItems.length === 0 ? (
          <Box className="empty-state">
            <BalanceIcon />
            <h3>No products to compare</h3>
            <p>
              Press the scales icon on product cards to add up to 4 products.
            </p>
            <Button variant="contained" onClick={() => navigate("/products")}>
              Browse products
            </Button>
          </Box>
        ) : (
          <Box className="compare-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th />
                  {compareItems.map((product) => (
                    <th key={product._id}>
                      <Box className="compare-head">
                        <IconButton
                          size="small"
                          className="compare-remove"
                          aria-label="remove"
                          onClick={() => onCompareToggle(product)}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                        <img
                          src={imageUrl(product.productImages[0])}
                          alt={product.productName}
                          onClick={() => navigate(`/products/${product._id}`)}
                        />
                        <span
                          onClick={() => navigate(`/products/${product._id}`)}
                        >
                          {product.productName}
                        </span>
                      </Box>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="row-label">Price</td>
                  {compareItems.map((product) => (
                    <td
                      key={product._id}
                      className={
                        product.productPrice === minPrice &&
                        compareItems.length > 1
                          ? "best"
                          : ""
                      }
                    >
                      ${product.productPrice.toLocaleString("en-US")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Brand</td>
                  {compareItems.map((product) => (
                    <td key={product._id}>{BrandLabel[product.productBrand]}</td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Category</td>
                  {compareItems.map((product) => (
                    <td key={product._id}>
                      {CollectionLabel[product.productCollection]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">In stock</td>
                  {compareItems.map((product) => (
                    <td key={product._id}>
                      {product.productLeftCount > 0
                        ? `${product.productLeftCount} pcs`
                        : "Sold out"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Views</td>
                  {compareItems.map((product) => (
                    <td key={product._id}>{product.productViews}</td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Description</td>
                  {compareItems.map((product) => (
                    <td key={product._id}>
                      {product.productDesc || "—"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td />
                  {compareItems.map((product) => (
                    <td key={product._id}>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        startIcon={<ShoppingCartOutlinedIcon />}
                        disabled={product.productLeftCount <= 0}
                        onClick={() => addToCartHandler(product)}
                      >
                        Add to cart
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </Box>
        )}
      </Container>
    </div>
  );
}
