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

/** Enum qiymatlarini ekranda chiroyli ko'rsatish uchun */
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
