import { LIGHTS, RAINBOW } from "./lights";
import "../../../css/pc3d.css";

interface LightPickerProps {
  light: string;
  setLight: (color: string) => void;
}

export default function LightPicker({ light, setLight }: LightPickerProps) {
  return (
    <div className="light-picker" role="group" aria-label="RGB color">
      {LIGHTS.map(({ name, color }) => (
        <button
          type="button"
          key={name}
          title={name}
          aria-label={name}
          aria-pressed={light === color}
          className={color === RAINBOW ? "swatch rainbow" : "swatch"}
          style={color === RAINBOW ? {} : { background: color }}
          onClick={() => setLight(color)}
        />
      ))}
    </div>
  );
}
