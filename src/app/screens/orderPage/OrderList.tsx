import { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Order } from "../../../lib/types/order";
import { imageUrl } from "../../../lib/config";

interface OrderListProps {
  orders: Order[];
  emptyText: string;
  // The buttons or status shown at the bottom right of each order
  renderActions: (order: Order) => ReactNode;
}

const money = (value: number) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 2 });

const getItemsTotal = (order: Order) =>
  order.orderItems.reduce(
    (sum, item) => sum + item.itemQuantity * item.itemPrice,
    0,
  );

// The list used by every tab of the orders page
export default function OrderList(props: OrderListProps) {
  const { orders, emptyText, renderActions } = props;
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <Stack>
        <Stack className="orders-empty" alignItems="center">
          <img src="/icons/noimage-list.svg" alt="" />
          <span>{emptyText}</span>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack>
      {orders.map((order) => (
        <Box key={order._id} className="order-main-box">
          <Stack direction="row" className="order-head">
            <span>Order #{order._id.slice(-6).toUpperCase()}</span>
            <span>{new Date(order.createdAt).toLocaleDateString("en-GB")}</span>
          </Stack>

          <Box className="order-box-scroll">
            {order.orderItems.map((item) => {
              // productData comes from the backend; find the product of this item
              const product = order.productData.find(
                (ele) => ele._id === item.productId,
              );
              return (
                <Box key={item._id} className="orders-name-price">
                  {product?.productImages[0] ? (
                    <img
                      src={imageUrl(product.productImages[0])}
                      className="order-dish-img"
                      alt={product.productName}
                    />
                  ) : (
                    <Box className="order-dish-img empty" />
                  )}
                  <p
                    className="title-dish"
                    onClick={() => product && navigate(`/products/${product._id}`)}
                  >
                    {product ? product.productName : "Removed product"}
                  </p>
                  <Box className="price-box">
                    <p>${money(item.itemPrice)}</p>
                    <span>×</span>
                    <p>{item.itemQuantity}</p>
                    <span>=</span>
                    <p className="line-total">
                      ${money(item.itemQuantity * item.itemPrice)}
                    </p>
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Box className="total-price-box">
            <Box className="box-total">
              <span>Products</span>
              <b>${money(getItemsTotal(order))}</b>
              {Boolean(order.orderPcDiscount) && (
                <>
                  <span>- Full PC</span>
                  <b>${money(order.orderPcDiscount ?? 0)}</b>
                </>
              )}
              {Boolean(order.orderFirstDiscount) && (
                <>
                  <span>- First order</span>
                  <b>${money(order.orderFirstDiscount ?? 0)}</b>
                </>
              )}
              <span>+ Delivery</span>
              <b>${order.orderDelivery}</b>
              <span>= Total</span>
              <b className="grand">${money(order.orderTotal)}</b>
            </Box>
            <Stack direction="row" gap={1}>
              {renderActions(order)}
            </Stack>
          </Box>
        </Box>
      ))}
    </Stack>
  );
}
