import { ComponentType } from "./enums/product.enum";
import { getSalePrice } from "./config";
import { Product } from "./types/product";

// The parts the user has chosen: { CPU: product, GPU: product, ... }
export type PcBuild = Partial<Record<ComponentType, Product>>;

// The order in which the PC is built
export const BUILD_STEPS: ComponentType[] = [
  ComponentType.CASE,
  ComponentType.MOTHERBOARD,
  ComponentType.CPU,
  ComponentType.COOLER,
  ComponentType.RAM,
  ComponentType.GPU,
  ComponentType.STORAGE,
  ComponentType.FAN,
  ComponentType.PSU,
  ComponentType.MONITOR,
  ComponentType.KEYBOARD,
  ComponentType.MOUSE,
];

// The PC also works without these
export const OPTIONAL_STEPS: ComponentType[] = [
  ComponentType.FAN,
  ComponentType.MONITOR,
  ComponentType.KEYBOARD,
  ComponentType.MOUSE,
];

// Power for the board, fans, drives and a small reserve
const BASE_WATTS = 150;

export const getNeededWatts = (build: PcBuild): number =>
  (build.CPU?.wattage ?? 0) + (build.GPU?.wattage ?? 0) + BASE_WATTS;

export const getTotalPrice = (build: PcBuild): number =>
  Object.values(build).reduce((sum, part) => sum + getSalePrice(part), 0);

// Required parts that are not chosen yet
export const getMissingParts = (build: PcBuild): ComponentType[] =>
  BUILD_STEPS.filter((step) => !OPTIONAL_STEPS.includes(step) && !build[step]);

// 5% off the main parts when all of them are chosen, same rule as the backend
export const getPcDiscount = (build: PcBuild): number => {
  if (getMissingParts(build).length > 0) return 0;
  const mainParts = { ...build };
  OPTIONAL_STEPS.forEach((step) => delete mainParts[step]);
  return Math.round(getTotalPrice(mainParts) * 5) / 100;
};

// Why this part cannot be added to the build. Empty text means it fits
export const getProblem = (build: PcBuild, part: Product): string => {
  if (part.productLeftCount <= 0) return "Sold out";

  // The build as it will be with this part
  const next: PcBuild = { ...build, [part.componentType as string]: part };
  const { CPU: cpu, MOTHERBOARD: board, RAM: ram, PSU: psu } = next;

  if (part === cpu || part === board) {
    if (cpu?.socket && board?.socket && cpu.socket !== board.socket) {
      return part === cpu
        ? `Wrong socket: your motherboard has ${board.socket}`
        : `Wrong socket: your processor needs ${cpu.socket}`;
    }
  }

  if (part === ram || part === board) {
    if (ram?.ramType && board?.ramType && ram.ramType !== board.ramType) {
      return part === ram
        ? `Your motherboard needs ${board.ramType} memory`
        : `Wrong memory type: you chose ${ram.ramType}`;
    }
  }

  const watts = getNeededWatts(next);
  if (psu?.wattage && psu.wattage < watts) {
    if (part === psu) return `Too weak: this build needs ${watts} W`;
    if (part === cpu || part === next.GPU) {
      return `Needs ${watts} W, your power supply gives ${psu.wattage} W`;
    }
  }
  return "";
};
