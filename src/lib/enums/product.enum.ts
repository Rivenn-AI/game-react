export enum ProductCollection {
  GAMING_PC = "GAMING_PC",
  LAPTOP = "LAPTOP",
  MONITOR = "MONITOR",
  ACCESSORY = "ACCESSORY",
  COMPONENT = "COMPONENT",
  OTHER = "OTHER",
}

export enum ProductStatus {
  PAUSE = "PAUSE",
  PROCESS = "PROCESS",
  DELETE = "DELETE",
}

export enum ProductBrand {
  ASUS_ROG = "ASUS_ROG",
  MSI = "MSI",
  RAZER = "RAZER",
  CORSAIR = "CORSAIR",
  LOGITECH = "LOGITECH",
  LENOVO_LEGION = "LENOVO_LEGION",
  OTHER = "OTHER",
}

// Readable names of the enum values for the UI
export const CollectionLabel: Record<ProductCollection, string> = {
  [ProductCollection.GAMING_PC]: "Gaming PCs",
  [ProductCollection.LAPTOP]: "Laptops",
  [ProductCollection.MONITOR]: "Monitors",
  [ProductCollection.ACCESSORY]: "Accessories",
  [ProductCollection.COMPONENT]: "Components",
  [ProductCollection.OTHER]: "Other",
};

export const BrandLabel: Record<ProductBrand, string> = {
  [ProductBrand.ASUS_ROG]: "ASUS ROG",
  [ProductBrand.MSI]: "MSI",
  [ProductBrand.RAZER]: "Razer",
  [ProductBrand.CORSAIR]: "Corsair",
  [ProductBrand.LOGITECH]: "Logitech",
  [ProductBrand.LENOVO_LEGION]: "Lenovo Legion",
  [ProductBrand.OTHER]: "Other",
};

// Parts for the "Build your own PC" page (only for the COMPONENT collection)
export enum ComponentType {
  CASE = "CASE",
  MOTHERBOARD = "MOTHERBOARD",
  CPU = "CPU",
  COOLER = "COOLER",
  RAM = "RAM",
  GPU = "GPU",
  STORAGE = "STORAGE",
  FAN = "FAN",
  PSU = "PSU",
}

export const ComponentLabel: Record<ComponentType, string> = {
  [ComponentType.CASE]: "Case",
  [ComponentType.MOTHERBOARD]: "Motherboard",
  [ComponentType.CPU]: "Processor (CPU)",
  [ComponentType.COOLER]: "CPU cooler",
  [ComponentType.RAM]: "Memory (RAM)",
  [ComponentType.GPU]: "Graphics card",
  [ComponentType.STORAGE]: "Storage",
  [ComponentType.FAN]: "Fans",
  [ComponentType.PSU]: "Power supply",
};

// What each product status means for the shop
export const ProductStatusLabel: Record<ProductStatus, string> = {
  [ProductStatus.PROCESS]: "On sale",
  [ProductStatus.PAUSE]: "Hidden",
  [ProductStatus.DELETE]: "Deleted",
};
