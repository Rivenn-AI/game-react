import { Box, Container, Stack } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <footer className="footer">
      <Container>
        <Stack className="footer-top">
          <Stack className="footer-about">
            <NavLink to="/" className="brand-logo">
              GAME<span>STORE</span>
            </NavLink>
            <Box className="foot-desc-txt">
              GameStore brings gaming PCs, laptops, monitors and gear to players
              who care about every frame. Built by gamers, for gamers.
            </Box>
            <Box className="sns-context">
              <img src="/icons/facebook.svg" alt="facebook" />
              <img src="/icons/twitter.svg" alt="twitter" />
              <img src="/icons/instagram.svg" alt="instagram" />
              <img src="/icons/youtube.svg" alt="youtube" />
            </Box>
          </Stack>

          <Stack className="footer-columns">
            <Box>
              <Box className="foot-category-title">Pages</Box>
              <Box className="foot-category-link">
                <Link to="/">Home</Link>
                <Link to="/products">Shop</Link>
                <Link to="/build">Build PC</Link>
                {authMember && <Link to="/orders">Orders</Link>}
                {authMember && <Link to="/wishlist">Wishlist</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Box>
            <Box>
              <Box className="foot-category-title">Find us</Box>
              <Box className="foot-category-link">
                <Box className="find-us">
                  <span>L.</span>
                  <div>Chunchongnam-do,Asan-shi, Sinchang-myon,402</div>
                </Box>
                <Box className="find-us">
                  <span>P.</span>
                  <div>+82 010 000 00 00</div>
                </Box>
                <Box className="find-us">
                  <span>E.</span>
                  <div>undjalol@gmail.com</div>
                </Box>
                <Box className="find-us">
                  <span>H.</span>
                  <div>10:00 – 22:00</div>
                </Box>
              </Box>
            </Box>
          </Stack>
        </Stack>

        <Box className="footer-terms">
          <Link to="/help">Terms and Conditions</Link>
        </Box>
        <Box className="copyright-txt">
          © {new Date().getFullYear()} GameStore. All rights reserved.
        </Box>
      </Container>
    </footer>
  );
}
