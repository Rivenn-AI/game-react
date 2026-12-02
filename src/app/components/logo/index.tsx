import { Link } from "react-router-dom";

/** Matnli logo: GAMESTORE + pushti nuqta */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand-logo ${light ? "light" : ""}`}>
      GAME<span>STORE</span>
    </Link>
  );
}
