import { Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveFinishedOrders } from "./selector";
import { Order } from "../../../lib/types/order";
import OrderCard, { EmptyOrders } from "./OrderCard";

/** REDUX SELECTOR */
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <TabPanel value="4">
      <Stack>
        {finishedOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <span className="status-chip done">
                <CheckCircleOutlineIcon fontSize="small" /> Delivered{" "}
                {new Date(order.updatedAt).toLocaleDateString("en-GB")}
              </span>
            }
          />
        ))}
        {finishedOrders.length === 0 && <EmptyOrders text="No finished orders yet" />}
      </Stack>
    </TabPanel>
  );
}
