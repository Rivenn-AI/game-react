import { SyntheticEvent, useEffect, useState } from "react";
import { Avatar, Box, Container, Stack, Tab, Tabs } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { Dispatch } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { Navigate, useSearchParams } from "react-router-dom";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import ShippedOrders from "./ShippedOrders";
import FinishedOrders from "./FinishedOrders";
import {
  setFinishedOrders,
  setPausedOrders,
  setProcessOrders,
  setShippedOrders,
} from "./slice";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import "../../../css/order.css";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setShippedOrders: (data: Order[]) => dispatch(setShippedOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

export default function OrdersPage() {
  const {
    setPausedOrders,
    setProcessOrders,
    setShippedOrders,
    setFinishedOrders,
  } = actionDispatch(useDispatch());
  const { orderBuilder, authMember } = useGlobals();
  const [searchParams] = useSearchParams();
  const [value, setValue] = useState<string>("1");
  const [orderInquiry] = useState<OrderInquiry>({
    page: 1,
    limit: 20,
    orderStatus: OrderStatus.PAUSE,
  });

  // Bildirishnomadan kelinsa (/orders?tab=shipped) "Shipped" tabini ochamiz
  const tab = searchParams.get("tab");
  useEffect(() => {
    if (tab === "shipped") setValue("3");
  }, [tab]);

  // orderBuilder o'zgarganda (buyurtma yaratildi / statusi o'zgardi) ro'yxatlar qayta yuklanadi
  useEffect(() => {
    const order = new OrderService();

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => setPausedOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => setProcessOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.SHIPPED })
      .then((data) => setShippedOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => setFinishedOrders(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderInquiry, orderBuilder]);

  /** HANDLERS */
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="order-page">
      <Container className="order-container">
        {/* CHAP: tablar */}
        <Stack className="order-left">
          <Box className="page-eyebrow">Account</Box>
          <Box className="page-title">My orders</Box>
          <TabContext value={value}>
            <Box className="order-nav-frame">
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                className="table_list"
              >
                <Tab label="Paused" value="1" />
                <Tab label="Processing" value="2" />
                <Tab label="Shipped" value="3" />
                <Tab label="Finished" value="4" />
              </Tabs>
            </Box>
            <Stack className="order-main-content">
              <PausedOrders setValue={setValue} />
              <ProcessOrders />
              <ShippedOrders setValue={setValue} />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        {/* O'NG: a'zo ma'lumotlari va to'lov kartasi (Burak'dagi kabi) */}
        <Stack className="order-right">
          <Box className="order-info-box">
            <Box className="member-box">
              <Avatar
                src={
                  authMember.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                alt={authMember.memberNick}
                className="order-user-avatar"
              />
              <span className="order-user-name">{authMember.memberNick}</span>
              <span className="order-user-prof">
                {authMember.memberType} · {authMember.memberPoints} pts
              </span>
            </Box>
            <Box className="liner" />
            <Box className="order-user-address">
              <LocationOnOutlinedIcon fontSize="small" />
              {authMember.memberAddress
                ? authMember.memberAddress
                : "No address yet"}
            </Box>
          </Box>

          <Box className="order-info-box">
            <Box className="card-box-title">Payment card</Box>
            <Box className="cards-input">
              <input
                type="text"
                placeholder="Card number: 5243 4090 2002 7495"
                readOnly
              />
              <Box className="card-half-input-frame">
                <input type="text" placeholder="07 / 29" readOnly />
                <input type="text" placeholder="CVV: 010" readOnly />
              </Box>
              <input type="text" placeholder={authMember.memberNick} readOnly />
            </Box>
            <Box className="cards-logos">
              <img src="/icons/western-card.svg" alt="western union" />
              <img src="/icons/master-card.svg" alt="mastercard" />
              <img src="/icons/paypal-card.svg" alt="paypal" />
              <img src="/icons/visa-card.svg" alt="visa" />
            </Box>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
