import { ProductCollection } from "../enums/product.enum";

/** G:guide — bosh sahifadagi qo'llanma slaydlari (statik ma'lumot) */
export interface Guide {
  id: number;
  tag: string;
  title: string;
  text: string;
  collection: ProductCollection;
  icon: "pc" | "laptop" | "monitor" | "mouse" | "chip";
}

export const guides: Guide[] = [
  {
    id: 1,
    tag: "Gaming PCs",
    title: "Pick a PC for the games you actually play",
    text: "Esports titles love a fast CPU, open worlds love a strong GPU. Start from your favourite game, then match the parts.",
    collection: ProductCollection.GAMING_PC,
    icon: "pc",
  },
  {
    id: 2,
    tag: "Laptops",
    title: "Desktop power you can carry",
    text: "Look at the GPU wattage, not only the model name. A well cooled laptop keeps its speed in long sessions.",
    collection: ProductCollection.LAPTOP,
    icon: "laptop",
  },
  {
    id: 3,
    tag: "Monitors",
    title: "Refresh rate beats resolution in shooters",
    text: "144 Hz is the new minimum for competitive play. Go 1440p when you want both sharp image and high FPS.",
    collection: ProductCollection.MONITOR,
    icon: "monitor",
  },
  {
    id: 4,
    tag: "Accessories",
    title: "Your mouse is your aim",
    text: "Light mice for flick shots, heavier ones for tracking. Pick the shape that fits your grip first.",
    collection: ProductCollection.ACCESSORY,
    icon: "mouse",
  },
  {
    id: 5,
    tag: "Components",
    title: "Upgrade one part at a time",
    text: "More RAM or a faster SSD often gives the biggest boost for the smallest price. Check compatibility before buying.",
    collection: ProductCollection.COMPONENT,
    icon: "chip",
  },
];
