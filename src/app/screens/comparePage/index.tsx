import { Box, Button, Container, IconButton, Stack } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BalanceIcon from "@mui/icons-material/Balance";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { BrandLabel, CollectionLabel } from "../../../lib/enums/product.enum";
import { formatPrice, imageUrl } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/compare.css";

/** Taqqoslash qatorlari: sarlavha + qiymatni olish funksiyasi */
const ROWS: { label: string; value: (p: Product) => string }[] = [
  { label: "Price", value: (p) => formatPrice(p.productPrice) },
  { label: "Brand", value: (p) => BrandLabel[p.productBrand] },
  { label: "Category", value: (p) => CollectionLabel[p.productCollection] },
  { label: "In stock", value: (p) => (p.productLeftCount > 0 ? `${p.productLeftCount} pcs` : "Sold out") },
  { label: "Views", value: (p) => String(p.productViews) },
  { label: "Description", value: (p) => p.productDesc || "—" },
];

interface ComparePageProps {
  onAdd: (item: CartItem) => void;
}

/** Taqqoslash — faqat frontend (localStorage), backend API kerak emas */
export default function ComparePage({ onAdd }: ComparePageProps) {
  const { compareItems, onCompareToggle, onCompareClear } = useGlobals();
  const navigate = useNavigate();

  // Eng arzon narxni ajratib ko'rsatamiz
  const minPrice = Math.min(...compareItems.map((p) => p.productPrice));

  return (
    <div className="compare-page">
      <Container>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
          <Box>
            <Box className="page-eyebrow">Side by side</Box>
            <Box className="page-title">Compare</Box>
          </Box>
          {compareItems.length > 0 && (
            <Button color="inherit" onClick={onCompareClear}>
              Clear all
            </Button>
          )}
        </Stack>

        {compareItems.length === 0 ? (
          <Box className="empty-state">
            <BalanceIcon />
            <h3>No products to compare</h3>
            <p>Press the scales icon on product cards to add up to 4 products.</p>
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
                  {compareItems.map((p) => (
                    <th key={p._id}>
                      <Box className="compare-head">
                        <IconButton
                          size="small"
                          className="compare-remove"
                          aria-label="remove"
                          onClick={() => onCompareToggle(p)}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                        <img
                          src={imageUrl(p.productImages[0])}
                          alt={p.productName}
                          onClick={() => navigate(`/products/${p._id}`)}
                        />
                        <span onClick={() => navigate(`/products/${p._id}`)}>
                          {p.productName}
                        </span>
                      </Box>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="row-label">{row.label}</td>
                    {compareItems.map((p) => (
                      <td
                        key={p._id}
                        className={
                          row.label === "Price" && p.productPrice === minPrice &&
                          compareItems.length > 1
                            ? "best"
                            : ""
                        }
                      >
                        {row.value(p)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td />
                  {compareItems.map((p) => (
                    <td key={p._id}>
                      <Button
                        variant="contained"
                        color="secondary"
                        size="small"
                        startIcon={<ShoppingCartOutlinedIcon />}
                        disabled={p.productLeftCount <= 0}
                        onClick={() => {
                          onAdd({
                            _id: p._id,
                            quantity: 1,
                            name: p.productName,
                            price: p.productPrice,
                            image: p.productImages[0] ?? "",
                          });
                          sweetTopSmallSuccessAlert("Added to cart", 900);
                        }}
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
