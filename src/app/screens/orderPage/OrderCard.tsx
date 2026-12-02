import { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { formatPrice, imageUrl } from "../../../lib/config";

/**
 * Bitta buyurtma kartasi. Burak'da har bir tab ichida bir xil JSX takrorlangan edi —
 * bu yerda umumiy qism bitta komponentda, tugmalar esa `actions` orqali beriladi.
 */
export default function OrderCard({
  order,
  actions,
}: {
  order: Order;
  actions?: ReactNode;
}) {
  const navigate = useNavigate();

  return (
    <Box className="order-main-box">
      <Stack direction="row" className="order-head">
        <span>Order #{order._id.slice(-6).toUpperCase()}</span>
        <span>{new Date(order.createdAt).toLocaleDateString("en-GB")}</span>
      </Stack>

      <Box className="order-box-scroll">
        {order.orderItems.map((item: OrderItem) => {
          // productData aggregate orqali keladi — mos mahsulotni ID bo'yicha topamiz
          const product: Product | undefined = order.productData.find(
            (ele: Product) => ele._id === item.productId,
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
                {product?.productName ?? "Removed product"}
              </p>
              <Box className="price-box">
                <p>{formatPrice(item.itemPrice)}</p>
                <span>×</span>
                <p>{item.itemQuantity}</p>
                <span>=</span>
                <p className="line-total">
                  {formatPrice(item.itemQuantity * item.itemPrice)}
                </p>
              </Box>
            </Box>
          );
        })}
      </Box>

      <Box className="total-price-box">
        <Box className="box-total">
          <span>Products</span>
          <b>{formatPrice(order.orderTotal - order.orderDelivery)}</b>
          <span>+ Delivery</span>
          <b>{formatPrice(order.orderDelivery)}</b>
          <span>= Total</span>
          <b className="grand">{formatPrice(order.orderTotal)}</b>
        </Box>
        {actions && <Stack direction="row" gap={1}>{actions}</Stack>}
      </Box>
    </Box>
  );
}

/** Bo'sh holat (Burak'dagi noimage-list.svg) */
export function EmptyOrders({ text }: { text: string }) {
  return (
    <Stack className="orders-empty" alignItems="center">
      <img src="/icons/noimage-list.svg" alt="" />
      <span>{text}</span>
    </Stack>
  );
}
