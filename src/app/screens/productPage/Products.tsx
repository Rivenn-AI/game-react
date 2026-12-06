import { ChangeEvent, useEffect, useState } from "react";
import { Box, Button, Container, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { createSelector } from "reselect";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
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
/// actionDispatch — Redux ma'lumotlarini yangilash
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

/// productsRetriever — Redux'dan ma'lumot olish
const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
  compareItems: Product[];
  onCompareToggle: (item: Product) => void;
}

export default function Products(props: ProductsProps) {
  const { onAdd, compareItems, onCompareToggle } = props;
  const { setProducts } = actionDispatch(useDispatch()); /// Redux'ga ma'lumot yuborish
  const { products } = useSelector(productsRetriever); /// Redux store'dan ma'lumot olish

  // Bosh sahifadagi havolalar (?order=..., ?collection=...) birinchi ochilishda o'qiladi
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

  ///////////////////////////////////////// CALL
  useEffect(() => {
    // productSearch o'zgarganda backend'dan qayta olib kelamiz
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]); /// dependency array: productSearch o'zgarganda qayta ishlaydi

  // Qidiruv maydoni tozalansa — qidiruvsiz natijalarga qaytamiz
  useEffect(() => {
    if (searchText === "") {
      productSearch.search = "";
      setProductSearch({ ...productSearch }); /// spread operator
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  /** HANDLERS */
  /// Kategoriya bo'yicha
  const searchCollectionHandler = (collection?: ProductCollection) => {
    productSearch.page = 1;
    productSearch.productCollection = collection;
    setProductSearch({ ...productSearch });
  };

  /// Brend bo'yicha
  const searchBrandHandler = (brand?: ProductBrand) => {
    productSearch.page = 1;
    productSearch.productBrand = brand;
    setProductSearch({ ...productSearch });
  };

  /// Tartiblash
  const searchOrderHandler = (order: string) => {
    productSearch.page = 1;
    productSearch.order = order;
    setProductSearch({ ...productSearch });
  };

  /// Qidiruv tugmasi bosilganda
  const searchProductHandler = () => {
    productSearch.page = 1;
    productSearch.search = searchText;
    setProductSearch({ ...productSearch });
  };

  /// Sahifalar orasida o'tish
  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    productSearch.page = value;
    setProductSearch({ ...productSearch });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="products">
      <Container>
        {/* TOP: sarlavha + qidiruv */}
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
          {/* CHAP: filtrlar */}
          <Stack className="product-category">
            <Box className="filter-title">Category</Box>
            <button
              className={
                !productSearch.productCollection
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => searchCollectionHandler(undefined)}
            >
              All
            </button>
            {Object.values(ProductCollection).map(
              (collection: ProductCollection) => (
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
              ),
            )}

            <Box className="filter-title">Brand</Box>
            <button
              className={
                !productSearch.productBrand ? "filter-btn active" : "filter-btn"
              }
              onClick={() => searchBrandHandler(undefined)}
            >
              All brands
            </button>
            {Object.values(ProductBrand).map((brand: ProductBrand) => (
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
              <button
                className={
                  productSearch.order === "createdAt" ? "order active" : "order"
                }
                onClick={() => searchOrderHandler("createdAt")}
              >
                New
              </button>
              <button
                className={
                  productSearch.order === "productPrice"
                    ? "order active"
                    : "order"
                }
                onClick={() => searchOrderHandler("productPrice")}
              >
                Price
              </button>
              <button
                className={
                  productSearch.order === "productViews"
                    ? "order active"
                    : "order"
                }
                onClick={() => searchOrderHandler("productViews")}
              >
                Popular
              </button>
            </Stack>

            {products.length !== 0 ? (
              <Box className="product-wrapper">
                {products.map((product: Product) => (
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
