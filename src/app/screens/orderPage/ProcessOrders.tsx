import TabPanel from "@mui/lab/TabPanel";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useSelector } from "react-redux";
import { retrieveProcessOrders } from "./selector";
import OrderList from "./OrderList";

// Paid orders. Only the admin can ship them, so there is no button here
export default function ProcessOrders() {
  const processOrders = useSelector(retrieveProcessOrders);

  return (
    <TabPanel value="2">
      <OrderList
        orders={processOrders}
        emptyText="No orders in progress"
        renderActions={() => (
          <span className="status-chip">
            <Inventory2OutlinedIcon fontSize="small" /> Preparing for shipment
          </span>
        )}
      />
    </TabPanel>
  );
}
