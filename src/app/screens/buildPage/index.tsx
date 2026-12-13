import { CSSProperties, useEffect, useMemo, useState } from "react";
import { Box, Button } from "@mui/material";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PcCase from "./PcCase";
import PartList from "./PartList";
import Pc3d from "../../components/pc3d";
import LightPicker from "../../components/pc3d/LightPicker";
import { LIGHTS, RAINBOW } from "../../components/pc3d/lights";
import ProductService from "../../services/ProductService";
import { toCartItem } from "../../../lib/config";
import { ComponentLabel, ComponentType } from "../../../lib/enums/product.enum";
import {
  BUILD_STEPS,
  getMissingParts,
  getNeededWatts,
  getPcDiscount,
  getTotalPrice,
  PcBuild,
} from "../../../lib/pcBuilder";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";
import { CartItem } from "../../../lib/types/cart";
import { Product } from "../../../lib/types/product";
import "../../../css/build.css";

const DESK_PARTS = [
  ComponentType.MONITOR,
  ComponentType.KEYBOARD,
  ComponentType.MOUSE,
];

interface BuildPageProps {
  onAddMany: (items: CartItem[]) => string[];
}

export default function BuildPage({ onAddMany }: BuildPageProps) {
  const [parts, setParts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [build, setBuild] = useState<PcBuild>({});
  const [openStep, setOpenStep] = useState<ComponentType | null>(
    ComponentType.CASE,
  );
  const [powerOn, setPowerOn] = useState<boolean>(false);
  const [light, setLight] = useState<string>(LIGHTS[0].color);

  useEffect(() => {
    new ProductService()
      .getParts()
      .then((data) => setParts(data))
      .catch(sweetErrorHandling)
      .finally(() => setLoading(false));
  }, []);

  const chosenParts = Object.values(build);
  const missing = getMissingParts(build);
  const pcDiscount = getPcDiscount(build);
  const isRainbow = light === RAINBOW;
  const stageClass = [
    "build-stage",
    isRainbow ? "rainbow" : "",
    missing.length > 0 ? "unfinished" : "",
  ].join(" ");
  // The empty place is not marked while the PC is running
  const markedStep = powerOn ? null : openStep;
  // The camera goes back when the things on the desk are needed
  const showDesk = DESK_PARTS.some(
    (type) => type === markedStep || build[type],
  );
  // { GPU: "ASUS TUF Gaming GeForce RTX 5080 16GB", ... } for the 3D model
  const partNames = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(build).map(([type, part]) => [type, part.productName]),
      ),
    [build],
  );
  const lightStyle = {
    "--rgb": isRainbow ? LIGHTS[0].color : light,
  } as CSSProperties;

  // The part is saved at once, so the next list is already filtered by it
  const chooseHandler = (part: Product) => {
    const type = part.componentType;
    if (!type) return;
    const next: PcBuild = { ...build, [type]: part };

    setPowerOn(false);
    setBuild(next);
    // The next empty step opens
    setOpenStep(BUILD_STEPS.find((step) => !next[step]) ?? null);
  };

  const removeHandler = (step: ComponentType) => {
    const next = { ...build };
    delete next[step];
    setPowerOn(false);
    setBuild(next);
    setOpenStep(step);
  };

  const clearHandler = () => {
    setPowerOn(false);
    setBuild({});
    setOpenStep(ComponentType.CASE);
  };

  // On power on the page goes up, so the whole PC is visible
  const powerHandler = () => {
    if (!powerOn) window.scrollTo({ top: 0 });
    setPowerOn(!powerOn);
  };

  const cartHandler = () => {
    const skipped = onAddMany(chosenParts.map(toCartItem));
    if (skipped.length > 0) {
      sweetErrorHandling(`No more pieces in stock: ${skipped.join(", ")}`);
    } else {
      sweetTopSmallSuccessAlert("Your build is in the cart", 1200);
    }
  };

  let status = "Everything fits. Press the power button.";
  if (powerOn) status = "Your PC is running.";
  if (missing.length > 0) {
    const names = missing.map((step) => ComponentLabel[step]).join(", ");
    status = `Still needed: ${names}`;
  }

  return (
    <div className="build-page">
      <Box className={stageClass} style={lightStyle}>
        <Box className="stage-view">
          <Pc3d
            label={powerOn ? "Your PC is running" : "Your PC build"}
            names={partNames}
            openStep={markedStep}
            powerOn={powerOn}
            light={light}
            showDesk={showDesk}
            fallback={
              <PcCase build={build} openStep={markedStep} powerOn={powerOn} />
            }
          />
        </Box>

        <Box className="stage-title">
          <h1>Build your own PC</h1>
          <p>Drag to turn it around. A full PC gets 5% off.</p>
        </Box>

        <Box className="stage-bar">
          <button
            type="button"
            className={powerOn ? "power-button on" : "power-button"}
            disabled={missing.length > 0}
            onClick={powerHandler}
          >
            <PowerSettingsNewIcon fontSize="small" />
            {powerOn ? "Power off" : "Power on"}
          </button>
          <p className="stage-status" aria-live="polite">
            {status}
          </p>
          <LightPicker light={light} setLight={setLight} />
        </Box>
      </Box>

          <Box className="build-side">
            {loading ? (
              <Box className="page-loading" />
            ) : (
              <PartList
                parts={parts}
                build={build}
                openStep={openStep}
                setOpenStep={setOpenStep}
                onChoose={chooseHandler}
                onRemovePart={removeHandler}
              />
            )}

            <Box className="build-total">
              <Box>
                <small>
                  {chosenParts.length}{" "}
                  {chosenParts.length === 1 ? "part" : "parts"}
                  {(build.CPU || build.GPU) &&
                    `, needs ${getNeededWatts(build)} W`}
                </small>
                {pcDiscount > 0 && (
                  <small className="discount">
                    5% off for a full PC: -$
                    {pcDiscount.toLocaleString("en-US")}
                  </small>
                )}
                <strong>
                  $
                  {(getTotalPrice(build) - pcDiscount).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>
              </Box>
              {chosenParts.length > 0 && (
                <Button color="inherit" onClick={clearHandler}>
                  Start over
                </Button>
              )}
              <Button
                variant="contained"
                color="secondary"
                startIcon={<ShoppingCartOutlinedIcon />}
                disabled={chosenParts.length === 0}
                onClick={cartHandler}
              >
                Add to cart
              </Button>
            </Box>
          </Box>
    </div>
  );
}
