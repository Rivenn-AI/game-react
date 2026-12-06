import React, { useEffect, useState } from "react";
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

/** Admin buyurtmani jo'natganda (SHIPPED) yozilgan xabarlar — GET /notification/all */
export default function Notifications() {
  const { orderBuilder } = useGlobals();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const unread = notifications.filter(
    (item: Notification) => !item.isRead,
  ).length;

  // Sahifa ochilganda va buyurtmalar o'zgarganda (orderBuilder) xabarlarni olamiz
  useEffect(() => {
    const notification = new NotificationService();
    notification
      .getMyNotifications()
      .then((data) => setNotifications(data))
      .catch((err) => console.log(err));
  }, [orderBuilder]);

  /** HANDLERS */
  // Qo'ng'iroqcha bosilganda: eng yangi ro'yxatni olamiz va o'qilgan deb belgilaymiz
  const handleOpen = async (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
    try {
      const notification = new NotificationService();
      const data = await notification.getMyNotifications();
      setNotifications(data);

      const hasUnread = data.some((item: Notification) => !item.isRead);
      if (hasUnread) await notification.readMyNotifications();
    } catch (err) {
      console.log(err);
    }
  };

  // Yopilganda hammasi o'qilgan bo'lib ko'rinadi
  const handleClose = () => {
    setAnchorEl(null);
    setNotifications(
      notifications.map((item: Notification) => ({ ...item, isRead: true })),
    );
  };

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
            notifications.map((item: Notification) => (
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
