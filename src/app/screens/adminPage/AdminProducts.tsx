import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";
import ProductPrice from "../../components/productPrice";
import AdminService from "../../services/AdminService";
import { Product } from "../../../lib/types/product";
import {
  BrandLabel,
  CollectionLabel,
  ProductCollection,
  ProductStatus,
  ProductStatusLabel,
} from "../../../lib/enums/product.enum";
import { imageUrl } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [search, setSearch] = useState<string>("");
  const [collection, setCollection] = useState<string>("");

  useEffect(() => {
    new AdminService().getProducts().then(setProducts).catch(sweetErrorHandling);
  }, []);

  if (!products) return <Box className="page-loading" />;

  const visibleProducts = products.filter(
    (product) =>
      product.productName.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!collection || product.productCollection === collection),
  );

  const statusHandler = async (productId: string, status: ProductStatus) => {
    try {
      const updated = await new AdminService().updateProductStatus(
        productId,
        status,
      );
      setProducts(
        products.map((item) => (item._id === productId ? updated : item)),
      );
      sweetTopSmallSuccessAlert("Saved", 900);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <>
      <Box className="admin-head">
        <h1 className="page-title">
          Products <span className="count">{products.length}</span>
        </h1>
        <Button
          component={Link}
          to="/admin/products/new"
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
        >
          Add product
        </Button>
      </Box>

      <Box className="admin-filters">
        <input
          type="search"
          className="admin-input"
          placeholder="Search by name"
          aria-label="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="admin-input"
          aria-label="Category"
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
        >
          <option value="">All categories</option>
          {Object.values(ProductCollection).map((item) => (
            <option key={item} value={item}>
              {CollectionLabel[item]}
            </option>
          ))}
        </select>
      </Box>

      {visibleProducts.length === 0 ? (
        <Box className="no-data">No products found</Box>
      ) : (
        <Box className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map((product) => (
                <tr key={product._id}>
                  <td>
                    <Box className="cell-media">
                      <img src={imageUrl(product.productImages[0])} alt="" />
                      <div>
                        <b>{product.productName}</b>
                        <small>
                          {CollectionLabel[product.productCollection]},{" "}
                          {BrandLabel[product.productBrand]}
                        </small>
                      </div>
                    </Box>
                  </td>
                  <td>
                    <ProductPrice product={product} />
                  </td>
                  <td className={product.productLeftCount === 0 ? "warn" : ""}>
                    {product.productLeftCount}
                  </td>
                  <td>
                    <select
                      className="admin-input small"
                      aria-label={`Status of ${product.productName}`}
                      value={product.productStatus}
                      onChange={(e) =>
                        statusHandler(
                          product._id,
                          e.target.value as ProductStatus,
                        )
                      }
                    >
                      {Object.values(ProductStatus).map((status) => (
                        <option key={status} value={status}>
                          {ProductStatusLabel[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <Button
                      component={Link}
                      to={`/admin/products/${product._id}`}
                      variant="outlined"
                      color="inherit"
                      size="small"
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      )}
    </>
  );
}
