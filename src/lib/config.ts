import { Member } from "./types/member";
import { Product } from "./types/product";
import { CartItem } from "./types/cart";

export const serverApi: string = `${import.meta.env.VITE_API_URL}`;

export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fulfill all inputs!",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
  error7: "There are no more pieces in stock!",
  error6: "You can compare up to 4 products!",
};

// Full URL of an image saved on the backend
export const imageUrl = (path: string) => `${serverApi}/${path}`;

// Member photo, or the default avatar when there is none
export const memberImageUrl = (member: Member) =>
  member.memberImage ? imageUrl(member.memberImage) : "/icons/default-user.svg";

// The price after the product's own discount (%), same rule as the backend
export const getSalePrice = (product: Product): number => {
  const discount = product.productDiscount ?? 0;
  return Math.round(product.productPrice * (100 - discount)) / 100;
};

export const toCartItem = (product: Product): CartItem => ({
  _id: product._id,
  quantity: 1,
  name: product.productName,
  price: getSalePrice(product),
  image: product.productImages[0],
  stock: product.productLeftCount,
});
