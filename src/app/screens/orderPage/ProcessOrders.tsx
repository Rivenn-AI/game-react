import { Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveProcessOrders } from "./selector";
import { Order } from "../../../lib/types/order";
import OrderCard, { EmptyOrders } from "./OrderCard";

/** REDUX SELECTOR */
const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders }),
);

/**
 * To'langan buyurtmalar. GameStore'da keyingi qadamni (SHIPPED) faqat admin qiladi,
 * shuning uchun bu yerda tugma yo'q — faqat holat ko'rsatiladi.
 */
export default function ProcessOrders() {
  const { processOrders } = useSelector(processOrdersRetriever);

  return (
    <TabPanel value="2">
      <Stack>
        {processOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <span className="status-chip">
                <Inventory2OutlinedIcon fontSize="small" /> Preparing for shipment
              </span>
            }
          />
        ))}
        {processOrders.length === 0 && <EmptyOrders text="No orders in progress" />}
      </Stack>
    </TabPanel>
  );
}
