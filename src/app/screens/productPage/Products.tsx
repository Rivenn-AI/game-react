import { ChangeEvent, useEffect, useRef, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import {
  BrandLabel,
  CollectionLabel,
  ProductBrand,
  ProductCollection,
} from "../../../lib/enums/product.enum";
import { CartItem } from "../../../lib/types/search";
import ProductCard from "../../components/productCard";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

const LIMIT = 9;
const ORDERS: { value: ProductInquiry["order"]; label: string }[] = [
  { value: "createdAt", label: "New" },
  { value: "productPrice", label: "Price" },
  { value: "productViews", label: "Popular" },
];

/** URL'dagi ?collection=LAPTOP&brand=MSI&order=...&search=... ni tekshirib o'qiydi */
const inquiryFromUrl = (params: URLSearchParams): ProductInquiry => {
  const collection = params.get("collection") as ProductCollection | null;
  const brand = params.get("brand") as ProductBrand | null;
  const order = params.get("order") as ProductInquiry["order"] | null;
  return {
    page: 1,
    limit: LIMIT,
    order: ORDERS.some((o) => o.value === order) ? order! : "createdAt",
    productCollection:
      collection && Object.values(ProductCollection).includes(collection)
        ? collection
        : undefined,
    productBrand:
      brand && Object.values(ProductBrand).includes(brand) ? brand : undefined,
    search: params.get("search") ?? "",
  };
};

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products({ onAdd }: ProductsProps) {
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const [searchParams] = useSearchParams();

  const [productSearch, setProductSearch] = useState<ProductInquiry>(() =>
    inquiryFromUrl(searchParams),
  );
  const [searchText, setSearchText] = useState<string>(
    searchParams.get("search") ?? "",
  );

  /** URL o'zgarsa (masalan G:guide'dan kelinsa) filtrlarni qayta o'rnatamiz */
  const urlKey = searchParams.toString();
  const isFirstRun = useRef(true);
  useEffect(() => {
    // birinchi render'da state allaqachon URL'dan olingan — ikkinchi so'rov shart emas
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const next = inquiryFromUrl(new URLSearchParams(urlKey));
    setProductSearch(next);
    setSearchText(next.search ?? "");
  }, [urlKey]);

  /** productSearch o'zgarganda backend'dan qayta olib kelamiz */
  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  /** HANDLERS — state'ni to'g'ridan-to'g'ri o'zgartirmaymiz, yangi obyekt yaratamiz */
  const searchCollectionHandler = (collection?: ProductCollection) => {
    setProductSearch({ ...productSearch, page: 1, productCollection: collection });
  };

  const searchBrandHandler = (brand?: ProductBrand) => {
    setProductSearch({ ...productSearch, page: 1, productBrand: brand });
  };

  const searchOrderHandler = (order: ProductInquiry["order"]) => {
    setProductSearch({ ...productSearch, page: 1, order });
  };

  const searchProductHandler = () => {
    setProductSearch({ ...productSearch, page: 1, search: searchText.trim() });
  };

  const clearSearchHandler = () => {
    setSearchText("");
    setProductSearch({ ...productSearch, page: 1, search: "" });
  };

  const paginationHandler = (_e: ChangeEvent<unknown>, value: number) => {
    setProductSearch({ ...productSearch, page: value });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const title = productSearch.productCollection
    ? CollectionLabel[productSearch.productCollection]
    : "All products";

  return (
    <div className="products">
      <Container>
        {/* TOP: sarlavha + qidiruv */}
        <Stack className="top-text">
          <Box>
            <Box className="page-eyebrow">Shop</Box>
            <Box className="title">{title}</Box>
          </Box>
          <Stack className="search-box">
            <SearchIcon className="search-icon" />
            <input
              type="text"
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
                onClick={clearSearchHandler}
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
          {/* CHAP: filtrlar */}
          <Stack className="product-category">
            <Box className="filter-title">Category</Box>
            <button
              className={!productSearch.productCollection ? "filter-btn active" : "filter-btn"}
              onClick={() => searchCollectionHandler(undefined)}
            >
              All
            </button>
            {Object.values(ProductCollection).map((collection) => (
              <button
                key={collection}
                className={
                  productSearch.productCollection === collection
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => searchCollectionHandler(collection)}
              >
                {CollectionLabel[collection]}
              </button>
            ))}

            <Box className="filter-title">Brand</Box>
            <button
              className={!productSearch.productBrand ? "filter-btn active" : "filter-btn"}
              onClick={() => searchBrandHandler(undefined)}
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
                onClick={() => searchBrandHandler(brand)}
              >
                {BrandLabel[brand]}
              </button>
            ))}
          </Stack>

          {/* O'NG: tartiblash + mahsulotlar */}
          <Stack className="product-main">
            <Stack className="dishes-filter-box">
              <span className="sort-label">Sort by</span>
              {ORDERS.map((order) => (
                <button
                  key={order.value}
                  className={
                    productSearch.order === order.value ? "order active" : "order"
                  }
                  onClick={() => searchOrderHandler(order.value)}
                >
                  {order.label}
                </button>
              ))}
            </Stack>

            {products.length !== 0 ? (
              <Box className="product-wrapper">
                {products.map((product: Product) => (
                  <ProductCard key={product._id} product={product} onAdd={onAdd} />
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
