import { Box, Container, Stack } from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import { useSelector } from "react-redux";
import { retrieveTopUsers } from "./selector";
import { tournaments } from "../../../lib/data/tournaments";
import { memberImageUrl } from "../../../lib/config";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

export default function Tournaments() {
  const topUsers = useSelector(retrieveTopUsers);

  return (
    <section className="home-section tournaments-frame">
      <Container>
        <Stack className="section-head center">
          <Box className="category-title">Tournaments</Box>
        </Stack>

        <Box className="tournament-grid">
          {tournaments.map((t) => (
            <Box key={t.id} className="tournament-card">
              <Stack direction="row" justifyContent="space-between">
                <span className="t-game">{t.game}</span>
                <span className="t-date">{t.date}</span>
              </Stack>
              <Box className="t-title">{t.title}</Box>
              <Box className="t-format">{t.format}</Box>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                className="t-bottom"
              >
                <Box>
                  <span className="t-prize-label">Prize pool</span>
                  <Box className="t-prize">{t.prize}</Box>
                </Box>
                <button
                  className="t-join"
                  onClick={() =>
                    sweetTopSmallSuccessAlert(
                      `Registration for ${t.title} opens soon`,
                    )
                  }
                >
                  Join
                </button>
              </Stack>
            </Box>
          ))}
        </Box>

        {/* Top 4 members by points */}
        {topUsers.length > 0 && (
          <Box className="leaderboard">
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              className="lb-title"
            >
              <EmojiEventsOutlinedIcon /> Top gamers
            </Stack>
            <Box className="lb-list">
              {topUsers.slice(0, 4).map((member) => (
                <Box key={member._id} className="lb-card">
                  <Box className="lb-photo">
                    <img src={memberImageUrl(member)} alt={member.memberNick} />
                  </Box>
                  <Box className="lb-nick">{member.memberNick}</Box>
                  <Box className="lb-points">{member.memberPoints} pts</Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </section>
  );
}
