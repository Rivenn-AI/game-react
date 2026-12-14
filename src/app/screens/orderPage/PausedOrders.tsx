import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { retrievePausedOrders } from "./selector";
import OrderList from "./OrderList";
import { OrderStatus } from "../../../lib/enums/order.enum";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";

export default function PausedOrders({ setValue }: { setValue: (tab: string) => void }) {
  const navigate = useNavigate();
  const pausedOrders = useSelector(retrievePausedOrders);
  const { setAuthMember, setOrderBuilder } = useGlobals();

  const cancelOrderHandler = async (orderId: string) => {
    try {
      const confirmed = await sweetConfirm("Cancel this order?", "Cancel order");
      if (!confirmed) return;

      await new OrderService().updateOrder({
        orderId: orderId,
        orderStatus: OrderStatus.DELETE,
      });
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  const payOrderHandler = async (orderId: string) => {
    try {
      const payment = await new OrderService().startPayment(orderId);
      if (payment.clientKey) {
        navigate(`/payment/${orderId}`);
        return;
      }

      const confirmed = await sweetConfirm("Proceed with payment?", "Pay");
      if (!confirmed) return;

      await new OrderService().updateOrder({
        orderId: orderId,
        orderStatus: OrderStatus.PROCESS,
      });
      setValue("2");
      setOrderBuilder(new Date());

      const member = await new MemberService().getMemberDetail();
      setAuthMember(member);
      sweetTopSmallSuccessAlert("Payment received · +1 point", 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <TabPanel value="1">
      <OrderList
        orders={pausedOrders}
        emptyText="No paused orders"
        renderActions={(order) => (
          <>
            <Button
              variant="outlined"
              color="inherit"
              className="cancel-button"
              onClick={() => cancelOrderHandler(order._id)}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              color="secondary"
              className="pay-button"
              onClick={() => payOrderHandler(order._id)}
            >
              Payment
            </Button>
          </>
        )}
      />
    </TabPanel>
  );
}
