import TabPanel from "@mui/lab/TabPanel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useSelector } from "react-redux";
import { retrieveFinishedOrders } from "./selector";
import OrderList from "./OrderList";

export default function FinishedOrders() {
  const finishedOrders = useSelector(retrieveFinishedOrders);

  return (
    <TabPanel value="4">
      <OrderList
        orders={finishedOrders}
        emptyText="No finished orders yet"
        renderActions={(order) => (
          <span className="status-chip done">
            <CheckCircleOutlineIcon fontSize="small" /> Delivered{" "}
            {new Date(order.updatedAt).toLocaleDateString("en-GB")}
          </span>
        )}
      />
    </TabPanel>
  );
}
