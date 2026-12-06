import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { retrieveShippedOrders } from "./selector";
import OrderList from "./OrderList";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { sweetConfirm, sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

// Orders shipped by the admin. The customer can only confirm the delivery (FINISH)
export default function ShippedOrders({ setValue }: { setValue: (tab: string) => void }) {
  const shippedOrders = useSelector(retrieveShippedOrders);
  const { setOrderBuilder } = useGlobals();

  const finishOrderHandler = async (orderId: string) => {
    try {
      const confirmed = await sweetConfirm(
        "Have you received your items?",
        "Yes, received",
      );
      if (!confirmed) return;

      await new OrderService().updateOrder({
        orderId: orderId,
        orderStatus: OrderStatus.FINISH,
      });
      setValue("4");
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <TabPanel value="3">
      <OrderList
        orders={shippedOrders}
        emptyText="Nothing on the way"
        renderActions={(order) => (
          <Button
            variant="contained"
            className="verify-button"
            onClick={() => finishOrderHandler(order._id)}
          >
            Confirm delivery
          </Button>
        )}
      />
    </TabPanel>
  );
}
