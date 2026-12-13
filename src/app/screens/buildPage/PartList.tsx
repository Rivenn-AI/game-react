import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import ProductPrice from "../../components/productPrice";
import { getSalePrice, imageUrl } from "../../../lib/config";
import { ComponentLabel, ComponentType } from "../../../lib/enums/product.enum";
import {
  BUILD_STEPS,
  getProblem,
  OPTIONAL_STEPS,
  PcBuild,
} from "../../../lib/pcBuilder";
import { Product } from "../../../lib/types/product";

interface PartListProps {
  parts: Product[];
  build: PcBuild;
  openStep: ComponentType | null;
  setOpenStep: (step: ComponentType | null) => void;
  onChoose: (part: Product) => void;
  onRemovePart: (step: ComponentType) => void;
}

// For example "AM5, DDR5, 120 W"
const getSpecs = (part: Product) =>
  [part.socket, part.ramType, part.wattage && `${part.wattage} W`]
    .filter(Boolean)
    .join(", ");

const money = (price: number) => `$${price.toLocaleString("en-US")}`;

// All steps in order. Only one step is open and shows its products
export default function PartList(props: PartListProps) {
  const { parts, build, openStep, setOpenStep, onChoose, onRemovePart } = props;

  const openStepRef = useRef<HTMLLIElement>(null);

  // After a choice the next step opens. Scroll to it if it is out of view
  useEffect(() => {
    if (Object.keys(build).length === 0) return;
    openStepRef.current?.firstElementChild?.scrollIntoView({
      block: "nearest",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openStep]);

  return (
    <ol className="build-steps">
      {BUILD_STEPS.map((step, index) => {
        const chosen = build[step];
        const isOpen = openStep === step;
        const options = parts.filter((part) => part.componentType === step);
        const emptyText = OPTIONAL_STEPS.includes(step)
          ? "Optional"
          : "Not chosen yet";

        return (
          <li
            key={step}
            ref={isOpen ? openStepRef : null}
            className={`build-step ${isOpen ? "open" : ""} ${chosen ? "done" : ""}`}
          >
            <Box className="step-head">
              <button
                type="button"
                className="step-toggle"
                aria-expanded={isOpen}
                onClick={() => setOpenStep(isOpen ? null : step)}
              >
                <span className="step-number">
                  {chosen ? <CheckIcon fontSize="small" /> : index + 1}
                </span>
                <span className="step-text">
                  <b>{ComponentLabel[step]}</b>
                  <small>{chosen ? chosen.productName : emptyText}</small>
                </span>
                {chosen && (
                  <span className="step-price">
                    {money(getSalePrice(chosen))}
                  </span>
                )}
              </button>
              {chosen && (
                <button
                  type="button"
                  className="step-remove"
                  aria-label={`Remove ${chosen.productName}`}
                  onClick={() => onRemovePart(step)}
                >
                  <CloseIcon fontSize="small" />
                </button>
              )}
            </Box>

            {isOpen && (
              <Box className="step-options">
                {options.length === 0 && (
                  <p className="step-empty">
                    The store has no parts for this step right now.
                  </p>
                )}
                {options.map((part) => {
                  const problem = getProblem(build, part);
                  const isChosen = chosen?._id === part._id;
                  return (
                    <button
                      type="button"
                      key={part._id}
                      className={isChosen ? "part chosen" : "part"}
                      disabled={Boolean(problem)}
                      aria-pressed={isChosen}
                      onClick={() => onChoose(part)}
                    >
                      <img src={imageUrl(part.productImages[0])} alt="" />
                      <span className="part-text">
                        <b>{part.productName}</b>
                        <small className={problem ? "problem" : ""}>
                          {problem || getSpecs(part) || part.productDesc}
                        </small>
                      </span>
                      <span className="part-price">
                        <ProductPrice product={part} />
                      </span>
                    </button>
                  );
                })}
              </Box>
            )}
          </li>
        );
      })}
    </ol>
  );
}
