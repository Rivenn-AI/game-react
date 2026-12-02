import { useEffect } from "react";
import { Avatar, Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { Navigate } from "react-router-dom";
import dayjs from "dayjs";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import MemberService from "../../services/MemberService";
import { imageUrl } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember, setAuthMember } = useGlobals();

  /** Sahifa ochilganda eng so'nggi ma'lumotlarni olamiz (GET /member/detail) */
  useEffect(() => {
    if (!authMember) return;
    new MemberService()
      .getMemberDetail()
      .then(setAuthMember)
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!authMember) return <Navigate to="/" replace />;

  return (
    <div className="user-page">
      <Container>
        <Stack className="my-page-frame">
          {/* CHAP: sozlamalar */}
          <Stack className="my-page-left">
            <Box className="page-eyebrow">Account</Box>
            <Box className="menu-name">Profile settings</Box>
            <Box className="menu-content">
              {/* key — a'zo yangilanganda forma ham yangi qiymatlar bilan qayta ochiladi */}
              <Settings key={authMember.updatedAt} />
            </Box>
          </Stack>

          {/* O'NG: profil kartasi */}
          <Stack className="my-page-right">
            <Box className="order-info-box">
              <Stack alignItems="center">
                <Avatar
                  src={imageUrl(authMember.memberImage, "/icons/default-user.svg")}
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
