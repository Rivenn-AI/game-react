import { Box, Button, Container, IconButton, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/compare.css";

interface ComparePageProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
  onCompareDeleteAll: () => void;
}

/** Taqqoslash — faqat frontend (localStorage "compareData"), backend API kerak emas */
export default function ComparePage(props: ComparePageProps) {
  const { onAdd, compareItems, onCompareToggle, onCompareDeleteAll } = props;
  const navigate = useNavigate();

  // Eng arzon narxni ajratib ko'rsatamiz
  const minPrice = Math.min(
    ...compareItems.map((item: Product) => item.productPrice),
  );

  /** HANDLERS */
  const addToCartHandler = (product: Product) => {
    onAdd({
      _id: product._id,
      quantity: 1,
      name: product.productName,
      price: product.productPrice,
      image: product.productImages[0],
    });
    sweetTopSmallSuccessAlert("Added to cart", 900).then();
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
                  {compareItems.map((product: Product) => (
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
                          src={`${serverApi}/${product.productImages[0]}`}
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
                  {compareItems.map((product: Product) => (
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
                  {compareItems.map((product: Product) => (
                    <td key={product._id}>{BrandLabel[product.productBrand]}</td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Category</td>
                  {compareItems.map((product: Product) => (
                    <td key={product._id}>
                      {CollectionLabel[product.productCollection]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">In stock</td>
                  {compareItems.map((product: Product) => (
                    <td key={product._id}>
                      {product.productLeftCount > 0
                        ? `${product.productLeftCount} pcs`
                        : "Sold out"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Views</td>
                  {compareItems.map((product: Product) => (
                    <td key={product._id}>{product.productViews}</td>
                  ))}
                </tr>
                <tr>
                  <td className="row-label">Description</td>
                  {compareItems.map((product: Product) => (
                    <td key={product._id}>
                      {product.productDesc ? product.productDesc : "—"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td />
                  {compareItems.map((product: Product) => (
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
