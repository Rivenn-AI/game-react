import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useNavigate } from "react-router-dom";
import { retrieveShippedOrders } from "./selector";
import { Product } from "../../../lib/types/product";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { sweetConfirm, sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

/** REDUX SLICE & SELECTOR */
const shippedOrdersRetriever = createSelector(
  retrieveShippedOrders,
  (shippedOrders) => ({ shippedOrders }),
);

interface ShippedOrdersProps {
  setValue: (input: string) => void;
}

/** Admin jo'natgan buyurtmalar — mijoz faqat "qabul qildim" (FINISH) deya oladi */
export default function ShippedOrders(props: ShippedOrdersProps) {
  const { setValue } = props;
  const { shippedOrders } = useSelector(shippedOrdersRetriever);
  const { authMember, setOrderBuilder } = useGlobals();
  const navigate = useNavigate();

  /** HANDLERS */
  const finishOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.FINISH,
      };

      const confirmation = await sweetConfirm(
        "Have you received your items?",
        "Yes, received",
      );
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("4");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"3"}>
      <Stack>
        {shippedOrders?.map((order: Order) => {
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
                  <Button
                    variant="contained"
                    className="verify-button"
                    onClick={() => finishOrderHandler(order._id)}
                  >
                    Confirm delivery
                  </Button>
                </Stack>
              </Box>
            </Box>
          );
        })}

        {!shippedOrders || shippedOrders.length === 0 ? (
          <Stack className="orders-empty" alignItems="center">
            <img src="/icons/noimage-list.svg" alt="" />
            <span>Nothing on the way</span>
          </Stack>
        ) : null}
      </Stack>
    </TabPanel>
  );
}
