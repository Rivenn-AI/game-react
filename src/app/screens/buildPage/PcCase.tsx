import { CSSProperties, ReactNode } from "react";
import { ComponentType } from "../../../lib/enums/product.enum";
import { PcBuild } from "../../../lib/pcBuilder";

interface PcCaseProps {
  build: PcBuild;
  openStep: ComponentType | null;
  powerOn: boolean;
}

// When each light turns on after the power button (seconds)
const delay = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as CSSProperties;

// "ASUS TUF Gaming GeForce RTX 5080 16GB" -> "RTX 5080"
const getGpuName = (name: string) =>
  name.match(/(RTX|GTX|RX|Arc) ?\w+( Ti| XT)?/i)?.[0] ?? "GPU";

interface FanProps {
  x: number;
  y: number;
  r: number;
  wait: number;
}

function Fan({ x, y, r, wait }: FanProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} className="metal-dark" />
      <g className="fan-blades" style={delay(wait)}>
        {/* The invisible circle keeps the center of the rotation in place */}
        <circle r={r} fill="transparent" />
        {[0, 51, 103, 154, 206, 257, 309].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle}) scale(${r / 40})`}
            d="M0 -8C10 -14 14 -26 6 -33C-4 -35 -12 -28 -10 -20C-9 -14 -5 -10 0 -8Z"
            className="blade"
          />
        ))}
      </g>
      <circle r={r * 0.24} className="metal" />
      <circle r={r - 3} className="light ring" style={delay(wait)} />
    </g>
  );
}

const DESK_PARTS = [
  ComponentType.MONITOR,
  ComponentType.KEYBOARD,
  ComponentType.MOUSE,
];

// 2D picture of the PC. The motherboard is in the middle and the chosen parts
// go around it. Only the place of the open step is marked.
// The lights turn on one by one after power on
export default function PcCase({ build, openStep, powerOn }: PcCaseProps) {
  const slot = (type: ComponentType, outline: ReactNode, part: ReactNode) => (
    <g
      data-slot={type}
      className={`slot ${build[type] ? "filled" : ""} ${openStep === type ? "active" : ""}`}
    >
      <g className="slot-outline">{outline}</g>
      {build[type] && (
        <g key={build[type]._id} className="slot-part">
          {part}
        </g>
      )}
    </g>
  );

  // The case stands in the middle. It moves left when the desk parts are needed
  const showDesk = DESK_PARTS.some((type) => type === openStep || build[type]);

  return (
    <svg
      className={powerOn ? "pc on" : "pc"}
      viewBox="10 10 940 600"
      role="img"
      aria-label={powerOn ? "Your PC is running" : "Your PC build"}
    >
      <path d="M20 592H940" className="desk" />
      <g className={showDesk ? "tower" : "tower centered"}>

        {slot(
          ComponentType.CASE,
          <rect x="30" y="30" width="520" height="550" rx="18" />,
          <>
            <rect x="70" y="578" width="70" height="13" rx="3" className="metal" />
            <rect x="440" y="578" width="70" height="13" rx="3" className="metal" />
            <rect x="30" y="30" width="520" height="550" rx="18" className="case" />
            <rect x="44" y="44" width="492" height="522" rx="10" className="case-in" />
            <rect x="44" y="452" width="492" height="114" rx="6" className="shroud" />
            <path d="M50 452H530" className="light" style={delay(0.3)} />
          </>,
        )}

        {/* Everything that is placed on the motherboard */}
        <g transform="translate(71 0)">
          {slot(
            ComponentType.MOTHERBOARD,
            <rect x="86" y="122" width="266" height="312" rx="8" />,
            <>
              <rect x="86" y="122" width="266" height="312" rx="8" className="board" />
              <rect x="92" y="128" width="46" height="110" rx="5" className="metal" />
              <rect x="146" y="128" width="120" height="22" rx="5" className="metal" />
              <rect x="166" y="162" width="82" height="82" rx="4" className="socket" />
              <rect x="280" y="146" width="13" height="118" rx="2" className="socket" />
              <rect x="308" y="146" width="13" height="118" rx="2" className="socket" />
              <rect x="110" y="318" width="210" height="10" rx="3" className="socket" />
              <rect x="110" y="412" width="210" height="10" rx="3" className="socket" />
              <path d="M98 226H132" className="light" style={delay(0.6)} />
            </>,
          )}

          {slot(
            ComponentType.CPU,
            <rect x="174" y="170" width="66" height="66" rx="4" />,
            <>
              <rect x="174" y="170" width="66" height="66" rx="4" className="cpu-base" />
              <rect x="182" y="178" width="50" height="50" rx="5" className="cpu-lid" />
              <text x="207" y="208" className="cpu-text">
                {build.CPU?.productName.split(" ")[0]}
              </text>
            </>,
          )}

          {slot(
            ComponentType.STORAGE,
            <rect x="150" y="272" width="104" height="22" rx="3" />,
            <>
              <rect x="150" y="272" width="104" height="22" rx="3" className="ssd" />
              <rect x="158" y="277" width="30" height="12" rx="2" className="metal" />
              <rect x="194" y="277" width="30" height="12" rx="2" className="metal" />
              <circle cx="240" cy="283" r="4" className="light dot" style={delay(0.8)} />
            </>,
          )}

          {slot(
            ComponentType.RAM,
            <rect x="274" y="138" width="54" height="130" rx="4" />,
            [280, 308].map((x, index) => (
              <g key={x}>
                <rect x={x} y="140" width="13" height="126" rx="2" className="ram" />
                <path
                  d={`M${x + 6.5} 152V254`}
                  className="light thick"
                  style={delay(1.6 + index * 0.2)}
                />
              </g>
            )),
          )}

          {slot(
            ComponentType.COOLER,
            <>
              <rect x="74" y="54" width="290" height="48" rx="6" />
              <circle cx="207" cy="203" r="46" />
            </>,
            <>
              <path d="M238 176C286 150 330 132 342 100" className="tube" />
              <path d="M246 192C308 170 348 144 357 100" className="tube" />
              <rect x="74" y="54" width="290" height="24" rx="5" className="radiator" />
              {[76, 173, 270].map((x, index) => (
                <g key={x}>
                  <rect x={x} y="80" width="92" height="20" rx="4" className="metal" />
                  <path
                    d={`M${x + 10} 90H${x + 82}`}
                    className="light"
                    style={delay(0.9 + index * 0.2)}
                  />
                </g>
              ))}
              <circle cx="207" cy="203" r="42" className="metal-dark" />
              <circle cx="207" cy="203" r="36" className="light ring" style={delay(1.4)} />
              {powerOn && (
                <text x="210" y="210" className="pump-text">
                  32°
                </text>
              )}
            </>,
          )}

          {slot(
            ComponentType.GPU,
            <rect x="76" y="308" width="304" height="94" rx="8" />,
            <>
              <rect x="72" y="304" width="9" height="102" rx="2" className="metal" />
              <rect x="80" y="308" width="300" height="94" rx="8" className="gpu" />
              <Fan x={128} y={359} r={35} wait={2} />
              <Fan x={206} y={359} r={35} wait={2.1} />
              <Fan x={284} y={359} r={35} wait={2.2} />
              <text transform="translate(352 359) rotate(90)" className="gpu-text">
                {getGpuName(build.GPU?.productName ?? "")}
              </text>
              <path d="M92 315H368" className="light" style={delay(2.2)} />
            </>,
          )}

        </g>

        {slot(
          ComponentType.FAN,
          <>
            <rect x="54" y="134" width="84" height="84" rx="10" />
            <rect x="452" y="134" width="80" height="250" rx="10" />
          </>,
          <>
            <rect x="54" y="134" width="84" height="84" rx="10" className="metal" />
            <Fan x={96} y={176} r={38} wait={0.4} />
            <rect x="454" y="134" width="78" height="250" rx="10" className="metal" />
            <Fan x={493} y={192} r={36} wait={0.7} />
            <Fan x={493} y={326} r={36} wait={1} />
          </>,
        )}

        {slot(
          ComponentType.PSU,
          <rect x="206" y="468" width="168" height="86" rx="6" />,
          <>
            <path d="M372 496C424 496 432 460 432 404" className="cable" />
            <path d="M372 516C440 520 446 470 446 404" className="cable" />
            <rect x="206" y="468" width="168" height="86" rx="6" className="psu" />
            {[486, 499, 512, 525, 538].map((y) => (
              <path key={y} d={`M222 ${y}H268`} className="psu-grill" />
            ))}
            <text x="322" y="519" className="psu-text">
              {build.PSU?.wattage ? `${build.PSU.wattage}W` : "PSU"}
            </text>
          </>,
        )}
      </g>

      {/* Everything on the desk */}
      <g transform="translate(58 0)">
        {slot(
          ComponentType.MONITOR,
          <rect x="540" y="214" width="330" height="200" rx="10" />,
          <>
            <path d="M690 410H720L728 520H682Z" className="metal" />
            <rect x="640" y="516" width="130" height="10" rx="5" className="metal" />
            <rect x="540" y="214" width="330" height="200" rx="10" className="case" />
            <rect x="549" y="223" width="312" height="182" rx="4" className="screen" />
            <g className="screen-on">
              <rect
                x="549"
                y="223"
                width="312"
                height="182"
                rx="4"
                className="screen-glow"
              />
              <text x="705" y="318" className="screen-title">
                GAMESTORE
              </text>
              <text x="705" y="346" className="screen-text">
                Ready to play
              </text>
            </g>
          </>,
        )}

        {slot(
          ComponentType.KEYBOARD,
          <rect x="556" y="542" width="200" height="44" rx="6" />,
          <>
            <rect x="556" y="542" width="200" height="44" rx="6" className="gpu" />
            {[553, 564, 575].map((y, index) => (
              <path
                key={y}
                d={`M568 ${y}H744`}
                className="light keys"
                style={delay(2.6 + index * 0.1)}
              />
            ))}
          </>,
        )}

        {slot(
          ComponentType.MOUSE,
          <rect x="790" y="540" width="34" height="46" rx="17" />,
          <>
            <rect x="790" y="540" width="34" height="46" rx="17" className="gpu" />
            <path d="M807 549V560" className="light" style={delay(2.9)} />
          </>,
        )}
      </g>
    </svg>
  );
}
