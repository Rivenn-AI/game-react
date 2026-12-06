import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { useNavigate } from "react-router-dom";
import { retrievePausedOrders } from "./selector";
import { Product } from "../../../lib/types/product";
import { Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";

/** REDUX SLICE & SELECTOR */
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders }),
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { pausedOrders } = useSelector(pausedOrdersRetriever);
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();
  const navigate = useNavigate();

  /** HANDLERS */
  const deleteOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.DELETE,
      };

      const confirmation = await sweetConfirm(
        "Cancel this order?",
        "Cancel order",
      );
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const processOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.PROCESS, // PROCESS statusiga o'tkazish
      };

      const confirmation = await sweetConfirm("Proceed with payment?", "Pay");
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date()); // index.tsx'dagi useEffect ro'yxatlarni qayta yuklaydi

        // Backend to'lovdan keyin +1 ball beradi — ballarni yangilab olamiz
        const member = new MemberService();
        const result = await member.getMemberDetail();
        setAuthMember(result);
        sweetTopSmallSuccessAlert("Payment received · +1 point", 1500).then();
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <TabPanel value={"1"}>
      <Stack>
        {pausedOrders?.map((order: Order) => {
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
                  // productData aggregate orqali keladi — mos mahsulotni ID bo'yicha topamiz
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
                    variant="outlined"
                    color="inherit"
                    className="cancel-button"
                    onClick={() => deleteOrderHandler(order._id)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    className="pay-button"
                    onClick={() => processOrderHandler(order._id)}
                  >
                    Payment
                  </Button>
                </Stack>
              </Box>
            </Box>
          );
        })}

        {!pausedOrders || pausedOrders.length === 0 ? (
          <Stack className="orders-empty" alignItems="center">
            <img src="/icons/noimage-list.svg" alt="" />
            <span>No paused orders</span>
          </Stack>
        ) : null}
      </Stack>
    </TabPanel>
  );
}
