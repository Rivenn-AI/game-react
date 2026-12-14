import { createContext, RefObject, useContext, useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  CanvasTexture,
  Color,
  MeshBasicMaterial,
  MeshStandardMaterial,
  SRGBColorSpace,
} from "three";
import { ComponentType } from "../../../lib/enums/product.enum";
import { RAINBOW } from "./lights";

export type Position = [number, number, number];

export type PartNames = Partial<Record<ComponentType, string>>;

export interface PcState {
  names: PartNames;
  openStep?: ComponentType | null;
  powerOn: boolean;
  light: string;
  apart?: RefObject<number>;
}

export const PcContext = createContext<PcState>({
  names: {},
  powerOn: false,
  light: "#ff0a78",
});
export const usePc = () => useContext(PcContext);

export const noMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

const metal = (color: string, roughness = 0.4) =>
  new MeshStandardMaterial({ color, roughness, metalness: 0.75 });

export const materials = {
  frame: metal("#4a4e5e", 0.35),
  panel: new MeshStandardMaterial({ color: "#1d1f29", roughness: 0.75 }),
  dark: new MeshStandardMaterial({ color: "#15161d", roughness: 0.5 }),
  steel: metal("#8d93a6", 0.3),
  silver: metal("#d3d7e2", 0.28),
  gold: metal("#d8a94a", 0.35),
  green: new MeshStandardMaterial({ color: "#1f5a43", roughness: 0.6 }),
  white: new MeshStandardMaterial({ color: "#e9ebf2", roughness: 0.45 }),
  rubber: new MeshStandardMaterial({ color: "#0c0d11", roughness: 0.55 }),
  glass: new MeshStandardMaterial({
    color: "#aeb9d6",
    roughness: 0.04,
    metalness: 0.2,
    transparent: true,
    opacity: 0.07,
    depthWrite: false,
  }),
};

const OFF_COLOR = new Color("#343846");

export const getLightColor = (
  target: Color,
  light: string,
  time: number,
  offset = 0,
) =>
  light === RAINBOW
    ? target.setHSL((time * 0.12 + offset * 0.12) % 1, 1, 0.55)
    : target.set(light);

export function useGlow(delay: number, strength = 2.4) {
  const { powerOn, light } = usePc();
  const startedAt = useRef<number | null>(null);
  const color = useMemo(() => new Color(), []);
  const material = useMemo(
    () => new MeshBasicMaterial({ color: OFF_COLOR.clone() }),
    [],
  );
  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (!powerOn) startedAt.current = null;
    else startedAt.current ??= time;

    const passed =
      startedAt.current === null ? -1 : time - startedAt.current - delay;
    const flicker = passed < 0.35 && Math.sin(passed * 50) < 0;
    if (passed < 0 || flicker) {
      material.color.lerp(OFF_COLOR, 0.2);
    } else {
      getLightColor(color, light, time, delay).multiplyScalar(strength);
      material.color.lerp(color, 0.25);
    }
  });
  return material;
}

export function useCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  key = "",
) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (ctx) draw(ctx);
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    result.anisotropy = 8;
    return result;
  }, [key, width, height]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

export const CANVAS_FONT = 'Archivo, "Segoe UI", Arial, sans-serif';
