import { lazy, ReactNode, Suspense, useState } from "react";
import type { PcStageProps } from "./PcStage";
import "../../../css/pc3d.css";

// The font must be ready before the text is drawn on the 3D parts
const PcStage = lazy(async () => {
  await document.fonts.load("800 20px Archivo").catch(() => []);
  return import("./PcStage");
});

// Very old devices cannot draw 3D
const canDraw3d = () => {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(context);
};

interface Pc3dProps extends PcStageProps {
  label: string;
  // Shown on devices without 3D
  fallback: ReactNode;
}

export default function Pc3d({ label, fallback, ...props }: Pc3dProps) {
  const [has3d] = useState(canDraw3d);
  if (!has3d) return fallback;

  return (
    <div className="pc3d" role="img" aria-label={label}>
      <Suspense fallback={<div className="pc3d-loading">Loading the 3D view</div>}>
        <PcStage {...props} />
      </Suspense>
    </div>
  );
}
