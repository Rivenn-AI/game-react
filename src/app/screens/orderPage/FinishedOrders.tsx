import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useNavigate } from "react-router-dom";
import { retrieveFinishedOrders } from "./selector";
import { Product } from "../../../lib/types/product";
import { Order, OrderItem } from "../../../lib/types/order";
import { serverApi } from "../../../lib/config";

/** REDUX SLICE & SELECTOR */
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);
  const navigate = useNavigate();

  return (
    <TabPanel value={"4"}>
      <Stack>
        {finishedOrders?.map((order: Order) => {
          return (
            <Box key={order._id} className="order-main-box">
              <Stack direction="row" className="order-head">
                <span>Order #{order._id.slice(-6).toUpperCase()}</span>
                <span>
                  {new Date(order.createdAt).toLocaleDateString("en-GB")}
                </span>
              </Stack>

              <Box className="order-box-scroll">
                {order?.orderItems?.map((item: OrderItem) => {
                  const product: Product = order.productData.filter(
                    (ele: Product) => item.productId === ele._id,
                  )[0];
                  return (
                    <Box key={item._id} className="orders-name-price">
                      {product?.productImages[0] ? (
                        <img
                          src={`${serverApi}/${product.productImages[0]}`}
                          className="order-dish-img"
                          alt={product.productName}
                        />
                      ) : (
                        <Box className="order-dish-img empty" />
                      )}
                      <p
                        className="title-dish"
                        onClick={() =>
                          product && navigate(`/products/${product._id}`)
                        }
                      >
                        {product ? product.productName : "Removed product"}
                      </p>
                      <Box className="price-box">
                        <p>${item.itemPrice.toLocaleString("en-US")}</p>
                        <span>×</span>
                        <p>{item.itemQuantity}</p>
                        <span>=</span>
                        <p className="line-total">
                          $
                          {(item.itemQuantity * item.itemPrice).toLocaleString(
                            "en-US",
                          )}
                        </p>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className="total-price-box">
                <Box className="box-total">
                  <span>Products</span>
                  <b>
                    $
                    {(order.orderTotal - order.orderDelivery).toLocaleString(
                      "en-US",
                    )}
                  </b>
                  <span>+ Delivery</span>
                  <b>${order.orderDelivery}</b>
                  <span>= Total</span>
                  <b className="grand">
                    ${order.orderTotal.toLocaleString("en-US")}
                  </b>
                </Box>
                <Stack direction="row" gap={1}>
                  <span className="status-chip done">
                    <CheckCircleOutlineIcon fontSize="small" /> Delivered{" "}
                    {new Date(order.updatedAt).toLocaleDateString("en-GB")}
                  </span>
                </Stack>
              </Box>
            </Box>
          );
        })}

        {!finishedOrders || finishedOrders.length === 0 ? (
          <Stack className="orders-empty" alignItems="center">
            <img src="/icons/noimage-list.svg" alt="" />
            <span>No finished orders yet</span>
          </Stack>
        ) : null}
      </Stack>
    </TabPanel>
  );
}
