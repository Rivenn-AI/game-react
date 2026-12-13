import { useEffect, useRef, useState } from "react";
import { Button, Container } from "@mui/material";
import { Link } from "react-router-dom";
import Pc3d from "../../components/pc3d";
import LightPicker from "../../components/pc3d/LightPicker";
import { LIGHTS } from "../../components/pc3d/lights";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/hero.css";

// The PC on the home page
const SHOW_PC = {
  CASE: "Lian Li O11 Dynamic EVO RGB",
  MOTHERBOARD: "ASUS ROG Strix X870E-E Gaming WiFi",
  CPU: "AMD Ryzen 7 9850X3D",
  COOLER: "Corsair iCUE LINK TITAN 360 RX LCD",
  RAM: "G.Skill Trident Z5 Neo RGB 32GB",
  GPU: "ASUS ROG Astral GeForce RTX 5090 32GB",
  STORAGE: "WD_BLACK SN8100 2TB",
  FAN: "Lian Li UNI FAN SL-Infinity 120",
  PSU: "Corsair RM1000x 1000W",
};

interface HeroProps {
  setSignupOpen: (isOpen: boolean) => void;
}

// The hero is taller than the screen. While the page is scrolled through it,
// the 3D PC stays in place and is pulled apart
export default function Hero({ setSignupOpen }: HeroProps) {
  const { authMember } = useGlobals();
  const hero = useRef<HTMLElement>(null);
  const apart = useRef<number>(0); // 0 = closed, 1 = pulled apart
  const [isApart, setIsApart] = useState<boolean>(false);
  const [powerOn, setPowerOn] = useState<boolean>(false);
  const [light, setLight] = useState<string>(LIGHTS[0].color);

  // The parts settle into the case first, then the lights turn on
  useEffect(() => {
    const timer = setTimeout(() => setPowerOn(true), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const update = () => {
      if (!hero.current) return;
      const { top, height } = hero.current.getBoundingClientRect();
      const scrolled = -top / (height - window.innerHeight); // from 0 to 1
      const value = Math.min(1, Math.max(0, (scrolled - 0.08) / 0.62));
      apart.current = value * value * (3 - 2 * value); // soft start and end
      setIsApart(value > 0.45);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <section className="hero" ref={hero}>
      <div className="hero-screen">
        <Pc3d
          label="A gaming PC that comes apart while you scroll"
          names={SHOW_PC}
          powerOn={powerOn}
          light={light}
          apart={apart}
          sway
          placement="hero"
          fallback={<img className="hero-photo" src="/img/hero.jpg" alt="" />}
        />

        <Container className="hero-content">
          <div className="hero-text" inert={isApart}>
            <h1>Built by you, part by part</h1>
            <p>
              Gaming PCs, laptops and gear. Or pick every part yourself and
              watch your PC come together.
            </p>
            <div className="hero-buttons">
              <Button
                component={Link}
                to="/build"
                variant="contained"
                color="secondary"
              >
                Build your PC
              </Button>
              <Button component={Link} to="/products" variant="outlined">
                Shop now
              </Button>
            </div>
            {!authMember && (
              <button
                type="button"
                className="hero-signup"
                onClick={() => setSignupOpen(true)}
              >
                Sign up and get 10% off your first order
              </button>
            )}
          </div>

          <div className="hero-text second" inert={!isApart}>
            <h2>Only parts that fit</h2>
            <p>
              The socket, the memory type and the power are checked for you. A
              full PC gets 5% off.
            </p>
            <div className="hero-buttons">
              <Button
                component={Link}
                to="/build"
                variant="contained"
                color="secondary"
              >
                Choose the parts
              </Button>
            </div>
          </div>

          <LightPicker light={light} setLight={setLight} />
        </Container>
      </div>
    </section>
  );
}
