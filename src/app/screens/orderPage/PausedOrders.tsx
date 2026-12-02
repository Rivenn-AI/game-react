import { Button, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrievePausedOrders } from "./selector";
import { Messages } from "../../../lib/config";
import { Order, OrderUpdateInput } from "../../../lib/types/order";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";
import OrderCard, { EmptyOrders } from "./OrderCard";

/** REDUX SELECTOR */
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders }),
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders({ setValue }: PausedOrdersProps) {
  const { pausedOrders } = useSelector(pausedOrdersRetriever);
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();

  /** HANDLERS */
  const updateOrder = async (input: OrderUpdateInput) => {
    const order = new OrderService();
    await order.updateOrder(input);
    setOrderBuilder(new Date()); // index.tsx'dagi useEffect ro'yxatlarni qayta yuklaydi
  };

  const deleteOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const confirmed = await sweetConfirm("Cancel this order?", "Cancel order");
      if (!confirmed) return;
      await updateOrder({ orderId, orderStatus: OrderStatus.DELETE });
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  const processOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const confirmed = await sweetConfirm("Proceed with payment?", "Pay");
      if (!confirmed) return;
      await updateOrder({ orderId, orderStatus: OrderStatus.PROCESS });
      setValue("2");
      // backend to'lovdan keyin +1 ball beradi — profildagi ballarni yangilaymiz
      new MemberService()
        .getMemberDetail()
        .then(setAuthMember)
        .catch(console.log);
      sweetTopSmallSuccessAlert("Payment received · +1 point", 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <TabPanel value="1">
      <Stack>
        {pausedOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <>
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
              </>
            }
          />
        ))}
        {pausedOrders.length === 0 && <EmptyOrders text="No paused orders" />}
      </Stack>
    </TabPanel>
  );
}
