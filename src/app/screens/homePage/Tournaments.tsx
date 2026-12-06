import { Avatar, Box, Container, Stack } from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { tournaments } from "../../../lib/data/tournaments";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR */
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function Tournaments() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <section className="home-section tournaments-frame">
      <Container>
        <Stack className="section-head center">
          <Box className="section-eyebrow">Join in</Box>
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
                    sweetTopSmallSuccessAlert(`Registration for ${t.title} opens soon`)
                  }
                >
                  Join
                </button>
              </Stack>
            </Box>
          ))}
        </Box>

        {/* TOP GAMERS — GET /member/top-users */}
        {topUsers.length > 0 && (
          <Box className="leaderboard">
            <Stack direction="row" alignItems="center" gap={1} className="lb-title">
              <EmojiEventsOutlinedIcon /> Top gamers
            </Stack>
            <Box className="lb-list">
              {topUsers.map((member: Member, index: number) => (
                <Stack key={member._id} direction="row" className="lb-item">
                  <span className="lb-rank">{index + 1}</span>
                  <Avatar
                    src={
                      member.memberImage
                        ? `${serverApi}/${member.memberImage}`
                        : undefined
                    }
                    alt={member.memberNick}
                    sx={{ width: 40, height: 40 }}
                  >
                    {member.memberNick[0]?.toUpperCase()}
                  </Avatar>
                  <Box>
                    <Box className="lb-nick">{member.memberNick}</Box>
                    <Box className="lb-points">{member.memberPoints} pts</Box>
                  </Box>
                </Stack>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </section>
  );
}
