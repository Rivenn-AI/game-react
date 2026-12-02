import { Box, Button, Container, Stack } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";
import NavMenu, { NavbarProps } from "./NavMenu";
import { useGlobals } from "../../hooks/useGlobals";

/**
 * Bosh sahifa navbari — butun ekranni egallaydigan hero.
 * Fon rasmi CSS'da: .home-navbar { background: url("/img/hero.jpg") }
 */
export default function HomeNavbar(props: NavbarProps) {
  const { setSignupOpen } = props;
  const { authMember } = useGlobals();
  const navigate = useNavigate();

  /** Pastdagi strelka — keyingi bo'limga silliq tushiradi */
  const scrollToContent = () => {
    const hero = document.querySelector(".home-navbar");
    if (hero)
      window.scrollTo({
        top: hero.getBoundingClientRect().height,
        behavior: "smooth",
      });
  };

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <NavMenu {...props} />

        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="hero-eyebrow">Gaming PCs · Laptops · Gear</Box>
            <Box className="head-main-text">
              Level up
              <br />
              your setup<span></span>
            </Box>
            <Box className="hero-sub">
              Hand-picked hardware for players who take their games seriously.
              Free delivery from $100.
            </Box>
            <Stack className="signup" direction="row" gap={1.5}>
              {!authMember ? (
                <Button
                  variant="contained"
                  className="signup-button"
                  onClick={() => setSignupOpen(true)}
                >
                  Sign up
                </Button>
              ) : null}
              <Button
                variant="outlined"
                className="shop-button"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate("/products")}
              >
                Shop now
              </Button>
            </Stack>
          </Stack>
        </Stack>

        <Box
          component="button"
          className="scroll-hint"
          onClick={scrollToContent}
          sx={{ border: 0, background: "none", fontFamily: "inherit" }}
        >
          Scroll
          <KeyboardArrowDownIcon />
        </Box>
      </Container>
    </div>
  );
}
