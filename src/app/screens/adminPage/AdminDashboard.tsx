import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import AdminService from "../../services/AdminService";
import { Dashboard } from "../../../lib/types/admin";
import { imageUrl } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

export default function AdminDashboard() {
  const [data, setData] = useState<Dashboard | null>(null);

  useEffect(() => {
    new AdminService().getDashboard().then(setData).catch(sweetErrorHandling);
  }, []);

  if (!data) return <Box className="page-loading" />;

  return (
    <>
      <h1 className="page-title">Overview</h1>

      <Box className="sales-box">
        <Box>
          <span>Total sales</span>
          <strong>${data.salesTotal.toLocaleString("en-US")}</strong>
          <p>from {data.salesCount} paid orders</p>
        </Box>
        <Button
          component={Link}
          to="/admin/orders?status=PROCESS"
          variant="contained"
          color="secondary"
        >
          {data.toShipCount} to ship
        </Button>
      </Box>

      <Box className="admin-facts">
        <span>
          <b>{data.unpaidCount}</b> unpaid orders
        </span>
        <span>
          <b>{data.userCount}</b> registered users
        </span>
      </Box>

      <h2 className="admin-subtitle">Running out of stock</h2>
      {data.lowStock.length === 0 ? (
        <Box className="no-data">Every product has more than 5 pieces</Box>
      ) : (
        <Box className="stock-list">
          {data.lowStock.map((product) => (
            <Link
              key={product._id}
              to={`/admin/products/${product._id}`}
              className="stock-row"
            >
              <img src={imageUrl(product.productImages[0])} alt="" />
              <span>{product.productName}</span>
              <b className={product.productLeftCount === 0 ? "empty" : ""}>
                {product.productLeftCount === 0
                  ? "Sold out"
                  : `${product.productLeftCount} left`}
              </b>
            </Link>
          ))}
        </Box>
      )}
    </>
  );
}
