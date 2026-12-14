import { ComponentType } from "./enums/product.enum";
import { getSalePrice } from "./config";
import { Product } from "./types/product";

export type PcBuild = Partial<Record<ComponentType, Product>>;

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

export const OPTIONAL_STEPS: ComponentType[] = [
  ComponentType.FAN,
  ComponentType.MONITOR,
  ComponentType.KEYBOARD,
  ComponentType.MOUSE,
];

const BASE_WATTS = 150;

export const getNeededWatts = (build: PcBuild): number =>
  (build.CPU?.wattage ?? 0) + (build.GPU?.wattage ?? 0) + BASE_WATTS;

export const getTotalPrice = (build: PcBuild): number =>
  Object.values(build).reduce((sum, part) => sum + getSalePrice(part), 0);

export const getMissingParts = (build: PcBuild): ComponentType[] =>
  BUILD_STEPS.filter((step) => !OPTIONAL_STEPS.includes(step) && !build[step]);

export const saveBuild = (build: PcBuild) => {
  const ids = Object.entries(build).map(([type, part]) => [type, part._id]);
  localStorage.setItem("buildData", JSON.stringify(Object.fromEntries(ids)));
};

export const getSavedBuild = (parts: Product[]): PcBuild => {
  const build: PcBuild = {};
  try {
    const ids = JSON.parse(localStorage.getItem("buildData") ?? "{}");
    BUILD_STEPS.forEach((step) => {
      const part = parts.find((item) => item._id === ids[step]);
      if (part) build[step] = part;
    });
  } catch {
    localStorage.removeItem("buildData");
  }
  return build;
};

export const getPcDiscount = (build: PcBuild): number => {
  if (getMissingParts(build).length > 0) return 0;
  const mainParts = { ...build };
  OPTIONAL_STEPS.forEach((step) => delete mainParts[step]);
  return Math.round(getTotalPrice(mainParts) * 5) / 100;
};

export const getProblem = (build: PcBuild, part: Product): string => {
  if (part.productLeftCount <= 0) return "Sold out";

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
