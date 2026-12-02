// Vite'da env o'zgaruvchilari import.meta.env orqali o'qiladi (CRA'dagi process.env o'rniga)
export const serverApi: string = import.meta.env.VITE_API_URL ?? "http://localhost:3005";

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fill in all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
};

/** Yetkazib berish narxi — backend'dagi Order.service bilan bir xil qoida */
export const getDeliveryCost = (itemsPrice: number): number =>
  itemsPrice > 0 && itemsPrice < 100 ? 5 : 0;

/** Backend rasm yo'lini to'liq URL'ga aylantiradi: "uploads/products/x.png" -> "http://localhost:3005/uploads/products/x.png" */
export const imageUrl = (path?: string | null, fallback = ""): string => {
  if (!path) return fallback;
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  const clean = path.replace(/\\/g, "/").replace(/^\/+/, "");
  return `${serverApi}/${clean}`;
};

/** 1210 -> "$1,210" */
export const formatPrice = (value: number): string =>
  `$${Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
