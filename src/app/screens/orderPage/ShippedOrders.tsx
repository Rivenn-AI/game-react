import { Button, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveShippedOrders } from "./selector";
import { Messages } from "../../../lib/config";
import { Order } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { sweetConfirm, sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import OrderCard, { EmptyOrders } from "./OrderCard";

/** REDUX SELECTOR */
const shippedOrdersRetriever = createSelector(
  retrieveShippedOrders,
  (shippedOrders) => ({ shippedOrders }),
);

interface ShippedOrdersProps {
  setValue: (input: string) => void;
}

/** Admin jo'natgan buyurtmalar — mijoz faqat "qabul qildim" (FINISH) deya oladi */
export default function ShippedOrders({ setValue }: ShippedOrdersProps) {
  const { shippedOrders } = useSelector(shippedOrdersRetriever);
  const { authMember, setOrderBuilder } = useGlobals();

  const finishOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      const confirmed = await sweetConfirm(
        "Have you received your items?",
        "Yes, received",
      );
      if (!confirmed) return;
      const order = new OrderService();
      await order.updateOrder({ orderId, orderStatus: OrderStatus.FINISH });
      setValue("4");
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <TabPanel value="3">
      <Stack>
        {shippedOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <Button
                variant="contained"
                className="verify-button"
                onClick={() => finishOrderHandler(order._id)}
              >
                Confirm delivery
              </Button>
            }
          />
        ))}
        {shippedOrders.length === 0 && <EmptyOrders text="Nothing on the way" />}
      </Stack>
    </TabPanel>
  );
}
