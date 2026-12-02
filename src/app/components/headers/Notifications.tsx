import React, { useCallback, useEffect, useState } from "react";
import { Badge, Box, IconButton, Menu } from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import NotificationService from "../../services/NotificationService";
import { Notification } from "../../../lib/types/notification";
import { useGlobals } from "../../hooks/useGlobals";

dayjs.extend(relativeTime);

const POLL_MS = 60_000; // har daqiqada yangi xabarlarni tekshiramiz

/** Buyurtma jo'natilganda admin yaratgan xabarlar (GET /notification/all) */
export default function Notifications() {
  const { orderBuilder } = useGlobals();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const unread = notifications.filter((n) => !n.isRead).length;

  const loadNotifications = useCallback(() => {
    const service = new NotificationService();
    service
      .getMyNotifications()
      .then(setNotifications)
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    loadNotifications();
    const timer = setInterval(loadNotifications, POLL_MS);
    return () => clearInterval(timer);
  }, [loadNotifications, orderBuilder]);

  /** Ochilganda hammasini o'qilgan deb belgilaymiz (POST /notification/read) */
  const handleOpen = async (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
    if (unread === 0) return;
    try {
      const service = new NotificationService();
      await service.readMyNotifications();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.log(err);
    }
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <Box>
      <IconButton
        className="icon-circle"
        aria-label="notifications"
        onClick={handleOpen}
      >
        <Badge badgeContent={unread} color="secondary">
          <NotificationsNoneIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{ paper: { className: "dropdown-paper" } }}
      >
        <Box className="notify-frame">
          <Box className="notify-head">Notifications</Box>
          {notifications.length === 0 ? (
            <Box className="notify-empty">No notifications yet</Box>
          ) : (
            notifications.map((item) => (
              <Box
                key={item._id}
                className={item.isRead ? "notify-item" : "notify-item unread"}
                onClick={() => {
                  handleClose();
                  navigate("/orders?tab=shipped");
                }}
              >
                <LocalShippingOutlinedIcon className="notify-icon" />
                <Box>
                  <p>{item.message}</p>
                  <span>{dayjs(item.createdAt).fromNow()}</span>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Menu>
    </Box>
  );
}
