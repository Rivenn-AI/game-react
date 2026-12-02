import { Container } from "@mui/material";
import NavMenu, { NavbarProps } from "./NavMenu";

/** Bosh sahifadan boshqa barcha sahifalar uchun ixcham navbar */
export default function OtherNavbar(props: NavbarProps) {
  return (
    <div className="other-navbar">
      <Container className="navbar-container">
        <NavMenu {...props} />
      </Container>
    </div>
  );
}
