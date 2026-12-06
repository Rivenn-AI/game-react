import { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { ProductInquiry } from "../../../lib/types/product";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import {
  BrandLabel,
  CollectionLabel,
  ProductBrand,
  ProductCollection,
} from "../../../lib/enums/product.enum";
import { ProductActions } from "../../../lib/types/cart";
import ProductCard from "../../components/productCard";

const sortOptions = [
  { order: "createdAt", label: "New" },
  { order: "productPrice", label: "Price" },
  { order: "productViews", label: "Popular" },
];

export default function Products(props: ProductActions) {
  const dispatch = useDispatch();
  const products = useSelector(retrieveProducts);

  // Links from the home page (?order=..., ?collection=...) set the first filters
  const [searchParams] = useSearchParams();
  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 9,
    order: searchParams.get("order") ?? "createdAt",
    productCollection:
      (searchParams.get("collection") as ProductCollection) ?? undefined,
    productBrand: (searchParams.get("brand") as ProductBrand) ?? undefined,
    search: "",
  });

  const [searchText, setSearchText] = useState<string>("");

  // Load the products again every time a filter changes
  useEffect(() => {
    new ProductService()
      .getProducts(productSearch)
      .then((data) => dispatch(setProducts(data)))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  // A new filter always starts again from page 1
  const updateSearch = (changes: Partial<ProductInquiry>) => {
    setProductSearch({ ...productSearch, page: 1, ...changes });
  };

  // When the search box is cleared, show the results without search again
  useEffect(() => {
    if (searchText === "") setProductSearch({ ...productSearch, search: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  const searchProductHandler = () => updateSearch({ search: searchText });

  const paginationHandler = (e: ChangeEvent<unknown>, page: number) => {
    setProductSearch({ ...productSearch, page: page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="products">
      <Container>
        <Stack className="top-text">
          <Box>
            <Box className="page-eyebrow">Shop</Box>
            <Box className="title">
              {productSearch.productCollection
                ? CollectionLabel[productSearch.productCollection]
                : "All products"}
            </Box>
          </Box>
          <Stack className="search-box">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              name="singleResearch"
              className="search-input"
              placeholder="Search products"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchProductHandler();
              }}
            />
            {searchText && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchText("")}
                type="button"
                aria-label="clear search"
              >
                ×
              </button>
            )}
            <Button
              className="search-btn"
              variant="contained"
              onClick={searchProductHandler}
            >
              Search
            </Button>
          </Stack>
        </Stack>

        <Stack className="list-category-section">
          <Stack className="product-category">
            <Box className="filter-title">Category</Box>
            <button
              className={
                !productSearch.productCollection
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => updateSearch({ productCollection: undefined })}
            >
              All
            </button>
            {Object.values(ProductCollection).map(
              (collection) => (
                <button
                  key={collection}
                  className={
                    productSearch.productCollection === collection
                      ? "filter-btn active"
                      : "filter-btn"
                  }
                  onClick={() => updateSearch({ productCollection: collection })}
                >
                  {CollectionLabel[collection]}
                </button>
              ),
            )}

            <Box className="filter-title">Brand</Box>
            <button
              className={
                !productSearch.productBrand ? "filter-btn active" : "filter-btn"
              }
              onClick={() => updateSearch({ productBrand: undefined })}
            >
              All brands
            </button>
            {Object.values(ProductBrand).map((brand) => (
              <button
                key={brand}
                className={
                  productSearch.productBrand === brand
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => updateSearch({ productBrand: brand })}
              >
                {BrandLabel[brand]}
              </button>
            ))}
          </Stack>

          <Stack className="product-main">
            <Stack className="dishes-filter-box">
              <span className="sort-label">Sort by</span>
              {sortOptions.map((option) => (
                <button
                  key={option.order}
                  className={
                    productSearch.order === option.order
                      ? "order active"
                      : "order"
                  }
                  onClick={() => updateSearch({ order: option.order })}
                >
                  {option.label}
                </button>
              ))}
            </Stack>

            {products.length !== 0 ? (
              <Box className="product-wrapper">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} {...props} />
                ))}
              </Box>
            ) : (
              <Box className="no-data">No products found</Box>
            )}

            <Stack className="pagination-section">
              <Pagination
                count={
                  products.length === productSearch.limit
                    ? productSearch.page + 1
                    : productSearch.page
                }
                page={productSearch.page}
                renderItem={(item) => (
                  <PaginationItem
                    slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
                    {...item}
                    color="secondary"
                  />
                )}
                onChange={paginationHandler}
              />
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
