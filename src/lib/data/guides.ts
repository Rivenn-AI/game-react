import { ProductCollection } from "../enums/product.enum";

/** G:guide — bosh sahifadagi "dream setup" slaydlari (statik ma'lumot) */
export interface Guide {
  id: number;
  tag: string;
  title: string;
  text: string;
  collection: ProductCollection;
  image: string;
}

export const guides: Guide[] = [
  {
    id: 1,
    tag: "Dream setup",
    title: "Neon battle station",
    text: "A glass-case tower, a fast monitor and RGB everywhere. Start with the PC and build the desk around it.",
    collection: ProductCollection.GAMING_PC,
    image: "/images/guide-gaming-pc.jpg",
  },
  {
    id: 2,
    tag: "Dream setup",
    title: "Clean white build",
    text: "White parts, quiet fans and a tidy desk. Pick components that match in colour and keep the cables hidden.",
    collection: ProductCollection.COMPONENT,
    image: "/images/guide-laptop.jpeg",
  },
  {
    id: 3,
    tag: "Dream setup",
    title: "Cozy room, big screens",
    text: "Two monitors for play and chat, a big screen for the couch. A high refresh rate makes every game feel smoother.",
    collection: ProductCollection.MONITOR,
    image: "/images/guide-monitor.jpg",
  },
  {
    id: 4,
    tag: "Dream setup",
    title: "RGB gear that ties it together",
    text: "Keyboard, mouse and headset finish the look. Choose gear that fits your hands first, then match the lights.",
    collection: ProductCollection.ACCESSORY,
    image: "/images/guide-accessory.jpg",
  },
];
