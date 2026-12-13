import { Avatar, Box, Button, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import AddIcon from "@mui/icons-material/Add";
import { Link, Navigate } from "react-router-dom";
import dayjs from "dayjs";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberType } from "../../../lib/enums/member.enum";
import { memberImageUrl } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="user-page">
      <Container>
        <Stack className="my-page-frame">
          <Stack className="my-page-left">
            <Box className="page-eyebrow">Account</Box>
            <Box className="menu-name">Profile settings</Box>
            <Box className="menu-content">
              <Settings />
            </Box>
          </Stack>

          <Stack className="my-page-right">
            <Box className="order-info-box">
              <Stack alignItems="center">
                <Avatar
                  src={memberImageUrl(authMember)}
                  alt={authMember.memberNick}
                  className="order-user-avatar"
                />
                <span className="order-user-name">{authMember.memberNick}</span>
                <span className="order-user-prof">{authMember.memberType}</span>
              </Stack>

              <Stack direction="row" className="points-row">
                <Box>
                  <b>{authMember.memberPoints}</b>
                  <span>points</span>
                </Box>
                <Box>
                  <b>{dayjs(authMember.createdAt).format("MMM YYYY")}</b>
                  <span>member since</span>
                </Box>
              </Stack>

              <Box className="liner" />
              <Stack gap={1}>
                <Box className="order-user-address">
                  <PhoneOutlinedIcon fontSize="small" />
                  {authMember.memberPhone || "No phone"}
                </Box>
                <Box className="order-user-address">
                  <LocationOnOutlinedIcon fontSize="small" />
                  {authMember.memberAddress || "No address"}
                </Box>
              </Stack>
              <p className="user-desc">
                {authMember.memberDesc || "No description yet"}
              </p>
            </Box>
            {authMember.memberType === MemberType.ADMIN && (
              <Box className="order-info-box admin-tools">
                <b>Store management</b>
                <Button
                  component={Link}
                  to="/admin/products/new"
                  variant="contained"
                  color="secondary"
                  startIcon={<AddIcon />}
                >
                  Add product
                </Button>
                <Button
                  component={Link}
                  to="/admin"
                  variant="outlined"
                  color="inherit"
                >
                  Open admin panel
                </Button>
              </Box>
            )}
            <Box className="order-info-box social-box">
              <FacebookIcon />
              <InstagramIcon />
              <TelegramIcon />
              <YouTubeIcon />
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
