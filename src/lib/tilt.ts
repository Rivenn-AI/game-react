import { PointerEvent } from "react";

export const tiltHandler = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  e.currentTarget.style.setProperty("--x", x.toFixed(3));
  e.currentTarget.style.setProperty("--y", y.toFixed(3));
};

export const stopTiltHandler = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--x", "0");
  e.currentTarget.style.setProperty("--y", "0");
};
