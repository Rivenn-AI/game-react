import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import AdminService from "../../services/AdminService";
import { AdminOrder } from "../../../lib/types/admin";
import { OrderStatus, OrderStatusLabel } from "../../../lib/enums/order.enum";
import { imageUrl } from "../../../lib/config";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

const getDiscount = (order: AdminOrder) =>
  Math.round(
    ((order.orderPcDiscount ?? 0) + (order.orderFirstDiscount ?? 0)) * 100,
  ) / 100;

export default function AdminOrders() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  // The filter is kept in the URL: /admin/orders?status=PROCESS
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status");

  useEffect(() => {
    new AdminService().getOrders().then(setOrders).catch(sweetErrorHandling);
  }, []);

  if (!orders) return <Box className="page-loading" />;

  const visibleOrders = status
    ? orders.filter((order) => order.orderStatus === status)
    : orders;

  const shipHandler = async (orderId: string) => {
    try {
      const confirmed = await sweetConfirm("Mark this order as shipped?", "Shipped");
      if (!confirmed) return;

      await new AdminService().shipOrder(orderId);
      setOrders(
        orders.map((order) =>
          order._id === orderId
            ? { ...order, orderStatus: OrderStatus.SHIPPED }
            : order,
        ),
      );
      sweetTopSmallSuccessAlert("Shipped. The customer was notified", 1500);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
    }
  };

  return (
    <>
      <h1 className="page-title">Orders</h1>

      <Box className="admin-tabs">
        <button
          className={!status ? "active" : ""}
          onClick={() => setSearchParams({})}
        >
          All {orders.length}
        </button>
        {Object.values(OrderStatus).map((item) => (
          <button
            key={item}
            className={status === item ? "active" : ""}
            onClick={() => setSearchParams({ status: item })}
          >
            {OrderStatusLabel[item]}{" "}
            {orders.filter((order) => order.orderStatus === item).length}
          </button>
        ))}
      </Box>

      {visibleOrders.length === 0 && <Box className="no-data">No orders here</Box>}

      {visibleOrders.map((order) => (
        <Box className="admin-order" key={order._id}>
          <Box className="admin-order-head">
            <div>
              <b>{order.memberData?.memberNick ?? "Removed user"}</b>
              <small>
                {order.memberData?.memberPhone},{" "}
                {order.memberData?.memberAddress || "no address"}
              </small>
            </div>
            <div>
              <span className={`status-tag ${order.orderStatus.toLowerCase()}`}>
                {OrderStatusLabel[order.orderStatus]}
              </span>
              <small>{dayjs(order.createdAt).format("DD MMM YYYY, HH:mm")}</small>
            </div>
          </Box>

          {order.orderItems.map((item) => {
            const product = order.productData.find(
              (ele) => ele._id === item.productId,
            );
            return (
              <Box className="admin-order-item" key={item._id}>
                {product?.productImages[0] ? (
                  <img src={imageUrl(product.productImages[0])} alt="" />
                ) : (
                  <i />
                )}
                <span>{product?.productName ?? "Removed product"}</span>
                <span className="amount">
                  {item.itemQuantity} × ${item.itemPrice.toLocaleString("en-US")}
                </span>
              </Box>
            );
          })}

          <Box className="admin-order-foot">
            <span>
              {getDiscount(order) > 0 && `Discount -$${getDiscount(order)}, `}
              Delivery ${order.orderDelivery}
              <b>${order.orderTotal.toLocaleString("en-US")}</b>
            </span>
            {order.orderStatus === OrderStatus.PROCESS && (
              <Button
                variant="contained"
                color="secondary"
                onClick={() => shipHandler(order._id)}
              >
                Mark as shipped
              </Button>
            )}
          </Box>
        </Box>
      ))}
    </>
  );
}
